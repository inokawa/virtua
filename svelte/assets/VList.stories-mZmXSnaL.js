import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{C as t,Ct as n,G as r,H as i,I as a,L as o,Q as s,V as c,Y as l,a as u,bt as d,ct as f,d as p,gt as m,h,ht as g,it as _,l as v,nt as y,st as b,tt as x,wt as S,x as C,xt as w,y as T,z as E}from"./iframe-Bhv_o90q.js";import{n as D,t as O}from"./VList-Cy1TkAKq.js";import{t as k}from"./legacy-DrMX7v-h.js";function A(e,r){m(r,!1);let i=[20,40,180,77],s=Array.from({length:1e3}).map((e,t)=>i[t%4]);v(),O(e,{get data(){return s},style:`height: 100vh;`,getKey:(e,t)=>t,children:(e,r=n,i=n)=>{var s=j(),c=x(s,!0);l(()=>{t(s,`
        height: ${r()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),a(c,i())}),o(e,s)},$$slots:{default:!0}}),g()}var j;function M(){return(M=e((()=>{S(),k(),u(),D(),j=E(`<div> </div>`)})))()}function N(e,r){m(r,!1);let i=[40,180,77],c=e=>({id:e,size:i[e%4]+`px`}),u=Array.from({length:1e3}).map((e,t)=>c(t));v();var d=F(),f=s(d);O(f,{get data(){return u},style:`width: 100%; height: 200px;`,getKey:e=>e.id,horizontal:!0,children:(e,r=n)=>{var i=P(),s=x(i,!0);l(()=>{t(i,`
          width: ${r().size??``};
          background: white;
          border-right: solid 1px #ccc;
        `),a(s,r().id)}),o(e,i)},$$slots:{default:!0}}),w(d),o(e,d),g()}var P,F;function I(){return(I=e((()=>{S(),k(),u(),D(),P=E(`<div> </div>`),F=E(`<div style="padding: 10px;"><!></div>`)})))()}function L(e,c){m(c,!0);let u=[20,40,180,77],v=e=>({id:e,size:u[e%4]+`px`}),S=f(void 0),E=f(_(Array.from({length:1e3}).map((e,t)=>v(t)))),D=f(0),k=f(!1),A=f(567),j=f(!1);var M=z(),N=s(M),P=x(N),F=y(N,2),I=x(F),L=y(F,2),B=s(L);T(B);var V=y(B,2);w(L);var H=y(L,2),U=s(H),W=y(U,2),G=s(W);T(G),d(),w(W);var K=y(W,2);w(H);var q=y(H,2);p(O(q,{get data(){return r(E)},get shift(){return r(j)},getKey:e=>e.id,onscroll:e=>{b(D,e,!0),b(k,!0)},onscrollend:()=>{b(k,!1)},children:(e,r=n)=>{var i=R(),s=x(i,!0);l(()=>{t(i,`
          height: ${r().size??``};
          background: white;
          border-bottom: solid 1px #ccc;
        `),a(s,r().id)}),o(e,i)},$$slots:{default:!0}}),e=>b(S,e,!0),()=>r(S)),w(M),l(()=>{a(P,`offset: ${r(D)??``}`),a(I,`scrolling: ${r(k)??``}`),C(G,r(j))}),i(`input`,B,e=>{b(A,Number(e.currentTarget.value),!0)}),h(B,()=>r(A),e=>b(A,e)),i(`click`,V,()=>{r(S).scrollToIndex(r(A))}),i(`click`,U,()=>{let e=Array.from({length:100}).map((e,t)=>v(t+r(E).length));b(E,r(j)?[...e,...r(E)]:[...r(E),...e],!0)}),i(`change`,G,()=>{b(j,!r(j))}),i(`click`,K,()=>{let e=[...r(E)];e.pop(),b(E,e,!0)}),o(e,M),g()}var R,z;function B(){return(B=e((()=>{S(),u(),D(),R=E(`<div> </div>`),z=E(`<div style="height: 100%; display: flex; flex-direction: column;"><div> </div> <div> </div> <div><input type="number"/> <button>scrollToIndex</button></div> <div><button>append</button> <label><input type="checkbox"/> prepend</label> <button>pop</button></div> <!></div>`),c([`input`,`click`,`change`])})))()}var V,H,U,W,G;function K(){return(K=e((()=>{D(),M(),I(),B(),V={component:O},H={render:()=>({Component:A})},U={render:()=>({Component:N})},W={render:()=>({Component:L})},G=[`Default`,`Horizontal`,`Controls`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: DefaultComponent,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: HorizontalComponent,
  }),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: ControlsComponent,
  }),
}`,...W.parameters?.docs?.source}}}})))()}K();export{W as Controls,H as Default,U as Horizontal,G as __namedExportsOrder,V as default};