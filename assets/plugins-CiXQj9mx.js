import{b as N,s as j}from"./soundEffects-B7CjTsT_.js";import{ar as M,b5 as O,h as u}from"./localWorkspaceRoute-DZOGgOJo.js";import{U as C,Z as P,g as R,S as D,f as U,d as _,L as V}from"./icons-landing-BY56VNyl.js";import{b8 as H,d2 as J,d1 as B,G as K,d3 as W,O as q,ba as Q,n as z,cn as F,d4 as Y,bi as Z,d5 as X,d6 as ee,c2 as te,d7 as ae,cQ as ne,d8 as re,d9 as se,bL as oe,ad as ie,d0 as le,b7 as ce,ci as ue,l as E}from"./icons-CGv2MHgy.js";const de=e=>e.type==="image"||e.type==="audio"||e.type==="video"?e.type:"other",pe=e=>({id:e.id,name:e.name,url:e.url,kind:de(e)}),ge=e=>e.miniGameAssets||[],$="img-src data: blob:; media-src data: blob:;",he=e=>e.includes($)?e.replace($,"img-src data: blob: https:; media-src data: blob: https:;"):e,A=`<script data-larch-volume>(function(){var level=1,outs=[],media=[];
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
for(var i=0;i<outs.length;i++)outs[i].g.gain.value=level;for(var j=0;j<media.length;j++)apply(media[j])})})();<\/script>`;function me(e){if(e.includes("data-larch-volume"))return e;for(const t of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const a=t.exec(e);if(a)return e.slice(0,a.index+a[0].length)+A+e.slice(a.index+a[0].length)}return A+e}const b=1e5,fe=3e5,k=200,y=e=>Object.entries(e||{}).reduce((t,[a,r])=>t+a.length+r.length,0);function je(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[a,r]of Object.entries(e)){if(!r||typeof r!="object"||Array.isArray(r))continue;const s={};for(const[o,n]of Object.entries(r))o&&o.length<=k&&typeof n=="string"&&(s[o]=n);Object.keys(s).length&&y(s)<=b&&(t[a]=s)}return t}function Ce(e,t,a){if(!a||typeof a!="object")return null;const r=a,s=e[t]||{};let o;if(r.type==="larch:storage:clear")o={};else{if(typeof r.key!="string"||!r.key||r.key.length>k)return null;if(r.type==="larch:storage:remove")o={...s},delete o[r.key];else if(r.type==="larch:storage:set"&&typeof r.value=="string")o={...s,[r.key]:r.value};else return null}const n=y(o),d=Object.entries(e).reduce((l,[p,g])=>p===t?l:l+y(g),0);if(n>b||n+d>fe)return null;const i={...e};return Object.keys(o).length?i[t]=o:delete i[t],i}const ye=`(function(seed,limit,keyLimit){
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
})`,ve=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),be=(e={})=>`<script data-larch-storage>${ye}(${ve(e)},${b},${k});<\/script>`;function ke(e,t){for(const a of[/<head\b[^>]*>/i,/<html\b[^>]*>/i,/<!doctype[^>]*>/i]){const r=a.exec(e);if(r)return e.slice(0,r.index+r[0].length)+t+e.slice(r.index+r[0].length)}return t+e}const Pe=(e,t)=>ke(me(he(e)),be(t));function Re(e,t){const a=e.miniGameReadVars||[];return a.length?Object.fromEntries(Object.entries(t).filter(([r])=>a.includes(r))):{}}function De(e,t){return(e.miniGameWriteVars||[]).includes(t)}function G(e,t){const a=new Set,r=[];for(const o of Array.isArray(e)?e:[]){const n=typeof o?.code=="string"?o.code.trim():"";!n||a.has(n)||(a.add(n),r.push({code:n,label:typeof o.label=="string"&&o.label.trim()?o.label.trim():n}))}const s=r.findIndex(o=>o.code===t);return s>0?[r[s],...r.filter((o,n)=>n!==s)]:r}function Ue(e,t){const{variables:a,zh:r}=t,s=G(t.languages,t.sourceLocale),o=s[0]?.code||t.sourceLocale||(r?"zh-Hant":"en"),n=s.map((c,m)=>`- \`${c.code}\` ${c.label}${m===0?r?"（原文）":" (source)":""}`).join(`
`),d=s.length>1?`

## 語言
這款遊戲有 ${s.length} 種語言，玩家可以自己切換：
${n}

畫面上所有給玩家看的字（標題、按鈕、規則說明、提示、結算畫面）每種語言都要寫一份，集中放在一個用語言代碼當 key 的字典裡，依 \`larch:init\` 帶來的 \`locale\` 顯示：先找完整代碼，再找 \`-\` 前面那段（\`en-US\` 用 \`en\`），都找不到就用 \`${o}\`。收到 \`larch:init\` 之前不要先畫出寫死的字。素材圖片裡的字不用管。`:s.length===1?`

## 語言
畫面上給玩家看的字都用 ${s[0].label}（\`${s[0].code}\`）。`:"",i=s.length>1?`

## Languages
This game ships in ${s.length} languages and the player picks one:
${n}

Write every piece of player-facing text (title, buttons, rules, hints, result screen) once per language, kept in one dictionary keyed by language code, and show the one matching \`locale\` from \`larch:init\`: try the full code first, then the part before \`-\` (\`en-US\` → \`en\`), and fall back to \`${o}\`. Do not draw hard-coded text before \`larch:init\` arrives. Text baked into asset images can stay as it is.`:s.length===1?`

## Languages
All player-facing text is in ${s[0].label} (\`${s[0].code}\`).`:"",l=ge(e),p=(e.miniGameReadVars||[]).map(c=>a.find(m=>m.name===c)).filter(Boolean),g=(e.miniGameWriteVars||[]).map(c=>a.find(m=>m.name===c)).filter(Boolean),f=c=>`- \`${c.name}\` (${c.type}) — ${r?"預設":"default"}: ${JSON.stringify(c.defaultValue)}`,w=c=>`- \`${c.id}\` (${c.kind}) — ${c.name}
  ${c.url}`,S=(e.miniGamePresentation||"inline")==="fullscreen",L=`# Larch 小遊戲製作

你要寫一個**單檔 HTML 小遊戲**，它會被嵌進一款視覺小說的對話流程裡。

## 這一關要做什麼
${e.miniGamePrompt?.trim()||"（作者還沒描述，請先問他想要什麼樣的玩法）"}${d}

## 硬性規格
1. **輸出一份完整的 HTML**：\`<!doctype html>\` 開頭，CSS 與 JS 全部 inline。不要引用任何外部網址的 script、樣式或字型 —— iframe 是 \`sandbox="allow-scripts"\`，沒有網路、沒有 same-origin（要存東西請看下面的「存檔」）。
2. 畫面尺寸是${S?"**整個瀏覽器視窗**（玩家會全螢幕玩這一關）":"**對話框內的一塊區域**（大約 16:9，寬度隨視窗變化）"}。用 \`100%\` / \`vw\` / \`vh\` 之類的相對單位，不要寫死像素。
3. 手機也要能玩：滑鼠與觸控事件都要接。
4. 不要有「重新整理頁面」的假設。要記住進度（常駐的養成、收集、經營遊戲）就用下面的「存檔」，其他狀態都會在玩家離開這張卡時消失。

## 跟故事溝通（唯一管道）
啟動時故事會送一則 \`larch:init\` 進來，遊戲結束時你要送 \`larch:complete\` 出去。

\`\`\`js
let larchAssets = [];
let larchVars = {};
let larchLocale = '${o}';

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

\`localStorage\` 也被換成同一份存檔，寫法一樣；超過上限時 \`setItem\` 會丟 \`QuotaExceededError\`。不要用 cookie 或 IndexedDB（沙盒裡不能用）。

## 可以讀的變數
${p.length?p.map(f).join(`
`):"（作者沒有授權任何變數，`larchVars` 會是空物件）"}

## 可以寫入的變數
${g.length?`${g.map(f).join(`
`)}

每一局開始（\`startGame\` 裡）先把這些變數寫回預設值，輸了也要照樣寫一次：玩家重玩這一關時，故事裡的變數還是上一局的結果，只在贏的時候寫的話，答錯也會被當成過關。`:"（作者沒有授權寫入，請只用 `larch:complete` 回報結果）"}

