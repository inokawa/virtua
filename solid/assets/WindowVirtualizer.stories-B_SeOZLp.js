import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{C as t,E as n,F as r,M as i,S as a,a as o,b as s,f as c,h as l,i as u,j as d,l as f,o as p,w as m,y as h}from"./web-cfnHh6n_.js";import{f as g,i as _,m as v,r as y}from"./driver-DkKHdang.js";import{i as b,n as x,r as S,t as C}from"./ListItem-BnB4zdi-.js";import{n as w,t as T}from"./utils-9lpQGm8d.js";var E,D;function O(){return(O=e((()=>{o(),n(),v(),b(),_(),x(),T(),E=l(`<div style="contain:size style;flex:none;position:relative">`),D=e=>{let n,o=r(()=>e.horizontal??!1),l=r(()=>e.ssrCount),[_,v]=m(!!l),b=r(()=>S(e.data.length,e.itemSize,e.cache)),x=g(b,l),T=y(x,b,o),[D,O]=m(()=>{let t=e.data.length;return r(()=>{x.$update(5,t,e.shift)}),x.$getStateVersion()},{ownedWrite:!0}),k=x.$subscribe(t=>{t&1&&O(x.$getStateVersion()),t&4&&e.onScroll?.(),t&8&&e.onScrollEnd?.(),t&2&&e.onResize?.()}),A=t(()=>(D(),x.$getRange(e.bufferSize)),{equals:w}),j=t(()=>D()&&x.$isScrolling()),M=t(()=>D()&&x.$getTotalSize()),N=r(()=>e.ref);N&&(N({get cache(){return b.$snapshot()},get scrollOffset(){return x.$getScrollOffset()},get viewportSize(){return x.$getViewportSize()},findItemIndex:e=>b.$findIndex(e-x.$getBaseOffset()),getItemOffset:x.$getItemOffset,getItemSize:b.$getItemSize,scrollToIndex:T.$scroll}),d(()=>N())),i(()=>(v(!1),T.$observe(n),()=>{k(),T.$dispose()})),a(D,T.$effect);let P=t(()=>{let t=[];for(let[n,r]=A();n<=r;n++)t.push(e.data[n]);return t});var F=E(),I=n;return typeof I==`function`||Array.isArray(I)?f(()=>I,F):n=F,p(F,s(h,{get each(){return P()},children:(n,i)=>{let a=t(()=>A()[0]+i()),c=t(()=>(D(),x.$getItemOffset(a()))),l=t(()=>(D(),b.$isSizeEqual(a()))),u=r(()=>e.children(n,a));return s(C,{_as:`div`,get _index(){return a()},get _resizer(){return T.$observeItem},get _offset(){return c()},get _hide(){return l()},_children:u,_isHorizontal:o,get _isSSR(){return _()}})}})),u(()=>({e:o?M()+`px`:`100%`,t:o?`100%`:M()+`px`,a:j()?`none`:void 0}),({e,t,a:n},r)=>{e!==r?.e&&c(F,`width`,e),t!==r?.t&&c(F,`height`,t),n!==r?.a&&c(F,`pointer-events`,n)}),F}})))()}var k,A,j,M,N;function P(){return(P=e((()=>{o(),O(),k=l(`<div style="padding:200px 100px"><div style="border:solid 1px gray">`),A=l(`<div style="border-bottom:solid 1px #ccc;background:#fff">`),j={component:D},M={render:()=>{let e=[20,40,80,77],t=Array.from({length:1e3}).map((t,n)=>e[n%4]);var n=k(),r=n.firstChild;return p(r,s(D,{data:t,children:(e,t)=>(()=>{var n=A();return c(n,`height`,e+`px`),p(n,t),n})()})),n}},N=[`Default`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => {
    const sizes = [20, 40, 80, 77];
    const data = Array.from({ length: 1000 }).map((_, i) => sizes[i % 4]);

    return (
      <div style={{ padding: "200px 100px" }}>
        <div style={{ border: "solid 1px gray" }}>
          <WindowVirtualizer data={data}>
            {(d, i) => (
              <div
                style={{
                  height: d + "px",
                  "border-bottom": "solid 1px #ccc",
                  background: "#fff",
                }}
              >
                {i()}
              </div>
            )}
          </WindowVirtualizer>
        </div>
      </div>
    );
  },
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as Default,N as __namedExportsOrder,j as default};