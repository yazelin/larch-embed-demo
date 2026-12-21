import{j as t,a as k}from"./react-core-jWDLO6FB.js";import{S as T}from"./StudioSelect-1me-f2_I.js";import{a as G}from"./akarionMedia-BViz8k1D.js";import{b as O}from"./soundEffects-B7CjTsT_.js";import{A as D,B as H,C as F,b as S,f as K,U as X,D as I,E as w,d as v,a as C,i as $,F as Y,G as W,v as B}from"./uiSkills-DefVwsQp.js";import{h,ae as V}from"./localWorkspaceRoute-ClRI-6q8.js";/* empty css                  */import{b1 as J,dT as Z,bo as Q,bn as L,bl as z,aY as aa}from"./icons-Ca3Qi_aG.js";import{P as ea,C as E}from"./icons-landing-BY56VNyl.js";import"./assetPacks-D7Va93K-.js";import"./plugin-D-pVWWXh.js";import{c as ta}from"./copyText-Cc9yok8R.js";import{x as P}from"./cursorThemes-Bm-wRnXm.js";import{L as ra,c as ia}from"./l3dHudLayout-C-peDzJt.js";const la=[["/packs/japanese-anime-kemonomimi/music/10-crystal-wings-at-dawn.mp3","晶翼破曉（奇幻）","Crystal Wings at Dawn (fantasy)"],["/packs/journey-to-the-west/music/16-moon-rabbit-hears-the-bell.mp3","月兔聽鐘（古風）","Moon Rabbit Hears the Bell (eastern)"],["/packs/japanese-anime-kemonomimi/music/03-carrot-cake-at-three.mp3","三點的胡蘿蔔蛋糕（午後）","Carrot Cake at Three (afternoon)"],["/packs/midnight-frequency/music/01-signal-after-sign-off.mp3","收播後的訊號（雨夜電子）","Signal After Sign-Off (rainy synth)"],["/packs/larch-rpg-kingdom/music/overture.mp3","雲上序曲（冒險）","Overture Above the Clouds (adventure)"],["/audio/larch-creatures/dewdrops-heart.mp3","露珠之心（溫柔鋼琴）","Dewdrop Heart (gentle piano)"],["/packs/japanese-anime-kemonomimi/music/01-moonlit-tail-morning-train.mp3","月光尾巴與早班車（清晨）","Moonlit Tail, Morning Train (morning)"],["/audio/larch-creatures/folded-team-departs.mp3","摺紙小隊出發（俏皮）","Folded Team Departs (playful)"],["/audio/larch-creatures/sproutlight-path.mp3","芽光晨徑（童話）","Sproutlight Path (storybook)"],["/audio/larch-creatures/tiny-light-festival.mp3","微光祭典（熱鬧）","Tiny Light Festival (lively)"],["/audio/larch-creatures/07-letters-moonhorn-kept.mp3","月角收著的信（音樂盒）","Letters Moonhorn Kept (music box)"],["/audio/larch-creatures/moonhorn-goodnight.mp3","月角的晚安（夜晚）","Moonhorn Goodnight (night)"],["/packs/starline-teahouse/music/01-last-tram-warm-tea.mp3","末班電車與熱茶（城市療癒）","Last Tram, Warm Tea (city, cosy)"],["/packs/japanese-anime-kemonomimi/music/09-calico-cafe-closing-time.mp3","三花咖啡打烊時（黃昏）","Calico Café Closing Time (dusk)"],["/packs/korean-webtoon-ensemble/music/08-neon-encore-protocol.mp3","霓虹安可協定（都會）","Neon Encore Protocol (urban)"],["/packs/journey-to-the-west/music/01-pilgrims-depart.mp3","西行啟程（東方奇幻）","Pilgrims Depart (eastern fantasy)"],["/packs/larch-rpg-kingdom/music/town.mp3","雲之小鎮（小鎮）","Cloud Town (town)"],["/packs/mist-harbor-files/music/01-fog-keeps-the-ledger.mp3","霧裡的帳本（懸疑爵士）","Fog Keeps the Ledger (noir jazz)"],["/packs/greek-mythology-odyssey/music/01-above-the-twelve-thrones.mp3","十二王座之上（史詩）","Above the Twelve Thrones (epic)"]],N=la.flatMap(([a,r,l])=>{try{return[{url:G(a),zh:r,en:l}]}catch{return[]}}),M=[...O].sort((a,r)=>+(r.category==="ui")-+(a.category==="ui")).map(a=>({url:a.url,zh:a.zh,en:a.en})),j={hover:["滑過","hover"],press:["按下","press"],open:["打開","open"],close:["關上","close"],advance:["下一句","next line"],use:["使用","use"]};function oa(a,r){if(!a)return r?"不播放":"Off";const l=[...N,...M].find(n=>n.url===a);if(l)return r?l.zh:l.en;const i=a.match(/\/skills\/[a-z0-9-]+\/sfx\/([a-z-]+)\.(?:mp3|m4a|ogg|wav)$/i);if(i&&j[i[1]])return r?`介面音效・${j[i[1]][0]}`:`UI sound · ${j[i[1]][1]}`;try{return decodeURIComponent(a.split("/").pop()||a).replace(/\.[^.]+$/,"").replace(/^\d{10,}_/,"")}catch{return a}}const sa=a=>{const r=a.replace("#","");return r.length===3||r.length===4?`#${r.slice(0,3).split("").map(l=>l+l).join("")}`:`#${r.slice(0,6)}`};let y=null;const x=()=>{y?.pause(),y=null};function na({def:a,value:r,raw:l,label:i,id:n,zh:u,onChange:c}){const d=a.kind==="music",s=d?N:M,[e,p]=k.useState(!1),[o,g]=k.useState(!1),m=k.useRef(null);k.useEffect(()=>()=>{m.current&&y===m.current&&x()},[]);const _=e?"__custom":r===String(a.default)?"__default":r?s.some(b=>b.url===r)?r:"__custom":"__off",q=()=>{if(o&&m.current===y){x(),g(!1);return}if(!r)return;x();const b=new Audio(r);b.volume=d?.55:.8,b.addEventListener("ended",()=>g(!1),{once:!0}),y=b,m.current=b,b.play().then(()=>g(!0)).catch(()=>g(!1)),d&&window.setTimeout(()=>{y===b&&(x(),g(!1))},2e4)},R=[{value:"__default",label:a.default?h(u,"這包的預設：{0}","Pack default: {0}",oa(String(a.default),u)):h(u,"這包的預設（不播放）","Pack default (off)")},{value:"__off",label:d?h(u,"不播（用專案的標題音樂）","Off (use the project’s music)"):h(u,"不播（用 Larch 的提示音）","Off (Larch’s own cue)")},...s.filter(b=>b.url!==a.default).map(b=>({value:b.url,label:u?b.zh:b.en})),{value:"__custom",label:h(u,"自己的檔案網址…","My own file URL…")}];return t.jsxs("div",{className:"ui-skill-param is-wide is-audio",children:[t.jsx("span",{id:`${n}-label`,children:i}),t.jsx("button",{type:"button",className:"ui-skill-audio-play",disabled:!r,"aria-pressed":o,"aria-label":o?h(u,"停止試聽「{0}」","Stop “{0}”",i):h(u,"試聽「{0}」","Play “{0}”",i),onClick:q,children:o?t.jsx(Z,{}):t.jsx(ea,{})}),t.jsx(T,{value:_,ariaLabel:i,options:R,onChange:b=>{if(x(),g(!1),b==="__custom"){p(!0);return}p(!1),c(b==="__default"?String(a.default):b==="__off"?"":b)}}),_==="__custom"&&t.jsx("input",{id:n,type:"url",inputMode:"url","aria-labelledby":`${n}-label`,placeholder:h(u,"音檔網址（Larch 媒體庫或 https）","Audio URL (Larch media or https)"),value:typeof l=="string"?l:r,onChange:b=>c(b.target.value.trim())})]})}function Aa({defs:a,values:r,zh:l,onChange:i,idPrefix:n="skill-param"}){if(!a.length)return null;const u=a.some(e=>r&&Object.prototype.hasOwnProperty.call(r,e.key)&&r[e.key]!==e.default),c=(e,p)=>i({...r||{},[e]:p}),d=[...a.filter(e=>e.type!=="audio"),...a.filter(e=>e.type==="audio"&&e.kind==="music"),...a.filter(e=>e.type==="audio"&&e.kind!=="music")],s=d.find(e=>e.type==="audio");return t.jsxs("div",{className:"ui-skill-params",children:[d.map(e=>{const p=D(e,r?.[e.key]),o=H(e,l),g=`${n}-${e.key}`;return e.type==="toggle"?t.jsxs("label",{className:"ui-skill-param is-toggle",htmlFor:g,children:[t.jsx("span",{children:o}),t.jsx("input",{id:g,type:"checkbox",role:"switch",checked:p===!0,onChange:m=>c(e.key,m.target.checked)}),t.jsx("i",{"aria-hidden":"true"})]},e.key):e.type==="select"?t.jsxs("div",{className:"ui-skill-param",children:[t.jsx("span",{id:`${g}-label`,children:o}),t.jsx(T,{value:String(p),ariaLabel:o,onChange:m=>c(e.key,m),options:(e.options||[]).map(m=>({value:m.value,label:l?m.label:m.labelEn||m.label}))})]},e.key):e.type==="color"?t.jsxs("label",{className:"ui-skill-param is-color",htmlFor:g,children:[t.jsx("span",{children:o}),t.jsx("input",{id:g,type:"color",value:sa(String(p)),onChange:m=>c(e.key,m.target.value)}),t.jsx("code",{children:String(p)})]},e.key):e.type==="range"?t.jsxs("label",{className:"ui-skill-param is-range",htmlFor:g,children:[t.jsx("span",{children:o}),t.jsx("input",{id:g,type:"range",min:e.min,max:e.max,step:e.step,value:Number(p),onChange:m=>c(e.key,Number(m.target.value))}),t.jsxs("b",{children:[String(p),e.unit||""]})]},e.key):e.type==="audio"?t.jsxs(k.Fragment,{children:[e===s&&t.jsx("p",{className:"ui-skill-params-group",children:h(l,"音樂與音效","Music & sounds")}),t.jsx(na,{def:e,value:String(p),raw:r?.[e.key],label:o,id:g,zh:l,onChange:m=>c(e.key,m)})]},e.key):e.type==="image"?t.jsxs("label",{className:"ui-skill-param is-wide",htmlFor:g,children:[t.jsx("span",{children:o}),t.jsx("input",{id:g,type:"url",inputMode:"url",placeholder:h(l,"圖片網址（Larch 媒體庫或 https）","Image URL (Larch media or https)"),value:typeof r?.[e.key]=="string"?String(r[e.key]):String(p),onChange:m=>c(e.key,m.target.value.trim())})]},e.key):t.jsxs("label",{className:"ui-skill-param is-wide",htmlFor:g,children:[t.jsx("span",{children:o}),t.jsx("input",{id:g,type:"text",maxLength:e.maxLength,value:String(p),onChange:m=>c(e.key,m.target.value)})]},e.key)}),u&&t.jsxs("button",{type:"button",className:"ui-skill-params-reset",onClick:()=>i({}),children:[t.jsx(J,{}),h(l,"全部回到預設","Reset all")]})]})}const f=`{
  "accent": { "type": "color", "label": "主色", "labelEn": "Accent", "default": "#d8b46a" }
}`;function Ta(a){return a==="title"?`<script type="application/larch-params">
{
  "accent": { "type": "color", "label": "主色", "labelEn": "Accent", "default": "#d8b46a" },
  "eyebrow": { "type": "text", "label": "標題上方小字", "labelEn": "Eyebrow", "default": "A VISUAL NOVEL", "maxLength": 40 }
}
<\/script>
${P("title").replace('<div class="eyebrow">AN INTERACTIVE STORY</div>','<div class="eyebrow" data-larch-param="eyebrow"></div>').replace("color: #e5c28d; letter-spacing: .28em;","color: var(--skin-accent, #e5c28d); letter-spacing: .28em;").replace(/<button data-larch-action="(start|continue|load|chapters|gallery)">([^<]*)<\/button>/g,'<button data-larch-action="$1"><span data-larch-label="$1">$2</span></button>')}`:a==="dialogue"?`<script type="application/larch-params">
${f}
<\/script>
${P("dialogue").replace(".speaker { color: #e5c28d;",".speaker { color: var(--skin-accent, #e5c28d);").replace('<div class="speaker" data-larch-slot="speaker"></div>',`<div class="speaker" data-larch-slot="speaker"></div>
  <!-- 沒有角色名時（旁白）：html 不會有 data-has-speaker -->`)}`:a==="choices"?`/* @larch-params ${f} */
/* :scope 是選項的容器；浮在畫面上時還有 .vn2-choices-floating。 */
:scope.vn2-choices-floating { padding: 0; border: 0; background: none; box-shadow: none; backdrop-filter: none; }
[data-larch-ui="choice"] { border: 1px solid var(--skin-accent); border-radius: 999px; background: #1b1b22ee; color: #fff; }
[data-larch-ui="choice"]:hover, [data-larch-ui="choice"]:focus-visible { background: var(--skin-accent); color: #1b1b22; outline: none; }
[data-larch-ui="choice"]:disabled { border-style: dashed; background: #26262b; color: #c8c8d0; }
[data-larch-ui="choice-index"] { color: var(--skin-accent); }
[data-larch-ui="choice"]:hover [data-larch-ui="choice-index"] { color: inherit; }`:a==="menu"?`/* @larch-params ${f} */
/* 快捷列 */
:scope[data-larch-ui="toolbar"] button { color: #fff; }
:scope[data-larch-ui="toolbar"] button:hover, :scope[data-larch-ui="toolbar"] button:focus-visible { color: var(--skin-accent); }
/* 設定視窗：原生樣式讀這些變數（是 style 屬性給的，所以要加 !important） */
:scope[data-larch-ui="settings"] { --vn-settings-surface: #1b1b22 !important; --vn-settings-accent: var(--skin-accent) !important; }
/* 設定的分頁：原本排在上面，這裡改成左邊直排的一列 */
:scope[data-larch-ui="settings"] { display: grid; grid-template-columns: 150px minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
:scope[data-larch-ui="settings"] > header { grid-column: 1 / -1; }
[data-larch-ui="settings-tabs"] { flex-direction: column; align-self: start; }
[data-larch-ui="settings-tab"][aria-selected="true"] { background: var(--skin-accent); color: #1b1b22; }
/* 設定、存讀檔、對話紀錄共用的標題列 */
:scope > header h2 { letter-spacing: .1em; }
[data-larch-ui="save-slot"] { border: 1px solid var(--skin-accent); }`:a==="codex"?`/* @larch-params ${f} */
/* 圖鑑的配色讀作品設定視窗的變數（是 style 屬性給的，所以要加 !important）。 */
:scope[data-larch-ui="codex"], :scope[data-larch-ui="codex-button"] { --vn-settings-surface: #1b1b22 !important; --vn-settings-accent: var(--skin-accent) !important; --vn-settings-text: #fff !important; }
/* 版面也能整個換：這個範例把清單改成上面一排頭像，資料在下面。 */
[data-larch-ui="codex-body"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
[data-larch-ui="codex-list"] { border-right: 0; padding-bottom: 0; }
[data-larch-ui="codex-entries"] { flex-direction: row; overflow-x: auto; overflow-y: hidden; }
[data-larch-ui="codex-entry"] { flex-direction: column; min-width: 96px; text-align: center; }
[data-larch-ui="codex-entry"] small { display: none; }
[data-larch-ui="codex-entry"][aria-selected="true"] { border-color: var(--skin-accent); }`:a==="inventory"?`/* @larch-params ${f} */
/* 背包不只換顏色，版面也能整個換：這個範例把它改成從畫面右邊滑出來的一條清單。 */
:scope[data-larch-ui="bag-button"], :scope[data-larch-ui="bag"], :scope[data-larch-ui="item-tip"] { --inventory-accent: var(--skin-accent) !important; --inventory-surface: #1b1b22 !important; --inventory-item: #26262e !important; --inventory-text: #fff !important; }
:scope[data-larch-ui="bag"] { left: auto; right: 0; top: 0; bottom: 0; width: min(420px, 100%); height: 100%; max-height: none; translate: none; transform: none !important; border-radius: 0; animation: slide .35s ease-out both; }
@keyframes slide { from { translate: 100% 0; } to { translate: 0 0; } }
/* 說明放上面、清單放下面；清單一列一個道具。 */
[data-larch-ui="bag-body"] { display: flex; flex-direction: column-reverse; }
[data-larch-ui="item-detail"] { flex: none; border-left: 0; }
[data-larch-ui="bag-grid"] { grid-template-columns: 1fr; gap: 4px; }
[data-larch-ui="slot-empty"] { display: none; }
[data-larch-ui="item"] { min-height: 48px; display: grid; grid-template-columns: 32px minmax(0, 1fr) auto; place-items: center start; padding: 6px 12px; }
[data-larch-ui="item-count"] { position: static; }
[data-larch-ui="item"][aria-selected="true"] { box-shadow: inset 3px 0 0 var(--skin-accent); }
[data-larch-ui="item-use"] { border-radius: 999px; }`:a==="gallery"?`/* @larch-params ${f} */
/* CG 收藏與選擇章節：:scope 是整個畫面（[data-larch-ui="gallery"] 或 [data-larch-ui="chapters"]）。 */
:scope { background: radial-gradient(ellipse at 50% 0%, #2a2238, #121018 70%); color: #fff; }
[data-larch-ui="screen-header"] h1 { letter-spacing: .12em; }
[data-larch-ui="screen-back"], [data-larch-ui="screen-close"] { border: 1px solid var(--skin-accent); background: #1b1b22; color: #fff; }
/* 每張 CG 像掛在牆上的畫框；鎖住的（data-locked）只剩一個空框 */
[data-larch-ui="gallery-grid"] { gap: 28px; }
[data-larch-ui="cg"] { padding: 10px; border: 6px solid var(--skin-accent); background: #1b1b22; box-shadow: 0 14px 30px #000a; }
[data-larch-ui="cg"][data-locked] { border-style: dashed; opacity: .8; }
[data-larch-ui="cg"] figcaption b { color: var(--skin-accent); }
/* 章節卡 */
[data-larch-ui="chapter"] { border: 1px solid var(--skin-accent); border-radius: 4px; background: #1b1b22; color: #fff; }
[data-larch-ui="chapter"]:hover, [data-larch-ui="chapter"]:focus-visible { background: var(--skin-accent); color: #1b1b22; }`:a==="l3d"?`/* @larch-params ${f} */
/* 排版：每個 HUD 零件放哪個角落（at）、離邊多遠（x、y，px）、多大（scale）、要不要藏起來（hide）。
   沒寫的零件照遊戲原本的位置；"touch" 裡的只用在手機與平板上。放不下時遊戲會自己讓開或縮小，不會蓋住搖桿與按鈕。 */
/* @larch-layout {
  "quests": { "at": "left", "x": 22, "y": 0 },
  "keys": { "hide": true },
  "touch": { "quests": { "at": "top-left", "x": 12, "y": 150, "scale": 0.9 } }
} */
/* 3D 遊戲的介面：:scope 是介面層 .l3d-ui；原生是深色毛玻璃配白字，換成淺底時字色要一起改。 */
.l3d-coins, .l3d-clock, .l3d-quest { background: rgba(250, 246, 236, .94); color: #2b2118; box-shadow: 0 0 0 1px #b08a4a; }
.l3d-coins .cz-num, .l3d-clock b, .l3d-clock small, .l3d-quest b, .l3d-quest span { color: #2b2118; text-shadow: none; }
.l3d-quest { border-radius: 6px; }
.l3d-quest.is-tracked { box-shadow: 0 0 0 2px var(--skin-accent), 0 6px 18px rgba(0, 0, 0, .2); }
.l3d-quest:hover { background: #fff; }
.l3d-quest:focus-visible { outline: 2px solid #2b2118; outline-offset: 2px; }
.l3d-quest b i, .l3d-quest:not(.is-tracked) b i { color: #9a6b1f; }
.l3d-quest b em { background: #2b2118; color: #fff; }
.l3d-summon { background: rgba(250, 246, 236, .94); box-shadow: 0 0 0 1px #b08a4a; }
.l3d-summon svg { stroke: #2b2118; }`:`/* @larch-params ${f} */
/* RPG 擴充功能的介面：這段 CSS 會放進 RPG 地圖自己的文件（狀態列、對話、戰鬥、商店、取名、轉盤），也套在地圖上方的暫停選單。 */
:root { --surface: #1b1b22 !important; --ink: #fff !important; --control: #26262e !important; --strong: var(--skin-accent) !important; --strong-fg: #1b1b22 !important; }
body > header, #quest-wrap #quest { border-radius: 4px !important; background: #1b1b22ee; color: #fff; }
/* 地圖上的對話：變數是執行時用 style 給的，要加 !important */
#dialogue { --dlg-accent: var(--skin-accent) !important; --dlg-speaker: var(--skin-accent) !important; }
#dialogue #speaker { background: none; }
/* 暫停選單 */
.rpg-pause-menu .pm-tile[aria-current="page"], .rpg-pause-menu .pm-primary { background: var(--skin-accent); color: #1b1b22; }
/* 戰鬥：整個畫面的配色都是 .rpg-battle 上的變數 */
.rpg-battle { --gold: var(--skin-accent) !important; --bt-edge: var(--skin-accent) !important; --bt-panel: rgba(27, 27, 34, .96) !important; --bt-radius: 4px !important; }
/* 商店與取名 */
.rpg-shop, .rpg-naming { border-color: var(--skin-accent); background: #1b1b22; color: #fff; }
.rpg-shop .shop-row[aria-selected="true"] { border-color: var(--skin-accent); }
/* 轉盤的主色 */
#wheel .wheel-stage { --accent: var(--skin-accent) !important; }`}function ca(a){const r=Object.keys(S).map(i=>`- ${i}：${S[i].zh}（${S[i].noteZh}）`).join(`
`),l=K.map(i=>`${i}（${X[i][0]}）`).join("、");return`---
name: larch-ui-skills-pack
description: Design a Larch “介面 Skills” pack — HTML/CSS skins for a visual novel player's title screen, dialogue box, choices, menus, inventory and RPG UI — ready to publish on the Larch marketplace.
---

# Larch 介面 Skills 包規格書${a?"":" (Larch UI Skills pack spec)"}

一包 Skills 可以換掉這九個部位，至少要一個：
${r}

交付格式：每個部位一段程式碼。title、dialogue 是完整的 HTML 片段（含 <style> 與行內 <script>），在隔離 iframe 裡執行；choices、menu、inventory、gallery、rpg、l3d、codex 是 CSS（可以包在 <style> 裡），套在 Larch 原本的元件上 —— 功能照舊，外觀與版面（位置、排列、大小、結構）都可以換。每段上限 ${I(Y)} 字元，整包 ${I(W)} 字元。
每段程式碼的第一行放部位標記，Larch 貼上時靠它分開：HTML 部位寫 <!-- larch-skill-part: title -->，CSS 部位寫 /* larch-skill-part: choices */。

## 共通規則
- 文字對比至少 4.5:1，按鈕與控制項外框至少 3:1；照顧 :hover、:focus-visible、:active、:disabled（選項的 disabled＝條件還沒達成）。
- 用相對尺寸與手機 media queries（寬 375px 也要能用），支援 prefers-reduced-motion。
- 圖片用 data: URI（SVG 最好）、Larch 媒體庫網址（https://pub-….r2.dev/…）或 larch.ink 上的網址；CSS 部位不能讀其他網站的檔案，@import 會被拿掉。
- 不要依賴外部字型或 CDN 腳本；字型用系統字（例如 "Noto Serif TC", "Songti TC", serif）。
- 不要把作品文字寫死：標題、副標、按鈕文字、台詞都由 Larch 填入。

## 參數（作者不碰程式碼就能調）
HTML 部位放一段：
<script type="application/larch-params">
{
  "accent": { "type": "color", "label": "主色", "labelEn": "Accent", "default": "#d8b46a" },
  "subtitle": { "type": "text", "label": "副標", "default": "…", "maxLength": 60 },
  "glow": { "type": "range", "label": "光暈", "min": 0, "max": 100, "step": 5, "unit": "%", "default": 60 },
  "side": { "type": "select", "label": "選單位置", "options": [{ "value": "left", "label": "左" }, { "value": "right", "label": "右" }], "default": "right" },
  "sparkle": { "type": "toggle", "label": "飄落特效", "default": true },
  "frame": { "type": "image", "label": "框線圖片", "default": "" },
  "bgm": { "type": "audio", "kind": "music", "label": "標題音樂", "default": "" }
}
<\/script>
CSS 部位寫成註解：/* @larch-params { … 同上 … } */
- 每個參數都會變成 CSS 變數 --skin-<key>（color 是色碼、range 帶單位、text 是 CSS 字串可用在 content、image 是 url(...)、toggle 是 1/0）。
- HTML 部位另外有：<html data-skin-<key>="值">（select 與 toggle，toggle 是 on/off）、[data-larch-param="key"] 會被填入文字參數或圖片參數。
- key 用小寫英數與連字號，最多 24 個參數。

## 音樂與音效（audio 參數）
audio 參數由播放器自己播（kind 是 music 或 sfx），作者可以在 Larch 裡試聽、換成內建的配樂與音效、貼自己的檔案或關掉（關掉就回到專案原本的設定）。只認得這些名字：
${Object.keys(w).filter(i=>w[i].length).map(i=>`- ${i}：${w[i].map(n=>`${n.key}（${n.zh}）`).join("、")}`).join(`
`)}
音檔用 Larch 媒體庫網址（https://pub-….r2.dev/…）或 larch.ink 上的網址。

## title（標題畫面，HTML）
- img[data-larch-slot="cover"]：作品封面；[data-larch-slot="title"]：遊戲標題；[data-larch-slot="description"]：副標。
- 按鈕：button[data-larch-action="start" | "continue" | "load" | "chapters" | "gallery" | "settings" | "replay" | "resetKept" | "quit" | "account"]，一定要有 start。replay 是「片段回放」：直接打開作品的片段回放選單，作品沒有片段回放選單時會 hidden；沒放這顆時 Larch 會照選單最後一顆按鈕複製一顆。quit 是「結束遊戲」：關掉遊戲視窗，只在匯出的 Windows EXE 出現（網頁、Play Link 與 App 關不掉視窗，那裡一律 hidden；作者在標題介面關掉「結束遊戲」時也 hidden），建議放在選單最後一顆。resetKept 是「重置週目」：先跳確認框，確認後跨週目保留的變數回到預設值；作者沒在標題介面打開這顆、或作品沒有跨週目變數時會 hidden。continue 直接讀最新一筆存檔；load 打開讀檔畫面讓玩家挑要讀哪一格（樣子用 menu 部位的 :scope[data-larch-ui="save"] 換）。settings 打開播放器的設定視窗（音量、文字、語言；樣子用 menu 部位的 :scope[data-larch-ui="settings"] 換）。沒開的功能 Larch 會加上 hidden，沒存檔時 continue 和 load 會 disabled。匯出的檔案（網頁、Windows EXE）一樣有讀檔畫面與設定視窗，樣子也照 menu 部位換。
- 作品有卡牌冒險時還有四顆（功能沒開、或在匯出的檔案裡會 hidden，作者要求時才放）："online" 多人連線、"collection" 圖鑑收藏、"meta" 裝備與扭蛋（data-tab="gacha" 先開扭蛋）、"dungeons" 副本（不演開場，直接打開副本列表；data-dungeon="副本的 id 或名字" 直接進那一個；關掉回到這個標題）。
- account 是「登入／註冊」Larch 帳號（<button data-larch-action="account"><span data-larch-label="account">登入／註冊</span></button>），作者要求時才放：只在 larch.ink 的遊玩頁、分享連結與 Play Link 出現（匯出的網頁、EXE、App 一律 hidden），沒登入的玩家按下去開新分頁登入，回到遊戲不用重新整理就更新。這裡有帳號時按鈕與 <html> 有 data-larch-account="in"（沒登入是 "out"），用 [data-larch-account="in"] 畫登入後的樣子；[data-larch-slot="nickname"] 填入玩家的暱稱（沒登入是空的）；[data-larch-label="account"] 會在「登入／註冊」與「已登入：暱稱」之間自動換。行內腳本從 larch:state 的 event.detail.account 讀 {available, signedIn, nickname}。
- artset 是「換立繪版本」，作品有好幾套角色立繪（例如 AI 版、繪師版）時才用得到，作者要求時才放：<button data-larch-action="artset" data-artset="繪師版">繪師版</button> 換成那一套（寫那一套的名字或 id，原本那套是它的名字或 base），不寫 data-artset 就依序換下一套；目前那一顆有 aria-pressed="true"，<html data-larch-artset> 是目前那一套的 id，[data-larch-slot="artset"] 填入它的名字；作品只有一套時會 hidden。HTML 裡寫到的角色圖網址會自動換成玩家選的那一套。
- 開網頁（茶館、官網）：<button data-larch-link="https://…">茶館</button>，用新分頁打開、遊戲不會中斷，匯出的檔案裡也能用；作者要求時才放。
- 標題畫面右上角的全螢幕與關閉鍵在標題 HTML 外面，外觀用 menu 部位的 CSS 換（見下面 menu）。
- 按鈕文字放在 [data-larch-label="start"] 這類元素裡，Larch 會填入作者在標題介面設定的字。
- 跨週目保留的變數（玩家的週目紀錄）：[data-larch-var="變數名"] 填入值；[data-larch-if="條件"] 只在條件成立時顯示（變數名、!變數名、變數名 >= 3、變數名 == 文字）。用來做從標題打開、條目逐條解鎖的人物圖鑑或通關紀錄。行內腳本也能從 larch:state 事件的 event.detail.variables 讀到同一份。
- 文字沒有內容時元素會有 [data-empty]。

## dialogue（對話框，HTML）
- [data-larch-slot="speaker"] 角色名、[data-larch-slot="text"] 台詞（Larch 填入含粗體、顏色、注音的富文字）、img[data-larch-slot="portrait"] 說話角色的立繪（可做頭像）。
- button[data-larch-action="advance"] 下一句；點框裡非按鈕的地方也會下一句。
- 也可以自己做工具列的按鈕，跟平台工具列同一套功能，就算專案把平台工具列整排關掉也照樣能用：data-larch-action="history"（回顧）、"auto"（自動播放）、"skip"（快轉）、"hide"（隱藏介面：對話框先收起來看完整畫面，玩家再點一下畫面就回來）、"save"、"load"、"settings"、"fullscreen"、"screenshot"、"title"（回標題）、"artset"（換立繪版本，寫法同 title）、"back"（回上一頁：連變數一起退回去，選錯的選項可以重選；已經在第一頁時按了沒反應）。auto／skip 開著時按鈕有 aria-pressed="true"，用 [aria-pressed="true"] 畫按下去的樣子。
- 旁白時 <html> 沒有 data-has-speaker；沒有立繪時沒有 data-has-portrait。台詞字級用 var(--larch-text-size, 22px)。
- 框貼在平台工具列正上方，不用替工具列留位置。底色鋪滿整條寬度、畫到 HTML 最底（下緣沒有圓角和框線）時，Larch 會接著畫到畫面底、墊在工具列後面。台詞下面多留的內距或空行，玩家會看成一截空白。
- 這個框在選項卡上也會用來顯示提問（那時 advance 按鈕會被藏起來），選項排在框的下面。

## choices（選項，CSS）
- :scope＝選項容器（data-place="center|bottom|top|left|right|custom"；浮在畫面上時是 .vn2-choices-floating，可以把它的底色拿掉）。
- [data-larch-ui="choice"] 每顆選項（disabled＝條件未達成）、[data-larch-ui="choice-index"] 編號 01、[data-larch-ui="choice-text"] 文字、[data-larch-ui="choice-arrow"] 箭頭。

## menu（選單與設定，CSS）
- :scope[data-larch-ui="toolbar"] 對話框旁的快捷列（button、[aria-pressed="true"]、.vn2-dialogue-actions-divider）。
- :scope[data-larch-ui="settings"] 設定視窗：> header（small、h2、關閉 button）＋ 分頁 [data-larch-ui="settings-tabs"] > [data-larch-ui="settings-tab"][data-tab="text|audio|bag|status|kept|danmaku"]（目前那頁 [aria-selected="true"]）＋ [data-larch-ui="settings-body"] > section[data-larch-ui="settings-panel"][data-tab=…]（不是目前分頁的有 hidden）。分頁的位置與形狀可以整個換（左側直排、底部、像素指令列…）。面板裡：.vn2-menu-row（label 裡有 input[type=range]、select、b 數值）、.vn2-menu-toggle、.vn2-reading-note、.vn2-menu-actions button。原生配色讀 --vn-settings-surface/accent/text/button/button-text/border/radius，是 style 屬性給的，覆寫要加 !important。
- Windows EXE 才有的「結束遊戲」：設定視窗最下面 footer[data-larch-ui="settings-footer"] > button[data-larch-ui="settings-quit"]（.vn2-menu-row .vn2-reading-reset）；按下去的確認框是 :scope[data-larch-ui="quit"]（> header、.vn2-quit-body > p、.vn2-quit-actions 裡的 .vn2-menu-row 按鈕：取消、先存檔、結束遊戲 .vn2-quit-go），讀同一組 --vn-settings-*。把設定視窗排成格線時，footer 預設 grid-column: 1 / -1。網頁版沒有這兩個。
- :scope[data-larch-ui="save"] 存讀檔：[data-larch-ui="save-slot"]（figure 截圖、.save-slot-info、.save-slot-actions button）。
- :scope[data-larch-ui="title-corner"] 標題畫面右上角的兩顆鈕：button[data-larch-ui="fullscreen"]（[aria-pressed="true"] 是全螢幕中）與 button[data-larch-ui="title-close"]；圖示是 svg，要換成自己的圖就把 svg 藏起來、用 background-image 或 ::before。
- :scope[data-larch-ui="history"] 對話紀錄：[data-larch-ui="history-entry"]（span 編號、b 角色、p 台詞）；變數 --vn-history-*。
- :scope[data-larch-ui="danmaku"] 留彈幕視窗（作品上架後玩家才看得到）：> header（h2、small 說明、關閉 button）＋ [data-larch-ui="danmaku-body"]（原生是左右兩欄）。左欄 form[data-larch-ui="danmaku-write"]：.vn2-danmaku-style-preview（這一幕的背景＋玩家選色的彈幕預覽、.vn2-danmaku-warning 劇透提醒）、.vn2-danmaku-editor-shell（textarea、.vn2-danmaku-editor-tools 裡的 button 與送出鍵 .vn2-danmaku-send）、.vn2-danmaku-style-fields（色票 .vn2-danmaku-swatch，選中的 [aria-checked="true"]）。右欄 [data-larch-ui="danmaku-feed"]：分頁 [data-larch-ui="danmaku-tabs"] > [data-larch-ui="danmaku-tab"][data-tab="scene|mine"]（目前那頁 [aria-selected="true"]，b 是數量）、清單 [data-larch-ui="danmaku-list"] > [data-larch-ui="danmaku-entry"]（.is-mine 自己的、.is-editing 編輯中；.vn2-danmaku-avatar、.vn2-danmaku-entry-meta（b 名字、em「我」、time）、.vn2-danmaku-entry-body、.vn2-danmaku-entry-actions button（讚 .is-liked、回覆 [aria-expanded]、編輯、刪除）、回覆串 ol.vn2-danmaku-thread > li（左邊的轉角線是 li::before／::after，顏色讀 --dm-line；作者的回覆 .is-creator）、回覆框 form.vn2-danmaku-reply-form）；沒有彈幕時是 [data-larch-ui="danmaku-empty"]。
- :scope[data-larch-ui="danmaku-card"] 點住畫面上的彈幕跳出的小卡：.vn2-danmaku-catch-head（頭像、b 名字、time、關閉 button）、.vn2-danmaku-catch-body、ol.vn2-danmaku-thread、form.vn2-danmaku-catch-form（.vn2-danmaku-catch-like 讚 [aria-pressed]、input、.vn2-danmaku-catch-send）、.vn2-danmaku-catch-foot。
- 這兩個跟設定視窗一樣讀 --vn-settings-surface/accent/text/button/button-text/radius（要加 !important）；最省事的做法是把設定視窗的配色規則也寫給它們，例如 :scope:is([data-larch-ui="settings"], [data-larch-ui="danmaku"], [data-larch-ui="danmaku-card"]) { --vn-settings-accent: … !important; }。畫面上滾動的彈幕本身是玩家選的顏色，不要改。

## inventory（背包，CSS）
不只換顏色：位置、排列、大小與結構都可以換（例如從下面拉出來的抽屜、側邊滑出的清單、經典 RPG 的多視窗）。
- 背包按鈕 :scope[data-larch-ui="bag-button"]（[data-larch-ui="bag-button-label"] 文字、[data-larch-ui="bag-button-count"] 數量）；遮罩 :scope[data-larch-ui="bag-scrim"]。
- 背包視窗 :scope[data-larch-ui="bag"]：原本是畫面正中間（left/top 50%、translate -50% -50%）；要搬位置就改 left/right/top/bottom 與 translate，進場動畫自己寫時加上 transform: none !important。
  - 抽屜把手 [data-larch-ui="bag-handle"]：平常是 display: none；做成抽屜時讓它出現，玩家上下拖曳會設定 --larch-bag-height，面板高度寫成 height: var(--larch-bag-height, 60%)。
  - [data-larch-ui="bag-header"]：[data-larch-ui="bag-title"]（small、h2、p 摘要）、[data-larch-ui="wallet"] 金錢、[data-larch-ui="bag-close"] 關閉鍵。
  - [data-larch-ui="bag-body"]（原本是左右兩欄的 grid）：[data-larch-ui="bag-list"]（[data-larch-ui="bag-search"] 搜尋、[data-larch-ui="bag-grid"] 道具格）與說明欄 [data-larch-ui="item-detail"]（沒有道具時是 [data-larch-ui="bag-empty"]）。
  - 每個道具 [data-larch-ui="item"]（選中的有 [aria-selected="true"]）：[data-larch-ui="item-icon"]、[data-larch-ui="item-name"]、[data-larch-ui="item-count"]、[data-larch-ui="item-keep"]（不會消耗的道具）；空格子 [data-larch-ui="slot-empty"]。
  - 說明欄：[data-larch-ui="detail-head"]（[data-larch-ui="detail-icon"]、[data-larch-ui="detail-name"]、[data-larch-ui="detail-count"]）、[data-larch-ui="detail-desc"]、[data-larch-ui="detail-effects"]、[data-larch-ui="item-use"] 使用鍵。
- 滑過道具的小提示 :scope[data-larch-ui="item-tip"]（b、small）。
- 原生配色讀 --inventory-accent/surface/item/text/radius（要加 !important）。

## gallery（CG 收藏與選擇章節，CSS）
- CG 收藏 :scope[data-larch-ui="gallery"]：header[data-larch-ui="screen-header"]（button[data-larch-ui="screen-back"] 回到標題、small＋h1＋p 進度、button[data-larch-ui="screen-close"] 右上角的 X，同樣只關掉這一頁、回到標題，不是關掉遊戲）＋（作者開了「按角色和場景分類」才有）nav[data-larch-ui="gallery-tabs"] > button[data-larch-ui="gallery-tab"][data-tab]（data-tab 是 all、character:<角色 id>、scene、custom:<作者自訂分類 id>、other；選到的有 [aria-selected="true"]，裡面 small 是張數；作者標成隱藏分頁的，裡面一張都還沒解鎖前整顆不存在、裡面的格子也不畫，解鎖一張才出現並多一個 [data-hidden-tab]）＋ [data-larch-ui="gallery-grid"] > figure[data-larch-ui="cg"]（鎖住的有 [data-locked]；分類開著時每格有 [data-group]，值跟分頁的 data-tab 一樣，可以照分類換畫框；裡面只有鎖的圖示；開的有 img，可能有 .cg-download 下載鍵）> figcaption（span 編號、b 標題）。鎖住而且作者寫了取得／解鎖提示的那幾格多一個 .has-hint：b 是 CG 名字，figcaption 前面多一個 p[data-larch-ui="cg-hint"] 提示文字（可能有好幾行，不要設 white-space: nowrap、固定高度或 overflow: hidden 把它切掉）。勾了「集滿造型也解鎖」的那幾格也有 .has-hint，figcaption 前面多一個 div[data-larch-ui="cg-skins"]：small 是「集滿造型就解鎖 1 / 3」，ul 每一個 li 是一套造型（有了的 li.owned，裡面一個圖示、span 名字、em 給讀螢幕的「已擁有／還沒有」），一樣不要切掉。沒寫 [data-larch-ui="cg-hint"] 的話，提示是一塊深底淺字的小框，排在名牌後面（order: 1）；想配合自己的風格就直接寫它的底色、字色和位置。
- 收藏頁風格：作者在專案設定選了內建風格（例如「戀愛」）時，CG 收藏的 :scope 會多一個 [data-larch-theme="romance"]；有 gallery 這個部位的 Skills 時內建風格的樣式完全不套，畫面照你的 CSS。想沿用作者選的風格，可以用 :scope[data-larch-theme="romance"] 寫自己的變化。
- 選擇章節 :scope[data-larch-ui="chapters"]：同樣的 header ＋ [data-larch-ui="chapter-grid"] > button[data-larch-ui="chapter"][data-index]（span 裡有縮圖 img 與 i 編號、b 章名、small 說明）。

## rpg（RPG 介面，CSS）
RPG 擴充功能裡的各種畫面（不是一般對話框的 RPG 風格）。這段 CSS 放進 RPG 地圖自己的文件，也套在地圖上方的暫停選單。執行時用 style 給的變數，覆寫要加 !important。
- 地圖配色變數（:root）：--surface、--ink、--fg、--muted、--line、--control、--strong、--strong-fg、--focus。
- 狀態列：body > header（.location 裡的 #title 是地名牌，原本絕對定位掛在狀態列上方 —— 狀態列用 clip-path 或 overflow: hidden 會把它切掉；#status、.hud-party：.hud-faces、.hud-hp > i、.hud-hp-text（裡面是等級 em.hud-lv 與數字 span.hud-hp-num）；#menu 等按鈕）；任務 #quest-wrap #quest（small、span）與 #quest-fold；提示 #notice、.hint；地點標記 .rpg-waypoint。主角走到狀態列、任務、方向鍵、搖桿、#interact 或技能列底下時，那一塊會加上 .see-through（預設半透明）；#interact 前方有人可以對話時加 .ready。
- 對話：#dialogue（--dlg-panel/text/speaker/accent/border/radius/font）、.dlg-box、.dlg-nameplate、#speaker（淺色主題時它有底色，換成自己的要加 background: none）、#text、.dialogue-actions button、.dlg-choice。專案有啟用 dialogue 部位時，地圖上的台詞直接用那個對話框（#dialogue 會有 .skin-box，框在 iframe.dlg-skin 裡，.dlg-box 原本的外觀會被拿掉）；這時這裡管的是 .dlg-choice 選項、.dialogue-actions 確認按鈕（兩者疊在對話框上方的面板 .dialogue-choices／.dialogue-actions 裡）和頭上泡泡（#dialogue[data-presentation="bubble"]）。
- 暫停選單（在地圖上方的播放器頁面）：.rpg-pause-menu（原生是 grid；.pm-header：h2、.pm-where、.pm-close；.pm-body 是 display: contents，.pm-nav 裡的 .pm-tile，目前那頁 [aria-current="page"]；.pm-content[data-page="status|equipment|bag|settings"]：.pm-hero、.pm-portrait、.pm-health > i、.pm-level、.pm-exp、.pm-facts、.pm-party-member、.pm-gear-member、.pm-slot-weapon/armor/accessory、.pm-bag-item、.vn2-menu-row；裝備頁另有 .pm-stat（攻擊／防禦／魔力）、.pm-gear-skill（地圖上的攻擊）、.pm-gear-note（點裝備看說明的框）、.pm-diamond（裝備格的菱形）、.pm-drag-ghost（拖曳中的裝備）；背包頁（RPG 地圖上的背包就是選單裡的這一頁，不另開視窗）：.pm-items 裡左邊 .pm-items-list（.pm-item-grid > .pm-bag-cell > button.pm-bag-item.pm-item，選到的是 [aria-pressed="true"]，圖片下方 .pm-item-name 是道具名稱與數量，字色跟著按鈕）、右邊 .pm-items-detail（金錢 .pm-facts、說明框 .pm-gear-note.pm-item-note 裡的 .pm-item-art 與 .pm-item-desc、.pm-item-hints、不能使用時的 .pm-item-problem、button.pm-primary.pm-item-use）；.pm-footer .pm-primary）。存檔由 menu 部位負責；inventory 部位管的是劇情裡的背包視窗。原生的 .pm-where、.pm-stat、.pm-gear-skill、.pm-gear-note、.pm-bag-item、.pm-diamond、.pm-drag-ghost 自己有底色（原生是米色）：把字改成淺色（例如 .pm-content * { color: … }）時，這幾塊的 background 也要一起改，不然會變成淺底淺字。
- 戰鬥：.rpg-battle（配色全是變數：--ink、--muted、--gold、--danger、--bt-panel、--bt-panel-2、--bt-panel-soft、--bt-shade（「r g b」三個數字）、--bt-edge、--bt-edge-soft、--bt-deep、--bt-well-a/b、--bt-track、--bt-orb-a/b、--bt-orb-ink、--bt-orb-glyph、--bt-orb-hover-a/b、--bt-orb-off-a/ink/edge、--bt-radius、--bt-blur、--bt-font）。結構：.battle-top（.battle-caption、h2、.battle-turn、.battle-log）、敵人 .battle-unit.battle-enemy 與 .battle-unit-label、.battle-bar（.hp、.mp、.limit）、.battle-dock > .battle-party > .battle-member（[aria-current]、.is-low、.is-down）、指令 .battle-actions[data-menu="main|skills|items|result"] 裡的 .bt-orb（.is-attack/.is-skills/.is-items/.is-guard/.is-escape）與 .bt-card、.battle-target-label、.battle-result、.bt-talk（戰鬥事件的對話框；說話者立繪是旁邊的 img.bt-talk-face）。
- 商店：dialog.rpg-shop（.shop-head：h2、.shop-wallet、.shop-close；.shop-tabs button[aria-selected]；.shop-list > .shop-row[aria-selected]（.shop-price）；.shop-detail：.shop-art、.shop-note、.shop-qty output、.shop-total、.shop-short、button.shop-go；.shop-foot、kbd）。
- 取名：dialog.rpg-naming（.naming-face、small、h2、.naming-line input、button.naming-dice、.naming-note、button.naming-go）。
- 轉盤：#wheel .wheel-stage（主色 --accent，要加 !important）、.wheel-title、.wheel-dial、.wheel-slot（.is-on、kbd）、.wheel-hub、.wheel-name、.wheel-keys、.wheel-cancel。
- 同行的夥伴：.pm-party-member 是按鈕，點了就在 .pm-hero 顯示那位夥伴（第一格 .pm-party-hero 是主角）；選到的是 [aria-current="true"]、帶隊中的是 [data-leading]、還沒入隊的是 :disabled。能換人帶隊時 .pm-hero-card 裡有 .pm-party-lead.pm-hero-lead。
- 多人連線入口與好友視窗（地圖上方的播放器頁面）：[data-larch-ui="online-lobby"] 與 [data-larch-ui="online-social"]，裡面跟暫停選單同一套結構（.rpg-pause-menu、.pm-header、.pm-content、.pm-footer），暫停選單的樣式會一起套上；入口的選角 .ol-looks、.ol-look、.ol-colors、.ol-swatch、.ol-name input、.ol-channels、.ol-actions；好友視窗的 .ol-people、.ol-thread、.ol-compose。
- 地圖上的聊天列（地圖自己的文件）：.mp-ui[data-larch-ui="online-hud"]、頻道燈號 .mp-chip（[data-state] 與裡面的燈 i）、按鈕 .mp-tool（.mp-badge 是未讀數）、聊天紀錄 .mp-log > .mp-line（.chat、.mine、.system、.dm；名字是 b）、輸入列 .mp-compose（.mp-input、.mp-send）、表情盤 .mp-emotes、頭上的名牌 .mp-tag（有頭頂稱號時多 .titled，裡面是 .mp-title 稱號與 .mp-name 名字）。
- 換地圖的轉場（地圖自己的文件）：載入畫面 #loader（.loader-card 裡的 small、strong、p、.loader-bar > i，.loader-motes；載入超過一秒才加 .visible）、到達時的地名 #banner（strong、small，出現時加 .show）。地圖可以玩了 body 加 .ready（#loader 淡出）；走進門要換卡時 body 加 .leaving，預設是 body:after（z-index 70，蓋住全部）0.22 秒淡成深色。body.leaving 一加上去就開始的 CSS 動畫與 transition，遊戲會等它們播完才換下一張卡（最多 1.5 秒；無限循環的、之前就在播的不算；玩家開了減少動態效果就不等），所以出門動畫寫在 body.leaving 上、用 forwards 停在最後一格，並把預設的深色拿掉或改成你的動畫（body.leaving:after{opacity:0}），不然它會先蓋住。主角在畫面上的位置是 body 上的 --larch-player-x、--larch-player-y（px，從頁面左上角算；出門那一刻和加 .ready 那一刻更新），圓形可以從主角收合或打開：main 是滿版的，body.leaving main{animation:收合 .45s ease-in forwards}、@keyframes 收合{from{clip-path:circle(150vmax at var(--larch-player-x,50%) var(--larch-player-y,50%))}to{clip-path:circle(0 at var(--larch-player-x,50%) var(--larch-player-y,50%))}}。兩張地圖之間、新地圖畫出來之前墊的是 #loader 的背景色（不透明的單色才算，漸層就用 body:after 的顏色），出門動畫收在同一個顏色就接得起來。
- 播放器右上角的關閉鍵（在 RPG 地圖上時）：[data-larch-ui="close"]；圖示原本是 ::before 畫的 ×，要自己畫裝飾請用 ::after。
- 暫停選單「語言」打開的清單掛在 <body> 底下：:scope[data-larch-ui="rpg-select"]（也有 .select-menu-popup.rpg-pause-select），裡面每個語言是 .select-menu-option（選中的有 .selected）。只有一種語言的作品不會出現這一列。

## l3d（3D 遊戲介面，CSS）
3D 擴充功能的遊戲畫面（在自己的 iframe 裡）。:scope 是介面層 .l3d-ui（滿版、本身不擋點擊）；只換外觀與位置，遊戲照舊。原生是深色毛玻璃配白字，換成淺底時字色要一起改。
- 右上角：.l3d-hud-r 裡的金幣 .l3d-coins（.cz-num 是數字）、時鐘 .l3d-clock（b、small）。
- 任務欄：.l3d-quests（右上角，金幣底下）裡每張任務卡是 button.l3d-quest（b 是任務名，b > i 是菱形，b > em 是「追蹤中」標籤；span 是目標或進度）；正在追蹤的是 .is-tracked（[aria-pressed="true"]），可以交差的是 .is-ready。玩家點卡片改追蹤哪一個：要留 :hover、:focus-visible、:active 的樣子。
- 任務指引：.l3d-waypoint（i 是菱形、span 是距離）；目標在畫面外時加 .is-edge，u 是指向目標的三角箭頭（用 --a 轉角度，不要蓋掉 transform）。
- 左上：.l3d-hud 裡的生命 .l3d-hearts（i.on 是有的心）、等級 .l3d-level（.lv、.cz-track、.cz-fill、small）、手上的東西 .l3d-weapon、背包鈕 .l3d-bag-btn。
- 每個 HUD 零件會淡入淡出：.l3d-piece，顯示時加 .is-on；不要改它們的 opacity、visibility、pointer-events。
- 右上角的圓鈕：隱藏介面 .l3d-hud-toggle、設定 .l3d-settings-btn（打開的面板是 .l3d-settings）、故事的背包 .l3d-story-bag-btn；手機的拍照鈕 .l3d-photo-btn-hud（四個都有 .l3d-summon）。桌機的拍照鈕在左上那排（.l3d-weapon.l3d-photo-chip）。
- 按鍵說明 .l3d-keys（桌機左下）、技能列 .l3d-skillbar（桌機下方中間，.l3d-sk 是每一格）、互動提示 .l3d-prompt（靠近人或東西時出現在它頭上）。
- 小地圖 button.l3d-minimap（場景開了才有；桌機右下、手機在左上 .l3d-hud 裡，圓形，canvas 是地圖本身，::after 是外框）；點開的大地圖是 .l3d-bigmap（.l3d-bigmap-card 是卡片）。
- 手機（寬 640 以下）任務欄在比較下面；手機橫拿時任務欄在左邊（.l3d-ui.is-touch）。觸控的搖桿 .l3d-stick、按鈕 .l3d-btns 不要蓋住。
- 排版（不用自己寫 position）：放一段 /* @larch-layout { … } */，每個零件一格 { "at": 角落, "x": 離左右邊 px, "y": 離上下邊 px, "scale": 0.5～2, "hide": true }。
  - 零件：${ra.map(i=>`${i.id}（${i.zh}${i.move?"":"，只能 hide"}${i.hide?"":"，不能 hide"}）`).join("、")}。
  - at：${ia.join("、")}；top、bottom 的 x 是從中間往右的偏移（可以是負數），left、right 的 y 是從中間往下的偏移。
  - "touch": { … } 裡同樣的格式，只用在手機與平板上（蓋過上面的同一個零件）。沒寫的零件照遊戲原本的位置。
  - 放不下（疊到別的零件、搖桿與按鈕、播放框角落的關閉鈕）時遊戲會往內移開，再不行就縮小，最後回到原本的位置；不會蓋住觸控的搖桿與按鈕。
  - 例：/* @larch-layout { "quests": { "at": "left", "x": 22, "y": 0 }, "photo": { "hide": true }, "touch": { "quests": { "at": "top-left", "x": 12, "y": 150, "scale": 0.9 } } } */
  - 作者在專案設定的「3D 遊戲介面排版」可以再個別調，蓋過這裡的排法。

## codex（圖鑑，CSS）
圖鑑擴充功能（larch-codex）的按鈕與面板，玩家在劇情、RPG 選單、3D 世界的設定、卡牌冒險的選單裡都打開同一個面板。原生配色讀 --vn-settings-surface／text／accent／button／radius（作品設定視窗那一組，要加 !important）。
- 圖鑑按鈕 :scope[data-larch-ui="codex-button"]（svg 圖示、[data-larch-ui="codex-button-label"] 標題、[data-larch-ui="codex-button-dot"] 新解鎖的數量，有新解鎖時按鈕有 [data-fresh]）；遮罩 :scope[data-larch-ui="codex-scrim"]。
- 面板 :scope[data-larch-ui="codex"]：原本在畫面正中間（left/top 50%、translate -50% -50%），手機上是整個畫面。[data-page="list|detail"] 是手機上目前那一頁、[data-mode="profile|relations"] 是資料或關係圖、[data-tone="dark|light"] 是底色深淺。面板本身是 container（container-name: codex），可以用 @container codex (max-width: 640px) 寫窄版。
  - [data-larch-ui="codex-header"]：[data-larch-ui="codex-back"]（手機資料頁的返回）、[data-larch-ui="codex-title"]（small、h2 標題、p 進度）、[data-larch-ui="codex-views"] > [data-larch-ui="codex-view"][data-view="profile|relations"]（[aria-selected="true"]）、[data-larch-ui="codex-close"]。
  - 分頁 nav[data-larch-ui="codex-books"] > [data-larch-ui="codex-book"]（只有一本時沒有）。
  - [data-larch-ui="codex-body"]（原生是左右兩欄的 grid）：左邊 [data-larch-ui="codex-list"]（[data-larch-ui="codex-search"] 搜尋、[data-larch-ui="codex-groups"] > [data-larch-ui="codex-group"] 分類、[data-larch-ui="codex-entries"] 清單），右邊 .codex-main 是資料或關係圖。
  - 每個條目 [data-larch-ui="codex-entry"]（選到的 [aria-selected="true"]；還沒解鎖的 [data-locked]，名字是「？？？」、圖是剪影；剛解鎖的 [data-fresh]，裡面有 [data-larch-ui="codex-new"]）：[data-larch-ui="codex-entry-pic"] 頭像、b 名字、small 頭銜。
  - 資料 [data-larch-ui="codex-detail"]：[data-larch-ui="codex-portrait"] 立繪（.codex-figure 裡的 img，換臉表情是疊在上面的 .stage-face，不要改它的位置與大小）、[data-larch-ui="codex-looks"] > [data-larch-ui="codex-look"] 服裝與表情（[aria-pressed="true"]）、[data-larch-ui="codex-info"]：[data-larch-ui="codex-name"]、[data-larch-ui="codex-subtitle"]、[data-larch-ui="codex-summary"]、dl[data-larch-ui="codex-fields"] > [data-larch-ui="codex-field"][data-kind="text|variable|meter"]（dt、dd，數值條 [data-larch-ui="codex-meter"] > i 的寬度是百分比）、[data-larch-ui="codex-notes"] > article[data-larch-ui="codex-note"]（h4、p；還沒解鎖的有 [data-locked]）。
  - 關係圖 [data-larch-ui="codex-relations"]：.codex-web-field 裡的 svg 連線（line）與 [data-larch-ui="codex-node"]（正中間的是 [data-center]；外圈的 left/top 是行內樣式，不要改；small 是關係），下面 [data-larch-ui="codex-relation"] 是同一份關係的清單。
  - 空的時候 [data-larch-ui="codex-empty"]。
- 分頁、分類與檢視切換是分類控制項：建議方角、選到的用底線或底色標出來。

## 發布時填的資料
名稱、介紹、風格（最多 4 個：${l}）、版本號（1.0 這種）、商城封面圖（送審必填，建議 16:9 的實際畫面截圖）。
`}const da=a=>$(a)?`/* larch-skill-part: ${a} */`:`<!-- larch-skill-part: ${a} -->`,U=/<!--\s*larch-skill-part\s*:\s*([a-z-]+)\s*-->|\/\*\s*larch-skill-part\s*:\s*([a-z-]+)\s*\*\//gi,A=/^\s*(`{3,}|~{3,})\s*[\w-]*\s*$/,ua=/^\s*(?:`{3,}|~{3,})\s*$/,pa=a=>"`".repeat(Math.max(3,...[...a.matchAll(/`+/g)].map(r=>r[0].length+1))),ha=a=>a.replace(U,"").replace(/^\s*\n/,"");function ma({name:a,parts:r,params:l,zh:i}){const n=v.filter(s=>r[s]?.trim()),u=n.map(s=>{const e=`${da(s)}
${ha(r[s].trim())}`,p=pa(e);return`### ${C(s,i)}（${s}・${$(s)?"CSS":"HTML"}）
${p}${$(s)?"css":"html"}
${e}
${p}`}).join(`

