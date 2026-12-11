/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let s=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=a.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&a.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const a=1===t.length?t[0]:e.reduce((e,i,a)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[a+1],t[0]);return new s(a,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:n,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,m=globalThis,g=m.trustedTypes,u=g?g.emptyScript:"",f=m.reactiveElementPolyfillSupport,_=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?u:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!n(t,e),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(t,i,e);void 0!==a&&l(this.prototype,t,a)}}static getPropertyDescriptor(t,e,i){const{get:a,set:s}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:a,set(e){const o=a?.call(this);s?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(e)i.adoptedStyleSheets=a.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of a){const a=document.createElement("style"),s=t.litNonce;void 0!==s&&a.setAttribute("nonce",s),a.textContent=e.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,i);if(void 0!==a&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,a=i._$Eh.get(t);if(void 0!==a&&this._$Em!==a){const t=i.getPropertyOptions(a),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=a;const o=s.fromAttribute(e,t.type);this[a]=o??this._$Ej?.get(a)??o,this._$Em=null}}requestUpdate(t,e,i,a=!1,s){if(void 0!==t){const o=this.constructor;if(!1===a&&(s=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??b)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:a,wrapped:s},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==s||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===a&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,a=this[e];!0!==t||this._$AL.has(e)||void 0===a||this.C(e,void 0,i,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[_("elementProperties")]=new Map,w[_("finalized")]=new Map,f?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,x=t=>t,k=$.trustedTypes,M=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+A,C=`<${T}>`,I=document,D=()=>I.createComment(""),E=t=>null===t||"object"!=typeof t&&"function"!=typeof t,F=Array.isArray,z="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,O=/>/g,Y=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,R=/"/g,H=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),L=Symbol.for("lit-noChange"),j=Symbol.for("lit-nothing"),W=new WeakMap,V=I.createTreeWalker(I,129);function X(t,e){if(!F(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,a=[];let s,o=2===e?"<svg>":3===e?"<math>":"",r=P;for(let e=0;e<i;e++){const i=t[e];let n,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===P?"!--"===l[1]?r=N:void 0!==l[1]?r=O:void 0!==l[2]?(H.test(l[2])&&(s=RegExp("</"+l[2],"g")),r=Y):void 0!==l[3]&&(r=Y):r===Y?">"===l[0]?(r=s??P,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,n=l[1],r=void 0===l[3]?Y:'"'===l[3]?R:U):r===R||r===U?r=Y:r===N||r===O?r=P:(r=Y,s=void 0);const h=r===Y&&t[e+1].startsWith("/>")?" ":"";o+=r===P?i+C:c>=0?(a.push(n),i.slice(0,c)+S+i.slice(c)+A+h):i+A+(-2===c?e:h)}return[X(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),a]};class q{constructor({strings:t,_$litType$:e},i){let a;this.parts=[];let s=0,o=0;const r=t.length-1,n=this.parts,[l,c]=J(t,e);if(this.el=q.createElement(l,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(a=V.nextNode())&&n.length<r;){if(1===a.nodeType){if(a.hasAttributes())for(const t of a.getAttributeNames())if(t.endsWith(S)){const e=c[o++],i=a.getAttribute(t).split(A),r=/([.?@])?(.*)/.exec(e);n.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?tt:"?"===r[1]?et:"@"===r[1]?it:Q}),a.removeAttribute(t)}else t.startsWith(A)&&(n.push({type:6,index:s}),a.removeAttribute(t));if(H.test(a.tagName)){const t=a.textContent.split(A),e=t.length-1;if(e>0){a.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)a.append(t[i],D()),V.nextNode(),n.push({type:2,index:++s});a.append(t[e],D())}}}else if(8===a.nodeType)if(a.data===T)n.push({type:2,index:s});else{let t=-1;for(;-1!==(t=a.data.indexOf(A,t+1));)n.push({type:7,index:s}),t+=A.length-1}s++}}static createElement(t,e){const i=I.createElement("template");return i.innerHTML=t,i}}function K(t,e,i=t,a){if(e===L)return e;let s=void 0!==a?i._$Co?.[a]:i._$Cl;const o=E(e)?void 0:e._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(t),s._$AT(t,i,a)),void 0!==a?(i._$Co??=[])[a]=s:i._$Cl=s),void 0!==s&&(e=K(t,s._$AS(t,e.values),s,a)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,a=(t?.creationScope??I).importNode(e,!0);V.currentNode=a;let s=V.nextNode(),o=0,r=0,n=i[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new Z(s,s.nextSibling,this,t):1===n.type?e=new n.ctor(s,n.name,n.strings,this,t):6===n.type&&(e=new at(s,this,t)),this._$AV.push(e),n=i[++r]}o!==n?.index&&(s=V.nextNode(),o++)}return V.currentNode=I,a}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,a){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),E(t)?t===j||null==t||""===t?(this._$AH!==j&&this._$AR(),this._$AH=j):t!==this._$AH&&t!==L&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>F(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==j&&E(this._$AH)?this._$AA.nextSibling.data=t:this.T(I.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,a="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=q.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(e);else{const t=new G(a,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new q(t)),e}k(t){F(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,a=0;for(const s of t)a===e.length?e.push(i=new Z(this.O(D()),this.O(D()),this,this.options)):i=e[a],i._$AI(s),a++;a<e.length&&(this._$AR(i&&i._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,a,s){this.type=1,this._$AH=j,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=j}_$AI(t,e=this,i,a){const s=this.strings;let o=!1;if(void 0===s)t=K(this,t,e,0),o=!E(t)||t!==this._$AH&&t!==L,o&&(this._$AH=t);else{const a=t;let r,n;for(t=s[0],r=0;r<s.length-1;r++)n=K(this,a[i+r],e,r),n===L&&(n=this._$AH[r]),o||=!E(n)||n!==this._$AH[r],n===j?t=j:t!==j&&(t+=(n??"")+s[r+1]),this._$AH[r]=n}o&&!a&&this.j(t)}j(t){t===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===j?void 0:t}}class et extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==j)}}class it extends Q{constructor(t,e,i,a,s){super(t,e,i,a,s),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??j)===L)return;const i=this._$AH,a=t===j&&i!==j||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==j&&(i===j||a);a&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const st=$.litHtmlPolyfillSupport;st?.(q,Z),($.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class rt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const a=i?.renderBefore??e;let s=a._$litPart$;if(void 0===s){const t=i?.renderBefore??null;a._$litPart$=s=new Z(e.insertBefore(D(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const nt=ot.litElementPolyfillSupport;nt?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const lt=864e5,ct=["#C62828","#EF6C00","#F9A825","#2E7D32","#1565C0","#6A1B9A","#00838F","#4E342E"],dt=["calendar","cake","party-popper","airplane","home","car","gift","heart","ring","baby-carriage","school","briefcase","palm-tree","snowflake","star","trophy","music","paw"],ht={daily:"day",weekly:"week",monthly:"month",yearly:"year"},pt=t=>{const e=!0===t.recurring?"yearly":!!ht[t.recurring]&&t.recurring,i=parseInt(t.interval,10);return{rec:e,interval:e&&i>1?i:1}},mt=t=>String(t).padStart(2,"0"),gt=t=>`${t.getFullYear()}-${mt(t.getMonth()+1)}-${mt(t.getDate())}`,ut=(t,e,i)=>{const a=(e||"").trim().toLowerCase(),s=gt(i);let o=null;for(const e of t||[]){if(a&&!String(e.summary||"").toLowerCase().includes(a))continue;const t=e.start||{};let r,n;if(t.date){if(t.date<s)continue;const[e,i,a]=t.date.split("-").map(Number);r=new Date(e,i-1,a),n=t.date}else{if(!t.dateTime)continue;if(r=new Date(t.dateTime),isNaN(r)||r<i)continue;n=`${gt(r)} ${mt(r.getHours())}:${mt(r.getMinutes())}`}(!o||r<o.at)&&(o={at:r,date:n})}return o?o.date:null},ft=t=>{if(!t||"string"!=typeof t)return"calendar";const e=t.trim();if(!e)return"calendar";return e.replace(/^mdi:/i,"").trim()||"calendar"},_t=t=>{const e=ft(t);return e.includes(":")?e:`mdi:${e}`},vt=t=>class extends t{_resetForm(){const t=new Date;this._formName="",this._formIcon="calendar",this._formColor=ct[0],this._formImage="",this._formImageId="",this._imageUploadBusy=!1,this._imageUploadError="",this._formTextColor="auto",this._formFontFamily="inherit",this._formTextBackdropOpacity=38,this._formType="event",this._formRecurring="never",this._formInterval=1,this._calY=t.getFullYear(),this._calM=t.getMonth(),this._calD=t.getDate(),this._calView="days",this._formHour="",this._formMinute="",this._formWaze="",this._formCalendar="",this._formMatch="",this._emojiOpen=!1}_loadEventIntoForm(t){const e=(t.date||gt(new Date)).split(" "),[i,a,s]=e[0].split("-").map(Number);this._formName=t.name,this._formIcon=ft(t.icon),this._formColor=t.color||ct[0];const o=(this._config?.image_library||this.config?.image_library||[]).find(e=>e.id===t.background_image_id);this._formImageId=o?o.id:"",this._formImage=t.background_image||o?.data||"",this._formTextColor=t.text_color||"auto",this._formFontFamily=t.font_family||"inherit",this._formTextBackdropOpacity=Math.max(0,Math.min(100,Number(t.text_backdrop_opacity??38))),this._formType=t.type||"event";const{rec:r,interval:n}=pt(t);if(this._formRecurring=r||"never",this._formInterval=n,this._calY=i,this._calM=a-1,this._calD=s,e[1]){const[t,i]=e[1].split(":");this._formHour=t||"",this._formMinute=i||""}else this._formHour="",this._formMinute="";this._formWaze=t.waze_entity||"",this._formCalendar=t.calendar_entity||"",this._formMatch=t.match||"",this._calView="days",this._emojiOpen=!1}_buildEventFromForm(){if(!this._formName.trim())return null;const t=String(this._calM+1).padStart(2,"0"),e=String(this._calD).padStart(2,"0"),i=""!==this._formHour&&""!==this._formMinute?`${this._calY}-${t}-${e} ${String(this._formHour).padStart(2,"0")}:${String(this._formMinute).padStart(2,"0")}`:`${this._calY}-${t}-${e}`,a=(this._formCalendar||"").trim();if(a){const t={name:this._formName.trim(),calendar_entity:a,icon:ft(this._formIcon),color:this._formColor,type:this._formType};return(this._formMatch||"").trim()&&(t.match=this._formMatch.trim()),this._formWaze&&this._formWaze.trim()&&(t.waze_entity=this._formWaze.trim()),this._formImageId?t.background_image_id=this._formImageId:this._formImage&&(t.background_image=this._formImage),"auto"!==this._formTextColor&&(t.text_color=this._formTextColor),"inherit"!==this._formFontFamily&&(t.font_family=this._formFontFamily),t.text_backdrop_opacity=Math.max(0,Math.min(100,Number(this._formTextBackdropOpacity??38))),t}const s={name:this._formName.trim(),date:i,icon:ft(this._formIcon),color:this._formColor,type:this._formType,recurring:"never"!==this._formRecurring&&this._formRecurring},o=parseInt(this._formInterval,10);return s.recurring&&o>1&&(s.interval=o),this._formWaze&&this._formWaze.trim()&&(s.waze_entity=this._formWaze.trim()),this._formImageId?s.background_image_id=this._formImageId:this._formImage&&(s.background_image=this._formImage),"auto"!==this._formTextColor&&(s.text_color=this._formTextColor),"inherit"!==this._formFontFamily&&(s.font_family=this._formFontFamily),s.text_backdrop_opacity=Math.max(0,Math.min(100,Number(this._formTextBackdropOpacity??38))),s}_dim(t,e){return new Date(t,e+1,0).getDate()}_fdw(t,e){return new Date(t,e,1).getDay()}_prevM(){0===this._calM?(this._calM=11,this._calY--):this._calM--;const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}_nextM(){11===this._calM?(this._calM=0,this._calY++):this._calM++;const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}_renderDayPicker(t){const e=this._calY,i=this._calM,a=this._dim(e,i),s=this._fdw(e,i),o=new Date(e,i).toLocaleDateString(navigator.language,{month:"long"}),r=Array.from({length:s},()=>null),n=Array.from({length:a},(t,e)=>e+1),l=[...r,...n];return B`
      <div class="calh">
        <div class="calh-btns">
          <button class="calm-btn" @click=${()=>{this._calView="months"}}>${o}</button>
          <button class="calm-btn" @click=${()=>{this._calView="years"}}>${e}</button>
        </div>
      </div>
      <div class="calw">${["S","M","T","W","T","F","S"].map(t=>B`<span>${t}</span>`)}</div>
      <div class="calg">
        ${l.map(a=>null===a?B`<span class="calc"></span>`:B`<button class="calc ${a===this._calD?"sel":""} ${(a=>t.getFullYear()===e&&t.getMonth()===i&&t.getDate()===a)(a)?"tod":""}"
              @click=${()=>{this._calD=a}}>${a}</button>`)}
      </div>
    `}_renderMonthPicker(){const t=Array.from({length:12},(t,e)=>new Date(2e3,e).toLocaleDateString(navigator.language,{month:"short"}));return B`
      <div class="calh">
        <button class="calm-btn" @click=${()=>{this._calView="years"}}>${this._calY}</button>
      </div>
      <div class="month-grid">
        ${t.map((t,e)=>B`
          <button class="month-cell ${e===this._calM?"sel":""}"
                  @click=${()=>{this._calM=e,this._calView="days";const t=this._dim(this._calY,this._calM);this._calD>t&&(this._calD=t)}}>${t}</button>
        `)}
      </div>
    `}_renderYearPicker(){const t=12*Math.floor(this._calY/12)-1,e=Array.from({length:16},(e,i)=>t+i),i=(new Date).getFullYear();return B`
      <div class="calh">
        <span class="calm">${t+1} \u2013 ${t+14}</span>
        <div class="caln">
          <button class="calb" @click=${()=>{this._calY-=12}}>&#8249;</button>
          <button class="calb" @click=${()=>{this._calY+=12}}>&#8250;</button>
        </div>
      </div>
      <div class="year-grid">
        ${e.map(t=>B`
          <button class="year-cell ${t===this._calY?"sel":""} ${t===i?"tod":""}"
                  @click=${()=>{this._calY=t,this._calView="months"}}>${t}</button>
        `)}
      </div>
    `}_onIconPicked(t){this._formIcon=ft(t.detail?.value)}_renderIconField(){return customElements.get("ha-icon-picker")?B`
        <ha-icon-picker
          class="icon-picker"
          label="Icon"
          .value=${_t(this._formIcon)}
          @value-changed=${this._onIconPicked}
        ></ha-icon-picker>
      `:B`
      <div class="fl">Icon</div>
      <div class="tr icon-custom">
        <ha-icon .icon=${_t(this._formIcon)}></ha-icon>
        <input type="text" class="ni" aria-label="Icon" placeholder="icon name (e.g. food, rocket, mdi:bike)"
               .value=${this._formIcon}
               @input=${t=>{this._formIcon=t.target.value}}
               @blur=${t=>{this._formIcon=ft(t.target.value)}}>
      </div>
    `}_imageConfig(){return this._config||this.config||{}}_commitImageLibrary(t){if(this._config)return this._config={...this._config,image_library:t},void this._fire?.();const e=JSON.stringify(this.config?.events||[]);this.config={...this.config,image_library:t},this._persistToHA?.(e)}_handleImagePicked(t){const e=t.currentTarget||t.target,i=e?.files?.[0];if(e&&(e.value=""),!i)return;if(!i.type?.startsWith("image/"))return void(this._imageUploadError="Please choose a valid image file.");if(i.size>12582912)return void(this._imageUploadError="Image is too large. Maximum size is 12 MB.");this._imageUploadBusy=!0,this._imageUploadError="";const a=t=>{this._imageUploadBusy=!1,this._imageUploadError=t},s=new FileReader;s.onerror=()=>a("The image could not be read. Please try another file."),s.onload=()=>{const t=new Image;t.onerror=()=>a("The selected file is not a supported image."),t.onload=()=>{try{const e=Math.min(1,1400/t.width,900/t.height),s=document.createElement("canvas");s.width=Math.max(1,Math.round(t.width*e)),s.height=Math.max(1,Math.round(t.height*e));const o=s.getContext("2d");if(!o)return a("Could not process this image in the browser.");o.drawImage(t,0,0,s.width,s.height),this._formImage=s.toDataURL("image/jpeg",.82),this._formImageId="",this._saveFormImageToLibrary(i.name.replace(/\.[^.]+$/,"")),this._imageUploadBusy=!1,this._imageUploadError=""}catch(t){console.warn("countdown-card: image processing failed",t),a("Could not process this image. Please try another file.")}},t.src=String(s.result||"")},s.readAsDataURL(i)}_clearFormImage(){this._formImage="",this._formImageId=""}_selectLibraryImage(t){const e=(this._imageConfig().image_library||[]).find(e=>e.id===t);if(!e?.data)return this._formImageId="",this._formImage="",void(this._imageUploadError="This saved image is unavailable. Upload it again.");this._formImageId=e.id,this._formImage=e.data,this._imageUploadError=""}_saveFormImageToLibrary(t){if(!this._formImage)return;const e=[...this._imageConfig().image_library||[]],i="img-"+Date.now()+"-"+Math.random().toString(36).slice(2,9),a=String(t||"").trim().replace(/\.[^.]+$/,"")||this._formName.trim()||"Image "+(e.length+1);e.push({id:i,name:a,data:this._formImage}),this._commitImageLibrary(e),this._formImageId=i}_renameLibraryImage(t,e){const i=String(e||"").trim();if(!i)return;const a=(this._imageConfig().image_library||[]).map(e=>e.id===t?{...e,name:i}:e);this._commitImageLibrary(a)}_imageUsage(t){return(this._imageConfig().events||[]).filter(e=>e.background_image_id===t).length}_deleteLibraryImage(t){this._imageUsage(t)>0||(this._commitImageLibrary((this._imageConfig().image_library||[]).filter(e=>e.id!==t)),this._formImageId===t&&this._clearFormImage())}_renderFormBody(t,e,i,a){const s=new Date,o=this._imageConfig().image_library||[];return B`
      <div class="fh">
        <button class="ib" @click=${a} aria-label="Close">✕</button>
        <span class="ftit">${t?"Edit Countdown":"New Countdown"}</span>
        <button class="savlnk" @click=${e} ?disabled=${!this._formName.trim()}>Save</button>
      </div>

      <div class="fl">Title</div>
      <div class="tr">
        <input type="text" class="ni" placeholder="Name your countdown"
               .value=${this._formName}
               @input=${t=>{this._formName=t.target.value}}>
      </div>

      ${this._renderIconField()}
      <div class="icon-grid">
        ${dt.map(t=>B`
          <button class="icon-opt ${t===this._formIcon?"sel":""}"
                  aria-label=${t}
                  @click=${()=>{this._formIcon=t}}>
            <ha-icon .icon=${`mdi:${t}`}></ha-icon>
          </button>
        `)}
      </div>

      <div class="fl">Calendar <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="tr">
        <ha-icon icon="mdi:calendar-sync" style="--mdc-icon-size:20px;color:var(--t2,var(--secondary-text-color,#888));margin-right:4px"></ha-icon>
        <input type="text" class="ni" placeholder="calendar.home"
               .value=${this._formCalendar||""}
               @input=${t=>{this._formCalendar=t.target.value}}>
        ${this._formCalendar?B`
          <button class="time-clear" aria-label="Clear" @click=${()=>{this._formCalendar=""}}>✕</button>
        `:""}
      </div>
      ${this._formCalendar?B`
        <div class="tr" style="margin-top:8px">
          <input type="text" class="ni" placeholder="Only events whose title contains… (optional)"
                 aria-label="Match event title"
                 .value=${this._formMatch||""}
                 @input=${t=>{this._formMatch=t.target.value}}>
        </div>
      `:""}

      ${this._formCalendar?j:B`
      <div class="fl">Pick a date</div>
      <div class="cal">
        ${"years"===this._calView?this._renderYearPicker():"months"===this._calView?this._renderMonthPicker():this._renderDayPicker(s)}
      </div>

      <div class="fl">Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="time-row">
        <input type="number" class="time-inp" min="0" max="23" placeholder="HH"
               .value=${this._formHour}
               @input=${t=>{this._formHour=t.target.value}}>
        <span class="time-sep">:</span>
        <input type="number" class="time-inp" min="0" max="59" placeholder="MM"
               .value=${this._formMinute}
               @input=${t=>{this._formMinute=t.target.value}}>
        ${""!==this._formHour?B`
          <button class="time-clear" aria-label="Clear time" @click=${()=>{this._formHour="",this._formMinute=""}}>✕</button>
        `:""}
      </div>
      `}

      <div class="fl">Pick a color</div>
      <div class="colr">
        ${ct.map(t=>B`
          <button class="cdot ${t===this._formColor?"sel":""}"
                  style="background:${t}"
                  aria-label="Select color ${t}"
                  title="${t}"
                  @click=${()=>{this._formColor=t}}></button>
        `)}
        <label class="cdot custom-color" style="background:${this._formColor}"
               title="Choose a custom color" aria-label="Choose a custom color">
          <input type="color" .value=${this._formColor}
                 @input=${t=>{this._formColor=t.target.value}}>
          <ha-icon icon="mdi:eyedropper-variant"></ha-icon>
        </label>
      </div>

      <div class="fl">Event background image <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="image-upload">
        <input type="file" accept="image/*" aria-label="Upload event background image"
               ?disabled=${this._imageUploadBusy} @change=${this._handleImagePicked}>
        <div class="image-help">Uploading adds the image to this card library and selects it for this event. Maximum file size: 12 MB.</div>
        ${this._imageUploadBusy?B`<div class="image-help">Processing image…</div>`:j}
        ${this._imageUploadError?B`<div class="image-error">${this._imageUploadError}</div>`:j}
        ${this._formImage?B`
          <div class="image-preview">
            <img src=${this._formImage} alt="Selected event background preview">
            <div style="display:flex;flex-direction:column;gap:6px">
              <strong>${o.find(t=>t.id===this._formImageId)?.name||"Selected image"}</strong>
              <button class="time-clear" type="button" aria-label="Remove background image from this event" @click=${this._clearFormImage}>Remove from event</button>
            </div>
          </div>
        `:B`<div class="image-help">No image selected for this event.</div>`}
      </div>
      ${o.length?B`
        <div class="image-library">
          ${o.map(t=>{const e=this._imageUsage(t.id);return B`
              <div class="image-library-item">
                <img src=${t.data} alt="">
                <div class="image-library-info">
                  <input class="ni image-library-name" aria-label="Image name"
                         .value=${t.name||"Image"}
                         @change=${e=>this._renameLibraryImage(t.id,e.target.value)}>
                  <div class="image-library-actions">
                    <button class="time-clear" type="button" @click=${()=>this._selectLibraryImage(t.id)}>Use</button>
                    <button class="time-clear" type="button" ?disabled=${e>0}
                            title=${e?"Used by "+e+" event(s); remove it from those events first.":"Delete saved image"}
                            @click=${()=>this._deleteLibraryImage(t.id)}>Delete</button>
                  </div>
                  <div class="image-help">${e?"Used by "+e+" event(s)":"Not used by any event"}${this._formImageId===t.id?" · Selected":""}</div>
                </div>
              </div>
            `})}
        </div>
      `:j}
      <div class="fl">Text color</div><div class="tr"><select class="ni" aria-label="Text color" .value=${this._formTextColor||"auto"} @change=${t=>{this._formTextColor=t.target.value}}><option value="auto">Automatic</option><option value="#FFFFFF">White</option><option value="#000000">Black</option></select><input type="color" aria-label="Custom text color" .value=${"auto"!==this._formTextColor?this._formTextColor:"#FFFFFF"} @input=${t=>{this._formTextColor=t.target.value}}></div>
      <div class="fl">Font family</div><div class="tr"><select class="ni" aria-label="Font family" .value=${this._formFontFamily||"inherit"} @change=${t=>{this._formFontFamily=t.target.value}}><option value="inherit">Default</option><option value="modern">Modern sans-serif</option><option value="rounded">Rounded</option><option value="serif">Classic serif</option><option value="condensed">Condensed</option><option value="mono">Monospace</option></select></div>
      <div class="fl">Text background darkening (${Math.round(this._formTextBackdropOpacity??38)}%)</div>
      <div class="tr" style="display:block"><input class="ni" type="range" min="0" max="100" step="1" aria-label="Text background darkening" .value=${String(this._formTextBackdropOpacity??38)} @input=${t=>{this._formTextBackdropOpacity=Math.max(0,Math.min(100,Number(t.target.value)))}}></div>
      <div class="image-help">0% disables the dark backing; 100% makes it fully opaque. This setting applies only to this event.</div>
      ${this._formCalendar?j:B`
      <div class="fl">Repeat</div>
      <div class="tg tg-wrap">
        ${["never","daily","weekly","monthly","yearly"].map(t=>B`
          <button class="tb ${this._formRecurring===t?"on":""}"
                  @click=${()=>{this._formRecurring=t}}>${t[0].toUpperCase()+t.slice(1)}</button>
        `)}
      </div>
      ${"never"!==this._formRecurring?B`
        <div class="time-row" style="margin-top:8px">
          <span>Every</span>
          <input type="number" class="time-inp" min="1" max="999" placeholder="1"
                 aria-label="Repeat interval"
                 .value=${String(this._formInterval)}
                 @input=${t=>{this._formInterval=t.target.value}}>
          <span>${ht[this._formRecurring]}${parseInt(this._formInterval,10)>1?"s":""}</span>
        </div>
      `:""}
      `}

      <div class="fl">Waze Travel Time <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="tr">
        <ha-icon icon="mdi:car" style="--mdc-icon-size:20px;color:var(--t2,var(--secondary-text-color,#888));margin-right:4px"></ha-icon>
        <input type="text" class="ni" placeholder="sensor.waze_home_to_work"
               .value=${this._formWaze||""}
               @input=${t=>{this._formWaze=t.target.value}}>
        ${this._formWaze?B`
          <button class="time-clear" aria-label="Clear" @click=${()=>{this._formWaze=""}}>✕</button>
        `:""}
      </div>

      <button class="savbtn" @click=${e} ?disabled=${!this._formName.trim()}>Save</button>

      ${t?B`
        <button class="delbtn" @click=${i}>Delete this countdown</button>
      `:j}
    `}},bt=o`
  /* Form header */
  .fh {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 0 12px; position: sticky; top: 0;
    background: var(--bg, var(--card-background-color, #fff)); z-index: 1;
  }
  .ftit { font-weight: 600; font-size: 1.05em; }
  .ib {
    background: none; border: none; cursor: pointer; font-size: 1em;
    padding: 4px 8px; border-radius: 6px; font-family: inherit;
    color: var(--t2, var(--secondary-text-color, #888));
  }
  .ib:hover { background: rgba(0,0,0,.06); }
  .savlnk {
    background: none; border: none; font-size: .95em; font-weight: 600;
    cursor: pointer; padding: 4px 8px; font-family: inherit;
    color: var(--a, var(--primary-color, #1976D2));
  }
  .savlnk:disabled { opacity: .3; cursor: default; }

  .fl {
    font-size: .8em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin: 16px 0 8px; text-transform: capitalize;
  }

  /* Title row */
  .tr {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .emb { font-size: 1.6em; background: none; border: none; cursor: pointer; padding: 2px; line-height: 1; }

  /* Icon grid */
  .icon-grid {
    display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px;
    margin-top: 8px; padding: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px;
  }
  .icon-opt {
    display: flex; align-items: center; justify-content: center;
    background: none; border: 2px solid transparent;
    border-radius: 8px; padding: 8px; cursor: pointer;
    color: var(--t2, var(--secondary-text-color, #888));
    transition: .15s;
  }
  .icon-opt:hover { background: rgba(0,0,0,.06); }
  .icon-opt.sel {
    border-color: var(--a, var(--primary-color, #1976D2));
    color: var(--a, var(--primary-color, #1976D2));
    background: rgba(25,118,210,.08);
  }
  .icon-opt ha-icon { --mdc-icon-size: 20px; }
  .icon-picker {
    display: block;
    width: 100%;
    margin-top: 16px;
  }
  .icon-custom ha-icon {
    --mdc-icon-size: 22px;
    color: var(--a, var(--primary-color, #1976D2));
    flex-shrink: 0;
  }
  .ni {
    flex: 1; border: none; background: transparent; font-size: 1em;
    color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit;
  }
  .ni::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }



  /* Calendar */
  .cal {
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 12px;
  }
  .calh { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .calm { font-weight: 600; font-size: .95em; text-transform: capitalize; }
  .caln { display: flex; gap: 8px; }
  .calb {
    background: none; border: none; font-size: 1.3em; cursor: pointer;
    color: var(--a, var(--primary-color, #1976D2)); padding: 0 6px; font-family: inherit;
  }
  .calw {
    display: grid; grid-template-columns: repeat(7, 1fr);
    text-align: center; font-size: .7em; font-weight: 600;
    color: var(--t2, var(--secondary-text-color, #888));
    margin-bottom: 4px; text-transform: uppercase;
  }
  .calg { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
  .calc {
    aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
    border: none; background: none; border-radius: 50%;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .calc:hover:not(.empty) { background: rgba(0,0,0,.06); }
  .calc.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .calc.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 700; }

  /* Month picker */
  .month-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .month-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer; text-transform: capitalize;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .month-cell:hover { background: rgba(0,0,0,.06); }
  .month-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  /* Year picker */
  .year-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .year-cell {
    padding: 10px 4px; border: none; background: none; border-radius: 8px;
    font-size: .85em; cursor: pointer;
    color: var(--t1, var(--primary-text-color, #333));
    font-family: inherit; transition: background .1s;
  }
  .year-cell:hover { background: rgba(0,0,0,.06); }
  .year-cell.tod { color: var(--a, var(--primary-color, #1976D2)); font-weight: 700; }
  .year-cell.sel { background: var(--a, var(--primary-color, #1976D2)); color: #fff; font-weight: 600; }

  .calh-btns { display: flex; gap: 4px; }
  .calm-btn {
    background: none; border: none; cursor: pointer; padding: 4px 8px;
    font-weight: 600; font-size: .95em; text-transform: capitalize;
    color: var(--a, var(--primary-color, #1976D2)); font-family: inherit;
    border-radius: 6px;
  }
  .calm-btn:hover { background: rgba(0,0,0,.06); }

  /* Colors */
  .colr { display: flex; gap: 10px; flex-wrap: wrap; }
  .image-upload { display: flex; flex-direction: column; gap: 8px; }
  .image-upload input[type="file"] { width: 100%; font-size: .85em; color: var(--t2); }
  .image-help { font-size: .78em; color: var(--t2); }
  .image-preview { display: flex; align-items: center; gap: 10px; }
  .image-preview img { width: 112px; height: 64px; object-fit: cover; border-radius: 8px; }
  .image-error { font-size: .8em; color: var(--error-color, #C62828); }
  .image-library { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
  .image-library-item { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 10px; background: var(--sf, var(--secondary-background-color, #f5f5f5)); }
  .image-library-item > img { width: 76px; height: 56px; object-fit: cover; border-radius: 6px; flex-shrink: 0; }
  .image-library-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .image-library-name { min-width: 0; font-size: .9em; font-weight: 600; }
  .image-library-actions { display: flex; gap: 8px; align-items: center; }
  .image-library-actions button:disabled { opacity: .35; cursor: not-allowed; }
  .cdot {
    width: 36px; height: 36px; border-radius: 50%;
    border: 3px solid transparent; cursor: pointer; transition: transform .15s;
  }
  .cdot:hover { transform: scale(1.12); }
  .cdot.sel { border-color: var(--t1, var(--primary-text-color, #333)); transform: scale(1.12); }

  /* Toggle groups */
  .tg {
    display: flex;
    background: var(--sf, var(--secondary-background-color, #f0f0f0));
    border-radius: 10px; padding: 3px; overflow: hidden;
  }
  .tb {
    flex: 1; padding: 8px 12px; border: none; background: transparent;
    font-size: .82em; font-weight: 500; cursor: pointer; border-radius: 8px;
    color: var(--t2, var(--secondary-text-color, #888));
    font-family: inherit; transition: .15s;
  }
  .tb.on {
    background: var(--bg, var(--card-background-color, #fff));
    color: var(--t1, var(--primary-text-color, #333));
    box-shadow: 0 1px 4px rgba(0,0,0,.1); font-weight: 600;
  }

  /* Time picker */
  .time-row {
    display: flex; align-items: center; gap: 8px;
    background: var(--sf, var(--secondary-background-color, #f5f5f5));
    border-radius: 12px; padding: 8px 12px;
  }
  .time-inp {
    width: 56px; border: none; background: transparent; font-size: 1.1em;
    text-align: center; color: var(--t1, var(--primary-text-color, #333));
    outline: none; font-family: inherit; -moz-appearance: textfield;
  }
  .time-inp::-webkit-outer-spin-button, .time-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
  .time-inp::placeholder { color: var(--t2, var(--secondary-text-color, #aaa)); }
  .time-sep { font-size: 1.2em; font-weight: 600; color: var(--t2, var(--secondary-text-color, #888)); }
  .time-clear {
    background: none; border: none; cursor: pointer; font-size: .85em;
    color: var(--t2, var(--secondary-text-color, #888)); padding: 4px 8px;
    border-radius: 6px; font-family: inherit;
  }
  .time-clear:hover { background: rgba(0,0,0,.06); }

  /* Save (bottom) */
  .savbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: var(--a, var(--primary-color, #1976D2)); color: #fff;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .savbtn:hover { opacity: .88; }
  .savbtn:disabled { opacity: .3; cursor: default; }

  /* Delete */
  .delbtn {
    display: block; width: 100%; margin-top: 20px; padding: 12px;
    border: none; background: #FFEBEE; color: #C62828;
    border-radius: 12px; font-size: .9em; font-weight: 600;
    cursor: pointer; font-family: inherit;
  }
  .delbtn:hover { background: #FFCDD2; }
`;class yt extends(vt(rt)){static get properties(){return{config:{},_tick:{state:!0},_activeIndex:{state:!0},_swipeOffset:{state:!0},_swipeDirection:{state:!0},_swipeAnimation:{state:!0},_transitionState:{state:!0},_formats:{state:!0},_showForm:{state:!0},_editIdx:{state:!0},_formName:{state:!0},_formIcon:{state:!0},_formColor:{state:!0},_formImage:{state:!0},_formImageId:{state:!0},_formTextColor:{state:!0},_formFontFamily:{state:!0},_formTextBackdropOpacity:{state:!0},_imageUploadBusy:{state:!0},_imageUploadError:{state:!0},_formType:{state:!0},_formRecurring:{state:!0},_formInterval:{state:!0},_calY:{state:!0},_calM:{state:!0},_calD:{state:!0},_calView:{state:!0},_emojiOpen:{state:!0},_formHour:{state:!0},_formMinute:{state:!0},_formWaze:{state:!0},_formCalendar:{state:!0},_formMatch:{state:!0}}}constructor(){super(),this._formats=this._loadFormats(),this._activeIndex=0,this._swipeOffset=0,this._swipeDirection=0,this._swipeAnimation=0,this._transitionState=null,this._transitionSequence=0,this._transitionTimer=null,this._pointerStart=null,this._suppressSwipeClick=!1,this._rotationTimer=null,this._calendars={},this._showForm=!1,this._editIdx=-1,this._resetForm()}static getConfigElement(){return document.createElement("ha-countdown-editor")}static getStubConfig(){const t=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,e=e=>{const i=new Date;return i.setDate(i.getDate()+e),t(i)},i=new Date,a=t(new Date(i.getFullYear(),i.getMonth()+1,1));return{title:"Countdowns",show_past:!0,events:[{name:"Gym",date:e(0),icon:"trophy",color:"#2E7D32",recurring:"daily"},{name:"Team Meeting",date:e(2),icon:"briefcase",color:"#EF6C00",recurring:"weekly"},{name:"Pay Rent",date:a,icon:"home",color:"#6A1B9A",recurring:"monthly"},{name:"Summer Vacation",date:e(21),icon:"airplane",color:"#1565C0"},{name:"Sarah's Birthday",date:"1990-03-15",icon:"cake",color:"#7B1FA2",recurring:"yearly"},{name:"Got our Dog",date:"2022-06-10",icon:"paw",color:"#4E342E"},{name:"Bought the House",date:"2019-11-20",icon:"home",color:"#00838F"}]}}setConfig(t){if(null!=t.events&&!Array.isArray(t.events))throw new Error('countdown-card: "events" must be a list');const e={...t,events:t.events||[]};e.card_id||(e.card_id=`cc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`),clearTimeout(this._transitionTimer),this._transitionTimer=null,this._transitionState=null,this.config=e,this._activeIndex=0,this._refreshCalendars()}set hass(t){const e=this._hass;if(this._hass=t,!e)return this._refreshCalendars(),void this.requestUpdate();this._refreshCalendars(this._calendarIds().filter(i=>e.states[i]!==t.states[i]));const i=(this.config?.events||[]).map(t=>t.waze_entity).filter(Boolean);for(const a of i)if(e.states[a]!==t.states[a]){this.requestUpdate();break}}_calendarIds(){return[...new Set((this.config?.events||[]).map(t=>t.calendar_entity).filter(Boolean))]}_refreshCalendars(t=[]){if(!this._hass?.callApi)return;const e=Date.now();for(const i of this._calendarIds()){const a=this._calendars[i];if(a?.pending)continue;if(a&&e-a.at<9e5&&!t.includes(i))continue;this._calendars[i]={...a||{events:[]},pending:!0,at:a?.at||0};const s=new Date;s.setHours(0,0,0,0);const o=new Date(s.getTime()+3456e7);this._hass.callApi("GET",`calendars/${i}?start=${encodeURIComponent(s.toISOString())}&end=${encodeURIComponent(o.toISOString())}`).then(t=>({events:Array.isArray(t)?t:[]})).catch(t=>(console.warn(`countdown-card: could not read ${i}`,t),{events:this._calendars[i]?.events||[]})).then(({events:t})=>{this._calendars[i]={events:t,at:Date.now(),pending:!1},this.requestUpdate()})}}_getWazeInfo(t){if(!t||!this._hass)return null;const e=this._hass.states[t];if(!e||"unavailable"===e.state||"unknown"===e.state)return null;const i=parseFloat(e.state);if(isNaN(i))return null;const a=Math.round(i),s=e.attributes.distance,o=e.attributes.route;let r=a>=60?`${Math.floor(a/60)}h ${a%60}m`:`${a} min`;return s&&(r+=` · ${Math.round(10*s)/10} km`),{label:r,route:o,mins:a,dist:s}}connectedCallback(){super.connectedCallback(),this._tick=Date.now(),this._timer=setInterval(()=>{this._tick=Date.now(),this._refreshCalendars()},1e3),this._syncRotationTimer()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._timer),clearInterval(this._rotationTimer),this._rotationTimer=null,clearTimeout(this._transitionTimer),this._transitionTimer=null,this._transitionState=null}updated(t){t.has("config")&&this._syncRotationTimer()}_syncRotationTimer(){if(clearInterval(this._rotationTimer),this._rotationTimer=null,!this.isConnected||!1===this.config?.auto_rotate)return;const t=Number(this.config?.rotate_interval??10);if(!Number.isFinite(t)||t<=0)return;const e=Math.max(1e3,Math.min(36e5,1e3*t));this._rotationTimer=setInterval(()=>{const t=this._processEvents().length;t>1?this._advanceEvent(1,t):this._activeIndex=0},e)}_prefersReducedMotion(){return"undefined"!=typeof window&&!0===window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches}_advanceEvent(t,e=this._processEvents().length,i=0){if(e<2||this._transitionState)return;this._swipeDirection=t<0?-1:1,this._swipeAnimation++;const a=(this._activeIndex%e+e)%e,s=(a+this._swipeDirection+e)%e;if(this._swipeOffset=0,"instant"===this.config?.swipe_effect||this._prefersReducedMotion())return void(this._activeIndex=s);const o="vertical"===this.config?.swipe_direction?"y":"x",r=this.shadowRoot?.querySelector(".single-swipe")?.getBoundingClientRect(),n="y"===o?r?.height||0:r?.width||0,l=n?Math.max(-n,Math.min(n,Number(i)||0)):Number(i)||0,c=Math.max(100,Math.min(1500,Number(this.config?.transition_duration??300))),d=++this._transitionSequence;this._transitionState={fromIndex:a,toIndex:s,direction:this._swipeDirection,axis:o,startOffset:l,duration:c,token:d},clearTimeout(this._transitionTimer),this._transitionTimer=setTimeout(()=>this._finishTransition(d),c+100)}_finishTransition(t){const e=this._transitionState;!e||null!=t&&e.token!==t||(clearTimeout(this._transitionTimer),this._transitionTimer=null,this._activeIndex=e.toIndex,this._transitionState=null,this._swipeOffset=0)}_onSwipeAnimationEnd(t){t.target===t.currentTarget&&this._finishTransition()}_onSwipeStart(t){if(!(this._transitionState||this._processEvents().length<2||"mouse"===t.pointerType&&0!==t.button)){this._pointerStart={id:t.pointerId,x:t.clientX,y:t.clientY,lastX:t.clientX,horizontal:!1},this._swipeDirection=0,clearInterval(this._rotationTimer),this._rotationTimer=null;try{t.currentTarget.setPointerCapture(t.pointerId)}catch(t){}}}_onSwipeMove(t){const e=this._pointerStart;if(!e||e.id!==t.pointerId)return;const i=t.clientX-e.x,a=t.clientY-e.y,s="vertical"===this.config?.swipe_direction,o=s?a:i,r=s?i:a;!e.horizontal&&Math.abs(o)>8&&Math.abs(o)>1.2*Math.abs(r)&&(e.horizontal=!0),e.horizontal&&(t.preventDefault(),s?e.lastY=t.clientY:e.lastX=t.clientX,this._swipeOffset=o)}_onSwipeEnd(t){const e=this._pointerStart;if(!e||e.id!==t.pointerId)return;this._pointerStart=null;const i="vertical"===this.config?.swipe_direction,a=i?t.clientY-e.y:t.clientX-e.x,s=t.currentTarget.getBoundingClientRect(),o=i?s.height||1:s.width||1,r=Math.max(36,Math.min(90,.18*o));e.horizontal&&Math.abs(a)>=r&&(this._suppressSwipeClick=!0,this._advanceEvent(a<0?1:-1,void 0,a),setTimeout(()=>{this._suppressSwipeClick=!1},400)),this._swipeOffset=0,this._syncRotationTimer()}_onSwipeCancel(t){this._pointerStart&&this._pointerStart.id===t.pointerId&&(this._pointerStart=null,this._swipeOffset=0,this._syncRotationTimer())}_onSwipeKeydown(t){const e="vertical"===this.config?.swipe_direction,i=e?"ArrowUp":"ArrowLeft",a=e?"ArrowDown":"ArrowRight";t.key!==i&&t.key!==a||(t.preventDefault(),this._advanceEvent(t.key===i?-1:1),this._syncRotationTimer())}_currentEvent(t){if(!t?.length)return null;return t[((Number.isInteger(this._activeIndex)?this._activeIndex:0)%t.length+t.length)%t.length]}_allEvents(){const t=new Date;return(this.config.events||[]).map((e,i)=>{const a=e.background_image||(this.config.image_library||[]).find(t=>t.id===e.background_image_id)?.data;if(!e.calendar_entity)return{...e,background_image:a,_idx:i};const s=this._calendars?.[e.calendar_entity]?.events;return{...e,background_image:a,_idx:i,date:ut(s,e.match,t)||"",recurring:!1,interval:void 0}})}_processEvents(){const t=new Date;t.setHours(0,0,0,0);const e=t.getTime(),i=!1!==this.config.show_past,a=new Date,s=this._allEvents().filter(t=>"string"==typeof t.date&&t.date).map(i=>{const s=i.date.split(" "),[o,r,n]=s[0].split("-").map(Number);let l=0,c=0;if(s[1]){const[t,e]=s[1].split(":").map(Number);l=t||0,c=e||0}const d=!!s[1],h=new Date(o,r-1,n,l,c);let p=new Date(h);const{rec:m,interval:g}=pt(i),u=d?a.getTime():e;m&&(p=this._nextOccurrence(h,m,g,t,u,l,c));let f=t.getFullYear()-h.getFullYear();const _=t.getMonth()-h.getMonth();(_<0||0===_&&t.getDate()<h.getDate())&&f--;const v="yearly"===m?p.getFullYear()-h.getFullYear():0,b=p.getTime()-(d?a.getTime():e),y=d?b/lt:Math.round(b/lt),w=d?b>=0&&b<lt:0===Math.round(b/lt);return{...i,icon:i.icon||"calendar",originalDate:h,targetDate:p,diff:y,absDiff:Math.abs(y),isToday:!d&&w,isPast:d?b<0:y<0,hasTime:d,diffMs:b,yearsElapsed:f,yearsAtTarget:v}}),o=i?s:s.filter(t=>!t.isPast);return"automatic"===this.config.sort_mode?o.sort((t,e)=>t.isToday!==e.isToday?t.isToday?-1:1:t.isPast||e.isPast?t.isPast&&e.isPast?e.diff-t.diff:t.isPast?1:-1:t.diff-e.diff):o.sort((t,e)=>(t._idx??0)-(e._idx??0)),o}_nextOccurrence(t,e,i,a,s,o,r){if(t.getTime()>=s)return t;const n=t.getFullYear(),l=t.getMonth(),c=t.getDate();let d,h;if("daily"===e||"weekly"===e){const t="weekly"===e?7:1;h=Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(n,l,c))/lt)/t,d=e=>new Date(n,l,c+e*t,o,r)}else{const t="monthly"===e?1:12;h=(12*(a.getFullYear()-n)+(a.getMonth()-l))/t,d=e=>{const i=new Date(n,l+e*t,1),a=new Date(i.getFullYear(),i.getMonth()+1,0).getDate();return new Date(i.getFullYear(),i.getMonth(),Math.min(c,a),o,r)}}const p=Math.floor(h/i)*i,m=d(p);return m.getTime()<s?d(p+i):m}_progressPct(t){if(t.isToday||t.isPast)return 0;const e=Date.now(),i=t.targetDate.getTime(),{rec:a,interval:s}=pt(t);let o;if(o="daily"===a?lt*s:"weekly"===a?6048e5*s:"monthly"===a?2592e6*s:"yearly"===a?31536e6*s:i-t.originalDate.getTime(),o<=0)return 0;const r=i-e;return Math.max(0,Math.min(100,r/o*100))}_fmt(t){const e=this.config.date_format;if(!e)return t.toLocaleDateString(navigator.language,{weekday:"short",day:"numeric",month:"short",year:"numeric"});const i=t.getDate(),a=t.getMonth()+1,s=t.getFullYear(),o=t=>String(t).padStart(2,"0"),r={YYYY:String(s),YY:String(s).slice(-2),MMMM:["January","February","March","April","May","June","July","August","September","October","November","December"][a-1],MMM:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][a-1],MM:o(a),DD:o(i),ddd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][t.getDay()],D:String(i),M:String(a)};return e.replace(/YYYY|YY|MMMM|MMM|MM|DD|ddd|D|M/g,t=>r[t])}_color(t){if(t.color)return t.color;let e=0;for(let i=0;i<t.name.length;i++)e=t.name.charCodeAt(i)+((e<<5)-e);return`hsl(${(e%360+360)%360}, 55%, 45%)`}_t(t,e){const i=this.config?.strings?.[t];if(null!=i&&""!==i)return i;const a=this.config?.language||"auto",s="auto"===a?this._hass?.language||this._hass?.locale?.language||navigator.language||"en":a;return(String(s).toLowerCase().startsWith("pt")?{today:"Hoje!",left:"restantes",ago:"atrás",day:"dia",days:"dias",weeks:"semanas",month:"mês",months:"meses",year:"ano",years:"anos",turns:"há",upcoming:"Próximos",past:"Passados",today_label:"hoje",hours:"horas"}:{today:"Today!",left:"left",ago:"ago",day:"day",days:"days",weeks:"weeks",month:"month",months:"months",year:"year",years:"years",turns:"years ago",upcoming:"Upcoming",past:"Past",today_label:"today",hours:"hours"})[t]??e}_FORMATS=["days","weeks","months","years","ym","detail"];_evtKey(t){const e=t.calendar_entity?`${t.calendar_entity}|${t.match||""}`:t.date;return`${this.config?.card_id||""}|${t.name}|${e}`}_loadFormats(){try{return JSON.parse(localStorage.getItem("countdown-card-formats")||"{}")}catch{return{}}}_saveFormats(){try{localStorage.setItem("countdown-card-formats",JSON.stringify(this._formats))}catch{}}_getFormat(t){return this._formats[this._evtKey(t)]||"days"}_cycleFormat(t,e){e.stopPropagation();const i=this._evtKey(t),a=this._formats[i]||"days",s=this._FORMATS.indexOf(a);this._formats={...this._formats,[i]:this._FORMATS[(s+1)%this._FORMATS.length]},this._saveFormats()}_detailedBreakdown(t){const e=t.isPast?t.targetDate:new Date,i=t.isPast?new Date:t.targetDate;let a=i.getFullYear()-e.getFullYear(),s=i.getMonth()-e.getMonth(),o=i.getDate()-e.getDate();if(o<0){s--;o+=new Date(i.getFullYear(),i.getMonth(),0).getDate()}s<0&&(a--,s+=12);const r=[];return a>0&&r.push(`${a}y`),s>0&&r.push(`${s}m`),(o>0||0===r.length)&&r.push(`${o}d`),r.join(" ")}_ymBreakdown(t){const e=t.isPast?t.targetDate:new Date,i=t.isPast?new Date:t.targetDate;let a=i.getFullYear()-e.getFullYear(),s=i.getMonth()-e.getMonth();i.getDate()<e.getDate()&&s--,s<0&&(a--,s+=12);const o=[];return a>0&&o.push(`${a}y`),(s>0||0===o.length)&&o.push(`${s}m`),o.join(" ")}_calcWeeks(t){return Math.round(t/7*10)/10}_calcMonths(t,e){let i=12*(e.getFullYear()-t.getFullYear())+(e.getMonth()-t.getMonth());return e.getDate()<t.getDate()&&i--,Math.max(0,i)}_calcYears(t,e){let i=e.getFullYear()-t.getFullYear();const a=e.getMonth()-t.getMonth();return(a<0||0===a&&e.getDate()<t.getDate())&&i--,Math.max(0,i)}_timedCountdown(t){const e=Math.max(0,Math.floor(t.diffMs/1e3)),i=Math.floor(e/86400),a=Math.floor(e%86400/3600),s=Math.floor(e%3600/60),o=e%60;return{days:i,clock:`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(o).padStart(2,"0")}`}}_val(t){if(t.isToday)return"";if(t.hasTime&&!t.isPast)return this._timedCountdown(t).days;const e=this._getFormat(t),i=Math.round(t.absDiff),a=t.isPast?t.targetDate:new Date,s=t.isPast?new Date:t.targetDate;switch(e){case"weeks":{const t=this._calcWeeks(i);return t%1==0?t:t.toFixed(1)}case"months":return this._calcMonths(a,s);case"years":{const t=this._calcYears(a,s);return t>0?t:this._calcMonths(a,s)}case"ym":return this._ymBreakdown(t);case"detail":return this._detailedBreakdown(t);default:return i}}_lbl(t){if(t.isToday)return this._t("today","Today!");if(t.hasTime&&!t.isPast){return`${1===this._timedCountdown(t).days?this._t("day","day"):this._t("days","days")} ${this._t("left","left")}`}const e=this._getFormat(t),i=t.isPast?this._t("ago","ago"):this._t("left","left");switch(e){case"weeks":return`${this._t("weeks","weeks")} ${i}`;case"months":return 1===this._calcMonths(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate)?`${this._t("month","month")} ${i}`:`${this._t("months","months")} ${i}`;case"years":{const e=this._calcYears(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate);if(e>0)return 1===e?`${this._t("year","year")} ${i}`:`${this._t("years","years")} ${i}`;return 1===this._calcMonths(t.isPast?t.targetDate:new Date,t.isPast?new Date:t.targetDate)?`${this._t("month","month")} ${i}`:`${this._t("months","months")} ${i}`}case"ym":case"detail":return i;default:return 1===Math.round(t.absDiff)?`${this._t("day","day")} ${i}`:`${this._t("days","days")} ${i}`}}_notify(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async _persistToHA(t){if(!this._hass)return;const e=window.location.pathname.match(/^\/([^/]+)/);let i,a=e?e[1]:null;"lovelace"===a&&(a=null);try{i=await this._hass.callWS({type:"lovelace/config",url_path:a})}catch(t){return console.warn("countdown-card: failed to read dashboard config",t),void this._notify("Countdown card: this dashboard is in YAML mode, so countdowns can’t be saved and will be lost on reload. Switch the dashboard to UI (storage) mode, or edit the card’s YAML directly to add events.")}const s=this.config.card_id,o=[...this.config.events],r=e=>{if(!e||"object"!=typeof e)return!1;if(Array.isArray(e)){for(let i=0;i<e.length;i++){const a=e[i];if("custom:ha-countdown"===a?.type)if(a.card_id){if(a.card_id===s)return e[i]={...a,events:o,image_library:[...this.config.image_library||[]]},!0}else if(null==t||JSON.stringify(a.events||[])===t)return e[i]={...a,card_id:s,events:o,image_library:[...this.config.image_library||[]]},!0;if(r(a))return!0}return!1}for(const t of Object.keys(e))if(r(e[t]))return!0;return!1};if(!r(i))return console.warn("countdown-card: could not locate card in dashboard config"),void this._notify("Countdown card: couldn’t find this card in the dashboard configuration, so the countdown was not saved.");try{await this._hass.callWS({type:"lovelace/config/save",url_path:a,config:i})}catch(t){console.warn("countdown-card: failed to persist",t),this._notify("Countdown card: couldn’t save changes to this dashboard (it may be read-only or in YAML mode). Your countdowns will be lost on reload.")}}_openNew(){this._resetForm(),this._editIdx=-1,this._showForm=!0}_openEdit(t){this._loadEventIntoForm(t),this._editIdx=t._idx,this._showForm=!0}_handleSave(){const t=this._buildEventFromForm();if(!t)return;const e=JSON.stringify(this.config.events||[]),i=[...this.config.events||[]];this._editIdx>=0?i[this._editIdx]=t:i.push(t),this.config={...this.config,events:i},this._showForm=!1,setTimeout(()=>this._persistToHA(e),100)}_handleDelete(){if(this._editIdx<0)return;const t=JSON.stringify(this.config.events||[]),e=[...this.config.events||[]];e.splice(this._editIdx,1),this.config={...this.config,events:e},this._showForm=!1,setTimeout(()=>this._persistToHA(t),100)}_closeForm(){this._showForm=!1}render(){if(!this.config)return B``;const t=this._processEvents(),e=this._currentEvent(t);return B`
      <ha-card style="width:${Math.max(50,Math.min(100,Number(this.config.card_width??100)))}%;min-height:${Math.max(0,Math.min(600,Number(this.config.card_height??0)))}px;box-sizing:border-box">
        ${!1!==this.config.title?B`<div class="hdr">${this.config.title||"Countdowns"}</div>`:""}
        <div class="list ${t.length>0?"single-event-list":""}">
          ${0===t.length?B`<div class="empty">No events yet — tap + to add one!</div>`:B`
              <div class="single-swipe" role="group" tabindex="0" aria-label="Countdown events. Swipe or use arrow keys to change event"
                   @pointerdown=${this._onSwipeStart}
                   @pointermove=${this._onSwipeMove}
                   @pointerup=${this._onSwipeEnd}
                   @pointercancel=${this._onSwipeCancel}
                   @lostpointercapture=${this._onSwipeCancel}
                   @keydown=${this._onSwipeKeydown}>
                ${this._transitionState&&t.length>1?(()=>{const i=this._transitionState,a=t[i.fromIndex]||e,s=t[i.toIndex]||e,o=i.direction>0,r=o?"0%":"-50%",n="y"===i.axis?"vertical":"horizontal",l=this._swipeAnimation%2;return B`
                    <div class="single-swipe-track is-transition ${n} ${o?`swipe-next-${l}`:`swipe-prev-${l}`}"
                         style="--swipe-start:calc(${r} + ${i.startOffset}px);--swipe-duration:${i.duration}ms"
                         @animationend=${this._onSwipeAnimationEnd}>
                      ${o?B`
                        <div class="single-swipe-slide">${this._row(a)}</div>
                        <div class="single-swipe-slide">${this._row(s)}</div>
                      `:B`
                        <div class="single-swipe-slide">${this._row(s)}</div>
                        <div class="single-swipe-slide">${this._row(a)}</div>
                      `}
                    </div>
                  `})():B`
                  <div class="single-swipe-track is-current" style="--swipe-offset:${this._swipeOffset}px">
                    <div class="single-swipe-slide">${this._row(e)}</div>
                  </div>
                `}
              </div>
            `}
        </div>
        ${!1!==this.config.show_add&&!1!==this.config.editable?B`
        <div class="add-wrap">
          <button class="add-btn" @click=${this._openNew}>
            <span class="add-plus">＋</span> New Countdown
          </button>
        </div>
        `:""}

        ${this._showForm?B`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderFormBody(this._editIdx>=0,()=>this._handleSave(),()=>this._handleDelete(),()=>this._closeForm())}
          </div>
        `:j}
      </ha-card>
    `}_row(t){const e=this._color(t),i=this.config.row_style||"solid",a=_t(t.icon),s=this.config.image_library||[],o=t.background_image||s.find(e=>e.id===t.background_image_id)?.data||"",r=o?`background-image:linear-gradient(rgba(0,0,0,.34),rgba(0,0,0,.34)),url("${o}");background-size:cover;background-position:center;background-repeat:no-repeat`:"minimal"===i?"":"soft"===i?`background:${e}33`:`background:${e}`,n="solid"===i||!!o,l=t.text_color||(n?"#FFFFFF":"var(--primary-text-color, #333)"),c={modern:"Arial, Helvetica, sans-serif",rounded:"Trebuchet MS, Arial, sans-serif",serif:"Georgia, Times New Roman, serif",condensed:"Arial Narrow, Roboto Condensed, sans-serif",mono:"monospace"}[t.font_family]||"inherit",d=`color:${l};font-family:${c}`,h=Number(this.config.title_font_size)||15,p=Number(this.config.date_font_size)||12,m=!0===this.config.show_progress,g=m?this._progressPct(t):0,u="fill"===this.config.progress_mode?100-g:g,f=null!=this.config.progress_opacity?this.config.progress_opacity:.15;return B`
      <div class="row ${t.isPast?"past":""} ${!1!==this.config.editable?"editable":""} ${t.isToday?"today":""} ${o?"has-background-image":""} rs-${i}"
           style="${r};font-family:${c};--text-backdrop-opacity:${Math.max(0,Math.min(100,Number(t.text_backdrop_opacity??38)))/100}"
           @click=${()=>{this._suppressSwipeClick||!1===this.config.editable||this._openEdit(t)}}>
        ${!m||t.isPast||t.isToday?"":B`<div class="row-progress" style="width:${u}%;background:${n?`rgba(255,255,255,${f})`:e};opacity:${n?1:f}"></div>`}
        ${"minimal"===i?B`<div class="accent" style="background:${e}"></div>`:""}
        <div class="ico" style="color:${l}">
          <ha-icon .icon=${a}></ha-icon>
        </div>
        <div class="det">
          <div class="nm" style="font-size:${h}px;${d}"><span class="text-backdrop">${t.name}</span></div>
          ${!1!==this.config.show_date?B`
            <div class="dt" style="font-size:${p}px;${d}"><span class="text-backdrop">${this._fmt(t.originalDate)}</span></div>
            ${t.recurring&&(t.yearsAtTarget>0||t.yearsElapsed>0)?B`
              <div class="dt since" style="${d}"><span class="text-backdrop">${t.yearsAtTarget>0?`${this._t("turns","turns")} ${t.yearsAtTarget}`:`${t.yearsElapsed} ${1===t.yearsElapsed?this._t("year","year"):this._t("years","years")} ${this._t("ago","ago")}`}</span></div>
            `:""}
          `:""}
          ${t.waze_entity?(()=>{const e=this._getWazeInfo(t.waze_entity);return e?B`
              <div class="waze-row" style="${d}">
                <span class="text-backdrop"><ha-icon icon="mdi:car" style="--mdc-icon-size:14px"></ha-icon>
                <span class="waze-dur">${e.label}</span>
                ${e.route?B`<span class="waze-route">via ${e.route}</span>`:""}</span>
              </div>`:""})():""}
        </div>
        <div class="cd ${t.isToday?"cd-today":""}"
             @click=${e=>{t.isToday||this._cycleFormat(t,e)}}
             title="${t.isToday?"":"Tap to change format"}">
          ${t.isToday?B`
            <div class="today-ico" style="color:${l}">
              <ha-icon .icon=${a}></ha-icon>
            </div>
            <div class="cl" style="${d}"><span class="text-backdrop">${this._t("today_label","today")}</span></div>
          `:B`
            ${t.hasTime&&!t.isPast?B`
              <div class="timed-countdown">
                <div class="timed-days">
                  <span class="cv" style="${d}"><span class="text-backdrop">${this._val(t)}</span></span>
                  <span class="timed-days-label" style="${d}"><span class="text-backdrop">${this._lbl(t)}</span></span>
                </div>
                <div class="timed-hours">
                  <span class="timed-clock" style="${d}"><span class="text-backdrop">${this._timedCountdown(t).clock}</span></span>
                  <span class="timed-unit" style="${d}"><span class="text-backdrop">${this._t("hours","hours")}</span></span>
                </div>
              </div>
            `:B`
              <div class="cv ${"detail"===this._getFormat(t)?"detail":""}" style="${d}"><span class="text-backdrop">${this._val(t)}</span></div>
              <div class="cl" style="${d}"><span class="text-backdrop">${this._lbl(t)}</span></div>
            `}
          `}
        </div>
      </div>
    `}static get styles(){return[bt,o`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; display: flex; flex-direction: column; }
      .hdr { padding: 16px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1); }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1 1 auto; min-height: 0; }
      /* The single-event swipe card uses the full inner width of ha-card. */
      .list.single-event-list { padding: 0; }
      .single-swipe { width: 100%; min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; min-height: 0; }
      .single-swipe { overflow: hidden; touch-action: pan-y; outline: none; user-select: none; -webkit-user-select: none; }
      .single-swipe-track { display: flex; flex: 1 1 auto; min-height: 0; will-change: transform; }
      .single-swipe-track.is-current { width: 100%; height: 100%; transform: translateX(var(--swipe-offset, 0px)); }
      .single-swipe-track.is-transition {
        width: 200%; height: 100%; animation-duration: var(--swipe-duration, 300ms);
        animation-timing-function: ease-out; animation-fill-mode: both;
      }
      .single-swipe-track.is-transition.swipe-next-0 { animation-name: count-swipe-next-0; }
      .single-swipe-track.is-transition.swipe-next-1 { animation-name: count-swipe-next-1; }
      .single-swipe-track.is-transition.swipe-prev-0 { animation-name: count-swipe-prev-0; }
      .single-swipe-track.is-transition.swipe-prev-1 { animation-name: count-swipe-prev-1; }
      .single-swipe-track.is-transition.vertical { flex-direction: column; width: 100%; height: 200%; flex: 0 0 200%; }
      .single-swipe-slide { flex: 0 0 100%; width: 100%; min-width: 0; min-height: 100%; display: flex; }
      .single-swipe-track.is-transition:not(.vertical) .single-swipe-slide { flex-basis: 50%; width: 50%; }
      .single-swipe-track.is-transition.vertical .single-swipe-slide { flex: 0 0 50%; width: 100%; height: 50%; min-height: 0; }
      @keyframes count-swipe-next-0 { from { transform: translateX(var(--swipe-start, 0px)); } to { transform: translateX(-50%); } }
      @keyframes count-swipe-next-1 { from { transform: translateX(var(--swipe-start, 0px)); } to { transform: translateX(-50%); } }
      @keyframes count-swipe-prev-0 { from { transform: translateX(var(--swipe-start, -50%)); } to { transform: translateX(0); } }
      @keyframes count-swipe-prev-1 { from { transform: translateX(var(--swipe-start, -50%)); } to { transform: translateX(0); } }
      .single-swipe-track.is-transition.vertical.swipe-next-0 { animation-name: count-swipe-y-next-0; }
      .single-swipe-track.is-transition.vertical.swipe-next-1 { animation-name: count-swipe-y-next-1; }
      .single-swipe-track.is-transition.vertical.swipe-prev-0 { animation-name: count-swipe-y-prev-0; }
      .single-swipe-track.is-transition.vertical.swipe-prev-1 { animation-name: count-swipe-y-prev-1; }
      @keyframes count-swipe-y-next-0 { from { transform: translateY(var(--swipe-start, 0px)); } to { transform: translateY(-50%); } }
      @keyframes count-swipe-y-next-1 { from { transform: translateY(var(--swipe-start, 0px)); } to { transform: translateY(-50%); } }
      @keyframes count-swipe-y-prev-0 { from { transform: translateY(var(--swipe-start, -50%)); } to { transform: translateY(0); } }
      @keyframes count-swipe-y-prev-1 { from { transform: translateY(var(--swipe-start, -50%)); } to { transform: translateY(0); } }
      .divider {
        padding: 12px 0 4px; font-size: .75em; font-weight: 600;
        text-transform: uppercase; letter-spacing: 1px; color: var(--t2);
      }
      .row {
        display: flex; align-items: center; flex: 1 1 auto; min-height: 0; padding: 20px 14px;
        border-radius: 12px; gap: 12px; cursor: default; position: relative;
        overflow: hidden;
        transition: box-shadow .15s;
      }
      .row-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px; pointer-events: none;
        transition: width 1s linear;
      }
      .row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .row.editable { cursor: pointer; }
      .row.today { }

      /* Row style: minimal — accent bar */
      .accent {
        position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
        border-radius: 4px 0 0 4px;
      }
      .row.rs-minimal { background: var(--sf); }
      .row.rs-soft { backdrop-filter: none; }



      .ico {
        display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        --mdc-icon-size: 24px;
      }
      .det { flex: 1; min-width: 0; }
      .nm {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: normal; overflow-wrap: anywhere; line-height: 1.2;
      }
      .row.rs-solid .nm { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .dt { color: rgba(255,255,255,.8); }
      .row.rs-solid .cv { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.15); }
      .row.rs-solid .cl, .row.rs-solid .timed-days-label, .row.rs-solid .timed-unit { color: rgba(255,255,255,.8); }
      .row.rs-solid .timed-clock { color: #fff; }
      .dt { font-size: .78em; color: var(--t2); margin-top: 2px; white-space: normal; overflow-wrap: anywhere; line-height: 1.25; }
      .dt.since { font-style: italic; }
      /* Subtle backing follows the text itself, preserving the existing layout. */
      .text-backdrop {
        background: rgba(0, 0, 0, var(--text-backdrop-opacity, .38));
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        border-radius: 3px;
        padding: 1px 3px;
        box-shadow: 0 0 2px rgba(0,0,0,.18);
      }
      .row.has-background-image .nm, .row.has-background-image .dt,
      .row.has-background-image .cv, .row.has-background-image .cl,
      .row.has-background-image .timed-days-label, .row.has-background-image .timed-unit,
      .row.has-background-image .timed-clock, .row.has-background-image .waze-row {
        color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.55);
      }

      /* Waze travel time */
      .waze-row {
        display: flex; align-items: center; gap: 4px;
        font-size: .75em; margin-top: 3px;
        color: var(--t2); opacity: .9;
      }
      .row.rs-solid .waze-row { color: rgba(255,255,255,.8); }
      .waze-dur { font-weight: 600; }
      .waze-route { opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cd { text-align: right; flex-shrink: 0; min-width: 64px; cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; padding-right: 2px; }
      .timed-countdown { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; white-space: nowrap; }
      .timed-days, .timed-hours { display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
      .timed-days .cv { font-size: 1.45em; }
      .timed-days-label, .timed-unit { font-size: .68em; color: var(--t2); }
      .timed-clock { font-size: .95em; font-weight: 600; font-variant-numeric: tabular-nums; }
      .cd:active { opacity: .7; }
      .today-ico { display: flex; align-items: center; justify-content: center; --mdc-icon-size: 32px; }
      .cd-today { cursor: default; }
      .cv { font-size: 1.8em; font-weight: 700; line-height: 1; }
      .cv.detail { font-size: 1.1em; letter-spacing: .5px; }
      .cl { font-size: .7em; color: var(--t2); margin-top: 2px; }
      .row.past { opacity: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit;
        transition: background .15s;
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
    `]}getCardSize(){return 2}}class wt extends(vt(rt)){static get properties(){return{_config:{state:!0},_showForm:{state:!0},_editIdx:{state:!0},_formName:{state:!0},_formIcon:{state:!0},_formColor:{state:!0},_formImage:{state:!0},_formImageId:{state:!0},_formTextColor:{state:!0},_formFontFamily:{state:!0},_formTextBackdropOpacity:{state:!0},_imageUploadBusy:{state:!0},_imageUploadError:{state:!0},_formType:{state:!0},_formRecurring:{state:!0},_formInterval:{state:!0},_calY:{state:!0},_calM:{state:!0},_calD:{state:!0},_calView:{state:!0},_emojiOpen:{state:!0},_formHour:{state:!0},_formMinute:{state:!0},_formWaze:{state:!0},_formCalendar:{state:!0},_formMatch:{state:!0}}}constructor(){super(),this._showForm=!1,this._editIdx=-1,this._resetForm()}setConfig(t){this._config={...t,events:[...t.events||[]]}}set hass(t){this._hass=t}_fire(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}_eventHasBackgroundImage(t){if(t?.background_image)return!0;const e=t?.background_image_id;return!!e&&(this._config?.image_library||[]).some(t=>t.id===e&&!!t.data)}_openNew(){this._resetForm(),this._editIdx=-1,this._showForm=!0}_openEdit(t){const e=this._config.events[t];e&&(this._loadEventIntoForm(e),this._editIdx=t,this._showForm=!0)}_save(){const t=this._buildEventFromForm();if(!t)return;const e=[...this._config.events||[]];this._editIdx>=0?e[this._editIdx]=t:e.push(t),this._config={...this._config,events:e},this._fire(),this._showForm=!1}_del(t){const e=[...this._config.events||[]];e.splice(t,1),this._config={...this._config,events:e},this._fire(),this._showForm=!1}_move(t,e){const i=[...this._config.events||[]],a=t+e;a<0||a>=i.length||([i[t],i[a]]=[i[a],i[t]],this._config={...this._config,events:i},this._fire())}_setTitle(t){this._config={...this._config,title:t||"Countdowns"},this._fire()}_togTitle(){const t=!1!==this._config.title;this._config={...this._config,title:!t&&"Countdowns"},this._fire()}_togPast(){this._config={...this._config,show_past:!(!1!==this._config.show_past)},this._fire()}_setOption(t,e){this._config={...this._config,[t]:e},this._fire()}_setString(t,e){const i={...this._config.strings||{}};""===e?delete i[t]:i[t]=e,this._setOption("strings",i)}render(){if(!this._config)return B``;const t=(this._config.events||[]).map((t,e)=>({...t,_sourceIndex:e}));if("automatic"===this._config.sort_mode){const e=new Date,i=new Date(e);i.setHours(0,0,0,0);const a=customElements.get("ha-countdown")?.prototype,s=t=>{if(!t.date)return null;const s=t.date.split(" "),[o,r,n]=s[0].split("-").map(Number),[l=0,c=0]=(s[1]||"").split(":").map(Number),d=new Date(o,r-1,n,l,c),{rec:h,interval:p}=pt(t);return h&&a?._nextOccurrence?a._nextOccurrence(d,h,p,i,s[1]?e.getTime():i.getTime(),l,c):d};t.sort((t,a)=>{const o=s(t),r=s(a);if(!o||!r)return o?-1:r?1:0;const n=o<(t.date.includes(" ")?e:i),l=r<(a.date.includes(" ")?e:i),c=!t.date.includes(" ")&&o.getTime()===i.getTime();return c!==(!a.date.includes(" ")&&r.getTime()===i.getTime())?c?-1:1:n!==l?n?1:-1:n?r-o:o-r})}return B`
      <div class="editor">
        <div class="fld row">
          <label>Show title</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.title}
                   @change=${this._togTitle}>
            <span class="sl"></span>
          </label>
        </div>

        ${!1!==this._config.title?B`
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title||"Countdowns"}
                 @input=${t=>this._setTitle(t.target.value)}>
        </div>
        `:""}

        <div class="sec">Card dimensions</div>
        <div class="fld">
          <label>Card width (${this._config.card_width??100}%)</label>
          <input type="range" min="50" max="100" step="5" .value=${String(this._config.card_width??100)}
                 @input=${t=>this._setOption("card_width",Number(t.target.value))}>
        </div>
        <div class="fld">
          <label>Minimum card height (${this._config.card_height??0}px)</label>
          <input type="range" min="0" max="600" step="4" .value=${String(this._config.card_height??0)}
                 @input=${t=>this._setOption("card_height",Number(t.target.value))}>
        </div>
        <p class="note">Width is a percentage of the available dashboard column. Height sets a minimum; 0 keeps the natural height. The event panel has also been increased by 8 px.</p>

        ${B`
          <div class="fld row">
            <label>Auto-rotate events</label>
            <label class="sw">
              <input type="checkbox" .checked=${!1!==this._config.auto_rotate}
                     @change=${()=>{this._config={...this._config,auto_rotate:!1===this._config.auto_rotate},this._fire()}}>
              <span class="sl"></span>
            </label>
          </div>
          ${!1!==this._config.auto_rotate?B`
            <div class="fld">
              <label>Rotation interval (seconds)</label>
              <input type="number" min="1" max="3600"
                     .value=${String(this._config.rotate_interval??10)}
                     @change=${t=>{const e=Number(t.target.value);Number.isFinite(e)&&e>0&&(this._config={...this._config,rotate_interval:Math.min(3600,Math.max(1,e))},this._fire())}}>
            </div>
          `:j}
        `}

        <div class="fld">
          <label>Transition effect</label>
          <div class="tg tg-wrap">
            <button class="tb ${"instant"===(this._config.swipe_effect||"slide")?"on":""}"
                    @click=${()=>{this._config={...this._config,swipe_effect:"instant"},this._fire()}}>Immediate</button>
            <button class="tb ${"slide"===(this._config.swipe_effect||"slide")?"on":""}"
                    @click=${()=>{this._config={...this._config,swipe_effect:"slide"},this._fire()}}>Swipe</button>
          </div>
        </div>
        <div class="fld">
          <label>Swipe direction</label>
          <div class="tg tg-wrap">
            <button class="tb ${"horizontal"===(this._config.swipe_direction||"horizontal")?"on":""}"
                    @click=${()=>{this._config={...this._config,swipe_direction:"horizontal"},this._fire()}}>Horizontal</button>
            <button class="tb ${"vertical"===this._config.swipe_direction?"on":""}"
                    @click=${()=>{this._config={...this._config,swipe_direction:"vertical"},this._fire()}}>Vertical</button>
          </div>
        </div>
        <div class="fld">
          <label>Transition duration (ms)</label>
          <input type="number" min="100" max="1500" step="50"
                 .value=${String(this._config.transition_duration??300)}
                 @change=${t=>{const e=Number(t.target.value);Number.isFinite(e)&&(this._config={...this._config,transition_duration:Math.max(100,Math.min(1500,e))},this._fire())}}>
        </div>

        <div class="fld row">
          <label>Show past events</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_past}
                   @change=${this._togPast}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show date</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_date}
                   @change=${()=>{this._config={...this._config,show_date:!(!1!==this._config.show_date)},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld">
          <label>Event title font size (${this._config.title_font_size??15}px)</label>
          <input type="range" min="11" max="30" step="1"
                 .value=${String(this._config.title_font_size??15)}
                 @input=${t=>this._setOption("title_font_size",Number(t.target.value))}>
        </div>
        <div class="fld">
          <label>Event date font size (${this._config.date_font_size??12}px)</label>
          <input type="range" min="9" max="22" step="1"
                 .value=${String(this._config.date_font_size??12)}
                 @input=${t=>this._setOption("date_font_size",Number(t.target.value))}>
        </div>
        <div class="fld row">
          <label>Show add button</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.show_add}
                   @change=${()=>{this._config={...this._config,show_add:!(!1!==this._config.show_add)},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="fld row">
          <label>Show progress bar</label>
          <label class="sw">
            <input type="checkbox" .checked=${!0===this._config.show_progress}
                   @change=${()=>{this._config={...this._config,show_progress:!this._config.show_progress},this._fire()}}>
            <span class="sl"></span>
          </label>
        </div>

        ${this._config.show_progress?B`
        <div class="fld">
          <label>Progress bar mode</label>
          <div class="tg tg-wrap">
            ${["drain","fill"].map(t=>B`
              <button class="tb ${(this._config.progress_mode||"drain")===t?"on":""}"
                      @click=${()=>{this._config={...this._config,progress_mode:t},this._fire()}}>${"drain"===t?"Drain":"Fill up"}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Progress bar opacity (${Math.round(100*(null!=this._config.progress_opacity?this._config.progress_opacity:.15))}%)</label>
          <input type="range" min="0.05" max="0.6" step="0.05"
                 .value=${String(null!=this._config.progress_opacity?this._config.progress_opacity:.15)}
                 @input=${t=>{this._config={...this._config,progress_opacity:parseFloat(t.target.value)},this._fire()}}
                 style="width:100%">
        </div>
        `:j}

        <div class="fld">
          <label>Row style</label>
          <div class="tg tg-wrap">
            ${["solid","soft","minimal"].map(t=>B`
              <button class="tb ${(this._config.row_style||"solid")===t?"on":""}"
                      @click=${()=>{this._config={...this._config,row_style:t},this._fire()}}>${t[0].toUpperCase()+t.slice(1)}</button>
            `)}
          </div>
        </div>

        <div class="fld">
          <label>Date format</label>
          <input type="text" .value=${this._config.date_format||""}
                 placeholder="auto (e.g. DD/MM/YYYY, D MMM YYYY)"
                 @input=${t=>{this._config={...this._config,date_format:t.target.value||void 0},this._fire()}}>
        </div>

        <div class="fld row">
          <label>Allow editing events on the card</label>
          <label class="sw">
            <input type="checkbox" .checked=${!1!==this._config.editable}
                   @change=${t=>this._setOption("editable",t.target.checked)}>
            <span class="sl"></span>
          </label>
        </div>

        <div class="sec">Language &amp; labels</div>
        <div class="fld">
          <label>Card language</label>
          <select .value=${this._config.language||"auto"}
                  @change=${t=>this._setOption("language",t.target.value)}>
            <option value="auto">Automatic (Home Assistant language)</option>
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </div>
        <p class="note">Automatic follows Home Assistant's interface language. You can also force Portuguese or English.</p>

        <div class="sec">Events (${t.length})</div>
        <div class="fld"><button class="tb ${"automatic"===this._config.sort_mode?"on":""}" style="width:100%" @click=${()=>this._setOption("sort_mode","automatic"===this._config.sort_mode?"manual":"automatic")}>${"automatic"===this._config.sort_mode?"Automatic — ordered by nearest event":"Manual order — enable automatic ordering"}</button></div>
        <div class="evl">
          ${t.map((e,i)=>B`
            <div class="er">
              <div class="ei-dot" style="background:${e.color||ct[0]}"></div>
              <div class="einf">
                <span class="en">${e.name}</span>
                ${this._eventHasBackgroundImage(e)?B`<ha-icon class="ei-image" icon="mdi:image-outline" title="Has background image" aria-label="Has background image"></ha-icon>`:j}
                <span class="edt">${e.calendar_entity?`${e.calendar_entity}${e.match?` · “${e.match}”`:""}`:e.date}${e.recurring?` · ${(t=>{const{rec:e,interval:i}=pt(t);return e?i>1?`Every ${i} ${ht[e]}s`:e[0].toUpperCase()+e.slice(1):""})(e)}`:""}${e.type&&"event"!==e.type?` · ${e.type}`:""}</span>
              </div>
              <div class="ea">
                ${"automatic"!==this._config.sort_mode?B`<button class="ib" aria-label="Move up" @click=${()=>this._move(e._sourceIndex,-1)} ?disabled=${0===i}>▲</button><button class="ib" aria-label="Move down" @click=${()=>this._move(e._sourceIndex,1)} ?disabled=${i===t.length-1}>▼</button>`:j}
                <button class="ib" aria-label="Edit event" @click=${()=>this._openEdit(e._sourceIndex)}>✏️</button>
                <button class="ib x" aria-label="Delete event" @click=${()=>this._del(e._sourceIndex)}>🗑️</button>
              </div>
            </div>
          `)}
        </div>

        <button class="ab" @click=${this._openNew}>+ Add Event</button>

        ${this._showForm?B`
          <div class="fp">
            ${this._renderFormBody(this._editIdx>=0,()=>this._save(),()=>this._del(this._editIdx),()=>{this._showForm=!1})}
          </div>
        `:j}
      </div>
    `}static get styles(){return[bt,o`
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
      .fld input[type="text"], .fld input[type="number"], .fld input[type="range"] {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .fld.row { display: flex; align-items: center; justify-content: space-between; }
      .fld input[type="range"] { width: 100%; accent-color: var(--a); }
      .fld select {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .note { font-size: .8em; color: var(--t2); margin: 4px 0 12px; }
      .custom-color { position: relative; display: inline-flex; align-items: center; justify-content: center;
        border: 2px solid var(--brd); color: white; cursor: pointer; overflow: hidden; }
      .custom-color ha-icon { filter: drop-shadow(0 1px 2px #000); pointer-events: none; }
      .custom-color input[type="color"] { position: absolute; inset: -8px; width: 52px; height: 52px;
        opacity: 0; cursor: pointer; }

      .sw { position: relative; width: 44px; height: 24px; display: inline-block; }
      .sw input { opacity: 0; width: 0; height: 0; }
      .sl { position: absolute; inset: 0; background: #ccc; border-radius: 24px; cursor: pointer; transition: .3s; }
      .sl::before { content: ''; position: absolute; width: 18px; height: 18px; left: 3px; bottom: 3px; background: #fff; border-radius: 50%; transition: .3s; }
      .sw input:checked + .sl { background: var(--a); }
      .sw input:checked + .sl::before { transform: translateX(20px); }
      .sec { font-size: .82em; font-weight: 600; color: var(--t2); margin: 16px 0 8px; text-transform: uppercase; letter-spacing: .5px; }
      .evl { display: flex; flex-direction: column; gap: 4px; }
      .er { display: flex; align-items: center; gap: 10px; padding: 8px 10px; background: var(--sf); border-radius: 10px; }
      .ei-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
      .einf { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .en { font-weight: 600; font-size: .9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ei-image { --mdc-icon-size: 15px; color: var(--t2); opacity: .8; margin-left: 5px; vertical-align: middle; }
      .edt { font-size: .75em; color: var(--t2); }
      .ea { display: flex; gap: 4px; }
      .ib.x:hover { background: #FFEBEE; }
      .ab {
        display: block; width: 100%; margin-top: 12px; padding: 10px;
        background: var(--a); color: #fff; border: none; border-radius: 10px;
        font-size: .92em; font-weight: 600; cursor: pointer; font-family: inherit;
      }
      .ab:hover { opacity: .88; }
      .fp { margin-top: 16px; padding: 16px; background: var(--sf); border-radius: 14px; max-height: 70vh; overflow-y: auto; }
    `]}}customElements.define("ha-countdown",yt),customElements.define("ha-countdown-editor",wt),window.customCards=window.customCards||[],window.customCards.push({type:"ha-countdown",name:"HA Countdown",description:"Track important events and dates with automatic single-event rotation",preview:!0});
