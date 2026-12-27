import { expect, it, vi } from "vitest";
import { createListLayout } from "./layouts/list.js";
import {
  ACTION_ITEMS_LENGTH_CHANGE,
  ACTION_SCROLL,
  ACTION_VIEWPORT_RESIZE,
  createVirtualStore,
  UPDATE_VIRTUAL_STATE,
} from "./store.js";

vi.mock("./environment.js", () => ({ isIOSWebKit: () => true }));

it("should keep rendering above the list start while a prepend is deferred", () => {
  const store = createVirtualStore(createListLayout(20, 20));
  store.$update(ACTION_VIEWPORT_RESIZE, 100);
  store.$update(ACTION_SCROLL, 1100, 1000);
  store.$update(ACTION_SCROLL, 800);

  const render = vi.fn();
  store.$subscribe((flags) => {
    if (flags & UPDATE_VIRTUAL_STATE) render(store.$getRange(0));
  });

  // The viewport is still well above the list.
  store.$update(ACTION_SCROLL, 790);
  expect(render).not.toHaveBeenCalled();

  // Prepending 400px during momentum puts the visible rows above the margin.
  store.$update(ACTION_ITEMS_LENGTH_CHANGE, 40, true);
  expect(render).toHaveBeenLastCalledWith([9, 14]);
  store.$update(ACTION_SCROLL, 770);
  expect(render).toHaveBeenLastCalledWith([8, 13]);
});
