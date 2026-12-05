import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{G as t,K as n,d as r,f as i,h as a,v as o,w as s,x as c,z as l}from"./angular-platform-CgV9LHfN.js";import{n as u,t as d}from"./Virtualizer-BTOtuQdR.js";import{n as f,t as p}from"./VList-C4uBMdFr.js";import{n as m,t as h}from"./en-B_zfGZRH.js";var g;function init__virtual_angular_jit_style_inline_6af3b0627fd5ae4b(){return(init__virtual_angular_jit_style_inline_6af3b0627fd5ae4b=e((()=>{g=`
      .spinner {
        flex: none;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .loader {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid #ccc;
        border-top-color: transparent;
        animation: rotate 1s linear infinite;
      }

      @keyframes rotate {
        100% {
          transform: rotate(360deg);
        }
      }
    `})))()}var __esDecorate,__runInitializers,_,createItem,v;function init_Chat(){return(init_Chat=e((()=>{init__virtual_angular_jit_style_inline_6af3b0627fd5ae4b(),a(),h(),u(),__esDecorate=function(e,t,n,r,i,a){function accept(e){if(e!==void 0&&typeof e!=`function`)throw TypeError(`Function expected`);return e}for(var o=r.kind,s=o===`getter`?`get`:o===`setter`?`set`:`value`,c=!t&&e?r.static?e:e.prototype:null,l=t||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),u,d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in r)p[m]=m===`access`?{}:r[m];for(var m in r.access)p.access[m]=r.access[m];p.addInitializer=function(e){if(d)throw TypeError(`Cannot add initializers after decoration has completed`);a.push(accept(e||null))};var h=(0,n[f])(o===`accessor`?{get:l.get,set:l.set}:l[s],p);if(o===`accessor`){if(h===void 0)continue;if(typeof h!=`object`||!h)throw TypeError(`Object expected`);(u=accept(h.get))&&(l.get=u),(u=accept(h.set))&&(l.set=u),(u=accept(h.init))&&i.unshift(u)}else(u=accept(h))&&(o===`field`?i.unshift(u):l[s]=u)}c&&Object.defineProperty(c,r.name,l),d=!0},__runInitializers=function(e,t,n){for(var r=arguments.length>2,i=0;i<t.length;i++)n=r?t[i].call(e,n):t[i].call(e);return r?n:void 0},_=0,createItem=({value:e=m.lorem.paragraphs(1),me:t}={})=>({id:_++,value:e,me:t}),v=(()=>{let e=[s({selector:`story-chat`,imports:[d],template:`
    <div
      style="width: 100vw; height: 100vh; display: flex; flex-direction: column;"
    >
      <div
        style="
          overflow-y: auto;
          flex: 1;
          /* opt out browser's scroll anchoring on header/footer because it will conflict with scroll anchoring of virtualizer */
          overflow-anchor: none;
          /* flex style for spacer */
          display: flex;
          flex-direction: column;
        "
      >
        <div
          style="
            /* spacer to align virtualizer to the bottom when all items are visible in the viewport */
            flex-grow: 1;
          "
        ></div>
        <div
          class="spinner"
          [style.visibility]="fetching() ? 'visible' : 'hidden'"
        >
          <span class="loader"></span>
        </div>
        <div
          virtuaVirtualizer
          [data]="items()"
          [shift]="isPrepend()"
          [startMargin]="spinnerHeight"
          [getKey]="getKey"
          (scrolled)="onScroll($event)"
          (resized)="stickToBottom()"
        >
          <ng-template let-item>
            @if (item.me === true) {
              <div
                style="border: solid 1px #ccc; background: lightyellow; padding: 10px; border-radius: 8px; white-space: pre-wrap; margin: 10px; margin-left: 160px;"
              >
                {{ item.value }}
              </div>
            } @else {
              <div
                style="border: solid 1px #ccc; background: #fff; padding: 10px; border-radius: 8px; white-space: pre-wrap; margin: 10px; margin-right: 160px;"
              >
                {{ item.value }}
              </div>
            }
          </ng-template>
        </div>
      </div>
      <form
        style="display: flex; flex-direction: column; margin: 10px;"
        (submit)="onSubmit($event)"
      >
        <textarea
          style="flex: 1;"
          rows="6"
          [value]="value()"
          (input)="onInput($event)"
          (keydown)="onKeyDown($event)"
        ></textarea>
        <div
          style="display: flex; flex-direction: row; gap: 8px; justify-content: flex-end;"
        >
          <button type="submit" [disabled]="!value().length">submit</button>
        </div>
      </form>
    </div>
  `,styles:[g]})],a,u=[],f;var ChatDemo=class{static{f=this}static{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(null):void 0;__esDecorate(null,a={value:f},e,{kind:`class`,name:f.name,metadata:t},null,u),ChatDemo=f=a.value,t&&Object.defineProperty(f,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})}ref=o(d);items=n(Array.from({length:100}).map(()=>createItem()));value=n(`Hello world!`);isPrepend=n(!1);shouldStickToBottom=n(!0);fetching=n(!1);spinnerHeight=48;getKey=e=>e.id;constructor(){i(()=>{this.items(),c(()=>this.isPrepend.set(!1))}),i(()=>{this.items(),this.shouldStickToBottom(),c(()=>this.stickToBottom())});let e=null,setTimer=()=>{e=setTimeout(()=>{this.items.set([...this.items(),createItem()]),setTimer()},5e3)};setTimer(),t(l).onDestroy(()=>{e&&clearTimeout(e)})}stickToBottom(){let e=this.ref();e&&this.shouldStickToBottom()&&e.scrollToIndex(this.items().length-1,{align:`end`})}async onScroll(e){let t=this.ref();t&&(this.shouldStickToBottom.set(e-this.spinnerHeight-t.scrollSize+t.viewportSize>=-1.5),e<this.spinnerHeight+100&&!this.fetching()&&(this.fetching.set(!0),await new Promise(e=>setTimeout(e,1e3)),this.isPrepend.set(!0),this.items.set([...Array.from({length:100}).map(()=>createItem()),...this.items()]),this.fetching.set(!1)))}onInput(e){this.value.set(e.currentTarget.value)}onSubmit(e){e.preventDefault(),e.stopPropagation(),this.submit()}onKeyDown(e){e.code===`Enter`&&(e.ctrlKey||e.metaKey)&&(this.submit(),e.preventDefault())}submit(){this.value().length&&(this.shouldStickToBottom.set(!0),this.items.set([...this.items(),createItem({value:this.value(),me:!0})]),this.value.set(``))}static ctorParameters=()=>[];static propDecorators={ref:[{type:r,args:[d,{isSignal:!0}]}]};static{__runInitializers(f,u)}};return f})()})))()}var y,b,x;function init_Chat_stories(){return(init_Chat_stories=e((()=>{f(),init_Chat(),y={component:p},b={render:()=>({template:`<story-chat></story-chat>`,moduleMetadata:{imports:[v]}})},x=[`Chat`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<story-chat></story-chat>\`,
    moduleMetadata: { imports: [ChatDemo] },
  }),
}`,...b.parameters?.docs?.source}}}})))()}init_Chat_stories();export{b as Chat,x as __namedExportsOrder,y as default};