`),c=n.filter(s=>l?.[s]&&Object.keys(l[s]).length).map(s=>`- ${s}：${JSON.stringify(l[s])}`).join(`
`),d=ca(i).replace(/^---[\s\S]*?---\s*/,"");return i?`# 幫我修改 Larch 介面 Skills「${a}」

## 我想改的地方
（在這裡寫你的需求，例如：對話框改成深紅色、名字牌移到右邊、背包改成從下面拉出來的抽屜。）

## 回覆格式（很重要）
- 只回傳有修改的部位，每個部位給「完整」的程式碼，不要只給片段，也不要寫「其餘不變」。
- 每段程式碼的第一行保留部位標記，例如 <!-- larch-skill-part: dialogue --> 或 /* larch-skill-part: choices */，Larch 靠它把程式碼放回對的位置。
- 要新增部位也可以，用同樣的標記（部位代號：${v.join("、")}）。
- 保留 Larch 的掛鉤（data-larch-slot、data-larch-action、data-larch-label、data-larch-ui）與參數區塊，規格書在最後面。
${c?`
## 我在 Larch 裡調過的參數（可以改成新的預設值）
${c}
`:""}
## 目前的程式碼
${u}

## Larch 介面 Skills 規格書
${d}`:`# Please modify this Larch UI Skills pack: “${a}”

