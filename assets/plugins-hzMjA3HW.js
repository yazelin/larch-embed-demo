import{av as P,bf as S,h as u}from"./localWorkspaceRoute-D5isN7fO.js";import"./pluginCategories-B1BecukS.js";import{U as B,Z as J,h as W,S as K,g as q,e as Q,L as F}from"./icons-landing-BqMW6mY9.js";import{b8 as Z,d6 as Y,d5 as X,G as ee,d7 as te,O as ne,ba as ae,n as re,cl as oe,d8 as ie,bi as se,d9 as ce,da as le,c0 as ue,db as de,cT as pe,dc as he,dd as me,bJ as fe,ad as ge,d3 as ye,b7 as ve,cg as be,l as R}from"./icons-DXqDDYxY.js";const we=(e,t)=>({weather:t?"天氣":"Weather",ambience:t?"環境":"Ambience",impact:t?"衝擊":"Impact",animal:t?"動物":"Animals",ui:t?"提示":"Cues",typing:t?"打字":"Typing"})[e],G=[{id:"rain",url:"/sfx/rain.mp3",zh:"下雨",en:"Rain",category:"weather",seconds:4},{id:"thunder",url:"/sfx/thunder.mp3",zh:"打雷",en:"Thunder",category:"weather",seconds:4.2},{id:"wind",url:"/sfx/wind.mp3",zh:"風聲",en:"Wind",category:"weather",seconds:5},{id:"breeze",url:"/sfx/breeze.mp3",zh:"微風吹過草地",en:"Breeze in the grass",category:"weather",seconds:8,recorded:!0},{id:"wind-rise",url:"/sfx/wind-rise.mp3",zh:"起風",en:"Wind picking up",category:"weather",seconds:8.6,recorded:!0},{id:"gust",url:"/sfx/gust.mp3",zh:"一陣強風",en:"Strong gust",category:"weather",seconds:7.6,recorded:!0},{id:"waves",url:"/sfx/waves.mp3",zh:"海浪",en:"Waves",category:"ambience",seconds:6},{id:"fire",url:"/sfx/fire.mp3",zh:"火焰",en:"Fire",category:"ambience",seconds:4},{id:"footsteps",url:"/sfx/footsteps.mp3",zh:"腳步聲",en:"Footsteps",category:"ambience",seconds:1.4},{id:"knock",url:"/sfx/knock.mp3",zh:"敲門",en:"Knock",category:"impact",seconds:1.5},{id:"whoosh",url:"/sfx/whoosh.mp3",zh:"揮擊／轉場",en:"Whoosh",category:"impact",seconds:.7},{id:"swish",url:"/sfx/swish.mp3",zh:"咻地飛過",en:"Swish past",category:"impact",seconds:.9,recorded:!0},{id:"clasp",url:"/sfx/clasp.mp3",zh:"扣子彈開",en:"Clasp snaps open",category:"impact",seconds:.3,recorded:!0},{id:"sting",url:"/sfx/sting.mp3",zh:"低沉緊張音",en:"Tension sting",category:"impact",seconds:2.6},{id:"heartbeat",url:"/sfx/heartbeat.mp3",zh:"心跳",en:"Heartbeat",category:"impact",seconds:2.4},{id:"sword",url:"/sfx/sword.mp3",zh:"刀劍相擊",en:"Sword clash",category:"impact",seconds:1.1},{id:"growl",url:"/sfx/growl.mp3",zh:"怪物低吼",en:"Monster growl",category:"impact",seconds:1.8},{id:"magic",url:"/sfx/magic.mp3",zh:"魔法",en:"Magic",category:"impact",seconds:1.6},{id:"mew",url:"/sfx/mew.mp3",zh:"小貓叫",en:"Kitten mew",category:"animal",seconds:.4,recorded:!0},{id:"chime",url:"/sfx/chime.mp3",zh:"提示鈴",en:"Chime",category:"ui",seconds:1.8},{id:"pop",url:"/sfx/pop.mp3",zh:"泡泡彈出",en:"Bubble pop",category:"ui",seconds:.4},{id:"item",url:"/sfx/item.mp3",zh:"取得道具",en:"Item pickup",category:"ui",seconds:1.2},{id:"menu-hover",url:"/sfx/menu-hover-soft.mp3",zh:"選單滑過",en:"Menu hover",category:"ui",seconds:.13},{id:"menu-select",url:"/sfx/menu-select-soft.mp3",zh:"選單確認",en:"Menu select",category:"ui",seconds:.55}],ke=[{id:"type-soft",url:"/sfx/type-soft.mp3",zh:"柔和",en:"Soft",category:"typing",seconds:.06},{id:"type-typewriter",url:"/sfx/type-typewriter.mp3",zh:"打字機",en:"Typewriter",category:"typing",seconds:.08},{id:"type-pencil",url:"/sfx/type-pencil.mp3",zh:"鉛筆",en:"Pencil",category:"typing",seconds:.07},{id:"type-musicbox",url:"/sfx/type-musicbox.mp3",zh:"音樂盒",en:"Music box",category:"typing",seconds:.22}],xe=e=>G.find(t=>t.url===e)||ke.find(t=>t.url===e);function tt(e,t){if(!e)return t?"沒有音效":"No sound";const n=xe(e);if(n)return t?n.zh:n.en;try{return decodeURIComponent(e.split("/").pop()||e).replace(/\.[^.]+$/,"")}catch{return e}}const N=e=>`\\blarch\\s*(?:\\?\\.|\\.)\\s*${e}\\b|\\blarch\\s*(?:\\?\\.)?\\[\\s*['"\`]${e}|\\{[^{}]*\\b${e}\\b[^{}]*\\}\\s*=\\s*(?:window\\s*\\.\\s*)?larch\\b`,Se=new RegExp(N("camera")),Me=new RegExp(`${N("savePicture")}|\\.download\\b|\\bdownload\\s*=|['"]download['"]`),M=e=>{const t=String(e||"");return Se.test(t)||/\bgetUserMedia\b/.test(t)&&/\bvideo\s*:|\bfacingMode\b/.test(t)},Ae=e=>M(e)||Me.test(String(e||"")),w="https://cdn.jsdelivr.net https://unpkg.com https://cdnjs.cloudflare.com",L="data: blob: https://*.r2.dev https://imagedelivery.net https://larch.ink https://larch.games",j=`<meta data-larch-camera-guard http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: ${w}; style-src 'unsafe-inline' https://fonts.googleapis.com ${w}; img-src ${L}; media-src ${L}; font-src data: https://fonts.gstatic.com ${w}; connect-src data: blob:; worker-src blob:; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'"><script data-larch-camera-guard>(function(){
try{Object.defineProperty(window,'RTCPeerConnection',{value:undefined});Object.defineProperty(window,'webkitRTCPeerConnection',{value:undefined})}catch(e){}})();<\/script>`;function Ee(e,t){const n=JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");return`<!doctype html><html><head><meta charset="utf-8">${t}<style>html,body,iframe{display:block;width:100%;height:100%;margin:0;border:0;overflow:hidden;background:transparent}</style></head><body><script>(function(){var up=window.parent,f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.srcdoc=${n};document.body.appendChild(f);
window.addEventListener('message',function(e){if(e.source===f.contentWindow)up.postMessage(e.data,'*');else if(e.source===up)f.contentWindow.postMessage(e.data,'*')});window.addEventListener('focus',function(){f.focus()})})();<\/script></body></html>`}const $e=`(function(){
var host=window.parent,serial=0,waiting={},blobs={};
var ask=function(type,body){return new Promise(function(resolve){var id=++serial;waiting[id]=resolve;body.type=type;body.id=id;try{host.postMessage(body,'*')}catch(e){delete waiting[id];resolve({})}})};
window.addEventListener('message',function(e){var d=e.data;if(!d||e.source!==host||(d.type!=='larch:camera:result'&&d.type!=='larch:picture:result'))return;var done=waiting[d.id];if(done){delete waiting[d.id];done(d)}});
var read=function(blob){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result))};r.onerror=no;r.readAsDataURL(blob)})};
var data=function(p){return new Promise(function(ok,no){
if(!p){no(new Error('no picture'));return}
if(typeof p==='string'){if(p.indexOf('blob:')===0){if(blobs[p])read(blobs[p]).then(ok,no);else no(new Error('unknown blob'))}else ok(p);return}
if(typeof p.image==='string'){ok(p.image);return}
if(typeof p.toDataURL==='function'){ok(p.toDataURL('image/png'));return}
if(typeof p.convertToBlob==='function'){p.convertToBlob({type:'image/png'}).then(read).then(ok,no);return}
if(window.Blob&&p instanceof Blob){read(p).then(ok,no);return}
if(p.src){data(String(p.src)).then(ok,no);return}
no(new Error('not a picture'))})};
var larch=window.larch&&typeof window.larch==='object'?window.larch:{};
larch.camera={take:function(o){o=o&&typeof o==='object'?o:{};
return ask('larch:camera',{facing:o.facing===undefined?'front':String(o.facing),prompt:o.prompt===undefined?'':String(o.prompt),maxSize:Number(o.maxSize)||0,shape:o.shape===undefined?'':String(o.shape)}).then(function(d){return d.photo||null})}};
larch.savePicture=function(p,name){return data(p).then(function(image){return ask('larch:picture',{image:image,name:name===undefined?'':String(name)})}).then(function(d){return!!d.saved},function(e){try{console.warn('[larch] savePicture: give it a canvas or a data: image. '+(e&&e.message||''))}catch(x){}return false})};
try{window.larch=larch}catch(e){}
// 照一般網頁寫的自拍：getUserMedia 打開同一個拍照視窗，回來的是那一張照片做成的影像，遊戲自己的 <video> 與快門照樣能用。
var denied=function(){try{return new DOMException('The player did not share a picture','NotAllowedError')}catch(e){var x=new Error('NotAllowedError');x.name='NotAllowedError';return x}};
var still=function(photo){return new Promise(function(ok,no){var im=new Image();im.onerror=no;im.onload=function(){try{
var c=document.createElement('canvas'),x=c.getContext('2d');c.width=photo.width;c.height=photo.height;var draw=function(){x.drawImage(im,0,0,c.width,c.height)};draw();
var s=c.captureStream(12),t=setInterval(function(){if(s.active===false)clearInterval(t);else draw()},90);ok(s)}catch(e){no(e)}};im.src=photo.image})};
var gum=function(want){var v=want&&want.video;if(!v)return Promise.reject(denied());
var f=v.facingMode;f=f&&(f.exact||f.ideal||f);if(f&&f.length&&typeof f!=='string')f=f[0];
return larch.camera.take({facing:f==='environment'?'back':'front'}).then(function(p){if(!p)throw denied();return still(p)})};
try{var md=navigator.mediaDevices||{},fake={getUserMedia:gum,
enumerateDevices:function(){return Promise.resolve([{kind:'videoinput',deviceId:'larch-camera',groupId:'larch',label:'Larch',toJSON:function(){return{}}}])},
getSupportedConstraints:function(){return{facingMode:true,width:true,height:true}},addEventListener:function(){},removeEventListener:function(){},dispatchEvent:function(){return true}};
try{md.getUserMedia=gum;md.enumerateDevices=fake.enumerateDevices}catch(e){}
if(!navigator.mediaDevices||navigator.mediaDevices.getUserMedia!==gum)Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:fake})}catch(e){}
// <a download> 在沙盒裡按了沒反應：是圖片就改走存圖視窗。遊戲常常自己造一個連結再 click()，那一種不在頁面上，所以兩邊都接。
try{var make=URL.createObjectURL;URL.createObjectURL=function(b){var u=make.apply(URL,arguments);if(window.Blob&&b instanceof Blob&&(!b.type||/^image\\//.test(b.type)))blobs[u]=b;return u};
var drop=URL.revokeObjectURL;URL.revokeObjectURL=function(u){setTimeout(function(){delete blobs[u]},0);return drop.apply(URL,arguments)}}catch(e){}
var picture=function(a){var u=a&&a.hasAttribute&&a.hasAttribute('download')?String(a.href||''):'';return u.indexOf('data:image/')===0||blobs[u]?u:''};
var keep=function(a){var u=picture(a);if(!u)return false;larch.savePicture(u,String(a.getAttribute('download')||'').replace(/\\.[A-Za-z0-9]{2,5}$/,''));return true};
try{var click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(!document.contains(this)&&keep(this))return;return click.apply(this,arguments)}}catch(e){}
document.addEventListener('click',function(e){var a=e.target;while(a&&a.tagName!=='A')a=a.parentNode;if(a&&keep(a))e.preventDefault()},true);
})();`,Ie=`<script data-larch-camera>${$e}<\/script>`,Le=e=>Ae(e)?`${M(e)?j:""}${Ie}`:"";function nt(e){const t=/^\s*(\d{1,2}(?:\.\d+)?)\s*[:x/]\s*(\d{1,2}(?:\.\d+)?)\s*$/.exec(typeof e.shape=="string"?e.shape:""),n=e.shape==="square"?1:t?Number(t[1])/Number(t[2]):Number(e.shape)||0,a=Math.round(Number(e.maxSize)||0);return{facing:e.facing==="back"||e.facing==="environment"?"back":"front",prompt:typeof e.prompt=="string"?e.prompt.replace(/\s+/g," ").trim().slice(0,80):"",maxSize:a>0?Math.max(160,Math.min(1920,a)):1280,shape:n>=.4&&n<=2.5?n:0}}function at(e){const t=typeof e.image=="string"?e.image:"";return t.length>32e6||!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(t)?null:{image:t,name:typeof e.name=="string"?e.name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g," ").trim().slice(0,60):""}}const Oe=e=>e.type==="image"||e.type==="audio"||e.type==="video"?e.type:"other",Te=e=>({id:e.id,name:e.name,url:e.url,kind:Oe(e)}),Ce=e=>e.miniGameAssets||[],O="img-src data: blob:; media-src data: blob:;",Pe=e=>e.includes(O)?e.replace(O,"img-src data: blob: https:; media-src data: blob: https:;"):e,T=`<script data-larch-volume>(function(){var level=1,outs=[],media=[];
function clamp(v){v=Number(v);return isFinite(v)?Math.max(0,Math.min(1,v)):1}
var N=window.AudioNode,D=window.AudioDestinationNode;
if(N&&D){var connect=N.prototype.connect,disconnect=N.prototype.disconnect;
function out(ctx){for(var i=0;i<outs.length;i++)if(outs[i].c===ctx)return outs[i].g;var g=ctx.createGain();g.gain.value=level;connect.call(g,ctx.destination);outs.push({c:ctx,g:g});return g}
N.prototype.connect=function(t){if(t instanceof D&&this!==t){var a=[].slice.call(arguments);a[0]=out(t.context);return connect.apply(this,a)}return connect.apply(this,arguments)};
N.prototype.disconnect=function(t){if(t instanceof D){var a=[].slice.call(arguments);a[0]=out(t.context);return disconnect.apply(this,a)}return disconnect.apply(this,arguments)}}
var M=window.HTMLMediaElement,vol=M&&Object.getOwnPropertyDescriptor(M.prototype,'volume');
if(vol&&vol.set){var wanted=new WeakMap();
function apply(el){vol.set.call(el,clamp((wanted.has(el)?wanted.get(el):1)*level))}
Object.defineProperty(M.prototype,'volume',{configurable:true,get:function(){return wanted.has(this)?wanted.get(this):vol.get.call(this)},set:function(v){wanted.set(this,clamp(v));apply(this)}});
var play=M.prototype.play;M.prototype.play=function(){if(media.indexOf(this)<0)media.push(this);apply(this);return play.apply(this,arguments)}}
window.addEventListener('message',function(e){var d=e.data;if(!d||d.type!=='larch:volume')return;level=clamp(d.soundVolume);
for(var i=0;i<outs.length;i++)outs[i].g.gain.value=level;for(var j=0;j<media.length;j++)apply(media[j])})})();<\/script>`;function Re(e){if(e.includes("data-larch-volume"))return e;for(const t of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const n=t.exec(e);if(n)return e.slice(0,n.index+n[0].length)+T+e.slice(n.index+n[0].length)}return T+e}const A=1e5,Ge=3e5,E=200,k=e=>Object.entries(e||{}).reduce((t,[n,a])=>t+n.length+a.length,0);function Ne(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,a]of Object.entries(e)){if(!a||typeof a!="object"||Array.isArray(a))continue;const o={};for(const[i,r]of Object.entries(a))i&&i.length<=E&&typeof r=="string"&&(o[i]=r);Object.keys(o).length&&k(o)<=A&&(t[n]=o)}return t}function rt(e,t,n){if(!n||typeof n!="object")return null;const a=n,o=e[t]||{};let i;if(a.type==="larch:storage:clear")i={};else{if(typeof a.key!="string"||!a.key||a.key.length>E)return null;if(a.type==="larch:storage:remove")i={...o},delete i[a.key];else if(a.type==="larch:storage:set"&&typeof a.value=="string")i={...o,[a.key]:a.value};else return null}const r=k(i),d=Object.entries(e).reduce((l,[h,p])=>h===t?l:l+k(p),0);if(r>A||r+d>Ge)return null;const c={...e};return Object.keys(i).length?c[t]=i:delete c[t],c}const je=`(function(seed,limit,keyLimit){
var own=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
var post=function(m){try{parent.postMessage(m,'*')}catch(e){}};
var size=function(s){var n=0;for(var k in s)if(own(s,k))n+=k.length+s[k].length;return n};
var quota=function(){var e;try{e=new DOMException('Larch mini-game storage is full','QuotaExceededError')}catch(x){e=new Error('QuotaExceededError');e.name='QuotaExceededError'}return e};
var make=function(persist,init){var store=Object.create(null),api={};
for(var k in init)if(own(init,k))store[k]=String(init[k]);
var def=function(n,v){Object.defineProperty(api,n,{value:v,configurable:true,writable:true,enumerable:false})};
def('getItem',function(k){k=String(k);return own(store,k)?store[k]:null});
def('setItem',function(k,v){k=String(k);v=String(v);if(store[k]===v)return;if(persist){if(!k||k.length>keyLimit)throw quota();var old=own(store,k)?k.length+store[k].length:0;if(size(store)-old+k.length+v.length>limit)throw quota()}store[k]=v;if(persist)post({type:'larch:storage:set',key:k,value:v})});
def('removeItem',function(k){k=String(k);if(!own(store,k))return;delete store[k];if(persist)post({type:'larch:storage:remove',key:k})});
def('clear',function(){var had=false;for(var k in store)if(own(store,k)){had=true;delete store[k]}if(persist&&had)post({type:'larch:storage:clear'})});
def('key',function(i){var ks=Object.keys(store);return i>=0&&i<ks.length?ks[i]:null});
Object.defineProperty(api,'length',{get:function(){return Object.keys(store).length},configurable:true,enumerable:false});
api.__keys=function(){return Object.keys(store)};
if(typeof Proxy!=='function')return api;
return new Proxy(api,{get:function(t,p){if(p in t)return t[p];if(typeof p==='string'&&own(store,p))return store[p];return undefined},
set:function(t,p,v){if(typeof p!=='string'||p in t)return false;t.setItem(p,v);return true},
deleteProperty:function(t,p){if(typeof p==='string')t.removeItem(p);return true},
has:function(t,p){return p in t||(typeof p==='string'&&own(store,p))},
ownKeys:function(){return Object.keys(store)},
getOwnPropertyDescriptor:function(t,p){if(typeof p==='string'&&own(store,p))return{value:store[p],writable:true,enumerable:true,configurable:true};return undefined}})};
var local=make(true,seed||{}),session=make(false,{});
var install=function(n,v){try{Object.defineProperty(window,n,{configurable:true,enumerable:true,get:function(){return v}})}catch(e){}};
install('localStorage',local);install('sessionStorage',session);
var larch=window.larch&&typeof window.larch==='object'?window.larch:{};
larch.storage={get:function(k){return local.getItem(k)},set:function(k,v){local.setItem(k,v)},remove:function(k){local.removeItem(k)},clear:function(){local.clear()},
keys:function(){return local.__keys()},all:function(){var o={},ks=local.__keys();for(var i=0;i<ks.length;i++)o[ks[i]]=local.getItem(ks[i]);return o},
getJSON:function(k,f){var r=local.getItem(k);if(r===null)return f;try{return JSON.parse(r)}catch(e){return f}},setJSON:function(k,v){local.setItem(k,JSON.stringify(v))}};
try{window.larch=larch}catch(e){}
})`,Ue=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),De=(e={})=>`<script data-larch-storage>${je}(${Ue(e)},${A},${E});<\/script>`;function _e(e,t){for(const n of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const a=n.exec(e);if(a)return e.slice(0,a.index+a[0].length)+t+e.slice(a.index+a[0].length)}return t+e}const ze="<script data-larch-errors>(function(){var n=0,send=function(m){if(/ResizeObserver loop|serviceWorker/.test(String(m)))return;if(n++<3)try{parent.postMessage({type:'larch:error',message:String(m||'').slice(0,300)},'*')}catch(e){}};addEventListener('error',function(e){if(e&&e.message)send(e.message)});addEventListener('unhandledrejection',function(e){var r=e&&e.reason;send(r&&r.message||r)})})();<\/script>";function ot(e){const t=[...e.nodes||[],...(e.boards||[]).flatMap(n=>n.nodes||[])];return[...new Set(t.filter(n=>n.data?.type==="miniGame"&&n.data.miniGameKeepStorage===!0).map(n=>n.id))]}function it(e,...t){const n={};if(!e.length)return n;for(const a of t){const o=Ne(a);for(const i of e)!n[i]&&o[i]&&(n[i]=o[i])}return n}const st=(e,t,n={})=>{const a=_e(Re(Pe(e)),(n.reportErrors?ze:"")+Le(e)+De(t));return M(e)?Ee(a,j):a};function ct(e,t){const n=e.miniGameReadVars||[];return n.length?Object.fromEntries(Object.entries(t).filter(([a])=>n.includes(a))):{}}function lt(e,t){return(e.miniGameWriteVars||[]).includes(t)}function U(e,t){const n=new Set,a=[];for(const i of Array.isArray(e)?e:[]){const r=typeof i?.code=="string"?i.code.trim():"";!r||n.has(r)||(n.add(r),a.push({code:r,label:typeof i.label=="string"&&i.label.trim()?i.label.trim():r}))}const o=a.findIndex(i=>i.code===t);return o>0?[a[o],...a.filter((i,r)=>r!==o)]:a}function ut(e,t){const{variables:n,zh:a}=t,o=U(t.languages,t.sourceLocale),i=o[0]?.code||t.sourceLocale||(a?"zh-Hant":"en"),r=o.map((s,m)=>`- \`${s.code}\` ${s.label}${m===0?a?"（原文）":" (source)":""}`).join(`
`),d=o.length>1?`

## 語言
這款遊戲有 ${o.length} 種語言，玩家可以自己切換：
${r}

畫面上所有給玩家看的字（標題、按鈕、規則說明、提示、結算畫面）每種語言都要寫一份，集中放在一個用語言代碼當 key 的字典裡，依 \`larch:init\` 帶來的 \`locale\` 顯示：先找完整代碼，再找 \`-\` 前面那段（\`en-US\` 用 \`en\`），都找不到就用 \`${i}\`。收到 \`larch:init\` 之前不要先畫出寫死的字。素材圖片裡的字不用管。`:o.length===1?`

## 語言
畫面上給玩家看的字都用 ${o[0].label}（\`${o[0].code}\`）。`:"",c=o.length>1?`

## Languages
This game ships in ${o.length} languages and the player picks one:
${r}

Write every piece of player-facing text (title, buttons, rules, hints, result screen) once per language, kept in one dictionary keyed by language code, and show the one matching \`locale\` from \`larch:init\`: try the full code first, then the part before \`-\` (\`en-US\` → \`en\`), and fall back to \`${i}\`. Do not draw hard-coded text before \`larch:init\` arrives. Text baked into asset images can stay as it is.`:o.length===1?`

## Languages
All player-facing text is in ${o[0].label} (\`${o[0].code}\`).`:"",l=Ce(e),h=(e.miniGameReadVars||[]).map(s=>n.find(m=>m.name===s)).filter(Boolean),p=(e.miniGameWriteVars||[]).map(s=>n.find(m=>m.name===s)).filter(Boolean),y=s=>`- \`${s.name}\` (${s.type}) — ${a?"預設":"default"}: ${JSON.stringify(s.defaultValue)}`,g=p.filter(s=>h.includes(s)),v=p.filter(s=>!g.includes(s)),b=s=>s.map(m=>`\`${m.name}\``).join(a?"、":", "),$=s=>`- \`${s.id}\` (${s.kind}) — ${s.name}
  ${s.url}`,I=(e.miniGamePresentation||"inline")==="fullscreen",V=`# Larch 小遊戲製作

你要寫一個**單檔 HTML 小遊戲**，它會被嵌進一款視覺小說的對話流程裡。

## 這一關要做什麼
${e.miniGamePrompt?.trim()||"（作者還沒描述，請先問他想要什麼樣的玩法）"}${d}

## 硬性規格
1. **輸出一份完整的 HTML**：\`<!doctype html>\` 開頭，CSS 與 JS 全部 inline。不要引用任何外部網址的 script、樣式或字型 —— iframe 是 \`sandbox="allow-scripts"\`，沒有網路、沒有 same-origin（要存東西請看下面的「存檔」）。
2. 畫面尺寸是${I?"**整個瀏覽器視窗**（玩家會全螢幕玩這一關）":"**對話框內的一塊區域**（大約 16:9，寬度隨視窗變化）"}。用 \`100%\` / \`vw\` / \`vh\` 之類的相對單位，不要寫死像素。
3. 手機也要能玩：滑鼠與觸控事件都要接。
4. 不要有「重新整理頁面」的假設。要記住進度（常駐的養成、收集、經營遊戲）就用下面的「存檔」，其他狀態都會在玩家離開這張卡時消失。
5. 麥克風、定位、下載檔案和彈出視窗在這裡都打不開，相機也不能自己開。要讓玩家拍照、自拍，或把圖存到他的裝置，用下面的「拍照與存圖」。

## 跟故事溝通（唯一管道）
啟動時故事會送一則 \`larch:init\` 進來，遊戲結束時你要送 \`larch:complete\` 出去。

\`\`\`js
let larchAssets = [];
let larchVars = {};
let larchLocale = '${i}';

// 1) 告訴故事「我準備好了」
parent.postMessage({ type: 'larch:ready' }, '*');

// 2) 收下素材、變數與玩家選的語言
window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'larch:init') return;
  larchAssets = data.assets || [];   // [{ id, name, url, kind }]
  larchVars = data.variables || {};  // 只包含作者授權可讀的變數
  larchLocale = data.locale || larchLocale; // 例如 'zh-Hant'、'en'
  startGame();
});

// 3) 中途寫回變數（只有下面「可寫入」清單裡的名字會被接受）
function setVar(name, value) {
  parent.postMessage({ type: 'larch:set', name, value }, '*');
}

// 4) 結束這一關 —— 一定要呼叫，否則玩家會卡住。result 寫 'win'（過關）或 'lose'（失敗）
function finish(score, result) {
  parent.postMessage({ type: 'larch:complete', score, result }, '*');
}
\`\`\`

## 存檔（需要記住進度時才用）
\`larch.storage\` 一開始就能用（不必等 \`larch:init\`），內容跟著玩家的存檔欄位、自動存檔與「繼續遊戲」一起存讀；每張小遊戲卡各一份，新遊戲從空的開始，上限約 10 萬字。寫入後幾秒內就會自動存檔，玩家停在這張卡上也不會掉進度。

\`\`\`js
const save = larch.storage.getJSON('save', { coins: 0, day: 1 }); // 沒存過就回傳預設值
save.coins += 10;
larch.storage.setJSON('save', save);    // 也有 get / set（字串）、remove、clear、keys
\`\`\`

錢要跟別張卡共用就放變數，只有這一關用得到的（擺好的家具、買過的清單、關卡）放存檔：一開始先讀回來把畫面擺好，每次變動就存。

\`localStorage\` 也被換成同一份存檔，寫法一樣；超過上限時 \`setItem\` 會丟 \`QuotaExceededError\`。不要用 cookie 或 IndexedDB（沙盒裡不能用）。

## 拍照與存圖（用得到才寫）
\`\`\`js
// 在玩家按下按鈕時呼叫：Larch 會開自己的拍照視窗，玩家按快門、確認之後才拿得到那一張
const photo = await larch.camera.take({ prompt: '比個 YA！' }); // 後鏡頭加 facing: 'back'，正方形加 shape: '1:1'
if (photo) img.src = photo.image;  // { image: 'data:image/jpeg;base64,…', width, height }；玩家不拍是 null
const saved = await larch.savePicture(canvas, '我的大頭貼'); // 玩家看過、按了才存進他的裝置，存了回 true
\`\`\`

玩家可以不拍：\`photo\` 是 null 時也要玩得下去（例如換成畫出來的角色）。照片能畫進 canvas 加相框、貼紙和文字再存，作者挑的素材也能一起畫。照片不會自動留著，\`larch.storage\` 放不下整張，要記住就先縮到 200 像素左右。不要用 \`getUserMedia\`、\`<a download>\` 或 \`fetch\`。

要把遊戲現在的畫面存成圖（擺好的房間、搭好的衣服、拼完的圖）沒有截圖的指令：用同一份資料（每樣東西的圖、位置、大小、前後順序）在一張 canvas 上重畫一次，再交給 \`larch.savePicture\`；遊戲本來就畫在 canvas 上就存那一張。

## 可以讀的變數
${h.length?h.map(y).join(`
`):"（作者沒有授權任何變數，`larchVars` 會是空物件）"}

## 可以寫入的變數
${p.length?`${p.map(y).join(`
`)}${v.length?`

每一局開始（\`startGame\` 裡）先把 ${b(v)} 寫回預設值，輸了也要照樣寫一次：玩家重玩這一關時，故事裡的變數還是上一局的結果，只在贏的時候寫的話，答錯也會被當成過關。`:""}${g.length?`

${b(g)} 讀得到也寫得了，別張卡也在用。一直累積的東西（錢、體力、好感、數量、買過什麼）從 \`larchVars\` 帶來的值接著算，賺到、花掉就加減完再寫回去；**不要寫回預設值，也不要從 0 開始**，不然玩家在別的地方賺的會歸零。只有代表「這一關有沒有過」的，才在每一局開始先寫回預設值。`:""}`:"（作者沒有授權寫入，請只用 `larch:complete` 回報結果）"}

## 可以用的素材
${l.length?`${l.map($).join(`
`)}

