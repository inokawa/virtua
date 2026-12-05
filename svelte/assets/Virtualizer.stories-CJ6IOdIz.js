import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,C as n,G as r,I as i,K as a,L as o,M as s,St as c,Tt as l,X as u,Z as d,_t as f,a as p,d as m,dt as h,et as g,ft as _,l as v,ot as y,q as b,ut as x,vt as S,wt as C,z as w}from"./iframe-DsUAdhcz.js";import{n as T,t as E}from"./Virtualizer-BArbyWN0.js";import{t as D}from"./legacy-gpvtJnXI.js";function O(e,t){S(t,!1);let r=[20,40,80,77],a=Array.from({length:1e3}).map((e,t)=>r[t%4]);v();var s=A();n(s,`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
`);var p=b(s);n(p,`background-color: burlywood; height: 400px;`);var m=d(p,2);E(m,{get data(){return a},getKey:(e,t)=>t,startMargin:400,children:(e,t=c,r=c)=>{var a=k(),s=u(a,!0);y(()=>{n(a,`
        height: ${t()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),i(s,r())}),o(e,a)},$$slots:{default:!0}}),C(2),l(s),o(e,s),f()}var k,A;function j(){return(j=e((()=>{a(),r(),D(),p(),T(),k=w(`<div> </div>`),A=w(`<div><div>header</div> <!> <div style="background-color: steelblue; height: 600px;">footer</div></div>`)})))()}function M(e,t){S(t,!0);let r=[20,40,80,77],a=Array.from({length:1e3}).map((e,t)=>r[t%4]),s=_(void 0);var d=P();n(d,`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
`);var p=b(d);n(p,`background-color: burlywood; padding: 40px;`);var v=b(p);n(v,`background-color: steelblue; padding: 60px;`);var x=b(v);E(x,{get data(){return a},getKey:(e,t)=>t,get scrollRef(){return g(s)},startMargin:100,children:(e,t=c,r=c)=>{var a=N(),s=u(a,!0);y(()=>{n(a,`
              height: ${t()??``}px;
              background: white;
              border-bottom: solid 1px #ccc;
            `),i(s,r())}),o(e,a)},$$slots:{default:!0}}),l(v),l(p),l(d),m(d,e=>h(s,e),()=>g(s)),o(e,d),f()}var N,P;function F(){return(F=e((()=>{a(),r(),p(),T(),N=w(`<div> </div>`),P=w(`<div><div><div><!></div></div></div>`)})))()}function I(e,t){S(t,!1);let r=[20,40,80,77],a=Array.from({length:1e3}).map((e,t)=>r[t%4]),p=x();s(()=>{g(p).scrollToIndex(999)}),v();var _=R();n(_,`
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
  /* flex style for spacer */
  display: flex;
  flex-direction: column;
`);var C=d(b(_),2);m(E(C,{get data(){return a},getKey:(e,t)=>t,children:(e,t=c,r=c)=>{var a=L(),s=u(a,!0);y(()=>{n(a,`
        height: ${t()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),i(s,r())}),o(e,a)},$$slots:{default:!0},$$legacy:!0}),e=>h(p,e),()=>g(p)),l(_),o(e,_),f()}var L,R;function z(){return(z=e((()=>{a(),r(),D(),p(),T(),t(),L=w(`<div> </div>`),R=w(`<div><div style="flex-grow: 1;"></div> <!></div>`)})))()}var B,V,H,U,W;function G(){return(G=e((()=>{T(),j(),F(),z(),B={component:E},V={render:()=>({Component:O})},H={render:()=>({Component:M})},U={render:()=>({Component:I})},W=[`HeaderAndFooter`,`Nested`,`Reverse`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: HeaderAndFooterComponent,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: NestedComponent,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: ReverseComponent,
  }),
}`,...U.parameters?.docs?.source}}}})))()}G();export{V as HeaderAndFooter,H as Nested,U as Reverse,W as __namedExportsOrder,B as default};