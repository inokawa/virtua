<script lang="ts" generics="T">
  import { onMount, onDestroy, tick } from "svelte";
  import {
    ACTION_ITEMS_LENGTH_CHANGE,
    ACTION_START_OFFSET_CHANGE,
    type ItemsRange,
    type StateVersion,
    UPDATE_SCROLL_END_EVENT,
    UPDATE_SIZE_EVENT,
    UPDATE_SCROLL_EVENT,
    UPDATE_VIRTUAL_STATE,
    createContainerDriver,
    createVirtualStore,
    createListLayout,
    getScrollSize as _getScrollSize,
    min,
    sort,
  } from "../core/index.js";
  import { defaultGetKey, isSameRange, styleToString } from "./utils.js";
  import ListItem from "./ListItem.svelte";
  import type {
    VirtualizerHandle,
    VirtualizerProps,
  } from "./Virtualizer.type.js";

  interface Props extends VirtualizerProps<T> {}

  let {
    data,
    getKey = defaultGetKey,
    as = "div",
    item: itemAs,
    itemProps,
    scrollRef,
    bufferSize,
    itemSize,
    ssrCount,
    shift = false,
    horizontal = false,
    keepMounted,
    cache,
    startMargin = 0,
    children,
    onscroll,
    onscrollend,
    onresize,
  }: Props = $props();

  const layout = createListLayout(data.length, itemSize, cache);
  const store = createVirtualStore(layout, ssrCount);
  const driver = createContainerDriver(store, layout, horizontal);
  const unsubscribe = store.$subscribe((flag: number) => {
    if (flag & UPDATE_VIRTUAL_STATE) {
      stateVersion = store.$getStateVersion();
    }
    if (flag & UPDATE_SCROLL_EVENT) {
      onscroll && onscroll(store.$getScrollOffset());
    }
    if (flag & UPDATE_SCROLL_END_EVENT) {
      onscrollend && onscrollend();
    }
    if (flag & UPDATE_SIZE_EVENT) {
      onresize && onresize();
    }
  });

  let isSSR = $state(!!ssrCount);

  let containerRef: HTMLDivElement | undefined = $state();

  let stateVersion: StateVersion = $state(store.$getStateVersion());

  let prevRange: ItemsRange | undefined;
  let range = $derived.by(() => {
    stateVersion;
    const next = store.$getRange(bufferSize);
    if (prevRange && isSameRange(prevRange, next)) {
      return prevRange;
    }
    return (prevRange = next);
  });
  let isScrolling = $derived(stateVersion && store.$isScrolling());
  let totalSize = $derived(stateVersion && store.$getTotalSize());

  let indexes = $derived.by(() => {
    // The each block runs before $effect.pre with experimental.async, so the store may still have the length before the update
    // https://svelte.dev/docs/svelte/await-expressions#Breaking-changes
    // https://github.com/inokawa/virtua/pull/847
    // https://github.com/inokawa/virtua/pull/1018
    const storeLen = layout.$getLength();
    // With shift, items are added to or removed from the start, so while the store still has the previous length
    // the range is in the previous indexes and has to be moved by the difference
    const moved =
      shift && stateVersion && storeLen !== data.length
        ? data.length - storeLen
        : 0;
    const len = moved
      ? data.length
      : stateVersion && min(data.length, storeLen);

    const [start, end] = range;
    const arr: number[] = [];
    if (keepMounted) {
      const mounted = new Set(keepMounted);
      for (let i = start; i <= end; i++) {
        mounted.add(i + moved);
      }
      for (const index of sort([...mounted])) {
        if (index >= 0 && index < len) {
          arr.push(index);
        }
      }
    } else {
      for (let i = start; i <= end; i++) {
        if (i + moved >= 0 && i + moved < len) {
          arr.push(i + moved);
        }
      }
    }
    return arr;
  });

  onMount(() => {
    isSSR = false;

    let unmounted = false;
    const container = containerRef!;
    // parent's ref may not exist on mount https://github.com/inokawa/virtua/issues/603 https://github.com/inokawa/virtua/issues/690
    tick().then(() => {
      // https://github.com/inokawa/virtua/pull/914
      if (unmounted) return;
      driver.$observe(container, scrollRef);
    });
    return () => {
      unmounted = true;
    };
  });
  onDestroy(() => {
    unsubscribe();
    driver.$dispose();
  });

  $effect.pre(() => {
    store.$update(ACTION_ITEMS_LENGTH_CHANGE, data.length, shift);
  });

  $effect.pre(() => {
    store.$update(ACTION_START_OFFSET_CHANGE, startMargin);
  });

  let prevStateVersion: StateVersion | undefined;
  $effect(() => {
    if (prevStateVersion === stateVersion) return;
    prevStateVersion = stateVersion;
    driver.$effect();
  });

  export const getCache =
    layout.$snapshot satisfies VirtualizerHandle["getCache"] as VirtualizerHandle["getCache"];
  export const getScrollOffset =
    store.$getScrollOffset satisfies VirtualizerHandle["getScrollOffset"] as VirtualizerHandle["getScrollOffset"];
  export const getScrollSize = (() =>
    _getScrollSize(
      store,
    )) satisfies VirtualizerHandle["getScrollSize"] as VirtualizerHandle["getScrollSize"];
  export const getViewportSize =
    store.$getViewportSize satisfies VirtualizerHandle["getViewportSize"] as VirtualizerHandle["getViewportSize"];
  export const findItemIndex = ((offset) =>
    layout.$findIndex(
      offset - store.$getBaseOffset(),
    )) satisfies VirtualizerHandle["findItemIndex"] as VirtualizerHandle["findItemIndex"];
  export const getItemOffset =
    store.$getItemOffset satisfies VirtualizerHandle["getItemOffset"] as VirtualizerHandle["getItemOffset"];
  export const getItemSize =
    layout.$getItemSize satisfies VirtualizerHandle["getItemSize"] as VirtualizerHandle["getItemSize"];
  export const scrollToIndex: VirtualizerHandle["scrollToIndex"] =
    driver.$scroll;
  export const scrollTo: VirtualizerHandle["scrollTo"] = (offset) =>
    driver.$scroll(undefined, { offset });
  export const scrollBy: VirtualizerHandle["scrollBy"] = (offset) =>
    driver.$scroll(undefined, { offset: offset + store.$getScrollOffset() });

  let containerStyle = $derived(
    styleToString({
      contain: "size style", // https://github.com/inokawa/virtua/pull/775 https://github.com/inokawa/virtua/issues/800
      flex: "none", // flex style can break layout
      position: "relative",
      width: horizontal ? totalSize + "px" : "100%",
      height: horizontal ? "100%" : totalSize + "px",
      "pointer-events": isScrolling ? "none" : undefined,
    }),
  );
</script>

<!-- 
  @component
  Customizable list virtualizer for advanced usage. See {@link VirtualizerProps} and {@link VirtualizerHandle}.
-->
<svelte:element this={as} bind:this={containerRef} style={containerStyle}>
  {#each indexes as index (getKey(data[index]!, index))}
    {@const item = data[index]!}
    <ListItem
      {children}
      {item}
      {index}
      as={itemAs}
      offset={stateVersion && store.$getItemOffset(index)}
      hide={stateVersion && layout.$isSizeEqual(index)}
      {horizontal}
      {isSSR}
      resizer={driver.$observeItem}
      itemProps={itemProps?.({ item, index })}
    />
  {/each}
</svelte:element>
