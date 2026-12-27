import { it, expect, describe } from "vitest";
import { createRawSnippet } from "svelte";
import WindowVirtualizer from "./WindowVirtualizer.svelte";
import { setupResizeJsDom } from "../../spec/jsdom/dom.js";
import { render } from "../../spec/jsdom/svelte.js";
import { range } from "../../spec/utils.js";

// jsdom doesn't implement scrolling, which shift uses to keep the scroll position
Object.assign(Element.prototype, {
  scrollBy(this: Element, options?: ScrollToOptions) {
    this.scrollTop += options?.top ?? 0;
  },
  scrollTo(this: Element, options?: ScrollToOptions) {
    this.scrollTop = options?.top ?? 0;
  },
});

setupResizeJsDom({
  itemSize: { width: 100, height: 50 },
});

const itemSnippet = createRawSnippet<[number, number]>((item) => ({
  render: () => `<div>${item()}</div>`,
}));

const componentSnippet = createRawSnippet<[number, number]>((item) => ({
  render: () => `<div><div>${item()}</div></div>`,
}));

describe("vertical", () => {
  it("should render 0 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: { data: [], children: itemSnippet },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: { data: range(5), children: itemSnippet },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: { data: range(100), children: itemSnippet },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render component", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: { data: range(3), children: componentSnippet },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });
});

describe("horizontal", () => {
  it("should render 0 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: { data: [], horizontal: true, children: itemSnippet },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: {
        data: range(5),
        horizontal: true,
        children: itemSnippet,
      },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: {
        data: range(100),
        horizontal: true,
        children: itemSnippet,
      },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });

  it("should render component", async () => {
    const { container } = await render(WindowVirtualizer, {
      props: {
        data: range(3),
        horizontal: true,
        children: componentSnippet,
      },
    });
    expect(container.innerHTML).toMatchSnapshot();
  });
});

describe("shift", () => {
  it("should keep mounted rows when items are prepended", async () => {
    const data = range(100);
    const { container, rerender } = await render(WindowVirtualizer, {
      props: {
        data,
        shift: true,
        getKey: (d: number) => d,
        children: itemSnippet,
      },
    });
    const rows = () => [...container.firstElementChild!.children];
    const mounted = new Map(rows().map((row) => [row.textContent, row]));
    // Prepend 20 items, which moves the items on screen to indexes 20 to 39
    await rerender({
      data: range(20)
        .map((i) => i - 20)
        .concat(data),
    });
    const kept = rows().filter((row) => mounted.has(row.textContent));
    expect(kept.length).toBeGreaterThan(0);
    for (const row of kept) {
      expect(row).toBe(mounted.get(row.textContent));
    }
  });
});
