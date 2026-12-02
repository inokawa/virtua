import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{E as t,M as n,a as r,b as i,f as a,h as o,l as s,o as c,t as l}from"./web-cfnHh6n_.js";import{n as u,t as d}from"./Virtualizer-MC1KBRKh.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),t(),u(),f=o(`<div style=width:100%;height:100vh;overflow-y:auto;overflow-anchor:none><div style=background-color:burlywood;height:400px>header</div><div style=background-color:steelblue;height:600px>footer`),p=o(`<div style="background:white;border-bottom:solid 1px #ccc">`),m=o(`<div style=width:100%;height:100vh;overflow-y:auto;overflow-anchor:none><div style=background-color:burlywood;padding:40px><div style=background-color:steelblue;padding:60px>`),h=o(`<div style=height:100vh;overflow-y:auto;overflow-anchor:none;display:flex;flex-direction:column><div style=flex-grow:1>`),g={component:d},_=[20,40,80,77],v={render:()=>{let e=Array.from({length:1e3}).map((e,t)=>_[t%4]);var t=f(),n=t.firstChild.nextSibling;return c(t,i(d,{data:e,startMargin:400,children:(e,t)=>(()=>{var n=p();return a(n,`height`,e+`px`),c(n,t),n})()}),n),t}},y={render:()=>{let e=Array.from({length:1e3}).map((e,t)=>_[t%4]),t;var n=m(),r=n.firstChild.firstChild,o=t;return typeof o==`function`||Array.isArray(o)?s(()=>o,n):t=n,c(r,i(d,{data:e,scrollRef:t,startMargin:100,children:(e,t)=>(()=>{var n=p();return a(n,`height`,e+`px`),c(n,t),n})()})),n}},b={render:()=>{let e=Array.from({length:1e3}).map((e,t)=>_[t%4]),t;n(()=>{t?.scrollToIndex(999)});var r=h();return c(r,i(d,{ref(e){var n=t;typeof n==`function`||Array.isArray(n)?l(n,e):t=e},data:e,children:(e,t)=>(()=>{var n=p();return a(n,`height`,e+`px`),c(n,t),n})()}),null),r}},x=[`HeaderAndFooter`,`Nested`,`Reverse`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const data = Array.from({ length: 1000 }).map((_, i) => sizes[i % 4]!);
    const headerHeight = 400;
    return (
      <div
        style={{
          width: "100%",
          height: "100vh",
          "overflow-y": "auto",
          // opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer
          "overflow-anchor": "none",
        }}
      >
        <div
          style={{
            "background-color": "burlywood",
            height: headerHeight + "px",
          }}
        >
          header
        </div>
        <Virtualizer data={data} startMargin={headerHeight}>
          {(item, index) => (
            <div
              style={{
                height: item + "px",
                background: "white",
                "border-bottom": "solid 1px #ccc",
              }}
            >
              {index()}
            </div>
          )}
        </Virtualizer>
        <div style={{ "background-color": "steelblue", height: "600px" }}>
          footer
        </div>
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const data = Array.from({ length: 1000 }).map((_, i) => sizes[i % 4]!);
    const outerPadding = 40;
    const innerPadding = 60;
    let scrollRef: HTMLDivElement | undefined;
    return (
      <div
        ref={scrollRef}
        style={{
          width: "100%",
          height: "100vh",
          "overflow-y": "auto",
          // opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer
          "overflow-anchor": "none",
        }}
      >
        <div
          style={{
            "background-color": "burlywood",
            padding: outerPadding + "px",
          }}
        >
          <div
            style={{
              "background-color": "steelblue",
              padding: innerPadding + "px",
            }}
          >
            <Virtualizer
              data={data}
              scrollRef={scrollRef}
              startMargin={outerPadding + innerPadding}
            >
              {(item, index) => (
                <div
                  style={{
                    height: item + "px",
                    background: "white",
                    "border-bottom": "solid 1px #ccc",
                  }}
                >
                  {index()}
                </div>
              )}
            </Virtualizer>
          </div>
        </div>
      </div>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => {
    const data = Array.from({ length: 1000 }).map((_, i) => sizes[i % 4]!);
    let ref: VirtualizerHandle | undefined;
    onSettled(() => {
      ref?.scrollToIndex(999);
    });
    return (
      <div
        style={{
          height: "100vh",
          "overflow-y": "auto",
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
        <Virtualizer ref={ref} data={data}>
          {(item, index) => (
            <div
              style={{
                height: item + "px",
                background: "white",
                "border-bottom": "solid 1px #ccc",
              }}
            >
              {index()}
            </div>
          )}
        </Virtualizer>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as HeaderAndFooter,y as Nested,b as Reverse,x as __namedExportsOrder,g as default};