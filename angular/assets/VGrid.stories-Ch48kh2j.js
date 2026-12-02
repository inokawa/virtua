import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,E as n,G as r,H as i,I as a,K as o,P as s,S as c,T as l,_ as u,d,f,g as p,h as m,i as h,j as g,k as _,l as ee,o as te,p as ne,u as v,v as y,w as b,x,y as S,z as C}from"./angular-platform-GJxTgRsG.js";import{_ as w,a as re,b as ie,c as T,d as E,f as D,g as ae,h as oe,i as O,l as se,m as k,n as ce,o as le,p as ue,s as de,u as A,v as j,x as fe,y as pe}from"./driver-Btsw0pho.js";import{n as M,t as me}from"./en-CCKKwEQ6.js";var getAxisLength,getAxisItem,createGridLayout;function init_grid(){return(init_grid=e((()=>{A(),w(),getAxisLength=e=>typeof e==`number`?e:e.length,getAxisItem=(e,t)=>typeof e==`number`?t:e[t],createGridLayout=(e,t,n=0)=>{let r=getAxisLength(e),i=typeof t==`number`,a=t===`auto`,o=(i?t:40)+n,s=0,c=a,l=0,u=0,d=null,f=[],p=[0],m=[],isMeasurable=e=>a||!!m[e],buildOffsets=e=>{let t=f.length+1;for(let n=e;n<t;n++){let e=f[n-1];e===-1&&(e=o);for(let t=1;t<(n&-n);t<<=1)e+=p[n-t];p[n]=e}p.length=t},materialize=()=>{f.length||(T(f,r),buildOffsets(1))},getSize=e=>{let t=f[e];return t===-1?o:t},getOffset=e=>{if(!r)return 0;if(!f.length)return e*o;let t=0;for(;e>0;e-=e&-e)t+=p[e];return t},find=e=>f.length?se(getOffset,r,e):o?oe(ae(e/o),0,r-1):0,getPinnedStart=()=>ie(l,r),getTrailStart=()=>j(r-u,getPinnedStart()),getItemSize=e=>(f.length?getSize(e):o)-n;return{$getRange:(e,t)=>{let i=getOffset(getPinnedStart()),a=getOffset(r)-getOffset(getTrailStart()),o=e+(i?i-n:0);return[find(o),find(j(o,t-(a?a-n:0)))]},$findIndex:find,$getItemOffset:getOffset,$getItemSize:getItemSize,$setItemSizes:(e,t)=>{for(let[t,r]of e)if(isMeasurable(t)){materialize();let e=r+n-getSize(t);s+=f[t]===-1?r:r-getItemSize(t),f[t]=r+n;for(let n=t+1;n<p.length;n+=n&-n)p[n]+=e}if(c&&t&&s>t){let e=fe(f.filter(e=>e!==-1&&e)),t=e.length,n=t/2|0;o=t%2==0?(e[n-1]+e[n])/2:e[n],buildOffsets(1),c=!1}},$isSizeEqual:(e,t=-1)=>{let r=f.length?f[e]:-1;return t===-1?isMeasurable(e)&&r===-1:r===t+n},$getTotalSize:()=>r?getOffset(r)-n:0,$getLength:()=>r,$setLength:e=>{let t=e-r;r=e,f.length&&(t>=0?T(f,t):f.splice(t),buildOffsets(p.length))},$isEstimating:()=>c,$isMeasurable:isMeasurable,$setPinned:(e=0,t=0)=>{l=e,u=t},$getPinnedStart:getPinnedStart,$getTrailStart:getTrailStart,$getSizes:(e,t)=>typeof t==`number`?i?t:null:i||a||t===`auto`?null:e.map(e=>e==null?null:e[t]),$relayout:e=>{if(e==null)return!1;if(typeof e==`number`){let t=e+n;return t!==o&&(o=t,!0)}if(e===d&&r===m.length)return!1;d=e,m.length=r,materialize();let t=!1;for(let i=0;i<r;i++){let r=e[i],a=typeof r!=`number`;if(!a||!m[i]){m[i]=a;let e=a?-1:r+n;f[i]!==e&&(f[i]=e,t=!0)}}return t&&buildOffsets(1),t}}}})))()}var __esDecorate$4,__runInitializers$4,N,P,F,I;function init_VGrid(){return(init_VGrid=e((()=>{m(),h(),ue(),w(),O(),init_grid(),de(),__esDecorate$4=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$4=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},N=(()=>{let e=[l({selector:`div[virtuaGridCell]`,host:{"[style]":`state().$style`,"[attr.role]":`state().$role`,"[attr.aria-colindex]":`state().$col + 1`,"[attr.aria-rowspan]":`state().$rowSpan`,"[attr.aria-colspan]":`state().$colSpan`,"[attr.aria-sort]":`state().$sort`}})],t,i=[],a;var GridCell=class{static{a=this}static{let n=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$4(null,t={value:a},e,{kind:`class`,name:a.name,metadata:n},null,i),GridCell=a=t.value,n&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:n})}state=p.required();resizer=p.required();constructor(){let e=r(n).nativeElement,t=S(()=>this.state().$measureRow),i=S(()=>this.state().$measureCol),a;f({read:()=>{let n=t(),r=i();a&&a(),a=x(this.resizer)(e,n,r)}}),r(C).onDestroy(()=>{a&&a()})}static ctorParameters=()=>[];static propDecorators={state:[{type:_,args:[{isSignal:!0,alias:`state`,required:!0}]}],resizer:[{type:_,args:[{isSignal:!0,alias:`resizer`,required:!0}]}]};static{__runInitializers$4(a,i)}};return a})(),P=(()=>{let e=[b({selector:`div[virtuaGridRow]`,changeDetection:t.OnPush,imports:[N,te],host:{role:`row`,"[attr.aria-rowindex]":`state().$row + 1`,"[style]":`state().$style`},template:`
    @for (cell of state().$cells; track cell.$col) {
      <div virtuaGridCell [state]="cell" [resizer]="resizer()">
        <ng-container
          [ngTemplateOutlet]="template()"
          [ngTemplateOutletContext]="{
            $implicit: row(),
            row: row(),
            col: colItem(cell.$col),
            cell: { rowIndex: state().$row, colIndex: cell.$col },
          }"
        />
      </div>
    }
  `})],n,r=[],i;var GridRow=class{static{i=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$4(null,n={value:i},e,{kind:`class`,name:i.name,metadata:t},null,r),GridRow=i=n.value,t&&Object.defineProperty(i,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}state=p.required();template=p.required();row=p.required();cols=p.required();resizer=p.required();colItem(e){return getAxisItem(this.cols(),e)}static propDecorators={state:[{type:_,args:[{isSignal:!0,alias:`state`,required:!0}]}],template:[{type:_,args:[{isSignal:!0,alias:`template`,required:!0}]}],row:[{type:_,args:[{isSignal:!0,alias:`row`,required:!0}]}],cols:[{type:_,args:[{isSignal:!0,alias:`cols`,required:!0}]}],resizer:[{type:_,args:[{isSignal:!0,alias:`resizer`,required:!0}]}]};static{__runInitializers$4(i,r)}};return i})(),F=(()=>{let e=[b({selector:`div[virtuaGridRowGroup]`,changeDetection:t.OnPush,imports:[P],host:{role:`rowgroup`,"[style]":`state().$style`},template:`
    @for (row of state().$rows; track row.$row) {
      <div
        virtuaGridRow
        [state]="row"
        [template]="template()"
        [row]="rowItem(row.$row)"
        [cols]="cols()"
        [resizer]="resizer()"
      ></div>
    }
  `})],n,r=[],i;var GridRowGroup=class{static{i=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$4(null,n={value:i},e,{kind:`class`,name:i.name,metadata:t},null,r),GridRowGroup=i=n.value,t&&Object.defineProperty(i,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}state=p.required();template=p.required();rows=p.required();cols=p.required();resizer=p.required();rowItem(e){return getAxisItem(this.rows(),e)}static propDecorators={state:[{type:_,args:[{isSignal:!0,alias:`state`,required:!0}]}],template:[{type:_,args:[{isSignal:!0,alias:`template`,required:!0}]}],rows:[{type:_,args:[{isSignal:!0,alias:`rows`,required:!0}]}],cols:[{type:_,args:[{isSignal:!0,alias:`cols`,required:!0}]}],resizer:[{type:_,args:[{isSignal:!0,alias:`resizer`,required:!0}]}]};static{__runInitializers$4(i,r)}};return i})(),I=(()=>{let e=[b({selector:`virtua-vgrid`,changeDetection:t.OnPush,imports:[F,P],host:{role:`table`,"[attr.aria-rowcount]":`ariaRowCount ?? rowCount()`,"[attr.aria-colcount]":`ariaColCount ?? colCount()`},template:`
    <div #container [style]="containerStyle()">
      @for (
        state of plan().$groups;
        track "$rows" in state ? state.$key : state.$row
      ) {
        @if ("$rows" in state) {
          <div
            virtuaGridRowGroup
            [state]="state"
            [template]="template()"
            [rows]="rows()"
            [cols]="cols()"
            [resizer]="driver.$observeCell"
          ></div>
        } @else {
          <div
            virtuaGridRow
            [state]="state"
            [template]="template()"
            [row]="rowItem(state.$row)"
            [cols]="cols()"
            [resizer]="driver.$observeCell"
          ></div>
        }
      }
    </div>
  `})],l,m=[],h;var VGrid=class{static{h=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$4(null,l={value:h},e,{kind:`class`,name:h.name,metadata:t},null,m),VGrid=h=l.value,t&&Object.defineProperty(h,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}rows=p.required();cols=p.required();rowHeight=p.required();colWidth=p.required();headerRows=p();sectionRows=p();footerRows=p();headerCols=p();footerCols=p();spans=p();keepMounted=p();bufferSize=p();ssrRowCount=p();ssrColCount=p();gap=p(0);ariaSort=p();verticalScrolled=u();horizontalScrolled=u();scrollEnded=u();resized=u();template=ne.required(s);container=y.required(`container`);_rowStore;_unsubscribeRow;_colStore;_unsubscribeCol;_rowLayout;_colLayout;driver;_element=r(n).nativeElement;_appRef=r(c);_stateVersion=o(void 0);ariaRowCount=r(new v(`aria-rowcount`),{optional:!0});ariaColCount=r(new v(`aria-colcount`),{optional:!0});rowCount=S(()=>this._stateVersion()&&this._rowLayout.$getLength());colCount=S(()=>this._stateVersion()&&this._colLayout.$getLength());_rowSizes=S(()=>this._rowLayout.$getSizes(this.rows(),this.rowHeight()));_colSizes=S(()=>this._colLayout.$getSizes(this.cols(),this.colWidth()));_spanIndex=S(()=>le(this.spans()));plan=S(()=>(this._stateVersion(),re(this._rowLayout,this._colLayout,this._rowStore.$getRange(this.bufferSize()),this._colStore.$getRange(this.bufferSize()),this._spanIndex(),this.sectionRows(),this.keepMounted(),this.ariaSort())));rowItem(e){return getAxisItem(this.rows(),e)}containerStyle=S(()=>{this._stateVersion();let{$rowTemplate:e,$colTemplate:t}=this.plan(),n=this._rowStore.$getItemOffset(0),r=this._colStore.$getItemOffset(0);return{contain:`size style`,flex:`none`,display:`grid`,"grid-template-rows":e,"grid-template-columns":t,gap:this.gap()+`px`,"margin-top":n+`px`,"margin-inline-start":r+`px`,height:D(this._rowStore)-n+`px`,"pointer-events":this._rowStore.$isScrolling()||this._colStore.$isScrolling()?`none`:void 0}});constructor(){i(()=>{let e=this.rows(),t=this.cols(),n=this.headerRows(),r=this.footerRows(),i=this.headerCols(),a=this.footerCols();if(!this._rowStore)return;let o=this._rowSizes(),s=this._colSizes();x(()=>{this._rowLayout.$setPinned(n,r),this._colLayout.$setPinned(i,a);let c=getAxisLength(e),l=getAxisLength(t);this._rowStore.$update(5,c),this._colStore.$update(5,l),k(this._rowStore,this._rowLayout,o),k(this._colStore,this._colLayout,s)})}),a({read:()=>{this.driver.$observe(this.container().nativeElement)}}),f({read:()=>{this._stateVersion(),this.driver.$effect()}}),r(C).onDestroy(()=>{this._unsubscribeRow?.(),this._unsubscribeCol?.(),this.driver?.$dispose()})}ngOnInit(){let e=this._element;e.setAttribute(`style`,`display:block;overflow:auto;contain:strict;width:100%;height:100%;`+(e.getAttribute(`style`)||``));let t=this.gap(),n=this._rowLayout=createGridLayout(this.rows(),this.rowHeight(),t),r=this._colLayout=createGridLayout(this.cols(),this.colWidth(),t),i=this._rowStore=E(n,this.ssrRowCount()),a=this._colStore=E(r,this.ssrColCount());this.driver=ce(i,a,n,r);let rerender=e=>{this._stateVersion.set(i.$getStateVersion()+a.$getStateVersion()),e&&this._appRef.tick()},o=!1,notifyScrollEnd=()=>{o&&!i.$isScrolling()&&!a.$isScrolling()&&(o=!1,this.scrollEnded.emit())},s,notifyResize=()=>{s||(s=!0,pe(()=>{s=!1,this.resized.emit()}))};this._unsubscribeRow=i.$subscribe((e,t)=>{e&1&&rerender(t),e&4&&(o=!0,this.verticalScrolled.emit(i.$getScrollOffset())),e&8&&notifyScrollEnd(),e&2&&notifyResize()}),this._unsubscribeCol=a.$subscribe((e,t)=>{e&1&&rerender(t),e&4&&(o=!0,this.horizontalScrolled.emit(a.$getScrollOffset())),e&8&&notifyScrollEnd(),e&2&&notifyResize()}),rerender()}get verticalScrollOffset(){return this._rowStore.$getScrollOffset()}get horizontalScrollOffset(){return this._colStore.$getScrollOffset()}get scrollHeight(){return D(this._rowStore)}get scrollWidth(){return D(this._colStore)}get viewportHeight(){return this._rowStore.$getViewportSize()}get viewportWidth(){return this._colStore.$getViewportSize()}findRowIndex(e){return this._rowLayout.$findIndex(e)}findColIndex(e){return this._colLayout.$findIndex(e)}getRowOffset(e){return this._rowStore.$getItemOffset(e)}getColOffset(e){return this._colStore.$getItemOffset(e)}getRowSize(e){return this._rowLayout.$getItemSize(e)}getColSize(e){return this._colLayout.$getItemSize(e)}scrollToIndex(e){this.driver.$scroll(e,this.sectionRows())}scrollTo({vertical:e,horizontal:t}){this.driver.$scroll({rowOffset:e,colOffset:t})}scrollBy({vertical:e,horizontal:t}){this.driver.$scroll({rowOffset:e==null?e:e+this._rowStore.$getScrollOffset(),colOffset:t==null?t:t+this._colStore.$getScrollOffset()})}static ctorParameters=()=>[];static propDecorators={rows:[{type:_,args:[{isSignal:!0,alias:`rows`,required:!0}]}],cols:[{type:_,args:[{isSignal:!0,alias:`cols`,required:!0}]}],rowHeight:[{type:_,args:[{isSignal:!0,alias:`rowHeight`,required:!0}]}],colWidth:[{type:_,args:[{isSignal:!0,alias:`colWidth`,required:!0}]}],headerRows:[{type:_,args:[{isSignal:!0,alias:`headerRows`,required:!1}]}],sectionRows:[{type:_,args:[{isSignal:!0,alias:`sectionRows`,required:!1}]}],footerRows:[{type:_,args:[{isSignal:!0,alias:`footerRows`,required:!1}]}],headerCols:[{type:_,args:[{isSignal:!0,alias:`headerCols`,required:!1}]}],footerCols:[{type:_,args:[{isSignal:!0,alias:`footerCols`,required:!1}]}],spans:[{type:_,args:[{isSignal:!0,alias:`spans`,required:!1}]}],keepMounted:[{type:_,args:[{isSignal:!0,alias:`keepMounted`,required:!1}]}],bufferSize:[{type:_,args:[{isSignal:!0,alias:`bufferSize`,required:!1}]}],ssrRowCount:[{type:_,args:[{isSignal:!0,alias:`ssrRowCount`,required:!1}]}],ssrColCount:[{type:_,args:[{isSignal:!0,alias:`ssrColCount`,required:!1}]}],gap:[{type:_,args:[{isSignal:!0,alias:`gap`,required:!1}]}],ariaSort:[{type:_,args:[{isSignal:!0,alias:`ariaSort`,required:!1}]}],verticalScrolled:[{type:g,args:[`verticalScrolled`]}],horizontalScrolled:[{type:g,args:[`horizontalScrolled`]}],scrollEnded:[{type:g,args:[`scrollEnded`]}],resized:[{type:g,args:[`resized`]}],template:[{type:ee,args:[s,{isSignal:!0}]}],container:[{type:d,args:[`container`,{isSignal:!0}]}]};static{__runInitializers$4(h,m)}};return h})()})))()}var __esDecorate$3,__runInitializers$3,L;function init_VGridDefault(){return(init_VGridDefault=e((()=>{m(),init_VGrid(),__esDecorate$3=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$3=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},L=(()=>{let e=[b({selector:`story-vgrid-default`,imports:[I],template:`
    <virtua-vgrid
      [rows]="1000"
      [rowHeight]="40"
      [cols]="500"
      [colWidth]="100"
      style="height: 100vh; box-sizing: border-box; border: solid 1px gray; background: white;"
    >
      <ng-template let-rowIndex="row" let-colIndex="col">
        <div
          style="padding: 4px; border-right: solid 1px gray; border-bottom: solid 1px gray;"
        >
          {{ rowIndex }} / {{ colIndex }}
        </div>
      </ng-template>
    </virtua-vgrid>
  `})],t,n=[],r;var VGridDefaultDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$3(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VGridDefaultDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$3(r,n)}};return r})()})))()}var __esDecorate$2,__runInitializers$2,R,z,B,V,H;function init_VGridPinned(){return(init_VGridPinned=e((()=>{m(),init_VGrid(),__esDecorate$2=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$2=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},R=1e3,z=500,B={header:1,footer:1},V={header:2,footer:1},H=(()=>{let e=[b({selector:`story-vgrid-pinned`,imports:[I],template:`
    <virtua-vgrid
      [rows]="rows"
      [rowHeight]="40"
      [cols]="cols"
      [colWidth]="100"
      [headerRows]="pinnedRows.header"
      [footerRows]="pinnedRows.footer"
      [headerCols]="pinnedCols.header"
      [footerCols]="pinnedCols.footer"
      style="height: 100vh; box-sizing: border-box; border: solid 1px gray; background: white;"
    >
      <ng-template let-rowIndex="row" let-colIndex="col">
        <div
          style="padding: 4px; border-right: solid 1px gray; border-bottom: solid 1px gray;"
          [style.background]="
            isPinnedRow(rowIndex)
              ? 'darkgray'
              : isPinnedCol(colIndex)
                ? 'lightgray'
                : null
          "
          [style.color]="isPinnedRow(rowIndex) ? 'white' : null"
        >
          {{ rowIndex }} / {{ colIndex }}
        </div>
      </ng-template>
    </virtua-vgrid>
  `})],t,n=[],r;var VGridPinnedDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$2(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VGridPinnedDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$2(r,n)}rows=R;cols=z;pinnedRows=B;pinnedCols=V;isPinnedRow(e){return e<B.header||e>=R-B.footer}isPinnedCol(e){return e<V.header||e>=z-V.footer}};return r})()})))()}var __esDecorate$1,__runInitializers$1,U,W,G;function init_VGridColumns(){return(init_VGridColumns=e((()=>{m(),me(),init_VGrid(),__esDecorate$1=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$1=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},U=[{key:`id`,width:60},{key:`username`,width:200},{key:`email`,width:`auto`},{key:`company`,width:`auto`},{key:`domain`,width:200}],W=Array.from({length:1e3}).map((e,t)=>({id:t,username:M.person.fullName(),email:M.internet.email(),company:M.company.name(),domain:M.internet.domainName()})),G=(()=>{let e=[b({selector:`story-vgrid-columns`,imports:[I],template:`
    <virtua-vgrid
      [rows]="rows"
      [rowHeight]="30"
      [cols]="columns"
      colWidth="width"
      [headerRows]="1"
      style="height: 100vh; box-sizing: border-box; border: solid 1px black; background: white;"
    >
      <ng-template let-row="row" let-col="col">
        <div
          style="padding: 4px; border-right: solid 1px black; border-bottom: solid 1px black; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
          [style.background]="row === null ? 'burlywood' : null"
        >
          {{ row === null ? col.key : row[col.key] }}
        </div>
      </ng-template>
    </virtua-vgrid>
  `})],t,n=[],r;var VGridColumnsDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$1(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VGridColumnsDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$1(r,n)}columns=U;rows=[null,...W]};return r})()})))()}var __esDecorate,__runInitializers,K,q;function init_VGridScrollTo(){return(init_VGridScrollTo=e((()=>{m(),init_VGrid(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},K=1e3,q=(()=>{let e=[b({selector:`story-vgrid-scroll-to`,imports:[I],template:`
    <div style="height: 100vh; display: flex; flex-direction: column;">
      <div>
        <label>
          col
          <input
            type="number"
            [value]="colIndex()"
            (input)="colIndex.set(toNumber($event))"
          />
        </label>
        <label>
          row
          <input
            type="number"
            [value]="rowIndex()"
            (input)="rowIndex.set(toNumber($event))"
          />
        </label>
        <button
          (click)="
            grid().scrollToIndex({
              rowIndex: rowIndex(),
              colIndex: colIndex(),
            })
          "
        >
          scroll to index
        </button>
        <button (click)="randomize()">randomize</button>
      </div>
      <div>
        <label>
          x
          <input
            type="number"
            [value]="horizontal()"
            (input)="horizontal.set(toNumber($event))"
          />
        </label>
        <label>
          y
          <input
            type="number"
            [value]="vertical()"
            (input)="vertical.set(toNumber($event))"
          />
        </label>
        <button
          (click)="
            grid().scrollTo({ vertical: vertical(), horizontal: horizontal() })
          "
        >
          scroll to offset
        </button>
        <button
          (click)="
            grid().scrollBy({ vertical: vertical(), horizontal: horizontal() })
          "
        >
          scroll by offset
        </button>
      </div>
      <virtua-vgrid
        [rows]="length"
        [rowHeight]="80"
        [cols]="length"
        [colWidth]="160"
        style="flex: 1; box-sizing: border-box; border: solid 1px gray; background: white;"
      >
        <ng-template let-rowIndex="row" let-colIndex="col">
          <div
            style="padding: 4px; border-right: solid 1px gray; border-bottom: solid 1px gray;"
          >
            {{ rowIndex }} / {{ colIndex }}
          </div>
        </ng-template>
      </virtua-vgrid>
    </div>
  `})],t,n=[],r;var VGridScrollToDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VGridScrollToDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})}grid=y.required(I);length=K;rowIndex=o(567);colIndex=o(567);vertical=o(1e3);horizontal=o(1e3);toNumber(e){return Number(e.currentTarget.value)}randomize(){this.colIndex.set(Math.floor(K*Math.random())),this.rowIndex.set(Math.floor(K*Math.random()))}static propDecorators={grid:[{type:d,args:[I,{isSignal:!0}]}]};static{__runInitializers(r,n)}};return r})()})))()}var J,Y,X,Z,Q,$;function init_VGrid_stories(){return(init_VGrid_stories=e((()=>{init_VGrid(),init_VGridDefault(),init_VGridPinned(),init_VGridColumns(),init_VGridScrollTo(),J={component:I},Y={render:()=>({template:`<story-vgrid-default></story-vgrid-default>`,moduleMetadata:{imports:[L]}})},X={render:()=>({template:`<story-vgrid-pinned></story-vgrid-pinned>`,moduleMetadata:{imports:[H]}})},Z={render:()=>({template:`<story-vgrid-columns></story-vgrid-columns>`,moduleMetadata:{imports:[G]}})},Q={render:()=>({template:`<story-vgrid-scroll-to></story-vgrid-scroll-to>`,moduleMetadata:{imports:[q]}})},$=[`Default`,`Pinned`,`Columns`,`ScrollTo`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vgrid-default></story-vgrid-default>\`,
    moduleMetadata: { imports: [VGridDefaultDemo] },
  }),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vgrid-pinned></story-vgrid-pinned>\`,
    moduleMetadata: { imports: [VGridPinnedDemo] },
  }),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vgrid-columns></story-vgrid-columns>\`,
    moduleMetadata: { imports: [VGridColumnsDemo] },
  }),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vgrid-scroll-to></story-vgrid-scroll-to>\`,
    moduleMetadata: { imports: [VGridScrollToDemo] },
  }),
}`,...Q.parameters?.docs?.source}}}})))()}init_VGrid_stories();export{Z as Columns,Y as Default,X as Pinned,Q as ScrollTo,$ as __namedExportsOrder,J as default};