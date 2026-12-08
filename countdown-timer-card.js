/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new r(i,t,s)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,f=m?m.emptyScript:"",_=u.reactiveElementPolyfillSupport,g=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},b=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),r=t.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??b)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[g("elementProperties")]=new Map,y[g("finalized")]=new Map,_?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x=globalThis,A=t=>t,w=x.trustedTypes,S=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+k,T=`<${C}>`,P=document,M=()=>P.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,z="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,O=/>/g,D=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,F=/"/g,j=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),B=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),q=new WeakMap,V=P.createTreeWalker(P,129);function J(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=H;for(let e=0;e<s;e++){const s=t[e];let a,l,d=-1,c=0;for(;c<s.length&&(n.lastIndex=c,l=n.exec(s),null!==l);)c=n.lastIndex,n===H?"!--"===l[1]?n=U:void 0!==l[1]?n=O:void 0!==l[2]?(j.test(l[2])&&(r=RegExp("</"+l[2],"g")),n=D):void 0!==l[3]&&(n=D):n===D?">"===l[0]?(n=r??H,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?D:'"'===l[3]?F:I):n===F||n===I?n=D:n===U||n===O?n=H:(n=D,r=void 0);const h=n===D&&t[e+1].startsWith("/>")?" ":"";o+=n===H?s+T:d>=0?(i.push(a),s.slice(0,d)+E+s.slice(d)+k+h):s+k+(-2===d?e:h)}return[J(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Z{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[l,d]=K(t,e);if(this.el=Z.createElement(l,s),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=V.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(E)){const e=d[o++],s=i.getAttribute(t).split(k),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:s,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?st:Y}),i.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:r}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(k),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],M()),V.nextNode(),a.push({type:2,index:++r});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(k,t+1));)a.push({type:7,index:r}),t+=k.length-1}r++}}static createElement(t,e){const s=P.createElement("template");return s.innerHTML=t,s}}function Q(t,e,s=t,i){if(e===B)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=R(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Q(t,r._$AS(t,e.values),r,i)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??P).importNode(e,!0);V.currentNode=i;let r=V.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new it(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=V.nextNode(),o++)}return V.currentNode=P,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),R(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Z.createElement(J(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new G(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new Z(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new X(this.O(M()),this.O(M()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Q(this,t,e,0),o=!R(t)||t!==this._$AH&&t!==B,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=Q(this,i[s+n],e,n),a===B&&(a=this._$AH[n]),o||=!R(a)||a!==this._$AH[n],a===W?t=W:t!==W&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends Y{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??W)===B)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const rt=x.litHtmlPolyfillSupport;rt?.(Z,X),(x.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new X(e.insertBefore(M(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}nt._$litElement$=!0,nt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:nt});const at=ot.litElementPolyfillSupport;at?.({LitElement:nt}),(ot.litElementVersions??=[]).push("4.2.2");const lt=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],dt=[{label:"30s",seconds:30},{label:"1m",seconds:60},{label:"2m",seconds:120},{label:"5m",seconds:300},{label:"10m",seconds:600},{label:"15m",seconds:900},{label:"30m",seconds:1800},{label:"45m",seconds:2700},{label:"1h",seconds:3600},{label:"2h",seconds:7200}];class ct extends nt{static get properties(){return{config:{},_timers:{state:!0},_tick:{state:!0},_showForm:{state:!0},_editIdx:{state:!0},_formName:{state:!0},_formH:{state:!0},_formM:{state:!0},_formS:{state:!0},_formColor:{state:!0}}}constructor(){super(),this._timers=this._loadTimers(),this._showForm=!1,this._editIdx=-1,this._resetForm()}static getConfigElement(){return document.createElement("ha-count-timer-card-editor")}static getStubConfig(){return{title:"Timers"}}setConfig(t){this.config={...t}}set hass(t){this._hass=t}_storageKey(){return"countdown-timer-card-timers"}_loadTimers(){try{return JSON.parse(localStorage.getItem("countdown-timer-card-timers")||"[]")}catch{return[]}}_saveTimers(){try{localStorage.setItem("countdown-timer-card-timers",JSON.stringify(this._timers))}catch{}}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._interval=setInterval(()=>{this._tick=Date.now()},250)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._interval)}_resetForm(){this._formName="",this._formH=0,this._formM=5,this._formS=0,this._formColor=lt[4]}_totalFormSeconds(){return 3600*(parseInt(this._formH)||0)+60*(parseInt(this._formM)||0)+(parseInt(this._formS)||0)}_applyPreset(t){this._formH=Math.floor(t/3600),this._formM=Math.floor(t%3600/60),this._formS=t%60}_openNew(){this._resetForm(),this._editIdx=-1,this._showForm=!0}_openEdit(t){const e=this._timers[t];e&&(this._formName=e.name,this._formH=Math.floor(e.duration/3600),this._formM=Math.floor(e.duration%3600/60),this._formS=e.duration%60,this._formColor=e.color||lt[4],this._editIdx=t,this._showForm=!0)}_handleSave(){const t=this._totalFormSeconds();if(t<=0)return;const e={name:this._formName.trim()||this._formatDuration(t),duration:t,color:this._formColor,remaining:t,status:"stopped",startedAt:null,pausedRemaining:null},s=[...this._timers];if(this._editIdx>=0){const i=s[this._editIdx];i.duration===t&&(e.remaining=i.remaining,e.status=i.status,e.startedAt=i.startedAt,e.pausedRemaining=i.pausedRemaining),s[this._editIdx]=e}else s.push(e);this._timers=s,this._saveTimers(),this._showForm=!1}_handleDelete(){if(this._editIdx<0)return;const t=[...this._timers];t.splice(this._editIdx,1),this._timers=t,this._saveTimers(),this._showForm=!1}_closeForm(){this._showForm=!1}_start(t){const e=[...this._timers],s={...e[t]},i="paused"===s.status&&null!=s.pausedRemaining?s.pausedRemaining:s.duration;s.startedAt=Date.now(),s.remaining=i,s.pausedRemaining=null,s.status="running",e[t]=s,this._timers=e,this._saveTimers()}_pause(t){const e=[...this._timers],s={...e[t]},i=(Date.now()-s.startedAt)/1e3;s.pausedRemaining=Math.max(0,s.remaining-i),s.status="paused",s.startedAt=null,e[t]=s,this._timers=e,this._saveTimers()}_reset(t){const e=[...this._timers],s={...e[t]};s.status="stopped",s.remaining=s.duration,s.startedAt=null,s.pausedRemaining=null,e[t]=s,this._timers=e,this._saveTimers()}_remove(t){const e=[...this._timers];e.splice(t,1),this._timers=e,this._saveTimers()}_getRemainingSeconds(t){if("stopped"===t.status)return t.duration;if("paused"===t.status)return Math.max(0,t.pausedRemaining||0);if("finished"===t.status)return 0;const e=(Date.now()-t.startedAt)/1e3,s=t.remaining-e;return s<=0?0:s}_formatDuration(t){const e=Math.floor(t/3600),s=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${String(s).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${s}:${String(i).padStart(2,"0")}`}_progressPct(t){const e=this._getRemainingSeconds(t);return t.duration<=0?0:Math.max(0,Math.min(100,e/t.duration*100))}_checkFinished(){let t=!1;const e=this._timers.map(e=>{if("running"===e.status){const s=(Date.now()-e.startedAt)/1e3;if(e.remaining-s<=0)return t=!0,{...e,status:"finished",remaining:0,startedAt:null,pausedRemaining:null}}return e});t&&(this._timers=e,this._saveTimers())}render(){return this.config?(this._checkFinished(),L`
      <ha-card>
        ${!1!==this.config.title?L`<div class="hdr">${this.config.title||"Timers"}</div>`:""}

        <div class="list">
          ${0===this._timers.length?L`<div class="empty">No timers yet — tap + to add one!</div>`:this._timers.map((t,e)=>this._renderTimer(t,e))}
        </div>

        <div class="add-wrap">
          <button class="add-btn" @click=${this._openNew}>
            <span class="add-plus">＋</span> New Timer
          </button>
        </div>

        ${this._showForm?L`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderForm()}
          </div>
        `:W}
      </ha-card>
    `):L``}_renderTimer(t,e){const s=this._getRemainingSeconds(t),i=this._progressPct(t),r=t.color||lt[4],o="finished"===t.status,n="running"===t.status,a="paused"===t.status;return t.status,L`
      <div class="timer-row ${o?"finished":""}" style="--tc:${r}">
        <div class="timer-progress" style="width:${i}%; background:${r}${o?"":"33"}"></div>
        <div class="timer-content">
          <div class="timer-info" @click=${()=>this._openEdit(e)}>
            <div class="timer-name">${t.name}</div>
            <div class="timer-display ${o?"blink":""}" style="color:${o?r:""}">${o?"Done!":this._formatDuration(s)}</div>
          </div>
          <div class="timer-actions">
            ${o?L`
              <button class="tbtn reset" @click=${()=>this._reset(e)} title="Reset">
                <ha-icon icon="mdi:restart"></ha-icon>
              </button>
              <button class="tbtn remove" @click=${()=>this._remove(e)} title="Remove">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            `:n?L`
              <button class="tbtn pause" @click=${()=>this._pause(e)} title="Pause">
                <ha-icon icon="mdi:pause"></ha-icon>
              </button>
              <button class="tbtn reset" @click=${()=>this._reset(e)} title="Reset">
                <ha-icon icon="mdi:restart"></ha-icon>
              </button>
            `:a?L`
              <button class="tbtn play" @click=${()=>this._start(e)} title="Resume" style="color:${r}">
                <ha-icon icon="mdi:play"></ha-icon>
              </button>
              <button class="tbtn reset" @click=${()=>this._reset(e)} title="Reset">
                <ha-icon icon="mdi:restart"></ha-icon>
              </button>
            `:L`
              <button class="tbtn play" @click=${()=>this._start(e)} title="Start" style="color:${r}">
                <ha-icon icon="mdi:play"></ha-icon>
              </button>
            `}
          </div>
        </div>
      </div>
    `}_renderForm(){const t=this._editIdx>=0,e=this._totalFormSeconds();return L`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">${t?"Edit Timer":"New Timer"}</span>
        <button class="savlnk" @click=${()=>this._handleSave()} ?disabled=${e<=0}>Save</button>
      </div>

      <div class="fl">Name <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="inp-row">
        <input type="text" class="ni" placeholder="e.g. Laundry, Pizza, Workout"
               .value=${this._formName}
               @input=${t=>{this._formName=t.target.value}}>
      </div>

      <div class="fl">Duration</div>
      <div class="dur-row">
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="99" placeholder="0"
                 .value=${String(this._formH)}
                 @input=${t=>{this._formH=parseInt(t.target.value)||0}}>
          <span class="dur-label">h</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formM)}
                 @input=${t=>{this._formM=parseInt(t.target.value)||0}}>
          <span class="dur-label">m</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formS)}
                 @input=${t=>{this._formS=parseInt(t.target.value)||0}}>
          <span class="dur-label">s</span>
        </div>
      </div>

      <div class="fl">Quick presets</div>
      <div class="presets">
        ${dt.map(t=>L`
          <button class="preset-btn ${e===t.seconds?"sel":""}"
                  @click=${()=>this._applyPreset(t.seconds)}>${t.label}</button>
        `)}
      </div>

      <div class="fl">Color</div>
      <div class="colr">
        ${lt.map(t=>L`
          <button class="cdot ${t===this._formColor?"sel":""}"
                  style="background:${t}"
                  @click=${()=>{this._formColor=t}}></button>
        `)}
      </div>

      <button class="savbtn" @click=${()=>this._handleSave()} ?disabled=${e<=0}>
        ${t?"Save Timer":"Add Timer"}
      </button>

      ${t?L`
        <button class="delbtn" @click=${()=>this._handleDelete()}>Delete this timer</button>
      `:W}
    `}static get styles(){return o`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; }
      .hdr { padding: 16px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1); }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

      /* Timer rows */
      .timer-row {
        position: relative; overflow: hidden;
        border-radius: 12px; background: var(--sf);
        transition: box-shadow .15s;
      }
      .timer-row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .timer-row.finished { animation: pulse 1.5s ease-in-out 3; }
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: .7; }
      }
      .timer-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px;
        transition: width .25s linear;
        pointer-events: none;
      }
      .timer-content {
        position: relative; z-index: 1;
        display: flex; align-items: center; padding: 12px 14px; gap: 12px;
      }
      .timer-info { flex: 1; min-width: 0; cursor: pointer; }
      .timer-name {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .timer-display {
        font-size: 1.6em; font-weight: 700; font-variant-numeric: tabular-nums;
        line-height: 1.2; color: var(--t1);
      }
      .timer-display.blink { animation: blink-text 1s ease-in-out infinite; }
      @keyframes blink-text {
        0%, 100% { opacity: 1; }
        50% { opacity: .3; }
      }
      .timer-actions { display: flex; gap: 6px; flex-shrink: 0; }
      .tbtn {
        display: flex; align-items: center; justify-content: center;
        width: 40px; height: 40px; border-radius: 50%;
        border: none; background: rgba(0,0,0,.06); cursor: pointer;
        color: var(--t2); transition: .15s;
        --mdc-icon-size: 20px;
      }
      .tbtn:hover { background: rgba(0,0,0,.12); }
      .tbtn.play { background: rgba(0,0,0,.08); }
      .tbtn.play:hover { background: rgba(0,0,0,.15); }
      .tbtn.remove:hover { background: #FFEBEE; color: #C62828; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit; transition: background .15s;
      }
      .add-btn:hover { background: rgba(25,118,210,.06); }
      .add-plus { font-size: 1.1em; }

      /* Overlay + Dialog */
      .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; }
      .dialog {
        position: fixed; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 92%; max-width: 420px; max-height: 85vh;
        overflow-y: auto; background: var(--bg);
        border-radius: 20px; z-index: 1001;
        padding: 16px 20px 24px;
        box-shadow: 0 24px 48px rgba(0,0,0,.3);
        color: var(--t1);
      }

      /* Form */
      .fh {
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 0 12px; position: sticky; top: 0;
        background: var(--bg); z-index: 1;
      }
      .ftit { font-weight: 600; font-size: 1.05em; }
      .ib {
        background: none; border: none; cursor: pointer; font-size: 1em;
        padding: 4px 8px; border-radius: 6px; font-family: inherit;
        color: var(--t2);
      }
      .ib:hover { background: rgba(0,0,0,.06); }
      .savlnk {
        background: none; border: none; font-size: .95em; font-weight: 600;
        cursor: pointer; padding: 4px 8px; font-family: inherit;
        color: var(--a);
      }
      .savlnk:disabled { opacity: .3; cursor: default; }
      .fl {
        font-size: .8em; font-weight: 600;
        color: var(--t2); margin: 16px 0 8px; text-transform: capitalize;
      }
      .inp-row {
        display: flex; align-items: center; gap: 8px;
        background: var(--sf); border-radius: 12px; padding: 8px 12px;
      }
      .ni {
        flex: 1; border: none; background: transparent; font-size: 1em;
        color: var(--t1); outline: none; font-family: inherit;
      }
      .ni::placeholder { color: var(--t2); }

      /* Duration inputs */
      .dur-row {
        display: flex; align-items: center; gap: 6px;
        background: var(--sf); border-radius: 12px; padding: 10px 12px;
        justify-content: center;
      }
      .dur-field { display: flex; align-items: baseline; gap: 2px; }
      .dur-inp {
        width: 52px; border: none; background: transparent; font-size: 1.4em;
        font-weight: 600; text-align: center;
        color: var(--t1); outline: none; font-family: inherit;
        -moz-appearance: textfield;
      }
      .dur-inp::-webkit-outer-spin-button, .dur-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      .dur-inp::placeholder { color: var(--t2); }
      .dur-label { font-size: .8em; font-weight: 600; color: var(--t2); }
      .dur-sep { font-size: 1.4em; font-weight: 600; color: var(--t2); }

      /* Presets */
      .presets { display: flex; flex-wrap: wrap; gap: 6px; }
      .preset-btn {
        padding: 6px 14px; border-radius: 20px;
        border: 1px solid var(--sf); background: var(--sf);
        font-size: .85em; font-weight: 500; cursor: pointer;
        color: var(--t1); font-family: inherit; transition: .15s;
      }
      .preset-btn:hover { border-color: var(--a); color: var(--a); }
      .preset-btn.sel {
        background: var(--a); color: #fff; border-color: var(--a);
      }

      /* Colors */
      .colr { display: flex; gap: 10px; flex-wrap: wrap; }
      .cdot {
        width: 36px; height: 36px; border-radius: 50%;
        border: 3px solid transparent; cursor: pointer; transition: transform .15s;
      }
      .cdot:hover { transform: scale(1.12); }
      .cdot.sel { border-color: var(--t1); transform: scale(1.12); }

      /* Save / Delete */
      .savbtn {
        display: block; width: 100%; margin-top: 20px; padding: 12px;
        border: none; background: var(--a); color: #fff;
        border-radius: 12px; font-size: .9em; font-weight: 600;
        cursor: pointer; font-family: inherit;
      }
      .savbtn:hover { opacity: .88; }
      .savbtn:disabled { opacity: .3; cursor: default; }
      .delbtn {
        display: block; width: 100%; margin-top: 12px; padding: 12px;
        border: none; background: #FFEBEE; color: #C62828;
        border-radius: 12px; font-size: .9em; font-weight: 600;
        cursor: pointer; font-family: inherit;
      }
      .delbtn:hover { background: #FFCDD2; }
    `}getCardSize(){return Math.ceil(1.2*(this._timers?.length||0))+2}}class ht extends nt{static get properties(){return{_config:{state:!0}}}setConfig(t){this._config={...t}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){return this._config?L`
      <div class="editor">
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title||"Timers"}
                 @input=${t=>{this._config={...this._config,title:t.target.value||"Timers"},this._fire()}}>
        </div>
        <p class="note">Timers are managed directly on the card. Add, start, pause, and remove timers from the card UI.</p>
      </div>
    `:L``}static get styles(){return o`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
        --brd: var(--divider-color, #ddd);
      }
      .editor { padding: 0; }
      .fld { margin-bottom: 12px; }
      .fld label { display: block; font-size: .82em; font-weight: 600; color: var(--t2); margin-bottom: 4px; }
      .fld input[type="text"] {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .note { font-size: .85em; color: var(--t2); margin-top: 12px; font-style: italic; }
    `}}customElements.define("ha-count-timer-card",ct),customElements.define("ha-count-timer-card-editor",ht),customElements.get("countdown-timer-card")||customElements.define("countdown-timer-card",ct),customElements.get("countdown-timer-card-editor")||customElements.define("countdown-timer-card-editor",ht),window.customCards=window.customCards||[],window.customCards.push({type:"ha-count-timer-card",name:"HA Count Timer Card",description:"Set quick countdown timers — 15 seconds, 5 minutes, or any custom duration",preview:!0});