## 可以用的素材
${l.length?`${l.map(w).join(`
`)}

作者特地挑了這些素材，畫面一定要用上（例如拼圖就用這張圖切片）。從 \`larchAssets\` 依 \`id\` 取 \`url\`，直接放進 \`<img src>\`、CSS \`background-image\` 或 canvas \`drawImage\`。不要設定 \`crossOrigin\`，也不要用 \`getImageData\` / \`toDataURL\` 讀像素 —— 設了 crossOrigin 圖片會載不出來，讀像素會直接報錯。`:"（作者沒有提供素材，請用純 CSS / Canvas 畫出畫面，不要引用外部圖片）"}

## 交付方式
把完整的 HTML 放在一個 \`html\` 程式碼區塊裡回覆，作者會整份貼回 Larch 編輯器。不要附加說明檔或多個檔案。`,T=`# Larch mini-game brief

Write a **single-file HTML mini-game** that will be embedded inside a visual novel's dialogue flow.

## What this round should be
${e.miniGamePrompt?.trim()||"(The author has not described it yet — ask them what kind of gameplay they want.)"}${i}

## Hard requirements
1. **Output one complete HTML document** starting with \`<!doctype html>\`, with all CSS and JS inline. No external scripts, stylesheets or fonts — the iframe runs as \`sandbox="allow-scripts"\`, so there is no network and no same-origin access (to keep data, see "Saving" below).
2. The viewport is ${S?"**the whole browser window** (the player goes fullscreen for this round)":"**a panel inside the dialogue box** (roughly 16:9, width follows the window)"}. Use relative units, never hard-coded pixels.
3. It must be playable on touch as well as mouse.
4. Never assume a page reload. To remember progress (an idle, collecting or management game that stays on screen) use "Saving" below; any other state is gone once the player leaves this card.

## Talking to the story (the only channel)
The story sends one \`larch:init\` on start; you must send \`larch:complete\` when the round ends.

\`\`\`js
let larchAssets = [];
let larchVars = {};
let larchLocale = '${o}';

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

\`localStorage\` is swapped for the same store and works the same way; past the limit \`setItem\` throws \`QuotaExceededError\`. Do not use cookies or IndexedDB (unavailable in the sandbox).

## Readable variables
${p.length?p.map(f).join(`
`):"(None authorised — `larchVars` will be empty.)"}

## Writable variables
${g.length?`${g.map(f).join(`
`)}

