/** @jsxImportSource vue */
import { it, expect, describe } from "vitest";
import { defineComponent } from "vue";
import { Virtualizer } from "./Virtualizer.js";
import { setupResizeJsDom } from "../../spec/jsdom/dom.js";
import { render, type SlotType } from "../../spec/jsdom/vue.js";
import { range } from "../../spec/utils.js";

const ITEM_HEIGHT = 50;
const ITEM_WIDTH = 100;
const VIEWPORT_HEIGHT = ITEM_HEIGHT * 10;

setupResizeJsDom({
  itemSize: { width: ITEM_WIDTH, height: ITEM_HEIGHT },
  viewportSize: { width: ITEM_WIDTH, height: VIEWPORT_HEIGHT },
});

// Virtualizer observes its parent element as the scrollable container, so it has to be rendered inside a scrollable element.
const ScrollContainer = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => (
      <div style={{ overflow: "auto" }}>
        <Virtualizer {...(attrs as any)}>{slots}</Virtualizer>
      </div>
    );
  },
});

it("should change components", async () => {
  const wrapper = await render(ScrollContainer, {
    attrs: {
      data: range(5),
      as: "ul",
      item: "li",
    },
    slots: {
      default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
        <div key={data}>{data}</div>
      ),
    },
  });
  expect(wrapper.html()).toMatchSnapshot();
});

it("should render with keepMounted", async () => {
  const wrapper = await render(ScrollContainer, {
    attrs: {
      data: range(100),
      keepMounted: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90],
    },
    slots: {
      default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
        <div key={data}>{data}</div>
      ),
    },
  });
  expect(wrapper.html()).toMatchSnapshot();
});

describe("vertical", async () => {
  it("should render 0 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: [],
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(5),
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(100),
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render component", async () => {
    const Comp = defineComponent({
      props: ["data"],
      setup(props) {
        return () => {
          return <div>{props.data}</div>;
        };
      },
    });
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(3),
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <Comp key={data} data={data} />
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});

describe("horizontal", async () => {
  it("should render 0 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: [],
        horizontal: true,
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(5),
        horizontal: true,
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(100),
        horizontal: true,
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render component", async () => {
    const Comp = defineComponent({
      props: ["data"],
      setup(props) {
        return () => {
          return <div>{props.data}</div>;
        };
      },
    });
    const wrapper = await render(ScrollContainer, {
      attrs: {
        data: range(3),
        horizontal: true,
      },
      slots: {
        default: ({ item: data }: SlotType<typeof Virtualizer<number>>) => (
          <Comp key={data} data={data} />
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});
