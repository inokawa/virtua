import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,C as n,Ct as r,G as i,I as a,L as o,M as s,Q as c,Y as l,a as u,bt as d,ct as f,d as p,gt as m,ht as h,l as g,nt as _,ot as v,st as y,tt as b,wt as x,xt as S,z as C}from"./iframe-Bhv_o90q.js";import{n as w,t as T}from"./Virtualizer-Lf0Nefx2.js";import{t as E}from"./legacy-DrMX7v-h.js";function D(e,t){m(t,!1);let i=[20,40,80,77],s=Array.from({length:1e3}).map((e,t)=>i[t%4]);g();var u=k();n(u,`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
`);var f=c(u);n(f,`background-color: burlywood; height: 400px;`);var p=_(f,2);T(p,{get data(){return s},getKey:(e,t)=>t,startMargin:400,children:(e,t=r,i=r)=>{var s=O(),c=b(s,!0);l(()=>{n(s,`
        height: ${t()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),a(c,i())}),o(e,s)},$$slots:{default:!0}}),d(2),S(u),o(e,u),h()}var O,k;function A(){return(A=e((()=>{x(),E(),u(),w(),O=C(`<div> </div>`),k=C(`<div><div>header</div> <!> <div style="background-color: steelblue; height: 600px;">footer</div></div>`)})))()}function j(e,t){m(t,!0);let s=[20,40,80,77],u=Array.from({length:1e3}).map((e,t)=>s[t%4]),d=f(void 0);var g=N();n(g,`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
`);var _=c(g);n(_,`background-color: burlywood; padding: 40px;`);var v=c(_);n(v,`background-color: steelblue; padding: 60px;`);var x=c(v);T(x,{get data(){return u},getKey:(e,t)=>t,get scrollRef(){return i(d)},startMargin:100,children:(e,t=r,i=r)=>{var s=M(),c=b(s,!0);l(()=>{n(s,`
              height: ${t()??``}px;
              background: white;
              border-bottom: solid 1px #ccc;
            `),a(c,i())}),o(e,s)},$$slots:{default:!0}}),S(v),S(_),S(g),p(g,e=>y(d,e),()=>i(d)),o(e,g),h()}var M,N;function P(){return(P=e((()=>{x(),u(),w(),M=C(`<div> </div>`),N=C(`<div><div><div><!></div></div></div>`)})))()}function F(e,t){m(t,!1);let u=[20,40,80,77],d=Array.from({length:1e3}).map((e,t)=>u[t%4]),f=v();s(()=>{i(f).scrollToIndex(999)}),g();var x=L();n(x,`
  height: 100vh;
  overflow-y: auto;
  /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
  overflow-anchor: none;
  /* flex style for spacer */
  display: flex;
  flex-direction: column;
`);var C=_(c(x),2);p(T(C,{get data(){return d},getKey:(e,t)=>t,children:(e,t=r,i=r)=>{var s=I(),c=b(s,!0);l(()=>{n(s,`
        height: ${t()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),a(c,i())}),o(e,s)},$$slots:{default:!0},$$legacy:!0}),e=>y(f,e),()=>i(f)),S(x),o(e,x),h()}var I,L;function R(){return(R=e((()=>{x(),E(),u(),w(),t(),I=C(`<div> </div>`),L=C(`<div><div style="flex-grow: 1;"></div> <!></div>`)})))()}var z,B,V,H,U;function W(){return(W=e((()=>{w(),A(),P(),R(),z={component:T},B={render:()=>({Component:D})},V={render:()=>({Component:j})},H={render:()=>({Component:F})},U=[`HeaderAndFooter`,`Nested`,`Reverse`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: HeaderAndFooterComponent,
  }),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: NestedComponent,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: ReverseComponent,
  }),
}`,...H.parameters?.docs?.source}}}})))()}W();export{B as HeaderAndFooter,V as Nested,H as Reverse,U as __namedExportsOrder,z as default};