import{j as i,a as v}from"./react-core-jWDLO6FB.js";import{aW as M,aX as C}from"./store-CCBkt86H.js";import"./liveQuizBranches-DFsIpAMx.js";import{O as j}from"./icons-DXqDDYxY.js";import{_ as A}from"./preload-helper-BXl3LOEh.js";import{q as F,s as I,t as P}from"./plugins-hzMjA3HW.js";import{ag as N,aM as k,h as _}from"./localWorkspaceRoute-D5isN7fO.js";function $({spot:t,name:e,locked:r,active:n,className:a="",children:s,...c}){const p=t.label||"tag";return i.jsxs("button",{type:"button",...c,className:`map-spot label-${p} hover-${t.hover||"glow"}${t.image?" has-image":""}${r?" is-locked":""}${n?" is-active":""} ${a}`,style:{left:`${t.x}%`,top:`${t.y}%`,"--map-spot-glow":t.glowColor||"#ffd86b","--map-spot-size":C(t)/100,...M(t),...c.style},children:[i.jsxs("span",{className:"map-spot-body",children:[t.image&&i.jsx("img",{className:"map-spot-art",src:t.image,alt:"",draggable:!1}),p!=="none"&&i.jsxs("span",{className:"map-spot-name",children:[r&&i.jsx(j,{"aria-hidden":"true"}),i.jsx("span",{children:e})]})]}),s]})}function X({spots:t,names:e,plainNames:r,visible:n,allowed:a,hoverIndex:s,hint:c,lockedLabel:p,groupLabel:l,badge:u,onHover:d,onPick:y,onLocked:w}){return i.jsxs("div",{className:"map-scene-layer",role:"group","aria-label":l,"data-larch-ui":"map",children:[n.map(o=>{const m=!a(o);return i.jsx($,{spot:t[o],name:e[o],locked:m,active:s===o,"data-larch-ui":"map-spot","data-index":o+1,"aria-disabled":m||void 0,"aria-label":m?`${r[o]||""} ${p}`.trim():r[o]||void 0,onMouseEnter:()=>d(o),onMouseLeave:()=>d(null),onFocus:()=>d(o),onBlur:()=>d(null),onClick:S=>{S.stopPropagation(),m?w(o):y(o)},children:u?.(o)},o)}),c&&i.jsx("div",{className:"map-spot-hint",role:"status",children:c.text},c.key)]})}function Y(t){const e=v.useRef(null),r=v.useRef(null),n=v.useRef(0),a=v.useCallback(()=>{n.current++,r.current?.camera.close()},[]);return v.useEffect(()=>()=>{n.current++,r.current?.camera.close(),r.current=null},[]),{handle:v.useCallback((c,p,l)=>{const u=l,d=u?.type;if(!u||d!=="larch:camera"&&d!=="larch:picture")return!1;const y=c?.contentWindow,w=Number(u.id),o=n.current;if(!y||!Number.isFinite(w))return!0;const m=f=>{c?.contentWindow===y&&y.postMessage(f,"*")},S=async()=>{const{createMiniGameCamera:f,miniGameCameraCss:h,MINIGAME_CAMERA_WORDS:g}=await A(async()=>{const{createMiniGameCamera:b,miniGameCameraCss:E,MINIGAME_CAMERA_WORDS:R}=await import("./miniGameCameraPanel-kGy8jpal.js");return{createMiniGameCamera:b,miniGameCameraCss:E,MINIGAME_CAMERA_WORDS:R}},[]);if(o!==n.current||!e.current)return null;if(!document.querySelector("style[data-larch-minigame-camera]")){const b=document.createElement("style");b.setAttribute("data-larch-minigame-camera",""),b.textContent=h,document.head.append(b)}return r.current?.on!==e.current&&(r.current?.camera.close(),r.current={on:e.current,camera:f(e.current,N)}),{camera:r.current.camera,words:g[t===k?"ja":t?"zh":"en"]}};if(d==="larch:camera")(F(p)?S().then(h=>h&&h.camera.take(I(u),h.words)):Promise.resolve(null)).catch(()=>null).then(h=>m({type:"larch:camera:result",id:w,photo:h||null}));else{const f=P(u);(f?S().then(g=>!!g&&g.camera.save(f,g.words)):Promise.resolve(!1)).catch(()=>!1).then(g=>m({type:"larch:picture:result",id:w,saved:g}))}return!0},[t]),close:a,view:i.jsx("div",{ref:e,className:"mgcam-root",style:{position:"absolute",inset:0,pointerEvents:"none"}})}}const B=8e6;function H(t){return Promise.all(t.map(async e=>{if(e.kind!=="image"||!/^https?:/i.test(e.url))return e;for(const r of["default","reload"])try{const n=await fetch(e.url,{credentials:"omit",cache:r,...typeof AbortSignal.timeout=="function"?{signal:AbortSignal.timeout(8e3)}:{}}),a=n.ok?await n.blob():null;if(!a||!a.type.startsWith("image/")||a.size>B)return e;const s=await new Promise((c,p)=>{const l=new FileReader;l.onload=()=>c(String(l.result)),l.onerror=()=>p(l.error),l.readAsDataURL(a)});return{...e,url:s}}catch{}return e}))}function Q({messages:t,showNames:e,zh:r}){return i.jsx(i.Fragment,{children:t.map(n=>{const a=n.name||_(r,"玩家","Player");return i.jsxs("li",{className:`${n.mine?"mine ":""}${e?"":"nameless"}`.trim(),children:[e&&i.jsx("i",{"aria-hidden":"true",children:Array.from(a)[0]?.toUpperCase()}),i.jsxs("div",{children:[e&&i.jsxs("b",{children:[a,n.mine?_(r,"（你）"," (you)"):""]}),i.jsx("span",{children:n.text})]})]},n.id)})})}const x="data-larch-speech-bridge",G=String.raw`(function(){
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
})();`;function Z(t){if(!t||t.includes(x))return t||"";const e=`<script ${x}>${G}<\/script>`;return/^\s*<!doctype\b/i.test(t)?t.replace(/^(\s*<!doctype[^>]*>)/i,`$1${e}`):`${e}${t}`}function L(){if(typeof window>"u")return;const t=window;return t.SpeechRecognition||t.webkitSpeechRecognition}function O(t){const e=t.results,r=[],n=Math.max(0,Number(e?.length)||0);for(let a=0;a<n;a+=1){const s=e?.[a],c=[],p=Math.max(0,Number(s?.length)||0);for(let l=0;l<p;l+=1){const u=s?.[l];c.push({transcript:String(u?.transcript||""),confidence:Number.isFinite(Number(u?.confidence))?Number(u?.confidence):0})}r.push({isFinal:!!s?.isFinal,alternatives:c})}return r}function W(t){return typeof t=="string"&&t.length>0&&t.length<=120?t:""}function T(t){const e=t instanceof Error?t.name:"";return e==="NotAllowedError"||e==="SecurityError"?"not-allowed":e==="InvalidStateError"?"invalid-state":"audio-capture"}class ee{constructor(e,r=L){this.frame=e,this.getConstructor=r}frame;getConstructor;active=new Map;handleMessage(e){if(!e||typeof e!="object")return!1;const r=e;if(!["larch:speech:start","larch:speech:stop","larch:speech:abort"].includes(String(r.type)))return!1;const n=W(r.id);return n&&(r.type==="larch:speech:start"?this.start(n,r):this.control(n,r.type==="larch:speech:stop"?"stop":"abort")),!0}dispose(){for(const e of this.active.values())try{e.abort()}catch{}this.active.clear()}post(e,r,n={}){this.frame()?.contentWindow?.postMessage({type:"larch:speech:event",id:e,event:r,...n},"*")}control(e,r){const n=this.active.get(e);if(n)try{n[r]()}catch{}}start(e,r){this.dispose();const n=this.getConstructor();if(!n){this.post(e,"error",{error:"not-supported",message:"Speech recognition is not supported by this browser."}),this.post(e,"end");return}const a=new n;a.lang=typeof r.lang=="string"?r.lang.slice(0,80):"",a.continuous=!!r.continuous,a.interimResults=!!r.interimResults,a.maxAlternatives=Math.max(1,Math.min(10,Number(r.maxAlternatives)||1)),a.onresult=s=>this.post(e,"result",{resultIndex:Math.max(0,Number(s.resultIndex)||0),results:O(s)}),a.onerror=s=>this.post(e,"error",{error:String(s.error||"audio-capture"),message:String(s.message||"")}),a.onend=()=>{this.active.delete(e),this.post(e,"end")},a.onstart=()=>this.post(e,"start");for(const s of["audiostart","audioend","soundstart","soundend","speechstart","speechend","nomatch"])a[`on${s}`]=()=>this.post(e,s);this.active.set(e,a);try{a.start()}catch(s){this.active.delete(e),this.post(e,"error",{error:T(s),message:s instanceof Error?s.message:""}),this.post(e,"end")}}}export{Q as B,X as M,ee as P,$ as a,H as i,Z as p,Y as u};
