import{a as Ne,c as Xt,d as he,f as ia,g as xn,h as ta,i as Mi,n as Ci,o as Ni,p as je$1,r as He,s as Si,t as Be$1,u as fe}from"./chunk-4Is580A6.js";import{a as Ye,o as it,r as W,s as j,u as qe}from"./chunk-C4FFfv6D.js";import{i as st,r as jt,t as Ot}from"./chunk-CJQ_PilL.js";import"./chunk-BudkF0Uq.js";import{$ as It,$t as at,An as ma,At as UV,B as G,Bt as Xa$1,Cn as jm,Ct as Rt,Dt as Te,Gn as sl,H as Gm,I as Dv,In as nw,It as WV,J as Hb,Kn as tT,L as Fb,Ln as ny,Mt as Uv,Nn as nT,O as Bb,On as m,Ot as Tm,Pn as nf,Pt as Vb,Qt as Zl,R as Fe,Rn as od,S as $p,Sn as ji,U as Gv,Un as re,Ut as Yb,V as GV,Vn as q,Vt as Xb,W as Gw,Wn as rr$1,Wt as Yh,Xt as Ze,Y as Hs,Yn as tf,Yt as Zb,Zn as ty,Zt as Zi,a as y,b as $V,bn as ir$1,bt as Qu,c as Q,cn as eT,cr as xm,ct as Lm,d as it$1,dn as eu,dr as a,en as bm,er as um,fn as ew,fr as e,ft as OT,g as $,gt as Pb,i as I,in as dm,j as Bv,jt as Um,k as Be$2,l as hr$1,ln as el,lr as yr$1,lt as M,m as fe$1,mt as Ot$1,n as Mt$1,nt as KV,o as Lo,pn as ey,pt as Om,qn as t_,qt as Z,r as wt$1,rt as Kb,s as Nt,sr as wm,st as LT,tt as Jv,un as en,ut as MT,vn as iC,wn as ki,wt as Rv,yn as id,yt as Qr$1,z as Fm,zn as om}from"./main-3RZXCITO.js";import{c as mn,d as zt,i as _n,l as oe,n as M$1,o as je$2,t as Bt,u as qt}from"./chunk-Y-CT6cO6.js";import{E as p,O as ui$1,P as yt$1,b as ft$1,c as Ct$1,g as b,p as Lt,s as Ci$1,t as $t,u as Ee,x as he$1}from"./chunk-C9ayR3AL.js";var Tr=`https://stackblitz.com`;var Yn=[`angular-cli`,`create-react-app`,`html`,`javascript`,`node`,`polymer`,`typescript`,`vue`];var Dr=[`project`,`search`,`ports`,`settings`];var Fr=[`light`,`dark`];var Ar=[`editor`,`preview`];var Nr=[`accelerometer`,`ambient-light-sensor`,`autoplay`,`battery`,`bluetooth`,`camera`,`clipboard-read`,`clipboard-write`,`display-capture`,`encrypted-media`,`fullscreen`,`gamepad`,`geolocation`,`gyroscope`,`hid`,`idle-detection`,`local-network`,`local-network-access`,`loopback-network`,`magnetometer`,`microphone`,`midi`,`payment`,`picture-in-picture`,`publickey-credentials-get`,`screen-wake-lock`,`serial`,`usb`,`web-share`,`xr-spatial-tracking`];var er={clickToLoad:t=>H(`ctl`,t),devToolsHeight:t=>tr(`devtoolsheight`,t),forceEmbedLayout:t=>H(`embed`,t),hideDevTools:t=>H(`hidedevtools`,t),hideExplorer:t=>H(`hideExplorer`,t),hideNavigation:t=>H(`hideNavigation`,t),openFile:t=>Be(`file`,t),showSidebar:t=>Rr(`showSidebar`,t),sidebarView:t=>pt(`sidebarView`,t,Dr),startScript:t=>Be(`startScript`,t),terminalHeight:t=>tr(`terminalHeight`,t),theme:t=>pt(`theme`,t,Fr),view:t=>pt(`view`,t,Ar),zenMode:t=>H(`zenMode`,t),organization:t=>`${Be(`orgName`,t?.name)}&${Be(`orgProvider`,t?.provider)}`,crossOriginIsolated:t=>H(`corp`,t)};function nr(t={}){let i=Object.entries(t).map(([e,n])=>n!=null&&er.hasOwnProperty(e)?er[e](n):``).filter(Boolean);return i.length?`?${i.join(`&`)}`:``}function H(t,i){return i===!0?`${t}=1`:``}function Rr(t,i){return typeof i==`boolean`?`${t}=${i?`1`:`0`}`:``}function tr(t,i){if(typeof i==`number`&&!Number.isNaN(i))return`${t}=${encodeURIComponent(Math.round(Math.min(100,Math.max(0,i))))}`;return``}function pt(t,i=``,e=[]){return e.includes(i)?`${t}=${encodeURIComponent(i)}`:``}function Be(t,i){return(Array.isArray(i)?i:[i]).filter(n=>typeof n==`string`&&n.trim()!==``).map(n=>`${t}=${encodeURIComponent(n)}`).join(`&`)}function rr(){return Math.random().toString(36).slice(2,6)+Math.random().toString(36).slice(2,6)}function _t(t,i){return`${wt(i)}${t}${nr(i)}`}function bt(t,i){let e={forceEmbedLayout:!0};return i&&typeof i==`object`&&Object.assign(e,i),`${wt(e)}${t}${nr(e)}`}function wt(t={}){return(typeof t.origin==`string`?t.origin:Tr).replace(/\/$/,``)}function vt(t,i,e){if(!i||!t||!t.parentNode)throw new Error(`Invalid Element`);t.id&&(i.id=t.id),t.className&&(i.className=t.className),Br(i,e),Or(t,i,e),t.replaceWith(i)}function yt(t){if(typeof t==`string`){let i=document.getElementById(t);if(!i)throw new Error(`Could not find element with id '${t}'`);return i}else if(t instanceof HTMLElement)return t;throw new Error(`Invalid element: ${t}`)}function xt(t){return t&&t.newWindow===!1?`_self`:`_blank`}function Br(t,i={}){let e=Object.hasOwnProperty.call(i,`height`)?`${i.height}`:`300`,n=Object.hasOwnProperty.call(i,`width`)?`${i.width}`:void 0;t.setAttribute(`height`,e),n?t.setAttribute(`width`,n):t.setAttribute(`style`,`width:100%;`)}function Or(t,i,e={}){let n=t.allow?.split(`;`)?.map(a=>a.trim()).filter(Boolean)??[],r=new Set(n.map(a=>a.split(/\s+/)[0]));for(let a of Pr())r.has(a)||(n.push(`${a} *`),r.add(a));e.crossOriginIsolated&&!r.has(`cross-origin-isolated`)&&(n.push(`cross-origin-isolated ${wt(e)}`),r.add(`cross-origin-isolated`)),n.length>0&&(i.allow=n.join(`; `))}function Pr(){let t=new Set(Nr);try{let i=document?.featurePolicy;if(i&&typeof i.allowedFeatures==`function`)for(let e of i.allowedFeatures())t.add(e)}catch{}return t.delete(`cross-origin-isolated`),[...t]}var ht=class{constructor(i){this.pending={},this.port=i,this.port.onmessage=this.messageListener.bind(this)}request({type:i,payload:e}){return new Promise((n,r)=>{let a=rr();this.pending[a]={resolve:n,reject:r},this.port.postMessage({type:i,payload:Z(q({},e),{__reqid:a})})})}messageListener(i){if(typeof i.data.payload?.__reqid!=`string`)return;let{type:e,payload:n}=i.data,{__reqid:r,__success:a,__error:s}=n;this.pending[r]&&(a?this.pending[r].resolve(this.cleanResult(n)):this.pending[r].reject(s?`${e}: ${s}`:e),delete this.pending[r])}cleanResult(i){let e=q({},i);return delete e.__reqid,delete e.__success,delete e.__error,Object.keys(e).length?e:null}};var ft=class{constructor(i,e){this.editor={openFile:n=>this._rdc.request({type:`SDK_OPEN_FILE`,payload:{path:n}}),setCurrentFile:n=>this._rdc.request({type:`SDK_SET_CURRENT_FILE`,payload:{path:n}}),setTheme:n=>this._rdc.request({type:`SDK_SET_UI_THEME`,payload:{theme:n}}),setView:n=>this._rdc.request({type:`SDK_SET_UI_VIEW`,payload:{view:n}}),showSidebar:(n=!0)=>this._rdc.request({type:`SDK_TOGGLE_SIDEBAR`,payload:{visible:n}})},this.preview={origin:``,getUrl:()=>this._rdc.request({type:`SDK_GET_PREVIEW_URL`,payload:{}}).then(n=>n?.url??null),setUrl:(n=`/`)=>{if(typeof n!=`string`||!n.startsWith(`/`))throw new Error(`Invalid argument: expected a path starting with '/', got '${n}'`);return this._rdc.request({type:`SDK_SET_PREVIEW_URL`,payload:{path:n}})}},this._rdc=new ht(i),Object.defineProperty(this.preview,"origin",{value:typeof e.previewOrigin==`string`?e.previewOrigin:null,writable:!1})}applyFsDiff(i){let e=n=>n!==null&&typeof n==`object`;if(!e(i)||!e(i.create))throw new Error(`Invalid diff object: expected diff.create to be an object.`);if(!Array.isArray(i.destroy))throw new Error(`Invalid diff object: expected diff.destroy to be an array.`);return this._rdc.request({type:`SDK_APPLY_FS_DIFF`,payload:i})}getDependencies(){return this._rdc.request({type:`SDK_GET_DEPS_SNAPSHOT`,payload:{}})}getFsSnapshot(){return this._rdc.request({type:`SDK_GET_FS_SNAPSHOT`,payload:{}})}};var Oe=[];var gt=class{constructor(i){this.id=rr(),this.element=i,this.pending=new Promise((e,n)=>{let r=({data:c,ports:m})=>{c?.action===`SDK_INIT_SUCCESS`&&c.id===this.id&&(this.vm=new ft(m[0],c.payload),e(this.vm),s())},a=()=>{this.element.contentWindow?.postMessage({action:`SDK_INIT`,id:this.id},`*`)};function s(){window.clearInterval(l),window.removeEventListener(`message`,r)}window.addEventListener(`message`,r),a();let o=0,l=window.setInterval(()=>{if(this.vm){s();return}if(o>=20){s(),n(`Timeout: Unable to establish a connection with the StackBlitz VM`),Oe.forEach((c,m)=>{c.id===this.id&&Oe.splice(m,1)});return}o++,a()},500)}),Oe.push(this)}};var Lr=t=>{let i=t instanceof Element?`element`:`id`;return Oe.find(e=>e[i]===t)??null};function jr(t,i){let e=document.createElement(`input`);return e.type=`hidden`,e.name=t,e.value=i,e}function zr(t){return t.replace(/\[/g,`%5B`).replace(/\]/g,`%5D`)}function ir({template:t,title:i,description:e,dependencies:n,files:r,settings:a}){if(!Yn.includes(t)){let c=Yn.map(m=>`'${m}'`).join(`, `);console.warn(`Unsupported project.template: must be one of ${c}`)}let s=[],o=(c,m,Ve=``)=>{s.push(jr(c,typeof m==`string`?m:Ve))};o(`project[title]`,i),typeof e==`string`&&e.length>0&&o(`project[description]`,e),o(`project[template]`,t,`javascript`),n&&(t===`node`?console.warn(`Invalid project.dependencies: dependencies must be provided as a 'package.json' file when using the 'node' template.`):o(`project[dependencies]`,JSON.stringify(n))),a&&o(`project[settings]`,JSON.stringify(a)),Object.entries(r).forEach(([c,m])=>{o(`project[files][${zr(c)}]`,m)});let l=document.createElement(`form`);return l.method=`POST`,l.setAttribute(`style`,`display:none!important;`),l.append(...s),l}function Vr(t,i){let e=ir(t);return e.action=bt(`/run`,i),e.id=`sb_run`,`<!doctype html>
<html>
<head><title></title></head>
<body>
  ${e.outerHTML}
  <script>document.getElementById('${e.id}').submit();<\/script>
</body>
</html>`}function Hr(t,i){let e=ir(t);e.action=_t(`/run`,i),e.target=xt(i),document.body.appendChild(e),e.submit(),document.body.removeChild(e)}function Pe(t){return t?.contentWindow?(Lr(t)??new gt(t)).pending:Promise.reject(`Provided element is not an iframe.`)}function Wr(t,i){Hr(t,i)}function $r(t,i){let e=_t(`/edit/${t}`,i),n=xt(i);window.open(e,n)}function qr(t,i){let e=_t(`/github/${t}`,i),n=xt(i);window.open(e,n)}function Ur(t,i,e){let n=yt(t),r=Vr(i,e),a=document.createElement(`iframe`);return vt(n,a,e),a.contentDocument?.write(r),Pe(a)}function Gr(t,i,e){let n=yt(t),r=document.createElement(`iframe`);return r.src=bt(`/edit/${i}`,e),vt(n,r,e),Pe(r)}function Zr(t,i,e){let n=yt(t),r=document.createElement(`iframe`);return r.src=bt(`/github/${i}`,e),vt(n,r,e),Pe(r)}var ar={connect:Pe,embedGithubProject:Zr,embedProject:Ur,embedProjectId:Gr,openGithubProject:qr,openProject:Wr,openProjectId:$r};var or=t=>typeof t==`object`&&t!=null&&t.nodeType===1;var sr=(t,i)=>(!i||t!==`hidden`)&&t!==`visible`&&t!==`clip`;var Le=(t,i)=>{if(t.clientHeight<t.scrollHeight||t.clientWidth<t.scrollWidth){let e=getComputedStyle(t,null);return sr(e.overflowY,i)||sr(e.overflowX,i)||(n=>{let r=(a=>{if(!a.ownerDocument||!a.ownerDocument.defaultView)return null;try{return a.ownerDocument.defaultView.frameElement}catch{return null}})(n);return!!r&&(r.clientHeight<n.scrollHeight||r.clientWidth<n.scrollWidth)})(t)}return!1};var je=(t,i,e,n,r,a,s,o)=>a<t&&s>i||a>t&&s<i?0:a<=t&&o<=e||s>=i&&o>=e?a-t-n:s>i&&o<e||a<t&&o>e?s-i+r:0;var Qr=t=>{return t.parentElement??(t.getRootNode().host||null)};var Ct=(t,i)=>{var e,n,r,a;if(typeof document>`u`)return[];let{scrollMode:s,block:o,inline:l,boundary:c,skipOverflowHiddenElements:m}=i,Ve=typeof c==`function`?c:P=>P!==c;if(!or(t))throw new TypeError(`Invalid target`);let He=document.scrollingElement||document.documentElement,ue=[],_=t;for(;or(_)&&Ve(_);){if(_=Qr(_),_===He){ue.push(_);break}_!=null&&_===document.body&&Le(_)&&!Le(document.documentElement)||_!=null&&Le(_,m)&&ue.push(_)}let J=(n=(e=window.visualViewport)==null?void 0:e.width)!=null?n:innerWidth,X=(a=(r=window.visualViewport)==null?void 0:r.height)!=null?a:innerHeight,{scrollX:Y,scrollY:ee}=window,{height:te,width:ne,top:pe,right:We,bottom:$e,left:he}=t.getBoundingClientRect(),{top:It,right:Tt,bottom:Dt,left:Ft}=(P=>{let u=window.getComputedStyle(P);return{top:parseFloat(u.scrollMarginTop)||0,right:parseFloat(u.scrollMarginRight)||0,bottom:parseFloat(u.scrollMarginBottom)||0,left:parseFloat(u.scrollMarginLeft)||0}})(t),w=o===`start`||o===`nearest`?pe-It:o===`end`?$e+Dt:pe+te/2-It+Dt,v=l===`center`?he+ne/2-Ft+Tt:l===`end`?We+Tt:he-Ft,qe=[];for(let P=0;P<ue.length;P++){let u=ue[P],{height:fe,width:ge,top:_e,right:Ue,bottom:Ge,left:be}=u.getBoundingClientRect();if(s===`if-needed`&&pe>=0&&he>=0&&$e<=X&&We<=J&&(u===He&&!Le(u)||pe>=_e&&$e<=Ge&&he>=be&&We<=Ue))return qe;let we=getComputedStyle(u),ve=parseInt(we.borderLeftWidth,10),ye=parseInt(we.borderTopWidth,10),xe=parseInt(we.borderRightWidth,10),Ce=parseInt(we.borderBottomWidth,10),T=0,D=0,Se=`offsetWidth`in u?u.offsetWidth-u.clientWidth-ve-xe:0,ke=`offsetHeight`in u?u.offsetHeight-u.clientHeight-ye-Ce:0,Ze=`offsetWidth`in u?u.offsetWidth===0?0:ge/u.offsetWidth:0,Qe=`offsetHeight`in u?u.offsetHeight===0?0:fe/u.offsetHeight:0;if(He===u)T=o===`start`?w:o===`end`?w-X:o===`nearest`?je(ee,ee+X,X,ye,Ce,ee+w,ee+w+te,te):w-X/2,D=l===`start`?v:l===`center`?v-J/2:l===`end`?v-J:je(Y,Y+J,J,ve,xe,Y+v,Y+v+ne,ne),T=Math.max(0,T+ee),D=Math.max(0,D+Y);else{T=o===`start`?w-_e-ye:o===`end`?w-Ge+Ce+ke:o===`nearest`?je(_e,Ge,fe,ye,Ce+ke,w,w+te,te):w-(_e+fe/2)+ke/2,D=l===`start`?v-be-ve:l===`center`?v-(be+ge/2)+Se/2:l===`end`?v-Ue+xe+Se:je(be,Ue,ge,ve,xe+Se,v,v+ne,ne);let{scrollLeft:At,scrollTop:Nt}=u;T=Qe===0?0:Math.max(0,Math.min(Nt+T/Qe,u.scrollHeight-fe/Qe+ke)),D=Ze===0?0:Math.max(0,Math.min(At+D/Ze,u.scrollWidth-ge/Ze+Se)),w+=Nt-T,v+=At-D}qe.push({el:u,top:T,left:D})}return qe};var Kr=t=>t===!1?{block:`end`,inline:`nearest`}:(i=>i===Object(i)&&Object.keys(i).length!==0)(t)?t:{block:`start`,inline:`nearest`};function dr(t,i){if(!t.isConnected||!(r=>{let a=r;for(;a&&a.parentNode;){if(a.parentNode===document)return!0;a=a.parentNode instanceof ShadowRoot?a.parentNode.host:a.parentNode}return!1})(t))return;let e=(r=>{let a=window.getComputedStyle(r);return{top:parseFloat(a.scrollMarginTop)||0,right:parseFloat(a.scrollMarginRight)||0,bottom:parseFloat(a.scrollMarginBottom)||0,left:parseFloat(a.scrollMarginLeft)||0}})(t);if((r=>typeof r==`object`&&typeof r.behavior==`function`)(i))return i.behavior(Ct(t,i));let n=typeof i==`boolean`||i==null?void 0:i.behavior;for(let{el:r,top:a,left:s}of Ct(t,Kr(i))){let o=a-e.top+e.bottom,l=s-e.left+e.right;r.scroll({top:o,left:l,behavior:n})}}var lr=`app/demo/examples/`;var cr=(()=>{class t{constructor(){this.http=m(fe$1),this.fileCache=/* @__PURE__ */ new Map,this.loadFile(`example.css`)}getDemoFiles(e){let n=this.fileCache.get(e);return n||(n=this.http.get(`${lr}${e}.component.ts`,{responseType:`text`}).pipe(id(r=>this.loadAdditionnalFilesIfNecessary(r)),Zl(1)),this.fileCache.set(e,n),n)}loadAdditionnalFilesIfNecessary(e){let n=/'\.\/([\w-.]+\.\w+)'/g,r,a=[],s={"src/demo.ts":e};for(;r=n.exec(e);)a.push(this.loadFile(r[1]));return a.length?Rv(a).pipe(Fe(o=>q(q({},Object.assign({},...o)),s))):Dv(s)}loadFile(e){let n=this.fileCache.get(e);return n||(n=this.http.get(`${lr}${e}`,{responseType:`text`}).pipe(Fe(r=>({[`src/${e}`]:r})),Zl(1)),this.fileCache.set(e,n),n)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=$({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();var mr=`legacy-peer-deps=true`;var ur=`{
	"version": 1,
	"projects": {
		"demo": {
			"projectType": "application",
			"root": "",
			"sourceRoot": "src",
			"architect": {
				"build": {
					"builder": "@angular/build:application",
					"options": {
						"browser": "src/main.ts",
						"index": "src/index.html",
						"tsConfig": "tsconfig.app.json",
						"assets": [
							{
								"glob": "maplibre-gl-worker.mjs",
								"input": "node_modules/maplibre-gl/dist",
								"output": "/"
							},
							{
								"glob": "maplibre-gl-shared.mjs",
								"input": "node_modules/maplibre-gl/dist",
								"output": "/"
							}
						],
						"styles": ["src/styles.css"]
					}
				},
				"serve": {
					"builder": "@angular/build:dev-server",
					"options": { "buildTarget": "demo:build" }
				}
			}
		}
	}
}
`;var pr=`
{
	"compilerOptions": {
		"target": "ES2022",
		"module": "ES2022",
		"moduleResolution": "bundler",
		"experimentalDecorators": true,
		"strict": true,
		"skipLibCheck": true,
		"esModuleInterop": true,
		"useDefineForClassFields": false
	},
	"angularCompilerOptions": { "strictTemplates": true }
}`;var hr=`{
	"extends": "./tsconfig.json",
	"compilerOptions": {
		"outDir": "./out-tsc/app"
	},
	"files": ["src/main.ts"],
	"include": ["src/**/*.ts"]
}
`;var fr=`<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<title>ngx-maplibre-gl example</title>
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body>
		<showcase-demo></showcase-demo>
	</body>
</html>
`;var gr=`import { bootstrapApplication } from '@angular/platform-browser';
import { provideMaplibreWorker } from '@maplibre/ngx-maplibre-gl/config';
import { ### } from './demo';

bootstrapApplication(###, {
	providers: [provideMaplibreWorker('maplibre-gl-worker.mjs')],
}).catch((err) => console.error(err));
`;var _r=`
@import 'maplibre-gl/dist/maplibre-gl.css';

html, body {
  display: flex;
  flex: 1;
  min-height: 100vh;
  margin: 0;
}
`;function br(t){let i=Object.fromEntries(Object.entries(t).sort(([e],[n])=>e.localeCompare(n)));return JSON.stringify({name:`demo`,private:!0,scripts:{ng:`ng`,start:`ng serve`,build:`ng build`},dependencies:i},null,2)}function Jr(t){return t.replace(/(^\w|-\w)/g,Xr)}function Xr(t){return t.replace(/-/,``).toUpperCase()}function wr(t,i){return{files:q({"package.json":br({"@angular/build":`^22`,"@angular/cli":`^22`,"@angular/compiler-cli":`^22`,"@angular/common":`^22`,"@angular/compiler":`^22`,"@angular/core":`^22`,"@angular/forms":`^22`,"@angular/platform-browser":`^22`,"@angular/router":`^22`,"@angular/material":`^22`,"@angular/cdk":`^22`,"maplibre-gl":`*`,"@maplibre/maplibre-gl-style-spec":`*`,"@maplibre/ngx-maplibre-gl":`*`,"@types/supercluster":`*`,"@types/geojson":`*`}),".npmrc":mr,"angular.json":ur,"tsconfig.json":pr,"tsconfig.app.json":hr,"src/index.html":fr,"src/main.ts":gr.replace(/###/g,Jr(i)+`Component`),"src/styles.css":_r},t),title:`ngx-maplibre-gl demo: `+i,description:``,template:`node`}}var Yr=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵcmp=Gw({type:t,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})();var ei={passive:!0};var yr=(()=>{class t{_platform=m(p);_ngZone=m(Be$2);_renderer=m(Qr$1).createRenderer(null,null);_styleLoader=m(it$1);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return Ot$1;this._styleLoader.load(Yr);let n=b(e),r=this._monitoredElements.get(n);if(r)return r.subject;let a=new G,s=`cdk-text-field-autofilled`,o=c=>{c.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(s)?(n.classList.add(s),this._ngZone.run(()=>a.next({target:c.target,isAutofilled:!0}))):c.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(s)&&(n.classList.remove(s),this._ngZone.run(()=>a.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,o,ei)));return this._monitoredElements.set(n,{subject:a,unlisten:l}),a}stopMonitoring(e){let n=b(e),r=this._monitoredElements.get(n);r&&(r.unlisten(),r.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||t)};static ɵprov=rr$1({token:t,factory:t.ɵfac})}return t})();var xr=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=om({type:t});static ɵinj=ma({})}return t})();var Cr=new M(`MAT_INPUT_VALUE_ACCESSOR`);var ti=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var ni=new M(`MAT_INPUT_CONFIG`);var Sr=(()=>{class t{_elementRef=m(ir$1);_platform=m(p);ngControl=m(M$1,{optional:!0,self:!0});_autofillMonitor=m(yr);_ngZone=m(Be$2);_formField=m(He,{optional:!0});_renderer=m(ji);_uid=m(Ee).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=m(ni,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new G;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=ui$1(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(oe.required)??!1}set required(e){this._required=ui$1(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&Ci$1().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=ui$1(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>Ci$1().has(e));constructor(){let e=m(Bt,{optional:!0}),n=m(qt,{optional:!0}),r=m(ia),a=m(Cr,{optional:!0,self:!0}),s=m(xn,{optional:!0,self:!0}),o=this._elementRef.nativeElement,l=o.nodeName.toLowerCase();a?en(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=o,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(o,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new fe(r,s||this.ngControl,n,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l===`select`,this._isTextarea=l===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=o.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&Xa$1(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type===`number`?(n.type=`text`,n.setSelectionRange(0,0),n.type=`number`):n.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=e,e?n.setAttribute(`placeholder`,e):n.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){ti.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,n=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute(`aria-describedby`,e.join(` `)):n.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let n=e.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(n){return new(n||t)};static ɵdir=Qu({type:t,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(n,r){n&1&&Om(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),n&2&&(xm(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),wm(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),Gm(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,KV]},exportAs:[`matInput`],features:[LT([{provide:je$1,useExisting:t}]),eu]})}return t})();var kr=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=om({type:t});static ɵinj=ma({imports:[ta,ta,xr,I]})}return t})();var ai=new M(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var Mt=new M(`MAT_DRAWER_CONTAINER`);var me=(()=>{class t extends Ye{_platform=m(p);_changeDetectorRef=m(t_);_element=m(ir$1);_ngZone=m(Be$2);_isInert=!1;_container=m(kt);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(Gv(50),Rt(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let n=this._element.nativeElement;this._isInert=e,e?n.setAttribute(`inert`,`true`):n.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:n}=this._container;return e!=null&&e.mode!==`over`&&e.opened||n!=null&&n.mode!==`over`&&n.opened}static ɵfac=(()=>{let e;return function(r){return(e||(e=$p(t)))(r||t)}})();static ɵcmp=(function(){return Gw({type:t,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(r,a){r&2&&(Um(`margin-left`,a._container._contentMargins.left,`px`)(`margin-right`,a._container._contentMargins.right,`px`),Gm(`mat-drawer-content-hidden`,a._shouldBeHidden()))},features:[LT([{provide:Ye,useExisting:t}]),um],ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,a){r&1&&(Kb(),Xb(0))},encapsulation:2})})()}return t})();var St=(()=>{class t{_elementRef=m(ir$1);_focusTrapFactory=m($t);_focusMonitor=m(Lt);_platform=m(p);_ngZone=m(Be$2);_renderer=m(ji);_interactivityChecker=m(ft$1);_doc=m(Te);_isAnimating=!1;_container=m(Mt,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e===`end`?`end`:`start`,e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=ui$1(e)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(e){(e===`true`||e===`false`||e==null)&&(e=ui$1(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(ui$1(e))}_opened=It(!1);_openedVia=null;_animationStarted=new G;_animationEnd=new G;openedChange=new Ze(!0);_openedStream=this.openedChange.pipe(yr$1(e=>e),Fe(()=>{}));openedStart=this._animationStarted.pipe(yr$1(()=>this.opened),Hs(void 0));_closedStream=this.openedChange.pipe(yr$1(e=>!e),Fe(()=>{}));closedStart=this._animationStarted.pipe(yr$1(()=>!this.opened),Hs(void 0));_destroyed=new G;onPositionChanged=new Ze;_content;_modeChanged=new G;_injector=m(re);_changeDetectorRef=m(t_);constructor(){this.openedChange.pipe(Jv(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,n=this._elementRef.nativeElement;return[e.listen(n,`keydown`,r=>{r.keyCode===27&&!this.disableClose&&!yt$1(r)&&this._ngZone.run(()=>{this.close(),r.stopPropagation(),r.preventDefault()})}),e.listen(n,`transitionend`,this._handleTransitionEvent),e.listen(n,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,n){let r=this._elementRef.nativeElement.querySelector(e);r&&(this._interactivityChecker.isFocusable(r)||(r.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let a=()=>{s(),o(),r.removeAttribute(`tabindex`)},s=this._renderer.listen(r,`blur`,a),o=this._renderer.listen(r,`mousedown`,a)})),r.focus(n))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:Yh(()=>{let n=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(n)&&typeof e.focus==`function`&&e.focus(n)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus)}}_restoreFocus(e){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(e=!this.opened,n){e&&n&&(this._openedVia=n);let r=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||`program`);return e||(this._openedVia=null),r}_setOpen(e,n,r){return e===this.opened?Promise.resolve(e?`open`:`close`):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,e),!e&&n&&this._restoreFocus(r),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(a=>{this.openedChange.pipe(Rt(1)).subscribe(s=>a(s?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){e!==this._isAnimating&&(this._isAnimating=e,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,e))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let n=this._elementRef.nativeElement,r=n.parentNode;e===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),r.insertBefore(this._anchor,n)),r.appendChild(n)):this._anchor&&this._anchor.parentNode.insertBefore(n,this._anchor)}_handleTransitionEvent=e=>{let n=this._elementRef.nativeElement;e.target===n&&this._ngZone.run(()=>{e.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`content`];return Gw({type:t,selectors:[[`mat-drawer`]],viewQuery:function(a,s){if(a&1&&Lm(e,5),a&2){let o;eT(o=tT())&&(s._content=o.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(a,s){a&2&&(wm(`align`,null)(`tabIndex`,s.mode!==`side`?`-1`:null),Um(`visibility`,!s._container&&!s.opened?`hidden`:null),Gm(`mat-drawer-end`,s.position===`end`)(`mat-drawer-over`,s.mode===`over`)(`mat-drawer-push`,s.mode===`push`)(`mat-drawer-side`,s.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(a,s){a&1&&(Kb(),Zi(0,`div`,1,0),Xb(2),el())},dependencies:[Ye],encapsulation:2})})()}return t})();var kt=(()=>{class t{_dir=m(y,{optional:!0});_element=m(ir$1);_ngZone=m(Be$2);_changeDetectorRef=m(t_);_animationDisabled=Ct$1();_transitionsEnabled=!1;_allDrawers;_drawers=new ki;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=ui$1(e)}_autosize=m(ai);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:ui$1(e)}_backdropOverride=null;backdropClick=new Ze;_start=null;_end=null;_left=null;_right=null;_destroyed=new G;_doCheckSubject=new G;_contentMargins={left:null,right:null};_contentMarginChanges=new G;get scrollable(){return this._userContent||this._content}_injector=m(re);constructor(){let e=m(p),n=m(qe);this._dir?.change.pipe(Jv(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),n.change().pipe(Jv(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(od(this._allDrawers),Jv(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(n=>!n._container||n._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(od(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Uv(10),Jv(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,n=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)e+=this._left._getWidth();else if(this._left.mode==`push`){let r=this._left._getWidth();e+=r,n-=r}}if(this._right&&this._right.opened){if(this._right.mode==`side`)n+=this._right._getWidth();else if(this._right.mode==`push`){let r=this._right._getWidth();n+=r,e-=r}}e=e||null,n=n||null,(e!==this._contentMargins.left||n!==this._contentMargins.right)&&(this._contentMargins={left:e,right:n},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(Jv(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!==`side`&&e.openedChange.pipe(Jv(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(Jv(this._drawers.changes)).subscribe(()=>{Yh({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(Jv(Bv(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let n=this._element.nativeElement.classList,r=`mat-drawer-container-has-open`;e?n.add(r):n.remove(r)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position==`end`?(this._end,this._end=e):(this._start,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!==`side`:this._backdropOverride}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],n=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function r(s,o){if(s&1){let l=Zb();Zi(0,`div`,1),Om(`click`,function(){tf(l);let m=Yb();return nf(m._onBackdropClicked())}),el()}if(s&2){let l=Yb();Gm(`mat-drawer-shown`,l._isShowingBackdrop())}}function a(s,o){s&1&&(Zi(0,`mat-drawer-content`),Xb(1,2),el())}return Gw({type:t,selectors:[[`mat-drawer-container`]],contentQueries:function(o,l,c){if(o&1&&Fm(c,me,5)(c,St,5),o&2){let m;eT(m=tT())&&(l._content=m.first),eT(m=tT())&&(l._allDrawers=m)}},viewQuery:function(o,l){if(o&1&&Lm(me,5),o&2){let c;eT(c=tT())&&(l._userContent=c.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(o,l){o&2&&Gm(`mat-drawer-container-explicit-backdrop`,l._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[LT([{provide:Mt,useExisting:t}])],ngContentSelectors:n,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(o,l){o&1&&(Kb(e),Fb(0,r,1,2,`div`,0),Xb(1),Xb(2,1),Fb(3,a,2,0,`mat-drawer-content`)),o&2&&(Pb(l.hasBackdrop?0:-1),iC(3),Pb(l._content?-1:3))},dependencies:[me],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})();var ze=(()=>{class t extends me{static ɵfac=(()=>{let e;return function(r){return(e||(e=$p(t)))(r||t)}})();static ɵcmp=(function(){return Gw({type:t,selectors:[[`mat-sidenav-content`]],hostAttrs:[1,`mat-drawer-content`,`mat-sidenav-content`],features:[LT([{provide:Ye,useExisting:t},{provide:me,useExisting:t}]),um],ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,a){r&1&&(Kb(),Xb(0))},encapsulation:2})})()}return t})();var Et=(()=>{class t extends St{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=ui$1(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=he$1(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=he$1(e)}_fixedBottomGap=0;static ɵfac=(()=>{let e;return function(r){return(e||(e=$p(t)))(r||t)}})();static ɵcmp=(function(){return Gw({type:t,selectors:[[`mat-sidenav`]],hostAttrs:[1,`mat-drawer`,`mat-sidenav`],hostVars:16,hostBindings:function(r,a){r&2&&(wm(`tabIndex`,a.mode!==`side`?`-1`:null)(`align`,null),Um(`top`,a.fixedInViewport?a.fixedTopGap:null,`px`)(`bottom`,a.fixedInViewport?a.fixedBottomGap:null,`px`),Gm(`mat-drawer-end`,a.position===`end`)(`mat-drawer-over`,a.mode===`over`)(`mat-drawer-push`,a.mode===`push`)(`mat-drawer-side`,a.mode===`side`)(`mat-sidenav-fixed`,a.fixedInViewport))},inputs:{fixedInViewport:`fixedInViewport`,fixedTopGap:`fixedTopGap`,fixedBottomGap:`fixedBottomGap`},exportAs:[`matSidenav`],features:[LT([{provide:St,useExisting:t}]),um],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(r,a){r&1&&(Kb(),Zi(0,`div`,1,0),Xb(2),el())},dependencies:[Ye],encapsulation:2})})()}return t})();var Mr=(()=>{class t extends kt{_allDrawers=void 0;_content=void 0;static ɵfac=(()=>{let e;return function(r){return(e||(e=$p(t)))(r||t)}})();static ɵcmp=(function(){let e=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],n=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function r(s,o){if(s&1){let l=Zb();Zi(0,`div`,1),Om(`click`,function(){tf(l);let m=Yb();return nf(m._onBackdropClicked())}),el()}if(s&2){let l=Yb();Gm(`mat-drawer-shown`,l._isShowingBackdrop())}}function a(s,o){s&1&&(Zi(0,`mat-sidenav-content`),Xb(1,2),el())}return Gw({type:t,selectors:[[`mat-sidenav-container`]],contentQueries:function(o,l,c){if(o&1&&Fm(c,ze,5)(c,Et,5),o&2){let m;eT(m=tT())&&(l._content=m.first),eT(m=tT())&&(l._allDrawers=m)}},hostAttrs:[1,`mat-drawer-container`,`mat-sidenav-container`],hostVars:2,hostBindings:function(o,l){o&2&&Gm(`mat-drawer-container-explicit-backdrop`,l._backdropOverride)},exportAs:[`matSidenavContainer`],features:[LT([{provide:Mt,useExisting:t},{provide:kt,useExisting:t}]),um],ngContentSelectors:n,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(o,l){o&1&&(Kb(e),Fb(0,r,1,2,`div`,0),Xb(1),Xb(2,1),Fb(3,a,2,0,`mat-sidenav-content`)),o&2&&(Pb(l.hasBackdrop?0:-1),iC(3),Pb(l._content?-1:3))},dependencies:[ze],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})();var Er=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=om({type:t});static ɵinj=ma({imports:[j,I,j]})}return t})();var si=[`*`];function di(t,i){t&1&&Xb(0)}var Ir=(()=>{class t{constructor(){this.position=$V(),this.portal=GV.required(it),Yh(()=>{this.portalOutlet=new W(document.querySelector(this.position()===`left`?`#layout-left-custom-items`:`#layout-right-custom-items`)),this.portalOutlet.attach(this.portal())})}ngOnDestroy(){this.portalOutlet?.detach()}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Gw({type:t,selectors:[[`showcase-layout-toolbar-menu`]],viewQuery:function(n,r){n&1&&jm(r.portal,it,5),n&2&&nT()},inputs:{position:[1,`position`]},ngContentSelectors:si,decls:1,vars:0,consts:[[`cdkPortal`,``]],template:function(n,r){n&1&&(Kb(),dm(0,di,1,0,`ng-template`,0))},dependencies:[it],encapsulation:2})}}return t})();var li=[`exampleLink`];function ci(t,i){if(t&1){let e=Zb();Zi(0,`button`,12),Om(`click`,function(){tf(e);let r=Yb();return nf(r.clearSearch())}),Zi(1,`mat-icon`),MT(2,`close`),el()()}}function mi(t,i){if(t&1&&(Zi(0,`a`,14,1),MT(2),el()),t&2){let e=Yb().$implicit;bm(`routerLink`,`/demo/`+e.path),iC(2),sl(` `,e.data?.label,` `)}}function ui(t,i){if(t&1&&Fb(0,mi,3,2,`a`,14),t&2){let e=i.$implicit;Pb(e?0:-1)}}function pi(t,i){if(t&1&&(Zi(0,`h3`,13),MT(1),el(),Bb(2,ui,1,1,null,null,Vb),Tm(4,`mat-divider`)),t&2){let e=i.$implicit,n=Yb();iC(),ey(e),iC(),Hb(n.searchedRoutes()[e])}}var Xa=(()=>{class t{constructor(){this.activatedRoute=m(Q),this.demoFileLoaderService=m(cr),this.originalRoutes=Object.groupBy(e[0].children??[],({data:e})=>e?e.cat:null),this.searchedRoutes=at(()=>{let e={},n=this.searchTerm().toLocaleLowerCase();return Object.values(this.originalRoutes).forEach(r=>{r.forEach(a=>{let s=this.getLabelFromData(a.data),o=a.data?.cat??``;s.toLocaleLowerCase().includes(n)&&(e[o]||(e[o]=[]),e[o].push(a))})}),e}),this.categories=Object.values(a),this.searchTerm=UV(``),this.sidenavIsOpen=It(!0),this.exampleLinks=WV(`exampleLink`,{read:ir$1}),Yh(()=>{setTimeout(()=>{this.scrollInToActiveExampleLink()},0)})}getLabelFromData(e){return e&&typeof e.label==`string`?e.label:``}toggleSidenav(){this.sidenavIsOpen.update(e=>!e)}openStackblitz(){let e=this.activatedRoute.snapshot.firstChild;if(!e)return;let n=e.url[0].path;this.demoFileLoaderService.getDemoFiles(n).subscribe(r=>{let a=wr(r,n);ar.openProject(a,{newWindow:!0,openFile:`src/demo.ts`})})}clearSearch(){this.searchTerm.set(``)}scrollInToActiveExampleLink(){let e=this.exampleLinks().find(n=>n.nativeElement.classList.contains(`active`));e&&dr(e.nativeElement,{block:`center`,scrollMode:`if-needed`})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Gw({type:t,selectors:[[`ng-component`]],viewQuery:function(n,r){n&1&&jm(r.exampleLinks,li,5,ir$1),n&2&&nT()},inputs:{searchTerm:[1,`searchTerm`]},outputs:{searchTerm:`searchTermChange`},decls:20,vars:3,consts:[[`sidenav`,``],[`exampleLink`,``],[`position`,`left`],[`mat-icon-button`,``,1,`menu-button`,3,`click`],[`position`,`right`],[`mat-button`,``,`aria-label`,`Open on StackBlitz`,3,`click`],[`svgIcon`,`stackblitz`],[`mode`,`side`,3,`opened`],[1,`search`],[`matInput`,``,`type`,`text`,`placeholder`,`Search`,3,`ngModelChange`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,`aria-label`,`Clear`],[1,`content`],[`matSuffix`,``,`mat-icon-button`,``,`aria-label`,`Clear`,3,`click`],[`matSubheader`,``],[`mat-list-item`,``,`routerLinkActive`,`active`,3,`routerLink`]],template:function(n,r){if(n&1){let a=Zb();Zi(0,`showcase-layout-toolbar-menu`,2)(1,`button`,3),Om(`click`,function(){return r.toggleSidenav()}),Zi(2,`mat-icon`),MT(3,`menu`),el()()(),Zi(4,`showcase-layout-toolbar-menu`,4)(5,`button`,5),Om(`click`,function(){return r.openStackblitz()}),Tm(6,`mat-icon`,6),MT(7,` StackBlitz `),el()(),Zi(8,`mat-sidenav-container`)(9,`mat-sidenav`,7,0)(11,`mat-form-field`,8)(12,`input`,9),ew(),ny(`ngModelChange`,function(o){return tf(a),OT(r.searchTerm,o)||(r.searchTerm=o),nf(o)}),el(),Fb(13,ci,3,0,`button`,10),el(),Zi(14,`mat-nav-list`),Bb(15,pi,5,1,null,null,Vb),el()(),Zi(17,`mat-sidenav-content`)(18,`section`,11),Tm(19,`router-outlet`),el()()()}n&2&&(iC(9),bm(`opened`,r.sidenavIsOpen()),iC(3),ty(`ngModel`,r.searchTerm),nw(),iC(),Pb(r.searchTerm()?13:-1),iC(2),Hb(r.categories))},dependencies:[Ir,Ot,jt,st,Mt$1,wt$1,_n,je$2,mn,zt,Er,Et,Mr,ze,ta,he,Be$1,kr,Sr,Ci,Mi,Si,Ni,Ne,Lo,Nt,Xt,hr$1],styles:[`[_nghost-%COMP%], .content[_ngcontent-%COMP%]{display:flex;flex:1;flex-direction:row}mat-sidenav[_ngcontent-%COMP%]{width:345px;display:flex;flex-direction:column;flex:1}mat-nav-list[_ngcontent-%COMP%]{overflow-y:auto}mat-sidenav-container[_ngcontent-%COMP%]{flex:1}.content[_ngcontent-%COMP%]{height:100%}mat-form-field.search[_ngcontent-%COMP%]{width:100%;margin-bottom:-1.25em}a.active[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-color: var(--%NS%mat-sys-on-secondary-container);--%NS%mat-list-list-item-hover-label-text-color: var( --%NS%mat-sys-on-secondary-container );--%NS%mat-list-list-item-focus-label-text-color: var( --%NS%mat-sys-on-secondary-container );background-color:var(--%NS%mat-sys-secondary-container)!important}`]})}}return t})();export{Xa as DemoIndexComponent};