At the start of every round (inside \`startGame\`) write each of these back to its default, and write them on a loss too: when the player replays this round the story still holds the last round's values, so a flag written only on a win lets a wrong answer pass as well.`:"(None authorised — report results through `larch:complete` only.)"}

## Available assets
${l.length?`${l.map(w).join(`
`)}

The author picked these on purpose — the game must show them (e.g. a jigsaw cuts this image into pieces). Look each one up in \`larchAssets\` by \`id\` and use its \`url\` directly in \`<img src>\`, CSS \`background-image\` or canvas \`drawImage\`. Do not set \`crossOrigin\` and never read pixels with \`getImageData\` / \`toDataURL\` — crossOrigin makes the image fail to load and reading pixels throws.`:"(No assets provided — draw everything with CSS/Canvas, do not reference external images.)"}

## How to deliver
Reply with the complete HTML in a single \`html\` code block. The author pastes it straight back into Larch. No extra files.`;return r?L:T}const we=3e4,Se=/\n?<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline';[^"]*">\s*<script>window\.larchComplete=function\(score,result,eventName,payload\)\{[^<]*\};<\/script>/g;function $e(e){const t=e.replace(Se,"");return{html:t,guarded:t!==e}}function Ae(e){let t=0;for(let a=0;a<e.length;a++)e.charCodeAt(a)<128&&t++;return Math.ceil(t/3.5+(e.length-t)*1.1)}function _e(e,t,a){return e?.trim()?G(t,a).length<2?"single-language":Ae($e(e).html)>we?"too-large":null:"empty"}function Ve(e,t,a){const r=t.map(n=>n.label).join(a?"、":", "),s=a?`加上翻譯（${r}）`:`Translated (${r})`,o=e?.trim();return o?`${o} · ${s}`:s}const He=!0,xe={puzzle:E,backpack:ue,box:ce,boxes:le,coins:ie,compass:oe,cpu:se,dices:re,grid:ne,layers:V,map:_,move3d:ae,music:te,orbit:ee,palette:U,person:X,scroll:Z,shapes:Y,sparkles:D,swords:R,timer:F,trophy:z,wand:Q,zap:P,lock:q,quiz:W,gamepad:K,shirt:B,presentation:J,gauge:H,users:C},Je=e=>xe[e||""]||E,Be=pe,Ke=(e,t)=>e.filter(a=>a.type===t),v=e=>e.type==="audio"&&(e.audioKind?e.audioKind==="sfx":e.category==="sfx"||e.category!=="music"&&e.category!=="bgm"&&/sfx|sound effect|stinger|impact|音效|警報/i.test(`${e.name} ${e.style||""} ${e.variant||""}`)),I=e=>e.type==="image"&&(e.category==="scene"||e.category==="background"||!e.category&&e.style==="場景"),x=e=>e.type==="image"&&e.category==="character";function Me(e){return e.type==="audio"?v(e)?"sfx":e.category==="voice"?"voice":"bgm":e.type==="video"?"video":e.type!=="image"?"general":I(e)?"scene":e.category==="character"||e.category==="ui"||e.category==="prop"?e.category:"general"}function We(e,t,a,r){const s=(n,d=Me(n))=>({id:n.id,name:n.name,url:n.url,thumbnailUrl:n.thumbnailUrl,asset:n,group:d,mediaKind:n.type==="image"||n.type==="audio"||n.type==="video"?n.type:"other",sublabel:[n.character,n.variant].filter(Boolean).join(" · ")||void 0}),o=n=>e.filter(n).map(d=>s(d));switch(a){case"image":case"audio":case"video":return o(n=>n.type===a);case"background":return o(I);case"character":return o(x);case"ui":return o(n=>n.type==="image"&&n.category==="ui");case"bgm":return o(n=>n.type==="audio"&&!v(n)&&n.category!=="voice");case"sfx":return[...o(v),...N.map(n=>({id:`sfx:${n.id}`,name:r?n.zh:n.en,url:n.url,mediaKind:"audio",group:u(r,"內建音效","Built-in sounds"),sublabel:j(n.category,r)}))];case"expression":{const n=new Set,d=t.flatMap(i=>(i.expressions||[]).filter(l=>l.imageUrl).map(l=>({id:`${i.id}:${l.id}`,name:`${i.name} · ${l.name||l.emotion}`,url:l.imageUrl,mediaKind:"image",group:i.name,sublabel:l.emotion})));for(const i of d)n.add(i.url);return[...d,...e.filter(i=>x(i)&&!n.has(i.url)).map(i=>s(i,i.character||"character"))]}default:return e.map(n=>s(n))}}const Oe=(e,t)=>e.assetValue==="name"?t.name:e.assetValue==="id"?t.asset?.id||t.id:t.url;function qe(e,t,a){const r=String(a??"").trim();if(r)return t.find(s=>Oe(e,s)===r)||t.find(s=>s.url===r||s.name===r||s.asset?.name===r)}async function h(e,t){const a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||`${t} (${e.status})`);return a}async function Qe(){return await Ee()||[]}async function Ee(){try{const{ok:e,data:t}=await M("/api/plugins");return e?Array.isArray(t.plugins)?O(t.plugins):[]:null}catch{return null}}async function ze(){try{const e=await M("/api/account/plugins");if(e.status===401)return{installed:[],plugins:[],authenticated:!1};if(!e.ok)throw new Error(String(e.status));const t=e.data;return{installed:Array.isArray(t.installed)?t.installed:[],plugins:Array.isArray(t.plugins)?O(t.plugins):[],authenticated:!0}}catch{return{installed:[],plugins:[],authenticated:!0,failed:!0}}}async function Fe(e){const t=await fetch(`/api/account/plugins/${encodeURIComponent(e)}`,{method:"PUT"});return h(t,"安裝擴充功能失敗")}async function Ye(e){const t=await fetch(`/api/account/plugins/${encodeURIComponent(e)}`,{method:"DELETE"});return h(t,"移除擴充功能失敗")}async function Ze(e,t=""){const a=await fetch(`/api/plugins/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,releaseNote:t})});return h(a,"擴充功能發布失敗")}async function Xe(e,t=""){const a=await fetch(`/api/plugins/${encodeURIComponent(e.id)}/draft`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,releaseNote:t})});return h(a,"擴充功能測試版儲存失敗")}async function et(e){const t=await fetch(`/api/plugins/${encodeURIComponent(e)}/draft`,{method:"DELETE"});return h(t,"擴充功能測試版刪除失敗")}async function tt(e){const t=await fetch(`/api/plugins/${encodeURIComponent(e)}`,{method:"DELETE"});return h(t,"擴充功能下架失敗")}function Ge(e){return e.status!=="draft"?"unlist":e.publishedVersion?"discard":"delete"}function at(e,t){const a=Ge(e);return a==="delete"?{kind:a,label:u(t,"永久刪除","Delete permanently"),confirm:u(t,`確定要永久刪除「{0}」嗎？

