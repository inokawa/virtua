import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,C as n,E as r,F as i,M as a,S as o,a as s,b as c,c as l,f as u,g as d,h as f,i as p,j as m,l as h,m as g,n as _,o as v,p as y,t as b,w as x,y as S}from"./web-cfnHh6n_.js";import{S as C,f as ee,h as te,i as w,m as T,p as ne,t as re,v as E}from"./driver-DkKHdang.js";import{i as D,n as O,r as k,t as A}from"./MasonryItem-BhbtCaCO.js";import{n as j,t as M}from"./utils-9lpQGm8d.js";var N,P,F;function I(){return(I=e((()=>{s(),r(),T(),w(),D(),E(),M(),O(),N=f(`<div><div style="contain:size style;flex:none;position:relative;width:100%">`),P=(e,t)=>t?`calc(${e*100}% + ${t}px)`:e*100+`%`,F=e=>{let r,s=i(()=>e.ssrCount),l=t(e,`ref`,`data`,`children`,`lanes`,`gap`,`itemSize`,`bufferSize`,`keepMounted`,`cache`,`ssrCount`,`onScroll`,`onScrollEnd`,`onResize`,`style`),d=i(()=>k(e.data.length,e.lanes,e.gap,e.itemSize,e.cache)),f=ee(d,s),g=re(f,d,!1),[_,b]=x(()=>{let t=e.lanes,n=e.gap,r=e.data.length;return i(()=>{te(f,d,t,n),f.$update(5,r)}),f.$getStateVersion()},{ownedWrite:!0}),w=f.$subscribe(t=>{t&1&&b(f.$getStateVersion()),t&4&&e.onScroll?.(f.$getScrollOffset()),t&8&&e.onScrollEnd?.(),t&2&&e.onResize?.()}),T=n(()=>(_(),f.$getRange(e.bufferSize)),{equals:j}),E=n(()=>_()&&f.$isScrolling()),D=n(()=>_()&&f.$getTotalSize()),O=n(()=>_()&&d.$getLanes()),M=n(()=>_()&&d.$getGap()),F=n(()=>P(1/O(),M()/O()-M())),I=i(()=>e.ref);I&&(I({get cache(){return d.$snapshot()},get scrollOffset(){return f.$getScrollOffset()},get scrollSize(){return ne(f)},get viewportSize(){return f.$getViewportSize()},getItemOffset:f.$getItemOffset,getItemSize:d.$getItemSize,scrollToIndex:g.$scroll,scrollTo:e=>g.$scroll(void 0,{offset:e}),scrollBy:e=>g.$scroll(void 0,{offset:e+f.$getScrollOffset()})}),m(()=>I())),a(()=>(g.$observe(r),()=>{w(),g.$dispose()})),o(_,g.$effect);let L=n(()=>{let t=e.data.length,n=[],r=[];if(e.keepMounted){let i=new Set(e.keepMounted);for(let[e,t]=T();e<=t;e++)i.add(e);for(let a of C([...i]))a>=0&&a<t&&(n.push(e.data[a]),r.push(a))}else for(let[t,i]=T();t<=i;t++)n.push(e.data[t]),r.push(t);return{_items:n,_indexes:r}});var R=N(),z=R.firstChild;y(R,[l,{get style(){return{display:`block`,"overflow-y":`auto`,contain:`strict`,width:`100%`,height:`100%`,...e.style}}}],!0);var B=r;return typeof B==`function`||Array.isArray(B)?h(()=>B,z):r=z,v(z,c(S,{get each(){return L()._items},children:(t,r)=>{let a=n(()=>L()._indexes[r()]),o=n(()=>(_(),f.$getItemOffset(a()))),s=n(()=>(_(),d.$getItemLane(a()))),l=n(()=>(_(),d.$isSizeEqual(a()))),u=i(()=>e.children(t,a));return c(A,{get _index(){return a()},get _resizer(){return g.$observeItem},get _offset(){return o()},get _crossOffset(){return P(s()/O(),s()*M()/O())},get _crossSize(){return F()},get _hide(){return l()},_children:u})}})),p(()=>({e:D()+`px`,t:E()?`none`:void 0}),({e,t},n)=>{e!==n?.e&&u(z,`height`,e),t!==n?.t&&u(z,`pointer-events`,t)}),R}})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),r(),I(),L=f(`<div>`),R=f(`<div style=height:100vh;display:flex;flex-direction:column><div><input type=number><button>scroll to index</button><button>randomize</button><label style=margin-left:4px><input type=checkbox>smooth`),z=f(`<label style=margin-left:4px><input type=radio>`),B={component:F},V=[80,180,120,220,160,100,240],H=[`#145ec1`,`#b52f48`,`#067d51`,`#733ea4`,`#a96506`,`#057176`,`#413c9b`],U=Array.from({length:1e3}).map((e,t)=>t),W=e=>{let t=e*2654435761%7;return{height:V[t]+`px`,border:`solid 1px #ccc`,padding:`4px`,background:H[e%H.length],color:`white`,"text-shadow":`0 0 2px rgba(0, 0, 0, 0.6)`}},G={render:()=>c(F,{style:{height:`100vh`},lanes:3,data:U,children:e=>(()=>{var t=L();return v(t,e),p(()=>l(W(e)),(e,n)=>{g(t,e,n)}),t})()})},K=[`1 / 1`,`3 / 4`,`4 / 3`,`2 / 3`,`3 / 2`],q=e=>({"aspect-ratio":K[e*2654435761%5],border:`solid 1px #ccc`,padding:`4px`,background:H[e%H.length],color:`white`,"text-shadow":`0 0 2px rgba(0, 0, 0, 0.6)`}),J=[[`(min-width: 1536px)`,6],[`(min-width: 1280px)`,5],[`(min-width: 1024px)`,4],[`(min-width: 768px)`,3]],Y=()=>J.find(([e])=>window.matchMedia(e).matches)?.[1]??2,X={render:()=>{let[e,t]=x(Y()),n=()=>{t(Y())};return a(()=>{let e=J.map(([e])=>window.matchMedia(e));return e.forEach(e=>e.addEventListener(`change`,n)),()=>{e.forEach(e=>e.removeEventListener(`change`,n))}}),c(F,{style:{height:`100vh`},get lanes(){return e()},gap:8,data:U,children:e=>(()=>{var t=L();return v(t,e),p(()=>l(q(e)),(e,n)=>{g(t,e,n)}),t})()})}},Z={render:()=>{let e=[`start`,`center`,`end`,`nearest`],[t,n]=x(567),[r,i]=x(`start`),[a,o]=x(!1),s;var u=R(),f=u.firstChild,m=f.firstChild,h=m.nextSibling,_=h.nextSibling,y=_.nextSibling,C=y.firstChild;return m._$$input=e=>n(Number(e.currentTarget.value)),h._$$click=()=>{s?.scrollToIndex(t(),{align:r(),smooth:a()})},_._$$click=()=>{n(Math.round(1e3*Math.random()))},v(f,c(S,{each:e,children:e=>(()=>{var t=z(),n=t.firstChild;return n.addEventListener(`change`,()=>{i(e)}),v(t,e,null),p(()=>r()===e,e=>{n.checked=e}),t})()}),y),C.addEventListener(`change`,()=>{o(e=>!e)}),v(u,c(F,{ref(e){var t=s;typeof t==`function`||Array.isArray(t)?b(t,e):s=e},style:{flex:1},lanes:4,data:U,children:e=>(()=>{var t=L();return v(t,e),p(()=>l(W(e)),(e,n)=>{g(t,e,n)}),t})()}),null),p(()=>({e:t(),t:a(),a:d()}),({e,t,a:n},r)=>{e===r?.e&&n||(m.value=e??``),t===r?.t&&n||(C.checked=t)}),u}},_([`input`,`click`]),Q=[`Default`,`Responsive`,`ScrollTo`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => {
    return (
      <VMasonry style={{ height: "100vh" }} lanes={3} data={data1000}>
        {(i) => <div style={itemStyle(i)}>{i}</div>}
      </VMasonry>
    );
  },
}`,...G.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [lanes, setLanes] = createSignal(getLanesByMediaQuery());
    const onChange = () => {
      setLanes(getLanesByMediaQuery());
    };
    onSettled(() => {
      const lists = BREAKPOINTS.map(([query]) => window.matchMedia(query));
      lists.forEach((list) => list.addEventListener("change", onChange));
      return () => {
        lists.forEach((list) => list.removeEventListener("change", onChange));
      };
    });
    return (
      <VMasonry
        style={{ height: "100vh" }}
        lanes={lanes()}
        gap={8}
        data={data1000}
      >
        {(i) => <div style={aspectRatioItemStyle(i)}>{i}</div>}
      </VMasonry>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const LENGTH = 1000;
    const aligns = ["start", "center", "end", "nearest"] as const;
    const [scrollIndex, setScrollIndex] = createSignal(567);
    const [scrollIndexAlign, setScrollToIndexAlign] =
      createSignal<(typeof aligns)[number]>("start");
    const [smooth, setSmooth] = createSignal(false);
    let handle: VMasonryHandle | undefined;
    return (
      <div
        style={{ height: "100vh", display: "flex", "flex-direction": "column" }}
      >
        <div>
          <input
            type="number"
            value={scrollIndex()}
            onInput={(e) => setScrollIndex(Number(e.currentTarget.value))}
          />
          <button
            onClick={() => {
              handle?.scrollToIndex(scrollIndex(), {
                align: scrollIndexAlign(),
                smooth: smooth(),
              });
            }}
          >
            scroll to index
          </button>
          <button
            onClick={() => {
              setScrollIndex(Math.round(LENGTH * Math.random()));
            }}
          >
            randomize
          </button>
          <For each={aligns}>
            {(align) => (
              <label style={{ "margin-left": "4px" }}>
                <input
                  type="radio"
                  checked={scrollIndexAlign() === align}
                  onChange={() => {
                    setScrollToIndexAlign(align);
                  }}
                />
                {align}
              </label>
            )}
          </For>
          <label style={{ "margin-left": "4px" }}>
            <input
              type="checkbox"
              checked={smooth()}
              onChange={() => {
                setSmooth((prev) => !prev);
              }}
            />
            smooth
          </label>
        </div>
        <VMasonry ref={handle} style={{ flex: 1 }} lanes={4} data={data1000}>
          {(i) => <div style={itemStyle(i)}>{i}</div>}
        </VMasonry>
      </div>
    );
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,X as Responsive,Z as ScrollTo,Q as __namedExportsOrder,B as default};