作者特地挑了這些素材，畫面一定要用上（例如拼圖就用這張圖切片）。從 \`larchAssets\` 依 \`id\` 取 \`url\`，直接放進 \`<img src>\`、CSS \`background-image\` 或 canvas \`drawImage\`。不要設定 \`crossOrigin\`，也不要用 \`getImageData\` / \`toDataURL\` 讀像素 —— 設了 crossOrigin 圖片會載不出來，讀像素會直接報錯。`:"（作者沒有提供素材，請用純 CSS / Canvas 畫出畫面，不要引用外部圖片）"}

## 交付方式
把完整的 HTML 放在一個 \`html\` 程式碼區塊裡回覆，作者會整份貼回 Larch 編輯器。不要附加說明檔或多個檔案。`,H=`# Larch mini-game brief

Write a **single-file HTML mini-game** that will be embedded inside a visual novel's dialogue flow.

## What this round should be
${e.miniGamePrompt?.trim()||"(The author has not described it yet — ask them what kind of gameplay they want.)"}${c}

## Hard requirements
1. **Output one complete HTML document** starting with \`<!doctype html>\`, with all CSS and JS inline. No external scripts, stylesheets or fonts — the iframe runs as \`sandbox="allow-scripts"\`, so there is no network and no same-origin access (to keep data, see "Saving" below).
2. The viewport is ${I?"**the whole browser window** (the player goes fullscreen for this round)":"**a panel inside the dialogue box** (roughly 16:9, width follows the window)"}. Use relative units, never hard-coded pixels.
3. It must be playable on touch as well as mouse.
4. Never assume a page reload. To remember progress (an idle, collecting or management game that stays on screen) use "Saving" below; any other state is gone once the player leaves this card.
5. No microphone, location, file downloads or pop-ups, and the page cannot open the camera by itself. To ask the player for a photo or a selfie, or to let them save a picture, use "Photos and saving pictures" below.

## Talking to the story (the only channel)
The story sends one \`larch:init\` on start; you must send \`larch:complete\` when the round ends.

\`\`\`js
let larchAssets = [];
let larchVars = {};
let larchLocale = '${i}';

parent.postMessage({ type: 'larch:ready' }, '*');

window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'larch:init') return;
  larchAssets = data.assets || [];   // [{ id, name, url, kind }]
  larchVars = data.variables || {};  // only the variables the author allowed
  larchLocale = data.locale || larchLocale; // the player's language, e.g. 'zh-Hant' or 'en'
  startGame();
});

function setVar(name, value) {
  parent.postMessage({ type: 'larch:set', name, value }, '*');
}

// result: 'win' or 'lose'
function finish(score, result) {
  parent.postMessage({ type: 'larch:complete', score, result }, '*');
}
\`\`\`

## Saving (only when progress must be remembered)
\`larch.storage\` works from the first line (no need to wait for \`larch:init\`). It is saved and loaded with the player's save slots, autosave and Continue; each mini-game card has its own, a new game starts empty, and the limit is about 100,000 characters. A write is autosaved within seconds, so a player who stays on this card keeps their progress.

\`\`\`js
const save = larch.storage.getJSON('save', { coins: 0, day: 1 }); // the default until something is saved
save.coins += 10;
larch.storage.setJSON('save', save);    // also get / set (strings), remove, clear, keys
\`\`\`

Money shared with other cards belongs in a variable. What only this game needs (placed furniture, what was bought, levels) belongs here: read it first, draw the scene from it, and save on every change.

\`localStorage\` is swapped for the same store and works the same way; past the limit \`setItem\` throws \`QuotaExceededError\`. Do not use cookies or IndexedDB (unavailable in the sandbox).

## Photos and saving pictures (only if the game needs them)
\`\`\`js
// Call it from a button press: Larch opens its own camera window and hands over the one photo the player confirms
const photo = await larch.camera.take({ prompt: 'Say cheese!' }); // facing: 'back' for the rear camera, shape: '1:1' for a square
if (photo) img.src = photo.image;  // { image: 'data:image/jpeg;base64,…', width, height }; null when the player declines
const saved = await larch.savePicture(canvas, 'my-photo'); // shown to the player, saved to their device when they agree → true
\`\`\`

The player may decline: the game must still work when \`photo\` is null (use a drawn character). The photo can go onto a canvas with a frame, stickers and text, together with the author's pictures, and be saved. Photos are not kept for you and a whole one does not fit in \`larch.storage\`; shrink it to about 200 px to remember it. Do not use \`getUserMedia\`, \`<a download>\` or \`fetch\`.

To save what the game shows right now (a decorated room, a finished outfit, a solved jigsaw) there is no screenshot call: redraw it on a canvas from the same data (each item's image, position, size and order) and pass that to \`larch.savePicture\`; if the game already draws on a canvas, save that one.

## Readable variables
${h.length?h.map(y).join(`
`):"(None authorised — `larchVars` will be empty.)"}

## Writable variables
${p.length?`${p.map(y).join(`
`)}${v.length?`

At the start of every round (inside \`startGame\`) write ${b(v)} back to the default, and write on a loss too: when the player replays this round the story still holds the last round's values, so a flag written only on a win lets a wrong answer pass as well.`:""}${g.length?`

${b(g)} can be read as well as written, because other cards use them too. Anything that adds up over the story (money, energy, affection, counts, what was bought) carries on from the value in \`larchVars\`: add or subtract, then write the new total. **Never write it back to its default or start from 0**, or what the player earned elsewhere is lost. Only a value that says whether this round was passed goes back to its default when a round starts.`:""}`:"(None authorised — report results through `larch:complete` only.)"}

## Available assets
${l.length?`${l.map($).join(`
`)}