它會從你的素材中移除，這個動作無法復原。已經放上白板的卡片不受影響，會照常運作。`,`Permanently delete “{0}”?

It will be removed from My Assets and this cannot be undone. Cards already on boards are not affected and keep working.`,e.name),done:u(t,"已永久刪除「{0}」","“{0}” permanently deleted",e.name),failed:u(t,"刪除失敗","Could not delete")}:a==="discard"?{kind:a,label:u(t,"捨棄個人修改","Discard personal changes"),confirm:u(t,`確定要捨棄「{0}」的個人使用版修改嗎？

市集版 v{1} 不受影響，會留在你的素材裡；捨棄的修改無法復原。已經放上白板的卡片不受影響。`,`Discard your personal changes to “{0}”?

The marketplace version v{1} is not affected and stays in My Assets; the discarded changes cannot be recovered. Cards already on boards are not affected.`,e.name,e.publishedVersion),done:u(t,"已捨棄個人修改，回到市集版","Personal changes discarded — back to the marketplace version"),failed:u(t,"捨棄失敗","Could not discard")}:{kind:a,label:u(t,"下架","Unlist"),confirm:u(t,`確定要把「{0}」從市集下架嗎？

下架不會刪除：它會退回成你的個人使用版，內容、愛心與留言都會保留，可以繼續修改、之後再送審。已經放上白板的卡片不受影響。`,`Unlist “{0}”?

Unlisting does not delete anything: it moves back to your personal version with its content, hearts and comments kept, so you can keep editing and submit it again. Cards already on boards are not affected.`,e.name),done:u(t,"擴充功能已下架，退回成個人使用版","Plugin unlisted — moved back to your personal version"),failed:u(t,"下架失敗","Could not unlist")}}export{_e as A,$e as B,Ke as C,Be as D,Ve as E,k as M,He as P,at as a,ze as b,et as c,tt as d,Pe as e,Ee as f,Ce as g,De as h,Fe as i,je as j,We as k,Qe as l,ge as m,qe as n,Oe as o,Je as p,Ze as q,Re as r,Xe as s,pe as t,Ye as u,b as v,fe as w,ye as x,Ue as y,G as z};
