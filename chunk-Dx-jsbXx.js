import{t as D}from"./chunk-3xqnfOGz.js";import{t as m}from"./chunk-BudkF0Uq.js";import"./chunk-Y-CT6cO6.js";import{c as Ct,f as Hs,j as xs,o as Bs,p as Lt,u as Ee}from"./chunk-C9ayR3AL.js";import{$ as It,An as ma,Bn as pd,H as Gm,Hn as rT,K as HT,Kn as tT,L as Fb,Nt as VT,On as m$1,Ot as Tm,Tn as ky,Ut as Yb,Vn as q,Vt as Xb,W as Gw,Xt as Ze,Zt as Zi,b as $V,bn as ir,cn as eT,ct as Lm,d as it,dn as eu,en as bm,gt as Pb,i as I,ln as el,lt as M$1,nt as KV,pt as Om,qn as t_,qt as Z,rt as Kb,sr as wm,ut as MT,vn as iC,xt as Qw,zn as om}from"./main-3RZXCITO.js";import{t as A}from"./chunk-B-Ohx-Ao.js";import{r as U}from"./chunk-DBAM7YvO.js";import{s as PU}from"./chunk-D5mzviDx.js";var ut=new M$1(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var dt=new M$1(`MatButtonToggleGroup`);var M=class{source;value;constructor(_,t){this.source=_,this.value=t}};var w=(()=>{class o{_changeDetectorRef=m$1(t_);_elementRef=m$1(ir);_focusMonitor=m$1(Lt);_idGenerator=m$1(Ee);_animationDisabled=Ct();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new Ze;constructor(){m$1(it).load(Bs);let t=m$1(dt,{optional:!0}),n=m$1(new ky(`tabindex`),{optional:!0})||``,a=m$1(ut,{optional:!0});this._tabIndex=It(parseInt(n)||0),this.buttonToggleGroup=t,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let n=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);n&&(n.tabIndex=-1),this.tabIndex=0}this.change.emit(new M(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let t=[`button`],n=[`*`];function a(g,r){if(g&1&&(Zi(0,`div`,2),Tm(1,`mat-pseudo-checkbox`,6),el()),g&2){let e=Yb();iC(),bm(`disabled`,e.disabled)}}return Gw({type:o,selectors:[[`mat-button-toggle`]],viewQuery:function(r,e){if(r&1&&Lm(t,5),r&2){let b;eT(b=tT())&&(e._buttonElement=b.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(r,e){r&1&&Om(`focus`,function(){return e.focus()}),r&2&&(wm(`aria-label`,null)(`aria-labelledby`,null)(`id`,e.id)(`name`,null),Gm(`mat-button-toggle-standalone`,!e.buttonToggleGroup)(`mat-button-toggle-checked`,e.checked)(`mat-button-toggle-disabled`,e.disabled)(`mat-button-toggle-disabled-interactive`,e.disabledInteractive)(`mat-button-toggle-appearance-standard`,e.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,KV],appearance:`appearance`,checked:[2,`checked`,`checked`,KV],disabled:[2,`disabled`,`disabled`,KV],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,KV]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:n,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(r,e){if(r&1&&(Kb(),Zi(0,`button`,1,0),Om(`click`,function(){return e._onButtonClick()}),Fb(2,a,2,1,`div`,2),Zi(3,`span`,3),Xb(4),el()(),Tm(5,`span`,4)(6,`span`,5)),r&2){let b=rT(1);bm(`id`,e.buttonId)(`disabled`,e.disabled&&!e.disabledInteractive||null),wm(`role`,e.isSingleSelector()?`radio`:`button`)(`tabindex`,e.disabled&&!e.disabledInteractive?-1:e.tabIndex)(`aria-pressed`,e.isSingleSelector()?null:e.checked)(`aria-checked`,e.isSingleSelector()?e.checked:null)(`name`,e._getButtonName())(`aria-label`,e.ariaLabel)(`aria-labelledby`,e.ariaLabelledby)(`aria-disabled`,e.disabled&&e.disabledInteractive?`true`:null),iC(2),Pb(e.buttonToggleGroup&&(!e.buttonToggleGroup.multiple&&!e.buttonToggleGroup.hideSingleSelectionIndicator||e.buttonToggleGroup.multiple&&!e.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),iC(4),bm(`matRippleTrigger`,b)(`matRippleDisabled`,e.disableRipple||e.disabled)}},dependencies:[xs,m],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return o})();var st=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=om({type:o});static ɵinj=ma({imports:[Hs,w,I]})}return o})();var gt=(()=>{class o{constructor(){this.sourceDirective=m$1(D),this.url=$V(),this.tiles=$V(),this.bounds=$V(),this.scheme=$V(),this.minzoom=$V(),this.maxzoom=$V(),this.attribution=$V(),this.promoteId=$V(),this.volatile=$V(),this.encoding=$V(),this.sparse=$V(),this.sourceDirective.loadSource$.pipe(pd(()=>this.sourceDirective.addSource(this.getVectorSourceSpecification())),U()).subscribe()}ngOnChanges(t){if(this.sourceDirective.sourceId()){if(t.bounds&&!t.bounds.isFirstChange()||t.scheme&&!t.scheme.isFirstChange()||t.minzoom&&!t.minzoom.isFirstChange()||t.maxzoom&&!t.maxzoom.isFirstChange()||t.attribution&&!t.attribution.isFirstChange()||t.promoteId&&!t.promoteId.isFirstChange()||t.volatile&&!t.volatile.isFirstChange()||t.encoding&&!t.encoding.isFirstChange()||t.sparse&&!t.sparse.isFirstChange())this.sourceDirective.refresh();else if(t.url&&!t.url.isFirstChange()||t.tiles&&!t.tiles.isFirstChange()){let n=this.sourceDirective.getSource();if(n===void 0)return;let a=this.url();t.url&&a&&n.setUrl(a);let g=this.tiles();t.tiles&&g&&n.setTiles(g)}}}getVectorSourceSpecification(){return{type:`vector`,url:this.url(),tiles:this.tiles(),bounds:this.bounds(),scheme:this.scheme(),minzoom:this.minzoom(),maxzoom:this.maxzoom(),attribution:this.attribution(),promoteId:this.promoteId(),volatile:this.volatile(),encoding:this.encoding(),sparse:this.sparse()}}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=Gw({type:o,selectors:[[`mgl-vector-source`]],inputs:{url:[1,`url`],tiles:[1,`tiles`],bounds:[1,`bounds`],scheme:[1,`scheme`],minzoom:[1,`minzoom`],maxzoom:[1,`maxzoom`],attribution:[1,`attribution`],promoteId:[1,`promoteId`],volatile:[1,`volatile`],encoding:[1,`encoding`],sparse:[1,`sparse`]},features:[Qw([{directive:D,inputs:[`id`,`id`]}]),eu],decls:0,vars:0,template:function(n,a){},encapsulation:2})}}return o})();var bt=(o,_)=>[o,_];var pt=()=>({preserveDrawingBuffer:!0});var mt=()=>[`https://demotiles.maplibre.org/tiles/{z}/{x}/{y}.pbf`];var ht=()=>({"line-color":`blue`});var Kt=(()=>{class o{constructor(){this.layouts=It({countries:{visibility:`none`},names:{visibility:`none`,"text-field":`{name:latin}`,"text-font":[`Noto Sans Regular`],"text-size":30}})}toggleLayer(t){this.layouts.update(n=>Z(q({},n),{[t.value]:Z(q({},n[t.value]),{visibility:n[t.value].visibility===`visible`?`none`:`visible`})}))}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=Gw({type:o,selectors:[[`showcase-demo`]],decls:12,vars:16,consts:[[3,`mapStyle`,`zoom`,`center`,`canvasContextAttributes`],[`id`,`countries`,3,`tiles`],[`id`,`everything`,`url`,`https://tiles.openfreemap.org/planet`],[`id`,`countries-layer`,`type`,`line`,`source`,`countries`,`sourceLayer`,`countries`,3,`layout`,`paint`],[`id`,`names`,`type`,`symbol`,`source`,`everything`,`sourceLayer`,`place`,3,`layout`],[1,`menu`],[`value`,`names`,3,`change`,`checked`],[`data-cy`,`countries-toggle-button`],[`value`,`countries`,3,`change`,`checked`],[`data-cy`,`countries-toggle-borders`]],template:function(n,a){n&1&&(Zi(0,`mgl-map`,0),Tm(1,`mgl-vector-source`,1)(2,`mgl-vector-source`,2)(3,`mgl-layer`,3)(4,`mgl-layer`,4),el(),Zi(5,`div`,5)(6,`mat-button-toggle`,6),Om(`change`,function(r){return a.toggleLayer(r)}),Zi(7,`span`,7),MT(8,`countries names`),el()(),Zi(9,`mat-button-toggle`,8),Om(`change`,function(r){return a.toggleLayer(r)}),Zi(10,`span`,9),MT(11,`countries border`),el()()()),n&2&&(bm(`mapStyle`,`https://tiles.openfreemap.org/styles/liberty`)(`zoom`,3)(`center`,HT(10,bt,-71.97722138410576,-13.517379300798098))(`canvasContextAttributes`,VT(13,pt)),iC(),bm(`tiles`,VT(14,mt)),iC(2),bm(`layout`,a.layouts().countries)(`paint`,VT(15,ht)),iC(),bm(`layout`,a.layouts().names),iC(2),bm(`checked`,!0),iC(3),bm(`checked`,!0))},dependencies:[PU,gt,A,st,w],styles:[`[_nghost-%COMP%]{display:flex;flex:1}mgl-map[_ngcontent-%COMP%]{height:100%;width:100%}`,`.menu[_ngcontent-%COMP%]{position:absolute;padding:8px}`]})}}return o})();export{Kt as ToggleLayersComponent};