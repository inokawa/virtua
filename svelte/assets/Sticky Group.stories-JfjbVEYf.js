import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{$ as t,C as n,Ct as r,G as i,I as a,L as o,O as s,R as c,Y as l,a as u,ct as d,d as f,dt as p,gt as m,ht as h,st as g,tt as _,wt as v,z as y}from"./iframe-Bhv_o90q.js";import{n as b,t as x}from"./VList-Cy1TkAKq.js";import{n as S,t as C}from"./en-uMSCgswj.js";function w(e,u){m(u,!0);let v=[];S.helpers.multiple(()=>`${S.person.firstName()} ${S.person.lastName()}`,{count:1e3}).sort((e,t)=>e.localeCompare(t)).forEach(e=>{let t=e[0].toUpperCase(),n=v.findLast(e=>e.type===`header`);n&&n.letter===t||v.push({type:`header`,letter:t}),v.push({type:`contact`,name:e})});let y=v.flatMap((e,t)=>e.type===`header`?[t]:[]),b,C=d(0),w=({index:e})=>{if(v[e].type===`header`)return{style:{"z-index":`1`,...i(C)===e?{position:`sticky`,top:`0`}:{}}}},D=e=>{if(!b)return;let t=b.findItemIndex(e);g(C,[...y].reverse().find(e=>t>=e),!0)};{let u=(e,i=r)=>{var u=c(),d=t(u),f=e=>{var t=T();n(t,`
          height: 32px;
          display: flex;
          align-items: center;
          padding: 0 16px;
          background: #f3f4f6;
          border-bottom: solid 1px #e5e7eb;
          color: #6b7280;
          font-size: 13px;
          font-weight: 600;
        `);var r=_(t,!0);l(()=>a(r,i().letter)),o(e,t)},p=e=>{var t=E(),n=_(t,!0);l(()=>a(n,i().name)),o(e,t)};s(d,e=>{i().type===`header`?e(f):e(p,-1)}),o(e,u)},d=p(()=>[i(C)]);f(x(e,{get data(){return v},style:`height: 100vh; font-family: system-ui, sans-serif; font-size: 14px;`,itemProps:w,get keepMounted(){return i(d)},onscroll:D,children:u,$$slots:{default:!0}}),e=>b=e,()=>b)}h()}var T,E;function D(){return(D=e((()=>{v(),u(),C(),b(),T=y(`<div> </div>`),E=y(`<div style="
          height: 48px;
          display: flex;
          align-items: center;
          padding: 0 16px;
          border-bottom: solid 1px #f0f0f0;
          background: #fff;
        "> </div>`)})))()}var O,k,A;function j(){return(j=e((()=>{b(),D(),O={component:x},k={render:()=>({Component:w})},A=[`StickyGroup`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    Component: StickyGroupComponent,
  }),
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as StickyGroup,A as __namedExportsOrder,O as default};