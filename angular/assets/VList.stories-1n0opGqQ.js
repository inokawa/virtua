import{i as e,n as t}from"./rolldown-runtime-vtgMY1y5.js";import{K as n,d as r,h as i,v as a,w as o}from"./angular-platform-GJxTgRsG.js";import{n as s,t as c}from"./VList-D9os-pmi.js";var __esDecorate$2,__runInitializers$2,l,u;function init_Default(){return(init_Default=t((()=>{i(),s(),__esDecorate$2=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$2=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},l=[20,40,180,77],u=(()=>{let e=[o({selector:`story-default`,imports:[c],template:`
    <virtua-vlist [data]="data" [getKey]="getKey" style="height: 100vh;">
      <ng-template let-item let-index="index">
        <div
          [style.height.px]="item"
          style="background: white; border-bottom: solid 1px #ccc;"
        >
          {{ index }}
        </div>
      </ng-template>
    </virtua-vlist>
  `})],t,n=[],r;var DefaultDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$2(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),DefaultDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$2(r,n)}data=Array.from({length:1e3}).map((e,t)=>l[t%4]);getKey=(e,t)=>t};return r})()})))()}var __esDecorate$1,__runInitializers$1,d,f,p;function init_Horizontal(){return(init_Horizontal=t((()=>{i(),s(),__esDecorate$1=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers$1=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},d=[40,180,77],f=e(e=>({id:e,size:d[e%4]+`px`}),`createItem`),p=(()=>{let e=[o({selector:`story-horizontal`,imports:[c],template:`
    <div style="padding: 10px;">
      <virtua-vlist
        [data]="data"
        [getKey]="getKey"
        [horizontal]="true"
        style="width: 100%; height: 200px;"
      >
        <ng-template let-item>
          <div
            [style.width]="item.size"
            style="background: white; border-right: solid 1px #ccc;"
          >
            {{ item.id }}
          </div>
        </ng-template>
      </virtua-vlist>
    </div>
  `})],t,n=[],r;var HorizontalDemo=class{static{r=this}static{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate$1(null,t={value:r},e,{kind:`class`,name:r.name,metadata:i},null,n),HorizontalDemo=r=t.value,i&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),__runInitializers$1(r,n)}data=Array.from({length:1e3}).map((e,t)=>f(t));getKey=e=>e.id};return r})()})))()}var __esDecorate,__runInitializers,m,createItem,h;function init_Controls(){return(init_Controls=t((()=>{i(),s(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},m=[20,40,180,77],createItem=e=>({id:e,size:m[e%4]+`px`}),h=(()=>{let e=[o({selector:`story-controls`,imports:[c],template:`
    <div style="height: 100%; display: flex; flex-direction: column;">
      <div>offset: {{ scrollOffset() }}</div>
      <div>scrolling: {{ scrolling() }}</div>
      <div>
        <input
          type="number"
          [value]="scrollTarget()"
          (input)="onScrollTargetInput($event)"
        />
        <button (click)="list().scrollToIndex(scrollTarget())">
          scrollToIndex
        </button>
      </div>
      <div>
        <button (click)="append()">append</button>
        <label>
          <input
            type="checkbox"
            [checked]="prepend()"
            (change)="prepend.set(!prepend())"
          />
          prepend
        </label>
        <button (click)="pop()">pop</button>
      </div>
      <virtua-vlist
        [data]="data()"
        [shift]="prepend()"
        [getKey]="getKey"
        (scrolled)="onScroll($event)"
        (scrollEnded)="scrolling.set(false)"
      >
        <ng-template let-item>
          <div
            [style.height]="item.size"
            style="background: white; border-bottom: solid 1px #ccc;"
          >
            {{ item.id }}
          </div>
        </ng-template>
      </virtua-vlist>
    </div>
  `})],t,i=[],s;var ControlsDemo=class{static{s=this}static{let n=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,t={value:s},e,{kind:`class`,name:s.name,metadata:n},null,i),ControlsDemo=s=t.value,n&&Object.defineProperty(s,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:n})}list=a.required(c);data=n(Array.from({length:1e3}).map((e,t)=>createItem(t)));scrollOffset=n(0);scrolling=n(!1);scrollTarget=n(567);prepend=n(!1);getKey=e=>e.id;onScrollTargetInput(e){this.scrollTarget.set(Number(e.currentTarget.value))}onScroll(e){this.scrollOffset.set(e),this.scrolling.set(!0)}append(){let e=this.data(),t=Array.from({length:100}).map((t,n)=>createItem(n+e.length));this.data.set(this.prepend()?[...t,...e]:[...e,...t])}pop(){this.data.set(this.data().slice(0,-1))}static propDecorators={list:[{type:r,args:[c,{isSignal:!0}]}]};static{__runInitializers(s,i)}};return s})()})))()}var g,_,v,y,b;function init_VList_stories(){return(init_VList_stories=t((()=>{s(),init_Default(),init_Horizontal(),init_Controls(),g={component:c},_={render:()=>({template:`<story-default></story-default>`,moduleMetadata:{imports:[u]}})},v={render:()=>({template:`<story-horizontal></story-horizontal>`,moduleMetadata:{imports:[p]}})},y={render:()=>({template:`<story-controls></story-controls>`,moduleMetadata:{imports:[h]}})},b=[`Default`,`Horizontal`,`Controls`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-default></story-default>\`,
    moduleMetadata: { imports: [DefaultDemo] },
  }),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-horizontal></story-horizontal>\`,
    moduleMetadata: { imports: [HorizontalDemo] },
  }),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-controls></story-controls>\`,
    moduleMetadata: { imports: [ControlsDemo] },
  }),
}`,...y.parameters?.docs?.source}}}})))()}init_VList_stories();export{y as Controls,_ as Default,v as Horizontal,b as __namedExportsOrder,g as default};