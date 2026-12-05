import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,G as n,I as r,J as i,K as a,L as o,O as s,R as c,St as l,X as u,_t as d,a as f,d as p,dt as m,et as h,ft as g,ht as _,ot as v,vt as y,z as b}from"./iframe-DsUAdhcz.js";import{n as x,t as S}from"./VList-B79sb0v-.js";import{n as C,t as w}from"./en-BvTk3ZF1.js";function T(e,n){y(n,!0);let a=[];C.helpers.multiple(()=>`${C.person.firstName()} ${C.person.lastName()}`,{count:1e3}).sort((e,t)=>e.localeCompare(t)).forEach(e=>{let t=e[0].toUpperCase(),n=a.findLast(e=>e.type===`header`);n&&n.letter===t||a.push({type:`header`,letter:t}),a.push({type:`contact`,name:e})});let f=a.flatMap((e,t)=>e.type===`header`?[t]:[]),b,x=g(0),w=({index:e})=>{if(a[e].type===`header`)return{style:{"z-index":`1`,...h(x)===e?{position:`sticky`,top:`0`}:{}}}},T=e=>{if(!b)return;let t=b.findItemIndex(e);m(x,[...f].reverse().find(e=>t>=e),!0)};{let n=(e,n=l)=>{var a=c(),d=i(a),f=e=>{var i=E();t(i,`
          height: 32px;
          display: flex;
          align-items: center;
          padding: 0 16px;
          background: #f3f4f6;
          border-bottom: solid 1px #e5e7eb;
          color: #6b7280;
          font-size: 13px;
          font-weight: 600;
        `);var a=u(i,!0);v(()=>r(a,n().letter)),o(e,i)},p=e=>{var t=D(),i=u(t,!0);v(()=>r(i,n().name)),o(e,t)};s(d,e=>{n().type===`header`?e(f):e(p,-1)}),o(e,a)},d=_(()=>[h(x)]);p(S(e,{get data(){return a},style:`height: 100vh; font-family: system-ui, sans-serif; font-size: 14px;`,itemProps:w,get keepMounted(){return h(d)},onscroll:T,children:n,$$slots:{default:!0}}),e=>b=e,()=>b)}d()}var E,D;function O(){return(O=e((()=>{a(),n(),f(),w(),x(),E=b(`<div> </div>`),D=b(`<div style="
          height: 48px;
          display: flex;
          align-items: center;
          padding: 0 16px;
          border-bottom: solid 1px #f0f0f0;
          background: #fff;
        "> </div>`)})))()}var k,A,j;function M(){return(M=e((()=>{x(),O(),k={component:S},A={render:()=>({Component:T})},j=[`StickyGroup`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: StickyGroupComponent,
  }),
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as StickyGroup,j as __namedExportsOrder,k as default};