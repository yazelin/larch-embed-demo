import{j as p,a as v}from"./react-core-jWDLO6FB.js";import{aJ as F,aK as M}from"./store-pYgPy5OU.js";import"./liveQuizBranches-B3i5uJ5b.js";import{O as N}from"./icons-Ca3Qi_aG.js";import{_ as I}from"./preload-helper-BXl3LOEh.js";import{o as A,q as P,s as $}from"./plugins-CpckUXxf.js";import{ae as j,aJ as k}from"./localWorkspaceRoute-ClRI-6q8.js";function L({spot:t,name:e,locked:r,active:n,className:a="",children:s,...i}){const o=t.label||"tag";return p.jsxs("button",{type:"button",...i,className:`map-spot label-${o} hover-${t.hover||"glow"}${t.image?" has-image":""}${r?" is-locked":""}${n?" is-active":""} ${a}`,style:{left:`${t.x}%`,top:`${t.y}%`,"--map-spot-glow":t.glowColor||"#ffd86b","--map-spot-size":M(t)/100,...F(t),...i.style},children:[p.jsxs("span",{className:"map-spot-body",children:[t.image&&p.jsx("img",{className:"map-spot-art",src:t.image,alt:"",draggable:!1}),o!=="none"&&p.jsxs("span",{className:"map-spot-name",children:[r&&p.jsx(N,{"aria-hidden":"true"}),p.jsx("span",{children:e})]})]}),s]})}function te({spots:t,names:e,plainNames:r,visible:n,allowed:a,hoverIndex:s,hint:i,lockedLabel:o,groupLabel:c,badge:u,onHover:f,onPick:b,onLocked:w}){return p.jsxs("div",{className:"map-scene-layer",role:"group","aria-label":c,"data-larch-ui":"map",children:[n.map(l=>{const m=!a(l);return p.jsx(L,{spot:t[l],name:e[l],locked:m,active:s===l,"data-larch-ui":"map-spot","data-index":l+1,"aria-disabled":m||void 0,"aria-label":m?`${r[l]||""} ${o}`.trim():r[l]||void 0,onMouseEnter:()=>f(l),onMouseLeave:()=>f(null),onFocus:()=>f(l),onBlur:()=>f(null),onClick:_=>{_.stopPropagation(),m?w(l):b(l)},children:u?.(l)},l)}),i&&p.jsx("div",{className:"map-spot-hint",role:"status",children:i.text},i.key)]})}function re(t){const e=v.useRef(null),r=v.useRef(null),n=v.useRef(0),a=v.useCallback(()=>{n.current++,r.current?.camera.close()},[]);return v.useEffect(()=>()=>{n.current++,r.current?.camera.close(),r.current=null},[]),{handle:v.useCallback((i,o,c)=>{const u=c,f=u?.type;if(!u||f!=="larch:camera"&&f!=="larch:picture")return!1;const b=i?.contentWindow,w=Number(u.id),l=n.current;if(!b||!Number.isFinite(w))return!0;const m=h=>{i?.contentWindow===b&&b.postMessage(h,"*")},_=async()=>{const{createMiniGameCamera:h,miniGameCameraCss:d,MINIGAME_CAMERA_WORDS:g}=await I(async()=>{const{createMiniGameCamera:y,miniGameCameraCss:x,MINIGAME_CAMERA_WORDS:R}=await import("./miniGameCameraPanel-kGy8jpal.js");return{createMiniGameCamera:y,miniGameCameraCss:x,MINIGAME_CAMERA_WORDS:R}},[]);if(l!==n.current||!e.current)return null;if(!document.querySelector("style[data-larch-minigame-camera]")){const y=document.createElement("style");y.setAttribute("data-larch-minigame-camera",""),y.textContent=d,document.head.append(y)}return r.current?.on!==e.current&&(r.current?.camera.close(),r.current={on:e.current,camera:h(e.current,j)}),{camera:r.current.camera,words:g[t===k?"ja":t?"zh":"en"]}};if(f==="larch:camera")(A(o)?_().then(d=>d&&d.camera.take(P(u),d.words)):Promise.resolve(null)).catch(()=>null).then(d=>m({type:"larch:camera:result",id:w,photo:d||null}));else{const h=$(u);(h?_().then(g=>!!g&&g.camera.save(h,g.words)):Promise.resolve(!1)).catch(()=>!1).then(g=>m({type:"larch:picture:result",id:w,saved:g}))}return!0},[t]),close:a,view:p.jsx("div",{ref:e,className:"mgcam-root",style:{position:"absolute",inset:0,pointerEvents:"none"}})}}const O=8e6;function ne(t){return Promise.all(t.map(async e=>{if(e.kind!=="image"||!/^https?:/i.test(e.url))return e;for(const r of["default","reload"])try{const n=await fetch(e.url,{credentials:"omit",cache:r,...typeof AbortSignal.timeout=="function"?{signal:AbortSignal.timeout(8e3)}:{}}),a=n.ok?await n.blob():null;if(!a||!a.type.startsWith("image/")||a.size>O)return e;const s=await new Promise((i,o)=>{const c=new FileReader;c.onload=()=>i(String(c.result)),c.onerror=()=>o(c.error),c.readAsDataURL(a)});return{...e,url:s}}catch{}return e}))}const T="#0a0b0e",B=.87;function E(t){const e=t?.backgroundColor?.trim();return e&&/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():e&&/^#[0-9a-f]{3}$/i.test(e)?`#${e.slice(1).split("").map(r=>r.repeat(2)).join("")}`.toLowerCase():T}function G(t,e){const r=Number(t?.backgroundOpacity);return Number.isFinite(r)?Math.min(1,Math.max(0,r)):e==="fullscreen"?0:B}function C(t){return[Number.parseInt(t.slice(1,3),16),Number.parseInt(t.slice(3,5),16),Number.parseInt(t.slice(5,7),16)]}function D(t){const e=C(t).map(r=>{const n=r/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});return .2126*e[0]+.7152*e[1]+.0722*e[2]}function W(t){return D(E(t))>.179?"#17181c":"#ffffff"}function ae(t,e){const r=E(t),n=G(t,e),[a,s,i]=C(r),o=W(t),c=o==="#ffffff"?"0 1px 3px rgba(0,0,0,.92)":"0 1px 2px rgba(255,255,255,.84)";return{"--vn-interactive-bg":`rgba(${a}, ${s}, ${i}, ${Number(n.toFixed(3))})`,"--vn-interactive-fg":o,"--vn-interactive-button-bg":o,"--vn-interactive-button-fg":o==="#ffffff"?"#16161a":"#ffffff","--vn-interactive-border":n===0?"transparent":o==="#ffffff"?"rgba(255,255,255,.18)":"rgba(23,24,28,.2)","--vn-interactive-text-shadow":c}}function se(t,e){return t?.buttonText?.trim()||e}function ie(t,e){return t?.completionButtonText?.trim()||t?.buttonText?.trim()||e}const S="data-larch-speech-bridge",U=String.raw`(function(){
  'use strict';
  if(window.__larchSpeechBridge)return;
  window.__larchSpeechBridge=true;
  var instances=new Map();
  var sequence=0;

  function define(object,key,value){
    try{Object.defineProperty(object,key,{configurable:true,enumerable:true,value:value});}
    catch(_error){try{object[key]=value;}catch(_ignored){}}
  }

  function dispatch(instance,name,details){
    var event;
    try{event=new Event(name);}catch(_error){event=document.createEvent('Event');event.initEvent(name,false,false);}
    if(details)Object.keys(details).forEach(function(key){define(event,key,details[key]);});
    instance.dispatchEvent(event);
    var handler=instance['on'+name];
    if(typeof handler==='function')handler.call(instance,event);
  }

  function speechResults(raw){
    var results=(raw||[]).map(function(item){
      var result=(item.alternatives||[]).map(function(alternative){
        return {transcript:String(alternative.transcript||''),confidence:Number(alternative.confidence)||0};
      });
      define(result,'isFinal',Boolean(item.isFinal));
      define(result,'item',function(index){return result[index]||null;});
      return result;
    });
    define(results,'item',function(index){return results[index]||null;});
    return results;
  }

  class LarchSpeechRecognition extends EventTarget{
    constructor(){
      super();
      this.lang='';
      this.continuous=false;
      this.interimResults=false;
      this.maxAlternatives=1;
      this.onstart=null;
      this.onend=null;
      this.onresult=null;
      this.onerror=null;
      this.onaudiostart=null;
      this.onaudioend=null;
      this.onsoundstart=null;
      this.onsoundend=null;
      this.onspeechstart=null;
      this.onspeechend=null;
      this.onnomatch=null;
      this.__larchId='speech-'+Date.now().toString(36)+'-'+(++sequence).toString(36);
      instances.set(this.__larchId,this);
    }
    start(){
      instances.set(this.__larchId,this);
      parent.postMessage({type:'larch:speech:start',id:this.__larchId,lang:this.lang,continuous:this.continuous,interimResults:this.interimResults,maxAlternatives:this.maxAlternatives},'*');
    }
    stop(){parent.postMessage({type:'larch:speech:stop',id:this.__larchId},'*');}
    abort(){parent.postMessage({type:'larch:speech:abort',id:this.__larchId},'*');}
  }

  function installConstructor(name){
    try{Object.defineProperty(window,name,{configurable:true,writable:true,value:LarchSpeechRecognition});}
    catch(_error){try{window[name]=LarchSpeechRecognition;}catch(_ignored){}}
  }
  installConstructor('SpeechRecognition');
  installConstructor('webkitSpeechRecognition');

  function wrapPolicy(name){
    var original=document[name];
    var wrapped=Object.create(original||null);
    define(wrapped,'allowsFeature',function(feature){
      if(String(feature).toLowerCase()==='microphone')return true;
      if(original&&typeof original.allowsFeature==='function')return original.allowsFeature.apply(original,arguments);
      return false;
    });
    define(wrapped,'allowedFeatures',function(){
      var values=original&&typeof original.allowedFeatures==='function'?original.allowedFeatures.call(original):[];
      return values.indexOf('microphone')<0?values.concat('microphone'):values;
    });
    define(wrapped,'getAllowlistForFeature',function(feature){
      if(String(feature).toLowerCase()==='microphone')return ['*'];
      if(original&&typeof original.getAllowlistForFeature==='function')return original.getAllowlistForFeature.apply(original,arguments);
      return [];
    });
    try{Object.defineProperty(document,name,{configurable:true,value:wrapped});}
    catch(_error){if(original)try{original.allowsFeature=wrapped.allowsFeature;}catch(_ignored){}}
  }
  wrapPolicy('permissionsPolicy');
  wrapPolicy('featurePolicy');

  window.addEventListener('message',function(event){
    if(event.source!==parent)return;
    var data=event.data||{};
    if(data.type!=='larch:speech:event'||typeof data.id!=='string')return;
    var instance=instances.get(data.id);
    if(!instance)return;
    var details={};
    if(data.event==='result'){
      details.resultIndex=Number(data.resultIndex)||0;
      details.results=speechResults(data.results);
    }else if(data.event==='error'){
      details.error=String(data.error||'audio-capture');
      details.message=String(data.message||'');
    }
    dispatch(instance,String(data.event||''),details);
    if(data.event==='end')instances.delete(data.id);
  });
})();`;function oe(t){if(!t||t.includes(S))return t||"";const e=`<script ${S}>${U}<\/script>`;return/^\s*<!doctype\b/i.test(t)?t.replace(/^(\s*<!doctype[^>]*>)/i,`$1${e}`):`${e}${t}`}function V(){if(typeof window>"u")return;const t=window;return t.SpeechRecognition||t.webkitSpeechRecognition}function q(t){const e=t.results,r=[],n=Math.max(0,Number(e?.length)||0);for(let a=0;a<n;a+=1){const s=e?.[a],i=[],o=Math.max(0,Number(s?.length)||0);for(let c=0;c<o;c+=1){const u=s?.[c];i.push({transcript:String(u?.transcript||""),confidence:Number.isFinite(Number(u?.confidence))?Number(u?.confidence):0})}r.push({isFinal:!!s?.isFinal,alternatives:i})}return r}function z(t){return typeof t=="string"&&t.length>0&&t.length<=120?t:""}function J(t){const e=t instanceof Error?t.name:"";return e==="NotAllowedError"||e==="SecurityError"?"not-allowed":e==="InvalidStateError"?"invalid-state":"audio-capture"}class ce{constructor(e,r=V){this.frame=e,this.getConstructor=r}frame;getConstructor;active=new Map;handleMessage(e){if(!e||typeof e!="object")return!1;const r=e;if(!["larch:speech:start","larch:speech:stop","larch:speech:abort"].includes(String(r.type)))return!1;const n=z(r.id);return n&&(r.type==="larch:speech:start"?this.start(n,r):this.control(n,r.type==="larch:speech:stop"?"stop":"abort")),!0}dispose(){for(const e of this.active.values())try{e.abort()}catch{}this.active.clear()}post(e,r,n={}){this.frame()?.contentWindow?.postMessage({type:"larch:speech:event",id:e,event:r,...n},"*")}control(e,r){const n=this.active.get(e);if(n)try{n[r]()}catch{}}start(e,r){this.dispose();const n=this.getConstructor();if(!n){this.post(e,"error",{error:"not-supported",message:"Speech recognition is not supported by this browser."}),this.post(e,"end");return}const a=new n;a.lang=typeof r.lang=="string"?r.lang.slice(0,80):"",a.continuous=!!r.continuous,a.interimResults=!!r.interimResults,a.maxAlternatives=Math.max(1,Math.min(10,Number(r.maxAlternatives)||1)),a.onresult=s=>this.post(e,"result",{resultIndex:Math.max(0,Number(s.resultIndex)||0),results:q(s)}),a.onerror=s=>this.post(e,"error",{error:String(s.error||"audio-capture"),message:String(s.message||"")}),a.onend=()=>{this.active.delete(e),this.post(e,"end")},a.onstart=()=>this.post(e,"start");for(const s of["audiostart","audioend","soundstart","soundend","speechstart","speechend","nomatch"])a[`on${s}`]=()=>this.post(e,s);this.active.set(e,a);try{a.start()}catch(s){this.active.delete(e),this.post(e,"error",{error:J(s),message:s instanceof Error?s.message:""}),this.post(e,"end")}}}export{te as M,ce as P,se as a,ie as b,ne as c,L as d,E as e,G as f,ae as i,oe as p,re as u};
