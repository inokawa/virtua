import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{K as t,d as n,h as r,v as i,w as a}from"./angular-platform-GJxTgRsG.js";import{n as o,t as s}from"./VList-D9os-pmi.js";import{n as c,t as l}from"./en-CCKKwEQ6.js";var __esDecorate,__runInitializers,u,d,f,p;function init_StickyGroup(){return(init_StickyGroup=e((()=>{r(),l(),o(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},u=[],c.helpers.multiple(()=>`${c.person.firstName()} ${c.person.lastName()}`,{count:1e3}).sort((e,t)=>e.localeCompare(t)).forEach(e=>{let t=e[0].toUpperCase(),n=u.findLast(e=>e.type===`header`);n&&n.letter===t||u.push({type:`header`,letter:t}),u.push({type:`contact`,name:e})}),d=32,f=u.flatMap((e,t)=>e.type===`header`?[t]:[]),p=(()=>{let e=[a({selector:`story-sticky-group`,imports:[s],template:`
    <virtua-vlist
      [data]="data"
      [getKey]="getKey"
      [itemProps]="itemProps"
      [keepMounted]="[activeIndex()]"
      (scrolled)="onScroll($event)"
      style="height: 100vh; font-family: system-ui, sans-serif; font-size: 14px;"
    >
      <ng-template let-item>
        @if (item.type === "header") {
          <div
            [style.height.px]="stickyItemHeight"
            style="display: flex; align-items: center; padding: 0 16px; background: #f3f4f6; border-bottom: solid 1px #e5e7eb; color: #6b7280; font-size: 13px; font-weight: 600;"
          >
            {{ item.letter }}
          </div>
        } @else {
          <div
            style="height: 48px; display: flex; align-items: center; padding: 0 16px; border-bottom: solid 1px #f0f0f0; background: #fff;"
          >
            {{ item.name }}
          </div>
        }
      </ng-template>
    </virtua-vlist>
  `})],r,o=[],c;var StickyGroupDemo=class{static{c=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,r={value:c},e,{kind:`class`,name:c.name,metadata:t},null,o),StickyGroupDemo=c=r.value,t&&Object.defineProperty(c,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}list=i.required(s);data=u;stickyItemHeight=d;activeIndex=t(0);getKey=(e,t)=>t;itemProps=({index:e})=>{if(u[e].type===`header`)return{style:{"z-index":`1`,...this.activeIndex()===e?{position:`sticky`,top:`0`}:{}}}};onScroll(e){let t=this.list().findItemIndex(e);this.activeIndex.set([...f].reverse().find(e=>t>=e))}static propDecorators={list:[{type:n,args:[s,{isSignal:!0}]}]};static{__runInitializers(c,o)}};return c})()})))()}var m,h,g;function init_Sticky_Group_stories(){return(init_Sticky_Group_stories=e((()=>{o(),init_StickyGroup(),m={component:s},h={render:()=>({template:`<story-sticky-group></story-sticky-group>`,moduleMetadata:{imports:[p]}})},g=[`StickyGroup`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-sticky-group></story-sticky-group>\`,
    moduleMetadata: { imports: [StickyGroupDemo] },
  }),
}`,...h.parameters?.docs?.source}}}})))()}init_Sticky_Group_stories();export{h as StickyGroup,g as __namedExportsOrder,m as default};