The author picked these on purpose — the game must show them (e.g. a jigsaw cuts this image into pieces). Look each one up in \`larchAssets\` by \`id\` and use its \`url\` directly in \`<img src>\`, CSS \`background-image\` or canvas \`drawImage\`. Do not set \`crossOrigin\` and never read pixels with \`getImageData\` / \`toDataURL\` — crossOrigin makes the image fail to load and reading pixels throws.`:"(No assets provided — draw everything with CSS/Canvas, do not reference external images.)"}

## How to deliver
Reply with the complete HTML in a single \`html\` code block. The author pastes it straight back into Larch. No extra files.`;return a?V:H}const Ve=3e4,He=/\n?<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline';[^"]*">\s*<script>window\.larchComplete=function\(score,result,eventName,payload\)\{[^<]*\};<\/script>/g;function D(e){const t=e.replace(He,"");return{html:t,guarded:t!==e}}function _(e){let t=0;for(let n=0;n<e.length;n++)e.charCodeAt(n)<128&&t++;return Math.ceil(t/3.5+(e.length-t)*1.1)}function dt(e,t,n){return e?.trim()?U(t,n).length<2?"single-language":_(D(e).html)>Ve?"too-large":null:"empty"}const Be=15e4,pt=8e3;function Je(e){const t=[];return{html:e.replace(/(data:[a-z]+\/[a-z0-9.+-]+(?:;[a-z0-9=._-]+)*;base64,)([A-Za-z0-9+/=]{400,})/gi,(n,a,o)=>(t.push(o),`${a}LARCH_DATA_${t.length}`)),inline:t}}function ht(e){const t=e?.trim();return t?!/^<!doctype html>|^<html/i.test(t)||!/<\/html>$/i.test(t)?"not-html":_(Je(D(t).html).html)>Be?"too-large":null:"empty"}function mt(e,t){const n=e.replace(/\s+/g," ").trim();return`${t?"改：":"Edit: "}${n.length>60?`${n.slice(0,60)}…`:n}`}function ft(e,t,n){const a=t.map(r=>r.label).join(n?"、":", "),o=n?`加上翻譯（${a}）`:`Translated (${a})`,i=e?.trim();return i?`${i} · ${o}`:o}const gt=!0,We={puzzle:R,backpack:be,box:ve,boxes:ye,coins:ge,compass:fe,cpu:me,dices:he,grid:pe,layers:F,map:Q,move3d:de,music:ue,orbit:le,palette:q,person:ce,scroll:se,shapes:ie,sparkles:K,swords:W,timer:oe,trophy:re,wand:ae,zap:J,lock:ne,quiz:te,gamepad:ee,shirt:X,presentation:Y,gauge:Z,users:B},yt=e=>We[e||""]||R,vt=Te,bt=(e,t)=>e.filter(n=>n.type===t),x=e=>e.type==="audio"&&(e.audioKind?e.audioKind==="sfx":e.category==="sfx"||e.category!=="music"&&e.category!=="bgm"&&/sfx|sound effect|stinger|impact|音效|警報/i.test(`${e.name} ${e.style||""} ${e.variant||""}`)),z=e=>e.type==="image"&&(e.category==="scene"||e.category==="background"||!e.category&&e.style==="場景"),C=e=>e.type==="image"&&e.category==="character";function Ke(e){return e.type==="audio"?x(e)?"sfx":e.category==="voice"?"voice":"bgm":e.type==="video"?"video":e.type!=="image"?"general":z(e)?"scene":e.category==="character"||e.category==="ui"||e.category==="prop"?e.category:"general"}function wt(e,t,n,a){const o=(r,d=Ke(r))=>({id:r.id,name:r.name,url:r.url,thumbnailUrl:r.thumbnailUrl,asset:r,group:d,mediaKind:r.type==="image"||r.type==="audio"||r.type==="video"?r.type:"other",sublabel:[r.character,r.variant].filter(Boolean).join(" · ")||void 0}),i=r=>e.filter(r).map(d=>o(d));switch(n){case"image":case"audio":case"video":return i(r=>r.type===n);case"background":return i(z);case"character":return i(C);case"ui":return i(r=>r.type==="image"&&r.category==="ui");case"bgm":return i(r=>r.type==="audio"&&!x(r)&&r.category!=="voice");case"sfx":return[...i(x),...G.map(r=>({id:`sfx:${r.id}`,name:a?r.zh:r.en,url:r.url,mediaKind:"audio",group:u(a,"內建音效","Built-in sounds"),sublabel:we(r.category,a)}))];case"expression":{const r=new Set,d=t.flatMap(c=>(c.expressions||[]).filter(l=>l.imageUrl).map(l=>({id:`${c.id}:${l.id}`,name:`${c.name} · ${l.name||l.emotion}`,url:l.imageUrl,mediaKind:"image",group:c.name,sublabel:l.emotion})));for(const c of d)r.add(c.url);return[...d,...e.filter(c=>C(c)&&!r.has(c.url)).map(c=>o(c,c.character||"character"))]}default:return e.map(r=>o(r))}}const qe=(e,t)=>e.assetValue==="name"?t.name:e.assetValue==="id"?t.asset?.id||t.id:t.url;function kt(e,t,n){const a=String(n??"").trim();if(a)return t.find(o=>qe(e,o)===a)||t.find(o=>o.url===a||o.name===a||o.asset?.name===a)}async function f(e,t){const n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||`${t} (${e.status})`);return n}async function xt(){return await Qe()||[]}async function Qe(){try{const{ok:e,data:t}=await P("/api/plugins?view=list");return e?Array.isArray(t.plugins)?S(t.plugins):[]:null}catch{return null}}async function St(e){if(!e.codeOmitted)return e;const t=await f(await fetch(`/api/plugins/${encodeURIComponent(e.id)}`,{credentials:"same-origin"}),"讀取擴充功能失敗");if(t?.id!==e.id||t.codeOmitted)throw new Error("讀取擴充功能失敗");return S([t])[0]}function Mt(e,t){if(!t)return e;const n={...e,...t};if(!t.codeOmitted)return n;for(const a of["cards","panels","huds","worker","codeOmitted","runnable"])e[a]===void 0?delete n[a]:Object.assign(n,{[a]:e[a]});return n}async function At(){try{const e=await P("/api/account/plugins");if(e.status===401)return{installed:[],plugins:[],authenticated:!1};if(!e.ok)throw new Error(String(e.status));const t=e.data;return{installed:Array.isArray(t.installed)?t.installed:[],plugins:Array.isArray(t.plugins)?S(t.plugins):[],authenticated:!0}}catch{return{installed:[],plugins:[],authenticated:!0,failed:!0}}}async function Et(e){const t=await fetch(`/api/account/plugins/${encodeURIComponent(e)}`,{method:"PUT"});return f(t,"安裝擴充功能失敗")}async function $t(e){const t=await fetch(`/api/account/plugins/${encodeURIComponent(e)}`,{method:"DELETE"});return f(t,"移除擴充功能失敗")}async function It(e,t=""){const n=await fetch(`/api/plugins/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,releaseNote:t})});return f(n,"擴充功能發布失敗")}async function Lt(e,t=""){const n=await fetch(`/api/plugins/${encodeURIComponent(e.id)}/draft`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,releaseNote:t})});return f(n,"擴充功能測試版儲存失敗")}async function Ot(e){const t=await fetch(`/api/plugins/${encodeURIComponent(e)}/draft`,{method:"DELETE"});return f(t,"擴充功能測試版刪除失敗")}async function Tt(e){const t=await fetch(`/api/plugins/${encodeURIComponent(e)}`,{method:"DELETE"});return f(t,"擴充功能下架失敗")}function Fe(e){return e.status!=="draft"?"unlist":e.publishedVersion?"discard":"delete"}function Ct(e,t){const n=Fe(e);return n==="delete"?{kind:n,label:u(t,"永久刪除","Delete permanently"),confirm:u(t,`確定要永久刪除「{0}」嗎？

