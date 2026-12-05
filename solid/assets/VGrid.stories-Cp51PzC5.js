import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,C as n,E as r,F as i,M as a,S as o,a as s,b as c,c as l,d as u,f as d,g as f,h as p,i as m,j as h,l as g,m as _,n as v,o as y,p as b,t as x,w as S,y as C}from"./web-DJVUj_rJ.js";import{S as w,_ as T,a as E,b as ee,c as D,d as O,f as te,g as k,h as ne,i as re,l as A,m as ie,n as ae,o as oe,p as j,s as M,u as N,v as P,x as F,y as I}from"./driver-Dt5rqHTr.js";import{n as L,t as se}from"./en-BvTk3ZF1.js";var R,z,ce;function le(){return(le=e((()=>{O(),P(),R=e=>typeof e==`number`?e:e.length,z=(e,t)=>typeof e==`number`?t:e[t],ce=(e,t,n=0)=>{let r=R(e),i=typeof t==`number`,a=t===`auto`,o=(i?t:40)+n,s=0,c=a,l=0,u=0,d=null,f=[],p=[0],m=[],h=e=>a||!!m[e],g=e=>{let t=f.length+1;for(let n=e;n<t;n++){let e=f[n-1];e===-1&&(e=o);for(let t=1;t<(n&-n);t<<=1)e+=p[n-t];p[n]=e}p.length=t},_=()=>{f.length||(A(f,r),g(1))},v=e=>{let t=f[e];return t===-1?o:t},y=e=>{if(!r)return 0;if(!f.length)return e*o;let t=0;for(;e>0;e-=e&-e)t+=p[e];return t},b=e=>f.length?N(y,r,e):o?k(T(e/o),0,r-1):0,x=()=>F(l,r),S=()=>I(r-u,x()),C=e=>(f.length?v(e):o)-n;return{$getRange:(e,t)=>{let i=y(x()),a=y(r)-y(S()),o=e+(i?i-n:0);return[b(o),b(I(o,t-(a?a-n:0)))]},$findIndex:b,$getItemOffset:y,$getItemSize:C,$setItemSizes:(e,t)=>{for(let[t,r]of e)if(h(t)){_();let e=r+n-v(t);s+=f[t]===-1?r:r-C(t),f[t]=r+n;for(let n=t+1;n<p.length;n+=n&-n)p[n]+=e}if(c&&t&&s>t){let e=w(f.filter(e=>e!==-1&&e)),t=e.length,n=t/2|0;o=t%2==0?(e[n-1]+e[n])/2:e[n],g(1),c=!1}},$isSizeEqual:(e,t=-1)=>{let r=f.length?f[e]:-1;return t===-1?h(e)&&r===-1:r===t+n},$getTotalSize:()=>r?y(r)-n:0,$getLength:()=>r,$setLength:e=>{let t=e-r;r=e,f.length&&(t>=0?A(f,t):f.splice(t),g(p.length))},$isEstimating:()=>c,$isMeasurable:h,$setPinned:(e=0,t=0)=>{l=e,u=t},$getPinnedStart:x,$getTrailStart:S,$getSizes:(e,t)=>typeof t==`number`?i?t:null:i||a||t===`auto`?null:e.map(e=>e==null?null:e[t]),$relayout:e=>{if(e==null)return!1;if(typeof e==`number`){let t=e+n;return t!==o&&(o=t,!0)}if(e===d&&r===m.length)return!1;d=e,m.length=r,_();let t=!1;for(let i=0;i<r;i++){let r=e[i],a=typeof r!=`number`;if(!a||!m[i]){m[i]=a;let e=a?-1:r+n;f[i]!==e&&(f[i]=e,t=!0)}}return t&&g(1),t}}}})))()}var B,V,H,ue,U,W,de,G;function K(){return(K=e((()=>{s(),r(),ie(),P(),re(),le(),D(),B=p(`<div>`),V=p(`<div role=row>`),H=p(`<div role=rowgroup>`),ue=p(`<div><div>`),U=e=>{let t,r=n(()=>e._state),a=n(()=>r().$measureRow),s=n(()=>r().$measureCol),c=n(()=>e._row),d=n(()=>e._col),f=n(()=>{let t=c(),n=d();return i(()=>e._children(t,n,{rowIndex:e._rowIndex,colIndex:r().$col}))});o(()=>[a(),s()],([n,r])=>e._resizer(t,n,r));let p=n(()=>M(r().$style));var h=B(),v=t;return typeof v==`function`||Array.isArray(v)?g(()=>v,h):t=h,y(h,f),m(()=>({e:r().$role,t:r().$col+1,a:r().$rowSpan,o:r().$colSpan,i:r().$sort,n:l(p())}),({e,t,a:n,o:r,i,n:a},o)=>{e!==o?.e&&u(h,`role`,e),t!==o?.t&&u(h,`aria-colindex`,t),n!==o?.a&&u(h,`aria-rowspan`,n),r!==o?.o&&u(h,`aria-colspan`,r),i!==o?.i&&u(h,`aria-sort`,i),_(h,a,o?.n)}),h},W=e=>{let t=n(()=>e._state),r=n(()=>t().$cells.map(e=>e.$col)),i=n(()=>M(t().$style));var a=V();return y(a,c(C,{get each(){return r()},children:(n,r)=>c(U,{get _state(){return t().$cells[r()]},get _children(){return e._children},get _row(){return e._row},get _col(){return z(e._cols,n)},get _rowIndex(){return t().$row},get _resizer(){return e._resizer}})})),m(()=>({e:t().$row+1,t:l(i())}),({e,t},n)=>{e!==n?.e&&u(a,`aria-rowindex`,e),_(a,t,n?.t)}),a},de=e=>{let t=n(()=>e._state.$rows.map(e=>e.$row)),r=n(()=>M(e._state.$style));var i=H();return y(i,c(C,{get each(){return t()},children:(t,n)=>c(W,{get _state(){return e._state.$rows[n()]},get _children(){return e._children},get _row(){return z(e._rows,t)},get _cols(){return e._cols},get _resizer(){return e._resizer}})})),m(()=>l(r()),(e,t)=>{_(i,e,t)}),i},G=e=>{let r,s=i(()=>e.ssrRowCount),u=i(()=>e.ssrColCount),d=i(()=>e.gap??0),f=t(e,`ref`,`children`,`rows`,`cols`,`rowHeight`,`colWidth`,`headerRows`,`sectionRows`,`footerRows`,`headerCols`,`footerCols`,`spans`,`keepMounted`,`bufferSize`,`ssrRowCount`,`ssrColCount`,`gap`,`ariaSort`,`onVerticalScroll`,`onHorizontalScroll`,`onScrollEnd`,`onResize`,`style`),p=i(()=>ce(e.rows,e.rowHeight,d)),v=i(()=>ce(e.cols,e.colWidth,d)),x=n(()=>p.$getSizes(e.rows,e.rowHeight)),w=n(()=>v.$getSizes(e.cols,e.colWidth)),T=n(()=>oe(e.spans)),D=te(p,s),O=te(v,u),k=ae(D,O,p,v),re=()=>D.$getStateVersion()+O.$getStateVersion(),[A,ie]=S(()=>{let t=e.headerRows,n=e.footerRows,r=e.headerCols,a=e.footerCols,o=R(e.rows),s=R(e.cols),c=x(),l=w();return i(()=>{p.$setPinned(t,n),v.$setPinned(r,a),D.$update(5,o),O.$update(5,s),ne(D,p,c),ne(O,v,l)}),re()},{ownedWrite:!0}),M=()=>ie(re()),N=!1,P=()=>{N&&!D.$isScrolling()&&!O.$isScrolling()&&(N=!1,e.onScrollEnd&&e.onScrollEnd())},F,I=()=>{F||(F=!0,ee(()=>{F=!1,e.onResize&&e.onResize()}))},L=D.$subscribe(t=>{t&1&&M(),t&4&&(N=!0,e.onVerticalScroll&&e.onVerticalScroll(D.$getScrollOffset())),t&8&&P(),t&2&&I()}),se=O.$subscribe(t=>{t&1&&M(),t&4&&(N=!0,e.onHorizontalScroll&&e.onHorizontalScroll(O.$getScrollOffset())),t&8&&P(),t&2&&I()}),le=n(()=>A()&&p.$getLength()),B=n(()=>A()&&v.$getLength()),V=n(()=>(A(),E(p,v,D.$getRange(e.bufferSize),O.$getRange(e.bufferSize),T(),e.sectionRows,e.keepMounted,e.ariaSort))),H=n(()=>V().$groups.map(e=>`$rows`in e?e.$key:e.$row)),U=n(()=>A()&&(D.$isScrolling()||O.$isScrolling())),G=n(()=>{let{$rowTemplate:e,$colTemplate:t}=V(),n=D.$getItemOffset(0),r=O.$getItemOffset(0);return{contain:`size style`,flex:`none`,display:`grid`,"grid-template-rows":e,"grid-template-columns":t,gap:d+`px`,"margin-top":n+`px`,"margin-inline-start":r+`px`,height:j(D)-n+`px`,"pointer-events":U()?`none`:void 0}}),K=i(()=>e.ref);K&&(K({get verticalScrollOffset(){return D.$getScrollOffset()},get horizontalScrollOffset(){return O.$getScrollOffset()},get scrollHeight(){return j(D)},get scrollWidth(){return j(O)},get viewportHeight(){return D.$getViewportSize()},get viewportWidth(){return O.$getViewportSize()},findRowIndex:p.$findIndex,findColIndex:v.$findIndex,getRowOffset:D.$getItemOffset,getColOffset:O.$getItemOffset,getRowSize:p.$getItemSize,getColSize:v.$getItemSize,scrollToIndex:t=>k.$scroll(t,e.sectionRows),scrollTo:({vertical:e,horizontal:t})=>k.$scroll({rowOffset:e,colOffset:t}),scrollBy:({vertical:e,horizontal:t})=>k.$scroll({rowOffset:e==null?e:e+D.$getScrollOffset(),colOffset:t==null?t:t+O.$getScrollOffset()})}),h(()=>K())),a(()=>(k.$observe(r),()=>{L(),se(),k.$dispose()})),o(A,k.$effect);var q=ue(),J=q.firstChild;b(q,[{role:`table`,get"aria-rowcount"(){return le()},get"aria-colcount"(){return B()}},f,{get style(){return{overflow:`auto`,contain:`strict`,width:`100%`,height:`100%`,...e.style}}}],!0);var Y=r;return typeof Y==`function`||Array.isArray(Y)?g(()=>Y,J):r=J,y(J,c(C,{get each(){return H()},children:(t,n)=>t<0?c(de,{get _state(){return V().$groups[n()]},get _children(){return e.children},get _rows(){return e.rows},get _cols(){return e.cols},get _resizer(){return k.$observeCell}}):c(W,{get _state(){return V().$groups[n()]},get _children(){return e.children},get _row(){return z(e.rows,t)},get _cols(){return e.cols},get _resizer(){return k.$observeCell}})})),m(()=>l(G()),(e,t)=>{_(J,e,t)}),q}})))()}var q,J,Y,fe,X,Z,Q,$,pe;function me(){return(me=e((()=>{s(),r(),se(),K(),q=p(`<div style="padding:4px;border-right:solid 1px gray;border-bottom:solid 1px gray"> / <!>`),J=p(`<div style="padding:4px;border-right:solid 1px black;border-bottom:solid 1px black;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">`),Y=p(`<div style=height:100vh;display:flex;flex-direction:column><div><label>col<input type=number></label><label>row<input type=number></label><button>scroll to index</button><button>randomize</button></div><div><label>x<input type=number></label><label>y<input type=number></label><button>scroll to offset</button><button>scroll by offset`),fe={component:G},X={render:()=>c(G,{rows:1e3,rowHeight:40,cols:500,colWidth:100,style:{height:`100vh`,"box-sizing":`border-box`,border:`solid 1px gray`,background:`white`},children:(e,t)=>(()=>{var n=q(),r=n.firstChild,i=r.nextSibling;return y(n,e,r),y(n,t,i),n})()})},Z={render:()=>{let e=1e3,t={header:1,footer:1},n={header:2,footer:1};return c(G,{rows:e,rowHeight:40,cols:500,colWidth:100,get headerRows(){return t.header},get footerRows(){return t.footer},get headerCols(){return n.header},get footerCols(){return n.footer},style:{height:`100vh`,"box-sizing":`border-box`,border:`solid 1px gray`,background:`white`},children:(r,i)=>{let a=r<t.header||r>=e-t.footer,o=i<n.header||i>=500-n.footer;var s=q(),c=s.firstChild,l=c.nextSibling;return d(s,`background`,a?`darkgray`:o?`lightgray`:void 0),d(s,`color`,a?`white`:void 0),y(s,r,c),y(s,i,l),s}})}},Q={render:()=>{let e=[{key:`id`,width:60},{key:`username`,width:200},{key:`email`,width:`auto`},{key:`company`,width:`auto`},{key:`domain`,width:200}],t=[null,...Array.from({length:1e3}).map((e,t)=>({id:t,username:L.person.fullName(),email:L.internet.email(),company:L.company.name(),domain:L.internet.domainName()}))];return c(G,{rows:t,rowHeight:30,cols:e,colWidth:`width`,headerRows:1,style:{height:`100vh`,"box-sizing":`border-box`,border:`solid 1px black`,background:`white`},children:(e,t)=>(()=>{var n=J();return d(n,`background`,e===null?`burlywood`:void 0),y(n,()=>e===null?t.key:e[t.key]),n})()})}},$={render:()=>{let e=1e3,[t,n]=S(567),[r,i]=S(567),[a,o]=S(1e3),[s,l]=S(1e3),u;var d=Y(),p=d.firstChild,h=p.firstChild,g=h.firstChild.nextSibling,_=h.nextSibling,v=_.firstChild.nextSibling,b=_.nextSibling,C=b.nextSibling,w=p.nextSibling.firstChild,T=w.firstChild.nextSibling,E=w.nextSibling,ee=E.firstChild.nextSibling,D=E.nextSibling,O=D.nextSibling;return g._$$input=e=>i(Number(e.currentTarget.value)),v._$$input=e=>n(Number(e.currentTarget.value)),b._$$click=()=>{u?.scrollToIndex({rowIndex:t(),colIndex:r()})},C._$$click=()=>{i(Math.floor(e*Math.random())),n(Math.floor(e*Math.random()))},T._$$input=e=>l(Number(e.currentTarget.value)),ee._$$input=e=>o(Number(e.currentTarget.value)),D._$$click=()=>{u?.scrollTo({vertical:a(),horizontal:s()})},O._$$click=()=>{u?.scrollBy({vertical:a(),horizontal:s()})},y(d,c(G,{ref(e){var t=u;typeof t==`function`||Array.isArray(t)?x(t,e):u=e},rows:e,rowHeight:80,cols:e,colWidth:160,style:{flex:1,"box-sizing":`border-box`,border:`solid 1px gray`,background:`white`},children:(e,t)=>(()=>{var n=q(),r=n.firstChild,i=r.nextSibling;return y(n,e,r),y(n,t,i),n})()}),null),m(()=>({e:r(),t:t(),a:s(),o:a(),i:f()}),({e,t,a:n,o:r,i},a)=>{e===a?.e&&i||(g.value=e??``),t===a?.t&&i||(v.value=t??``),n===a?.a&&i||(T.value=n??``),r===a?.o&&i||(ee.value=r??``)}),d}},v([`input`,`click`]),pe=[`Default`,`Pinned`,`Columns`,`ScrollTo`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <VGrid
      rows={1000}
      rowHeight={40}
      cols={500}
      colWidth={100}
      style={{
        height: "100vh",
        "box-sizing": "border-box",
        border: "solid 1px gray",
        background: "white",
      }}
    >
      {(rowIndex, colIndex) => (
        <div
          style={{
            padding: "4px",
            "border-right": "solid 1px gray",
            "border-bottom": "solid 1px gray",
          }}
        >
          {rowIndex} / {colIndex}
        </div>
      )}
    </VGrid>
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const ROWS = 1000;
    const COLS = 500;
    const PINNED_ROWS = { header: 1, footer: 1 };
    const PINNED_COLS = { header: 2, footer: 1 };
    return (
      <VGrid
        rows={ROWS}
        rowHeight={40}
        cols={COLS}
        colWidth={100}
        headerRows={PINNED_ROWS.header}
        footerRows={PINNED_ROWS.footer}
        headerCols={PINNED_COLS.header}
        footerCols={PINNED_COLS.footer}
        style={{
          height: "100vh",
          "box-sizing": "border-box",
          border: "solid 1px gray",
          background: "white",
        }}
      >
        {(rowIndex, colIndex) => {
          const isPinnedRow =
            rowIndex < PINNED_ROWS.header ||
            rowIndex >= ROWS - PINNED_ROWS.footer;
          const isPinnedCol =
            colIndex < PINNED_COLS.header ||
            colIndex >= COLS - PINNED_COLS.footer;
          return (
            <div
              style={{
                padding: "4px",
                "border-right": "solid 1px gray",
                "border-bottom": "solid 1px gray",
                background: isPinnedRow
                  ? "darkgray"
                  : isPinnedCol
                    ? "lightgray"
                    : undefined,
                color: isPinnedRow ? "white" : undefined,
              }}
            >
              {rowIndex} / {colIndex}
            </div>
          );
        }}
      </VGrid>
    );
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => {
    // fixed widths and content-fit (auto) widths can be mixed
    const columns = [
      { key: "id", width: 60 },
      { key: "username", width: 200 },
      { key: "email", width: "auto" },
      { key: "company", width: "auto" },
      { key: "domain", width: 200 },
    ] as const;
    const data = Array.from({ length: 1000 }).map((_, i) => ({
      id: i,
      username: faker.person.fullName(),
      email: faker.internet.email(),
      company: faker.company.name(),
      domain: faker.internet.domainName(),
    }));
    // the header row has no data
    const rows = [null, ...data];
    return (
      <VGrid
        rows={rows}
        rowHeight={30}
        cols={columns}
        colWidth="width"
        headerRows={1}
        style={{
          height: "100vh",
          "box-sizing": "border-box",
          border: "solid 1px black",
          background: "white",
        }}
      >
        {(row, column) => (
          <div
            style={{
              padding: "4px",
              "border-right": "solid 1px black",
              "border-bottom": "solid 1px black",
              overflow: "hidden",
              "text-overflow": "ellipsis",
              "white-space": "nowrap",
              background: row === null ? "burlywood" : undefined,
            }}
          >
            {row === null ? column.key : row[column.key]}
          </div>
        )}
      </VGrid>
    );
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => {
    const LENGTH = 1000;
    const [rowIndex, setRowIndex] = createSignal(567);
    const [colIndex, setColIndex] = createSignal(567);
    const [vertical, setVertical] = createSignal(1000);
    const [horizontal, setHorizontal] = createSignal(1000);
    let handle: VGridHandle | undefined;
    return (
      <div
        style={{ height: "100vh", display: "flex", "flex-direction": "column" }}
      >
        <div>
          <label>
            col
            <input
              type="number"
              value={colIndex()}
              onInput={(e) => setColIndex(Number(e.currentTarget.value))}
            />
          </label>
          <label>
            row
            <input
              type="number"
              value={rowIndex()}
              onInput={(e) => setRowIndex(Number(e.currentTarget.value))}
            />
          </label>
          <button
            onClick={() => {
              handle?.scrollToIndex({
                rowIndex: rowIndex(),
                colIndex: colIndex(),
              });
            }}
          >
            scroll to index
          </button>
          <button
            onClick={() => {
              setColIndex(Math.floor(LENGTH * Math.random()));
              setRowIndex(Math.floor(LENGTH * Math.random()));
            }}
          >
            randomize
          </button>
        </div>
        <div>
          <label>
            x
            <input
              type="number"
              value={horizontal()}
              onInput={(e) => setHorizontal(Number(e.currentTarget.value))}
            />
          </label>
          <label>
            y
            <input
              type="number"
              value={vertical()}
              onInput={(e) => setVertical(Number(e.currentTarget.value))}
            />
          </label>
          <button
            onClick={() => {
              handle?.scrollTo({
                vertical: vertical(),
                horizontal: horizontal(),
              });
            }}
          >
            scroll to offset
          </button>
          <button
            onClick={() => {
              handle?.scrollBy({
                vertical: vertical(),
                horizontal: horizontal(),
              });
            }}
          >
            scroll by offset
          </button>
        </div>
        <VGrid
          ref={handle}
          rows={LENGTH}
          rowHeight={80}
          cols={LENGTH}
          colWidth={160}
          style={{
            flex: 1,
            "box-sizing": "border-box",
            border: "solid 1px gray",
            background: "white",
          }}
        >
          {(rowIndex, colIndex) => (
            <div
              style={{
                padding: "4px",
                "border-right": "solid 1px gray",
                "border-bottom": "solid 1px gray",
              }}
            >
              {rowIndex} / {colIndex}
            </div>
          )}
        </VGrid>
      </div>
    );
  },
}`,...$.parameters?.docs?.source}}}})))()}me();export{Q as Columns,X as Default,Z as Pinned,$ as ScrollTo,pe as __namedExportsOrder,fe as default};