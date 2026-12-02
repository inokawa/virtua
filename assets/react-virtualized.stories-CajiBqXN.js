import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{h as t}from"./iframe-Dtj00Zvk.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,i,n as a,o,r as s,s as c,t as l}from"./common-B7cEZ3Jb.js";import{n as u,t as d}from"./react-virtualized-BcdHlMCF.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),c(),u(),f=n(),p={component:d,decorators:[e=>(0,f.jsx)(`div`,{style:{height:`100vh`},children:(0,f.jsx)(e,{})})],tags:[`comparison`]},m={render:()=>(0,f.jsx)(d,{count:1e4,Component:r})},h={render:()=>(0,f.jsx)(d,{count:1e4,Component:a})},g={render:()=>(0,f.jsx)(d,{count:1e4,Component:s})},_={render:()=>(0,f.jsx)(d,{count:1e4,Component:i})},v={render:()=>(0,f.jsx)(d,{count:1e4,Component:l})},y={render:()=>(0,f.jsx)(d,{count:1e6,Component:o})},b=[`RenderCount`,`DynamicHeight`,`HeavyDOM`,`HeavyJS`,`DynamicImage`,`OneMillion`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 10000;
    return (
      <ReactVirtualizedList count={ROW_COUNT} Component={ItemWithRenderCount} />
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 10000;
    return <ReactVirtualizedList count={ROW_COUNT} Component={DynamicItem} />;
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 10000;
    return <ReactVirtualizedList count={ROW_COUNT} Component={HeavyDOMItem} />;
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 10000;
    return <ReactVirtualizedList count={ROW_COUNT} Component={HeavyJsItem} />;
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 10000;
    return (
      <ReactVirtualizedList count={ROW_COUNT} Component={DynamicImageItem} />
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROW_COUNT = 1000000;
    return <ReactVirtualizedList count={ROW_COUNT} Component={SimpleItem} />;
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{h as DynamicHeight,v as DynamicImage,g as HeavyDOM,_ as HeavyJS,y as OneMillion,m as RenderCount,b as __namedExportsOrder,p as default};