它會從你的素材中移除，這個動作無法復原。已經放上白板的卡片不受影響，會照常運作。`,`Permanently delete “{0}”?

It will be removed from My Assets and this cannot be undone. Cards already on boards are not affected and keep working.`,e.name),done:u(t,"已永久刪除「{0}」","“{0}” permanently deleted",e.name),failed:u(t,"刪除失敗","Could not delete")}:n==="discard"?{kind:n,label:u(t,"捨棄個人修改","Discard personal changes"),confirm:u(t,`確定要捨棄「{0}」的個人使用版修改嗎？

市集版 v{1} 不受影響，會留在你的素材裡；捨棄的修改無法復原。已經放上白板的卡片不受影響。`,`Discard your personal changes to “{0}”?

The marketplace version v{1} is not affected and stays in My Assets; the discarded changes cannot be recovered. Cards already on boards are not affected.`,e.name,e.publishedVersion),done:u(t,"已捨棄個人修改，回到市集版","Personal changes discarded — back to the marketplace version"),failed:u(t,"捨棄失敗","Could not discard")}:{kind:n,label:u(t,"下架","Unlist"),confirm:u(t,`確定要把「{0}」從市集下架嗎？

下架不會刪除：它會退回成你的個人使用版，內容、愛心與留言都會保留，可以繼續修改、之後再送審。已經放上白板的卡片不受影響。`,`Unlist “{0}”?

Unlisting does not delete anything: it moves back to your personal version with its content, hearts and comments kept, so you can keep editing and submit it again. Cards already on boards are not affected.`,e.name),done:u(t,"擴充功能已下架，退回成個人使用版","Plugin unlisted — moved back to your personal version"),failed:u(t,"下架失敗","Could not unlist")}}export{Mt as A,$t as B,kt as C,qe as D,ke as E,Lt as F,It as G,A as H,Ge as I,je as J,Ee as K,j as L,E as M,Ie as N,ut as O,gt as P,U as Q,dt as R,D as S,ht as T,pt as U,bt as V,vt as W,ft as X,mt as Y,Je as Z,Ct as a,St as b,At as c,Tt as d,Ot as e,Qe as f,st as g,Ce as h,Et as i,rt as j,lt as k,ot as l,Ae as m,it as n,Ne as o,yt as p,M as q,ct as r,nt as s,at as t,G as u,we as v,tt as w,Te as x,wt as y,xt as z};
