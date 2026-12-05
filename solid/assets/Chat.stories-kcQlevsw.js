import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,M as n,S as r,a as i,b as a,d as o,f as s,g as c,h as l,i as u,m as d,n as f,o as p,t as m,w as h}from"./web-DJVUj_rJ.js";import{n as g,t as _}from"./Virtualizer-BF4eGZb1.js";import{n as v,t as y}from"./en-BvTk3ZF1.js";function b(e){return[(()=>{var t=S();return u(()=>e.visible?`visible`:`hidden`,e=>{s(t,`visibility`,e)}),t})(),C()]}function x(e){var t=w();return p(t,()=>e.children),u(()=>({...D,...e.me?{background:`lightyellow`,"margin-left":`160px`}:{"margin-right":`160px`}}),(e,n)=>{d(t,e,n)}),t}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{i(),g(),t(),y(),S=l(`<div style=flex:none;height:48px;display:flex;align-items:center;justify-content:center><span class=loader>`),C=l(`<style>
      .loader {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid #ccc;
        border-top-color: transparent;
        animation: rotate 1s linear infinite;
      }

      @keyframes rotate {
        100% {transform: rotate(360deg)}
      }`),w=l(`<div>`),T=l(`<div style=width:100vw;height:100vh;display:flex;flex-direction:column><div style=overflow-y:auto;flex:1;overflow-anchor:none;display:flex;flex-direction:column><div style=flex-grow:1></div><!><!></div><form style=display:flex;flex-direction:column;margin:10px><textarea rows=6 style=flex:1></textarea><div style=display:flex;flex-direction:row;gap:8px;justify-content:flex-end><button type=submit>submit`),E={component:_},D={border:`solid 1px #ccc`,background:`#fff`,margin:`10px`,padding:`10px`,"border-radius":`8px`,"white-space":`pre-wrap`},O=48,k={name:`Chat`,render:()=>{let e=0,t=({value:t=v.lorem.paragraphs(1),me:n}={})=>({id:e++,value:t,me:n}),[i,s]=h(Array.from({length:100}).map(()=>t())),l,[d,f]=h(!1),[g,y]=h(!0),[S,C]=h(`Hello world!`),[w,E]=h(!1);r(()=>i(),()=>{f(!1)});let D=(e,t)=>{l&&t&&l.scrollToIndex(e-1,{align:`end`})},k=()=>{D(i().length,g())};r(()=>[i(),g()],([e,t])=>{D(e.length,t)}),n(()=>{let e=!1,n=null,r=()=>{n=setTimeout(()=>{e||(s(e=>[...e,t()]),r())},5e3)};return r(),()=>{e=!0,n&&clearTimeout(n)}});let A=()=>!S().length,j=()=>{A()||(y(!0),s(e=>[...e,t({value:S(),me:!0})]),C(``))};var M=T(),N=M.firstChild,P=N.firstChild.nextSibling,F=P.nextSibling,I=N.nextSibling,L=I.firstChild,R=L.nextSibling.firstChild;return p(N,a(b,{get visible(){return w()}}),P),p(N,a(_,{ref(e){var t=l;typeof t==`function`||Array.isArray(t)?m(t,e):l=e},get data(){return i()},get shift(){return d()},startMargin:O,onResize:k,onScroll:async e=>{let n=l;n&&(y(e-O-n.scrollSize+n.viewportSize>=-1.5),e<148&&!w()&&(E(!0),await new Promise(e=>setTimeout(e,1e3)),f(!0),s(e=>[...Array.from({length:100}).map(()=>t()),...e]),E(!1)))},children:e=>a(x,{get me(){return e.me},get children(){return e.value}})}),F),I.addEventListener(`submit`,e=>{e.preventDefault(),e.stopPropagation(),j()}),L._$$keydown=e=>{e.code===`Enter`&&(e.ctrlKey||e.metaKey)&&(j(),e.preventDefault())},L._$$input=e=>C(e.currentTarget.value),u(()=>({e:S(),t:A(),a:c()}),({e,t,a:n},r)=>{e===r?.e&&n||(L.value=e??``),t!==r?.t&&o(R,`disabled`,t)}),M}},f([`input`,`keydown`]),A=[`Default`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Chat",
  render: () => {
    let id = 0;
    const createItem = ({
      value = faker.lorem.paragraphs(1),
      me,
    }: { value?: string; me?: boolean } = {}): Data => ({
      id: id++,
      value,
      me,
    });
    const [items, setItems] = createSignal<Data[]>(
      Array.from({ length: 100 }).map(() => createItem()),
    );
    let virtualizerHandle: VirtualizerHandle | undefined;
    const [isPrepend, setIsPrepend] = createSignal(false);
    const [shouldStickToBottom, setShouldStickToBottom] = createSignal(true);
    const [value, setValue] = createSignal("Hello world!");
    const [fetching, setFetching] = createSignal(false);

    createEffect(
      () => items(),
      () => {
        setIsPrepend(false);
      },
    );

    const scrollToBottom = (length: number, shouldStick: boolean) => {
      if (virtualizerHandle && shouldStick) {
        virtualizerHandle.scrollToIndex(length - 1, { align: "end" });
      }
    };
    const stickToBottom = () => {
      scrollToBottom(items().length, shouldStickToBottom());
    };

    createEffect(
      () => [items(), shouldStickToBottom()] as const,
      ([items, shouldStick]) => {
        scrollToBottom(items.length, shouldStick);
      },
    );

    onSettled(() => {
      let canceled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      const setTimer = () => {
        timer = setTimeout(() => {
          if (canceled) return;
          setItems((prev) => [...prev, createItem()]);
          setTimer();
        }, 5000);
      };
      setTimer();
      return () => {
        canceled = true;
        if (timer) clearTimeout(timer);
      };
    });

    const disabled = () => !value().length;
    const submit = () => {
      if (disabled()) return;
      setShouldStickToBottom(true);
      setItems((prev) => [...prev, createItem({ value: value(), me: true })]);
      setValue("");
    };

    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          "flex-direction": "column",
        }}
      >
        <div
          style={{
            "overflow-y": "auto",
            flex: 1,
            // opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer
            "overflow-anchor": "none",
            // flex style for spacer
            display: "flex",
            "flex-direction": "column",
          }}
        >
          <div
            style={{
              // spacer to align virtualizer to the bottom when all items are visible in the viewport
              "flex-grow": 1,
            }}
          />
          <Spinner visible={fetching()} />
          <Virtualizer
            ref={virtualizerHandle}
            data={items()}
            shift={isPrepend()}
            startMargin={spinnerHeight}
            onResize={stickToBottom}
            onScroll={async (offset) => {
              const handle = virtualizerHandle;
              if (!handle) return;
              setShouldStickToBottom(
                offset -
                  spinnerHeight -
                  handle.scrollSize +
                  handle.viewportSize >=
                  -1.5,
              );
              if (offset < spinnerHeight + 100 && !fetching()) {
                setFetching(true);
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setIsPrepend(true);
                setItems((prev) => [
                  ...Array.from({ length: 100 }).map(() => createItem()),
                  ...prev,
                ]);
                setFetching(false);
              }
            }}
          >
            {(d) => <Item me={d.me}>{d.value}</Item>}
          </Virtualizer>
        </div>
        <form
          style={{
            display: "flex",
            "flex-direction": "column",
            margin: "10px",
          }}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            submit();
          }}
        >
          <textarea
            style={{ flex: 1 }}
            rows={6}
            value={value()}
            onInput={(e) => setValue(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.code === "Enter" && (e.ctrlKey || e.metaKey)) {
                submit();
                e.preventDefault();
              }
            }}
          />
          <div
            style={{
              display: "flex",
              "flex-direction": "row",
              gap: "8px",
              "justify-content": "flex-end",
            }}
          >
            <button type="submit" disabled={disabled()}>
              submit
            </button>
          </div>
        </form>
      </div>
    );
  },
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as Default,A as __namedExportsOrder,E as default};