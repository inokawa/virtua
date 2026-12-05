import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as t,C as n,G as r,H as i,I as a,K as o,L as s,St as c,Tt as l,V as u,X as d,Z as f,_t as p,a as m,d as h,dt as g,et as _,ft as v,h as y,l as b,ot as x,q as S,vt as C,wt as w,x as T,y as E,z as D}from"./iframe-DsUAdhcz.js";import{n as O,t as k}from"./VList-B79sb0v-.js";import{t as A}from"./legacy-gpvtJnXI.js";function j(e,t){C(t,!1);let r=[20,40,180,77],i=Array.from({length:1e3}).map((e,t)=>r[t%4]);b(),k(e,{get data(){return i},style:`height: 100vh;`,getKey:(e,t)=>t,children:(e,t=c,r=c)=>{var i=M(),o=d(i,!0);x(()=>{n(i,`
        height: ${t()??``}px;
        background: white;
        border-bottom: solid 1px #ccc;
      `),a(o,r())}),s(e,i)},$$slots:{default:!0}}),p()}var M;function N(){return(N=e((()=>{o(),r(),A(),m(),O(),M=D(`<div> </div>`)})))()}function P(e,t){C(t,!1);let r=[40,180,77],i=e=>({id:e,size:r[e%4]+`px`}),o=Array.from({length:1e3}).map((e,t)=>i(t));b();var u=I(),f=S(u);k(f,{get data(){return o},style:`width: 100%; height: 200px;`,getKey:e=>e.id,horizontal:!0,children:(e,t=c)=>{var r=F(),i=d(r,!0);x(()=>{n(r,`
          width: ${t().size??``};
          background: white;
          border-right: solid 1px #ccc;
        `),a(i,t().id)}),s(e,r)},$$slots:{default:!0}}),l(u),s(e,u),p()}var F,I;function L(){return(L=e((()=>{o(),r(),A(),m(),O(),F=D(`<div> </div>`),I=D(`<div style="padding: 10px;"><!></div>`)})))()}function R(e,r){C(r,!0);let o=[20,40,180,77],u=e=>({id:e,size:o[e%4]+`px`}),m=v(void 0),b=v(t(Array.from({length:1e3}).map((e,t)=>u(t)))),D=v(0),O=v(!1),A=v(567),j=v(!1);var M=B(),N=S(M),P=d(N),F=f(N,2),I=d(F),L=f(F,2),R=S(L);E(R);var V=f(R,2);l(L);var H=f(L,2),U=S(H),W=f(U,2),G=S(W);E(G),w(),l(W);var K=f(W,2);l(H);var q=f(H,2);h(k(q,{get data(){return _(b)},get shift(){return _(j)},getKey:e=>e.id,onscroll:e=>{g(D,e,!0),g(O,!0)},onscrollend:()=>{g(O,!1)},children:(e,t=c)=>{var r=z(),i=d(r,!0);x(()=>{n(r,`
          height: ${t().size??``};
          background: white;
          border-bottom: solid 1px #ccc;
        `),a(i,t().id)}),s(e,r)},$$slots:{default:!0}}),e=>g(m,e,!0),()=>_(m)),l(M),x(()=>{a(P,`offset: ${_(D)??``}`),a(I,`scrolling: ${_(O)??``}`),T(G,_(j))}),i(`input`,R,e=>{g(A,Number(e.currentTarget.value),!0)}),y(R,()=>_(A),e=>g(A,e)),i(`click`,V,()=>{_(m).scrollToIndex(_(A))}),i(`click`,U,()=>{let e=Array.from({length:100}).map((e,t)=>u(t+_(b).length));g(b,_(j)?[...e,..._(b)]:[..._(b),...e],!0)}),i(`change`,G,()=>{g(j,!_(j))}),i(`click`,K,()=>{let e=[..._(b)];e.pop(),g(b,e,!0)}),s(e,M),p()}var z,B;function V(){return(V=e((()=>{o(),r(),m(),O(),z=D(`<div> </div>`),B=D(`<div style="height: 100%; display: flex; flex-direction: column;"><div> </div> <div> </div> <div><input type="number"/> <button>scrollToIndex</button></div> <div><button>append</button> <label><input type="checkbox"/> prepend</label> <button>pop</button></div> <!></div>`),u([`input`,`click`,`change`])})))()}var H,U,W,G,K;function q(){return(q=e((()=>{O(),N(),L(),V(),H={component:k},U={render:()=>({Component:j})},W={render:()=>({Component:P})},G={render:()=>({Component:R})},K=[`Default`,`Horizontal`,`Controls`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: DefaultComponent,
  }),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: HorizontalComponent,
  }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: ControlsComponent,
  }),
}`,...G.parameters?.docs?.source}}}})))()}q();export{G as Controls,U as Default,W as Horizontal,K as __namedExportsOrder,H as default};