import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{I as t,d as n,h as r,v as i,w as a}from"./angular-platform-GJxTgRsG.js";import{n as o,t as s}from"./Virtualizer-D2evqi8E.js";var __esDecorate$2,__runInitializers$2,c,l;function init_HeaderAndFooter(){return(init_HeaderAndFooter=e((()=>{r(),o(),__esDecorate$2=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$2=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},c=[20,40,80,77],l=(()=>{let e=[a({selector:`story-header-and-footer`,imports:[s],template:`
    <div
      style="
        width: 100%;
        height: 100vh;
        overflow-y: auto;
        /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
        overflow-anchor: none;
      "
    >
      <div
        [style.height.px]="headerHeight"
        style="background-color: burlywood;"
      >
        header
      </div>
      <div
        virtuaVirtualizer
        [data]="data"
        [getKey]="getKey"
        [startMargin]="headerHeight"
      >
        <ng-template let-item let-index="index">
          <div
            [style.height.px]="item"
            style="background: white; border-bottom: solid 1px #ccc;"
          >
            {{ index }}
          </div>
        </ng-template>
      </div>
      <div style="background-color: steelblue; height: 600px;">footer</div>
    </div>
  `})],t,n=[],r;var HeaderAndFooterDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$2(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),HeaderAndFooterDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$2(r,n)}data=Array.from({length:1e3}).map((e,t)=>c[t%4]);getKey=(e,t)=>t;headerHeight=400};return r})()})))()}var __esDecorate$1,__runInitializers$1,u,d;function init_Nested(){return(init_Nested=e((()=>{r(),o(),__esDecorate$1=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$1=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},u=[20,40,80,77],d=(()=>{let e=[a({selector:`story-nested`,imports:[s],template:`
    <div
      #scrollable
      style="
        width: 100%;
        height: 100vh;
        overflow-y: auto;
        /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
        overflow-anchor: none;
      "
    >
      <div
        [style.padding.px]="outerPadding"
        style="background-color: burlywood;"
      >
        <div
          [style.padding.px]="innerPadding"
          style="background-color: steelblue;"
        >
          <div
            virtuaVirtualizer
            [data]="data"
            [getKey]="getKey"
            [scrollRef]="scrollable"
            [startMargin]="outerPadding + innerPadding"
          >
            <ng-template let-item let-index="index">
              <div
                [style.height.px]="item"
                style="background: white; border-bottom: solid 1px #ccc;"
              >
                {{ index }}
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </div>
  `})],t,n=[],r;var NestedDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$1(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),NestedDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$1(r,n)}data=Array.from({length:1e3}).map((e,t)=>u[t%4]);getKey=(e,t)=>t;outerPadding=40;innerPadding=60};return r})()})))()}var __esDecorate,__runInitializers,f,p;function init_Reverse(){return(init_Reverse=e((()=>{r(),o(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},f=[20,40,80,77],p=(()=>{let e=[a({selector:`story-reverse`,imports:[s],template:`
    <!--
      overflow-anchor: opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer
      display: flex style for spacer
    -->
    <div
      style="
        height: 100vh;
        overflow-y: auto;
        overflow-anchor: none;
        display: flex;
        flex-direction: column;
      "
    >
      <!-- spacer to align virtualizer to the bottom when all items are visible in the viewport -->
      <div style="flex-grow: 1;"></div>
      <div virtuaVirtualizer [data]="data" [getKey]="getKey">
        <ng-template let-item let-index="index">
          <div
            [style.height.px]="item"
            style="background: white; border-bottom: solid 1px #ccc;"
          >
            {{ index }}
          </div>
        </ng-template>
      </div>
    </div>
  `})],r,o=[],c;var ReverseDemo=class{static{c=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,r={value:c},e,{kind:`class`,name:c.name,metadata:t},null,o),ReverseDemo=c=r.value,t&&Object.defineProperty(c,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}ref=i.required(s);data=Array.from({length:1e3}).map((e,t)=>f[t%4]);getKey=(e,t)=>t;constructor(){t(()=>{this.ref().scrollToIndex(999)})}static ctorParameters=()=>[];static propDecorators={ref:[{type:n,args:[s,{isSignal:!0}]}]};static{__runInitializers(c,o)}};return c})()})))()}var m,h,g,_,v;function init_Virtualizer_stories(){return(init_Virtualizer_stories=e((()=>{o(),init_HeaderAndFooter(),init_Nested(),init_Reverse(),m={component:s},h={render:()=>({template:`<story-header-and-footer></story-header-and-footer>`,moduleMetadata:{imports:[l]}})},g={render:()=>({template:`<story-nested></story-nested>`,moduleMetadata:{imports:[d]}})},_={render:()=>({template:`<story-reverse></story-reverse>`,moduleMetadata:{imports:[p]}})},v=[`HeaderAndFooter`,`Nested`,`Reverse`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-header-and-footer></story-header-and-footer>\`,
    moduleMetadata: { imports: [HeaderAndFooterDemo] },
  }),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-nested></story-nested>\`,
    moduleMetadata: { imports: [NestedDemo] },
  }),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-reverse></story-reverse>\`,
    moduleMetadata: { imports: [ReverseDemo] },
  }),
}`,..._.parameters?.docs?.source}}}})))()}init_Virtualizer_stories();export{h as HeaderAndFooter,g as Nested,_ as Reverse,v as __namedExportsOrder,m as default};