## What I want changed
(Write your request here — e.g. “make the dialogue box deep red, move the name tag to the right, turn the bag into a drawer that slides up from the bottom”.)

## How to reply (important)
- Return only the parts you changed, each as COMPLETE code — no fragments, no “rest unchanged”.
- Keep the part marker as the first line of every code block, e.g. <!-- larch-skill-part: dialogue --> or /* larch-skill-part: choices */. Larch uses it to put each block back in the right place.
- You may add parts too, with the same marker (part ids: ${v.join(", ")}).
- Keep Larch's hooks (data-larch-slot, data-larch-action, data-larch-label, data-larch-ui) and the params blocks — the spec is at the end.
${c?`
## Settings I tuned in Larch (feel free to make them the new defaults)
${c}
`:""}
## Current code
${u}

## Larch UI Skills spec
${d}`}function ba(a){const r=a.split(`
`);let l=0;for(;l<r.length&&!r[l].trim();)l++;const i=[];if(A.test(r[l]||""))for(let n=l+1;n<r.length&&!ua.test(r[n]);n++)i.push(r[n]);else for(let n=l;n<r.length&&!A.test(r[n]);n++)i.push(r[n]);return i.join(`
`).trim()}function ga(a,r){const l=a.replace(/\r\n?/g,`
`),i=[...l.matchAll(U)],n={},u=[];if(i.forEach((c,d)=>{const s=(c[1]||c[2]||"").toLowerCase(),e=(c.index||0)+c[0].length,p=d+1<i.length&&i[d+1].index||l.length,o=ba(l.slice(e,p));if(!F(s)){u.includes(s)||u.push(s);return}o&&(n[s]=`${o}
`)}),!i.length&&r){const c=l.match(/^\s*(`{3,}|~{3,})[\w-]*\s*\n([\s\S]*?)\n\s*\1\s*$/m),d=(c?c[2]:l).trim();d&&(n[r]=`${d}
`)}return{parts:n,unknown:u}}function Ea({name:a,parts:r,params:l,zh:i,className:n,disabled:u,onCopied:c}){const[d,s]=k.useState("");k.useEffect(()=>{if(!d)return;const p=window.setTimeout(()=>s(""),2600);return()=>window.clearTimeout(p)},[d]);const e=async()=>{try{await ta(ma({name:a,parts:r,params:l,zh:i})),s("copied"),V("pop"),c?.()}catch{s("failed")}};return t.jsxs("button",{type:"button",className:n,disabled:u||!v.some(p=>r[p]?.trim()),onClick:()=>{e()},title:h(i,"連同規格書一起複製，貼到 ChatGPT、Claude 或 Gemini 寫上想改的地方","Copies the code with the spec — paste it to ChatGPT, Claude or Gemini and say what to change"),children:[d==="copied"?t.jsx(E,{}):t.jsx(aa,{}),t.jsx("span",{"aria-live":"polite",children:d==="copied"?h(i,"已複製，貼到你的 AI","Copied — paste it to your AI"):d==="failed"?h(i,"無法複製，請再試一次","Could not copy — try again"):h(i,"複製給 AI 修改","Copy for your AI")})]})}function Na({zh:a,fallback:r,applyLabel:l,onApply:i,onCancel:n}){const[u,c]=k.useState(""),d=k.useMemo(()=>ga(u,r),[u,r]),s=v.filter(o=>d.parts[o]),e=Object.fromEntries(s.map(o=>[o,B(o,d.parts[o])])),p=s.length>0&&s.every(o=>!e[o]);return t.jsxs("div",{className:"ui-skill-ai-paste",children:[t.jsxs("label",{htmlFor:"ui-skill-ai-paste-text",children:[t.jsx(Q,{}),t.jsx("b",{children:h(a,"貼上 AI 改好的版本","Paste your AI’s reply")}),t.jsx("small",{children:h(a,"整段回覆直接貼上就好：Larch 會照每段程式碼第一行的部位標記（例如 <!-- larch-skill-part: dialogue -->）放回對的位置。","Paste the whole reply: Larch puts each code block back by the part marker on its first line (e.g. <!-- larch-skill-part: dialogue -->).")})]}),t.jsx("textarea",{id:"ui-skill-ai-paste-text",spellCheck:!1,rows:9,value:u,onChange:o=>c(o.target.value),placeholder:h(a,"把 AI 的回覆貼在這裡…","Paste the AI reply here…")}),u.trim()&&t.jsxs("ul",{className:"ui-skill-ai-found","aria-live":"polite",children:[s.map(o=>t.jsxs("li",{className:e[o]?"is-bad":"is-good",children:[e[o]?t.jsx(L,{}):t.jsx(z,{}),t.jsx("b",{children:C(o,a)}),t.jsx("span",{children:e[o]||h(a,"可以套用","Ready")})]},o)),d.unknown.map(o=>t.jsxs("li",{className:"is-bad",children:[t.jsx(L,{}),t.jsx("b",{children:o}),t.jsx("span",{children:h(a,"不是 Larch 的部位代號，這段會略過","Not a Larch part id — skipped")})]},`unknown-${o}`)),!s.length&&t.jsxs("li",{className:"is-bad",children:[t.jsx(L,{}),t.jsx("span",{children:h(a,"找不到部位標記。請確認每段程式碼的第一行有 <!-- larch-skill-part: … --> 或 /* larch-skill-part: … */。","No part markers found. Each code block needs <!-- larch-skill-part: … --> or /* larch-skill-part: … */ as its first line.")})]})]}),t.jsxs("div",{className:"ui-skill-ai-paste-actions",children:[t.jsx("button",{type:"button",onClick:n,children:h(a,"取消","Cancel")}),t.jsxs("button",{type:"button",className:"primary",disabled:!p,onClick:()=>i(Object.fromEntries(s.map(o=>[o,d.parts[o]]))),children:[t.jsx(E,{}),l||h(a,"套用","Apply"),s.length>0&&` (${s.map(o=>C(o,a)).join(h(a,"、",", "))})`]})]})]})}export{Aa as U,Ea as a,Na as b,ca as c,da as d,ga as p,Ta as u};
