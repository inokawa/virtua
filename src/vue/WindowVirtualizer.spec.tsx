/** @jsxImportSource vue */
import { it, expect, describe } from "vitest";
import { defineComponent } from "vue";
import { WindowVirtualizer } from "./WindowVirtualizer.js";
import { setupResizeJsDom } from "../../spec/jsdom/dom.js";
import { render, type SlotType } from "../../spec/jsdom/vue.js";
import { range } from "../../spec/utils.js";

setupResizeJsDom({
  itemSize: { width: 100, height: 50 },
});

it("should change components", async () => {
  const wrapper = await render(WindowVirtualizer<number>, {
    props: {
      data: range(5),
      as: "ul",
      item: "li",
    },
    slots: {
      default: ({ item: data }: SlotType<typeof WindowVirtualizer<number>>) => (
        <div key={data}>{data}</div>
      ),
    },
  });
  expect(wrapper.html()).toMatchSnapshot();
});

describe("vertical", async () => {
  it("should render 0 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: [],
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(5),
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(100),
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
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
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(3),
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <Comp key={data} data={data} />
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});

describe("horizontal", async () => {
  it("should render 0 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: [],
        horizontal: true,
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 5 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(5),
        horizontal: true,
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <div key={data}>{data}</div>
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });

  it("should render 100 children", async () => {
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(100),
        horizontal: true,
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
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
    const wrapper = await render(WindowVirtualizer<number>, {
      props: {
        data: range(3),
        horizontal: true,
      },
      slots: {
        default: ({
          item: data,
        }: SlotType<typeof WindowVirtualizer<number>>) => (
          <Comp key={data} data={data} />
        ),
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});
