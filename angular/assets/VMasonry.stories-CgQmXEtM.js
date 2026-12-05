import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,E as n,G as r,H as i,I as a,K as o,P as s,S as c,_ as l,d as u,f as d,g as f,h as p,i as m,j as h,k as g,l as _,o as v,p as y,v as b,w as x,x as S,y as C,z as w}from"./angular-platform-CgV9LHfN.js";import{_ as T,d as E,f as ee,i as te,m as ne,p as D,t as O,x as k}from"./driver-Bg3XfwQ4.js";import{i as A,n as j,r as M,t as N}from"./MasonryItem-CLmJFG6t.js";import{n as P,r as F}from"./utils-cq_MvwWC.js";var __esDecorate$3,__runInitializers$3,toCrossValue,I;function init_VMasonry(){return(init_VMasonry=e((()=>{p(),m(),D(),te(),A(),T(),F(),j(),__esDecorate$3=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$3=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},toCrossValue=(e,t)=>t?`calc(${e*100}% + ${t}px)`:e*100+`%`,I=(()=>{let e=[x({selector:`virtua-vmasonry`,changeDetection:t.OnPush,imports:[N,v],template:`
    <div #container [style]="containerStyle()">
      @for (item of items(); track item.key) {
        <div
          virtuaMasonryItem
          [index]="item.index"
          [offset]="item.offset"
          [crossOffset]="item.crossOffset"
          [crossSize]="item.crossSize"
          [hide]="item.hide"
          [resizer]="driver.$observeItem"
        >
          <ng-container
            [ngTemplateOutlet]="template()"
            [ngTemplateOutletContext]="{
              $implicit: item.data,
              index: item.index,
            }"
          />
        </div>
      }
    </div>
  `})],p,m=[],T;var VMasonry=class{static{T=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$3(null,p={value:T},e,{kind:`class`,name:T.name,metadata:t},null,m),VMasonry=T=p.value,t&&Object.defineProperty(T,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}data=f.required();getKey=f(P);lanes=f.required();gap=f();itemSize=f();bufferSize=f();keepMounted=f();cacheProp=f(void 0,{alias:`cache`});ssrCount=f();scrolled=l();scrollEnded=l();resized=l();template=y.required(s);container=b.required(`container`);_store;_unsubscribe;_layout;driver;_element=r(n).nativeElement;_appRef=r(c);_stateVersion=o(void 0);_indexes=C(()=>{this._stateVersion();let e=this.data().length,[t,n]=this._store.$getRange(this.bufferSize()),r=this.keepMounted(),i=[];if(r){let a=new Set(r);for(let e=t;e<=n;e++)a.add(e);for(let t of k([...a]))t>=0&&t<e&&i.push(t)}else for(let e=t;e<=n;e++)i.push(e);return i});items=C(()=>{this._stateVersion();let e=this._store,t=this._layout,n=this.data(),r=this.getKey(),i=t.$getGap(),a=t.$getLanes(),o=toCrossValue(1/a,i/a-i),s=[];for(let c of this._indexes()){let l=n[c],u=t.$getItemLane(c);s.push({key:r(l,c),index:c,data:l,offset:e.$getItemOffset(c),crossOffset:toCrossValue(u/a,u*i/a),crossSize:o,hide:t.$isSizeEqual(c)})}return s});containerStyle=C(()=>(this._stateVersion(),{contain:`size style`,flex:`none`,position:`relative`,width:`100%`,height:this._store.$getTotalSize()+`px`,"pointer-events":this._store.$isScrolling()?`none`:void 0}));constructor(){i(()=>{let e=this.data();this._store&&S(()=>{this._store.$update(5,e.length)})}),i(()=>{let e=this.lanes(),t=this.gap();this._store&&S(()=>{ne(this._store,this._layout,e,t)})}),a({read:()=>{this.driver.$observe(this.container().nativeElement)}}),d({read:()=>{this._stateVersion(),this.driver.$effect()}}),r(w).onDestroy(()=>{this._unsubscribe?.(),this.driver?.$dispose()})}ngOnInit(){let e=this._element;e.setAttribute(`style`,`display:block;overflow-y:auto;contain:strict;width:100%;height:100%;`+(e.getAttribute(`style`)||``));let t=this._layout=M(this.data().length,this.lanes(),this.gap(),this.itemSize(),this.cacheProp()),n=this._store=E(t,this.ssrCount());this.driver=O(n,t,!1),this._unsubscribe=n.$subscribe((e,t)=>{e&1&&(this._stateVersion.set(n.$getStateVersion()),t&&this._appRef.tick()),e&4&&this.scrolled.emit(n.$getScrollOffset()),e&8&&this.scrollEnded.emit(),e&2&&this.resized.emit()}),this._stateVersion.set(n.$getStateVersion())}get cache(){return this._layout.$snapshot()}get scrollOffset(){return this._store.$getScrollOffset()}get scrollSize(){return ee(this._store)}get viewportSize(){return this._store.$getViewportSize()}getItemOffset(e){return this._store.$getItemOffset(e)}getItemSize(e){return this._layout.$getItemSize(e)}scrollToIndex(e,t){this.driver.$scroll(e,t)}scrollTo(e){this.driver.$scroll(void 0,{offset:e})}scrollBy(e){this.driver.$scroll(void 0,{offset:e+this._store.$getScrollOffset()})}static ctorParameters=()=>[];static propDecorators={data:[{type:g,args:[{isSignal:!0,alias:`data`,required:!0}]}],getKey:[{type:g,args:[{isSignal:!0,alias:`getKey`,required:!1}]}],lanes:[{type:g,args:[{isSignal:!0,alias:`lanes`,required:!0}]}],gap:[{type:g,args:[{isSignal:!0,alias:`gap`,required:!1}]}],itemSize:[{type:g,args:[{isSignal:!0,alias:`itemSize`,required:!1}]}],bufferSize:[{type:g,args:[{isSignal:!0,alias:`bufferSize`,required:!1}]}],keepMounted:[{type:g,args:[{isSignal:!0,alias:`keepMounted`,required:!1}]}],cacheProp:[{type:g,args:[{isSignal:!0,alias:`cache`,required:!1}]}],ssrCount:[{type:g,args:[{isSignal:!0,alias:`ssrCount`,required:!1}]}],scrolled:[{type:h,args:[`scrolled`]}],scrollEnded:[{type:h,args:[`scrollEnded`]}],resized:[{type:h,args:[`resized`]}],template:[{type:_,args:[s,{isSignal:!0}]}],container:[{type:u,args:[`container`,{isSignal:!0}]}]};static{__runInitializers$3(T,m)}};return T})()})))()}var __esDecorate$2,__runInitializers$2,L,R,z;function init_VMasonryDefault(){return(init_VMasonryDefault=e((()=>{p(),init_VMasonry(),__esDecorate$2=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$2=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},L=[80,180,120,220,160,100,240],R=[`#145ec1`,`#b52f48`,`#067d51`,`#733ea4`,`#a96506`,`#057176`,`#413c9b`],z=(()=>{let e=[x({selector:`story-vmasonry-default`,imports:[I],template:`
    <virtua-vmasonry [lanes]="3" [data]="data" style="height: 100vh;">
      <ng-template let-item>
        <div [style]="itemStyle(item)">{{ item }}</div>
      </ng-template>
    </virtua-vmasonry>
  `})],t,n=[],r;var VMasonryDefaultDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$2(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VMasonryDefaultDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$2(r,n)}data=Array.from({length:1e3},(e,t)=>t);itemStyle(e){let t=e*0x9e3779b1%7;return`height: ${L[t]}px; border: solid 1px #ccc; padding: 4px; background: ${R[e%R.length]}; color: white; text-shadow: 0 0 2px rgba(0, 0, 0, 0.6);`}};return r})()})))()}var __esDecorate$1,__runInitializers$1,B,V,H,getLanesByMediaQuery,U;function init_VMasonryResponsive(){return(init_VMasonryResponsive=e((()=>{p(),init_VMasonry(),__esDecorate$1=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$1=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},B=[`#145ec1`,`#b52f48`,`#067d51`,`#733ea4`,`#a96506`,`#057176`,`#413c9b`],V=[`1 / 1`,`3 / 4`,`4 / 3`,`2 / 3`,`3 / 2`],H=[[`(min-width: 1536px)`,6],[`(min-width: 1280px)`,5],[`(min-width: 1024px)`,4],[`(min-width: 768px)`,3]],getLanesByMediaQuery=()=>H.find(([e])=>window.matchMedia(e).matches)?.[1]??2,U=(()=>{let e=[x({selector:`story-vmasonry-responsive`,imports:[I],template:`
    <virtua-vmasonry
      [lanes]="lanes()"
      [gap]="8"
      [data]="data"
      style="height: 100vh;"
    >
      <ng-template let-item>
        <div [style]="itemStyle(item)">{{ item }}</div>
      </ng-template>
    </virtua-vmasonry>
  `})],t,n=[],i;var VMasonryResponsiveDemo=class{static{i=this}static{let r=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$1(null,t={value:i},e,{kind:`class`,name:i.name,metadata:r},null,n),VMasonryResponsiveDemo=i=t.value,r&&Object.defineProperty(i,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:r})}data=Array.from({length:1e3},(e,t)=>t);lanes=o(getLanesByMediaQuery());constructor(){let onChange=()=>{this.lanes.set(getLanesByMediaQuery())},e=H.map(([e])=>window.matchMedia(e));e.forEach(e=>e.addEventListener(`change`,onChange)),r(w).onDestroy(()=>{e.forEach(e=>e.removeEventListener(`change`,onChange))})}itemStyle(e){return`aspect-ratio: ${V[e*0x9e3779b1%5]}; border: solid 1px #ccc; padding: 4px; background: ${B[e%B.length]}; color: white; text-shadow: 0 0 2px rgba(0, 0, 0, 0.6);`}static ctorParameters=()=>[];static{__runInitializers$1(i,n)}};return i})()})))()}var __esDecorate,__runInitializers,W,G,K,q,J;function init_VMasonryScrollTo(){return(init_VMasonryScrollTo=e((()=>{p(),init_VMasonry(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},W=1e3,G=[`start`,`center`,`end`,`nearest`],K=[80,180,120,220,160,100,240],q=[`#145ec1`,`#b52f48`,`#067d51`,`#733ea4`,`#a96506`,`#057176`,`#413c9b`],J=(()=>{let e=[x({selector:`story-vmasonry-scroll-to`,imports:[I],template:`
    <div style="height: 100vh; display: flex; flex-direction: column;">
      <div>
        <input
          type="number"
          [value]="scrollIndex()"
          (input)="scrollIndex.set(toNumber($event))"
        />
        <button
          (click)="
            collection().scrollToIndex(scrollIndex(), {
              align: align(),
              smooth: smooth(),
            })
          "
        >
          scroll to index
        </button>
        <button (click)="randomize()">randomize</button>
        @for (a of aligns; track a) {
          <label style="margin-left: 4px;">
            <input
              type="radio"
              [checked]="align() === a"
              (change)="align.set(a)"
            />
            {{ a }}
          </label>
        }
        <label style="margin-left: 4px;">
          <input
            type="checkbox"
            [checked]="smooth()"
            (change)="smooth.set(!smooth())"
          />
          smooth
        </label>
      </div>
      <virtua-vmasonry [lanes]="4" [data]="data" style="flex: 1;">
        <ng-template let-item>
          <div [style]="itemStyle(item)">{{ item }}</div>
        </ng-template>
      </virtua-vmasonry>
    </div>
  `})],t,n=[],r;var VMasonryScrollToDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),VMasonryScrollToDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})}collection=b.required(I);data=Array.from({length:W},(e,t)=>t);aligns=G;scrollIndex=o(567);align=o(`start`);smooth=o(!1);toNumber(e){return Number(e.currentTarget.value)}randomize(){this.scrollIndex.set(Math.round(W*Math.random()))}itemStyle(e){let t=e*0x9e3779b1%7;return`height: ${K[t]}px; border: solid 1px #ccc; padding: 4px; background: ${q[e%q.length]}; color: white; text-shadow: 0 0 2px rgba(0, 0, 0, 0.6);`}static propDecorators={collection:[{type:u,args:[I,{isSignal:!0}]}]};static{__runInitializers(r,n)}};return r})()})))()}var Y,X,Z,Q,$;function init_VMasonry_stories(){return(init_VMasonry_stories=e((()=>{init_VMasonry(),init_VMasonryDefault(),init_VMasonryResponsive(),init_VMasonryScrollTo(),Y={component:I},X={render:()=>({template:`<story-vmasonry-default></story-vmasonry-default>`,moduleMetadata:{imports:[z]}})},Z={render:()=>({template:`<story-vmasonry-responsive></story-vmasonry-responsive>`,moduleMetadata:{imports:[U]}})},Q={render:()=>({template:`<story-vmasonry-scroll-to></story-vmasonry-scroll-to>`,moduleMetadata:{imports:[J]}})},$=[`Default`,`Responsive`,`ScrollTo`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vmasonry-default></story-vmasonry-default>\`,
    moduleMetadata: { imports: [VMasonryDefaultDemo] },
  }),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vmasonry-responsive></story-vmasonry-responsive>\`,
    moduleMetadata: { imports: [VMasonryResponsiveDemo] },
  }),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-vmasonry-scroll-to></story-vmasonry-scroll-to>\`,
    moduleMetadata: { imports: [VMasonryScrollToDemo] },
  }),
}`,...Q.parameters?.docs?.source}}}})))()}init_VMasonry_stories();export{X as Default,Z as Responsive,Q as ScrollTo,$ as __namedExportsOrder,Y as default};