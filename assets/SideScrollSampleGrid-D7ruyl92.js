const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createSideScrollSample-UWvVyaqS.js","assets/preload-helper-BXl3LOEh.js","assets/store-pYgPy5OU.js","assets/rpg-core-CSfmdxX4.js","assets/react-core-jWDLO6FB.js","assets/localWorkspaceRoute-ClRI-6q8.js","assets/localWorkspaceRoute-Cw2drK3E.css","assets/textCodes-CplvkKIe.js","assets/larch-math-DJle6MD3.js","assets/inventoryCatalog-Dloh1IAn.js","assets/stage-Dqfz9wEt.js","assets/live2d-Bt1WlY5L.js","assets/mediaProxy-L28bSEXy.js","assets/meshAvatarUrl-kr3S-5dS.js","assets/builtInPlugins-BfEjTTNd.js","assets/assetLicenses-0Qd4noRF.js","assets/akarionMedia-BViz8k1D.js","assets/pluginManifest-3sujh189.js","assets/pluginCategories-DcR4tGi6.js","assets/plugin-D-pVWWXh.js","assets/persistence-CUzbJFze.js","assets/compression-NJe3JlLV.js","assets/desktopApp-eCGoIku9.js","assets/rpgSheet-Boa3wbMM.js","assets/plugins-CpckUXxf.js","assets/soundEffects-B7CjTsT_.js","assets/icons-landing-BY56VNyl.js","assets/icons-Ca3Qi_aG.js","assets/paidBasics-Dea78smf.js","assets/builtInPropThumbnails.generated-BU6_iIA4.js","assets/importedNodes-C2vL8j99.js","assets/dialogueThemes-DBceAkse.js","assets/portraitSets-BORRk-cb.js","assets/nodeGroups-CjnR9Cnx.js","assets/uiSkills-DefVwsQp.js","assets/billingStatus-dyVerBTO.js","assets/pluginStorage-DPJEDr-S.js","assets/historyBudget-Ceprt46p.js","assets/assetPackBasics-_dd1D0OW.js","assets/mediaUpload-sCgWvZ-d.js","assets/mediaUploadLimits-D4nLB579.js","assets/activeProject-DfdF_C9Y.js","assets/sideScroll-BYRxb-GI.js","assets/boards-BEKWN0EH.js"])))=>i.map(i=>d[i]);
import{_ as be}from"./preload-helper-BXl3LOEh.js";import{a as xe,j as x}from"./react-core-jWDLO6FB.js";import{m as Ae}from"./akarionMedia-BViz8k1D.js";import{m as Pe}from"./meshAvatarUrl-kr3S-5dS.js";import{b as Re,T as Ee,t as T,c as ve,d as le}from"./tidyArt-xSNUlVYa.js";import{m as de,h as Ge,a as H,H as ce}from"./homeMiniGame-Cyi61jlr.js";import{c1 as qe,aA as Oe,cT as Te,cU as _e,cV as $e,az as me,U as je,cH as Be,o as Ue,S as Ye,bS as Xe,b as Fe}from"./sideScroll-BYRxb-GI.js";import{m as Ke,l as We}from"./sideScrollOnline-BntfwhV7.js";import{c as Je}from"./sideScrollOnlineCard-BJca-gMN.js";import{r as j,S as Qe}from"./boards-BEKWN0EH.js";import{c as Ze}from"./sideScrollMusic-qEVqgvxP.js";import{h as L,az as et,ae as tt}from"./localWorkspaceRoute-ClRI-6q8.js";/* empty css                        */import{P as we}from"./icons-landing-BY56VNyl.js";import{L as ke,br as at}from"./icons-Ca3Qi_aG.js";const it=String.raw`
/* The player lays its own close button over the top right corner of a fullscreen mini-game: the bar keeps that corner clear. */
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:#f6ead3}
body{font-family:system-ui,-apple-system,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}
button{font:inherit}
.tidy{--ink:#3b2a1c;--paper:#fffaf0;--line:#d9c3a3;--edge:#8a6238;--ok:#2f9e5b;--bad:#d8483f;--cell:48px;--tcell:40px;--tray-h:140px;position:fixed;inset:0;overflow:hidden;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#f6ead3;color:var(--ink);-webkit-user-select:none;user-select:none;touch-action:none}
.tidy[data-room="night"]{background:#2b2f4a}
.tidy-room{position:absolute;inset:0;background-position:center;background-size:cover}
.tidy-room::after{content:'';position:absolute;inset:0;background:rgba(255,248,232,.24)}
.tidy[data-room="night"] .tidy-room::after{background:rgba(24,26,48,.3)}
.tidy-top{position:relative;z-index:2;display:flex;align-items:center;justify-content:flex-start;gap:10px;flex-wrap:wrap;padding:10px calc(max(14px,env(safe-area-inset-right)) + 58px) 0 max(14px,env(safe-area-inset-left))}
.tidy-progress{display:inline-flex;align-items:baseline;gap:3px;margin:0;min-height:38px;padding:6px 14px;border:1.5px solid var(--edge);border-radius:999px;background:var(--paper);color:var(--ink);font-size:14px;font-weight:650;box-shadow:0 3px 0 rgba(120,84,40,.16)}
.tidy-progress svg{align-self:center;width:16px;height:16px;margin-right:4px;color:#c9783c}
.tidy-progress b{font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}
.tidy-progress span{font-variant-numeric:tabular-nums}
.tidy-progress em{margin-left:5px;font-style:normal}
.tidy-tools{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.tidy-tool{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 13px;border:1.5px solid var(--edge);border-radius:999px;background:var(--paper);color:var(--ink);font-size:13.5px;font-weight:700;cursor:pointer;box-shadow:0 3px 0 rgba(120,84,40,.16);transition:background-color .16s ease,border-color .16s ease,transform .16s ease,box-shadow .16s ease}
.tidy-tool svg{width:16px;height:16px}
.tidy-tool:hover:not(:disabled){border-color:var(--ink);background:#fff1d6;color:var(--ink)}
.tidy-tool:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 rgba(120,84,40,.16)}
.tidy-tool:disabled{border-color:#b9a488;background:#f3ead9;color:#6a5843;cursor:default;box-shadow:none}
.tidy-tool:focus-visible,.tidy-go:focus-visible,.tidy-thing:focus-visible{outline:3px solid #2456c8;outline-offset:2px}
.tidy-note{position:absolute;z-index:6;left:50%;top:58px;transform:translateX(-50%);width:max-content;max-width:min(720px,calc(100% - 28px));margin:0;padding:9px 16px;border:1.5px solid var(--edge);border-radius:16px;background:var(--paper);color:var(--ink);font-size:14.5px;font-weight:650;line-height:1.5;text-align:center;box-shadow:0 6px 18px rgba(80,52,20,.2);pointer-events:none;animation:tidy-note .28s cubic-bezier(.2,1.4,.4,1) both}
.tidy-note:empty{display:none}
@keyframes tidy-note{from{opacity:0;transform:translateX(-50%) translateY(-6px) scale(.96)}}
.tidy-board{position:relative;z-index:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--cell)*.5);padding:46px 14px 8px}
.tidy-row{display:flex;align-items:flex-end;justify-content:center;gap:calc(var(--cell)*.6)}
.tidy-box{--frame:#c8975f;--inside:#f4e0c2;--grid:rgba(120,78,30,.26);display:grid;gap:calc(var(--cell)*.14);padding:calc(var(--cell)*.2) calc(var(--cell)*.5) calc(var(--cell)*.5);border-radius:calc(var(--cell)*.42);background:var(--frame);color:#fff;box-shadow:0 calc(var(--cell)*.12) 0 rgba(60,36,12,.28),0 calc(var(--cell)*.3) calc(var(--cell)*.6) rgba(60,36,12,.22);transition:transform .18s ease,filter .18s ease,opacity .18s ease}
.tidy-box[data-look="backpack"]{--frame:#4f6fc4;--inside:#e3eafb;--grid:rgba(48,72,150,.26)}
.tidy-box[data-look="suitcase"]{--frame:#c95c86;--inside:#fde6ec;--grid:rgba(150,52,92,.24)}
.tidy-box[data-look="shelf"],.tidy-box[data-look="drawers"],.tidy-box[data-look="wardrobe"],.tidy-box[data-look="desk"]{--frame:#8f5f38;--inside:#f6e6cf;--grid:rgba(110,68,30,.26)}
.tidy-box[data-look="basket"]{--frame:#9a7436;--inside:#f8efd6;--grid:rgba(120,88,30,.26)}
.tidy-box[data-look="box"]{--frame:#a8743f}
.tidy-box[data-over="yes"]{transform:translateY(-2px) scale(1.012)}
.tidy-box[data-shut="yes"]{filter:saturate(.55);opacity:.78}
.tidy-box>header{display:flex;align-items:center;gap:calc(var(--cell)*.16);min-height:calc(var(--cell)*.95);color:#fff}
.tidy-box>header img{width:calc(var(--cell)*.9);height:calc(var(--cell)*.9);object-fit:contain;filter:drop-shadow(0 1px 0 rgba(0,0,0,.2))}
.tidy-box>header b{font-size:clamp(11.5px,calc(var(--cell)*.3),17px);font-weight:800;white-space:nowrap;text-shadow:0 1px 0 rgba(0,0,0,.28)}
.tidy-tags{display:inline-flex;gap:4px;margin-left:auto}
.tidy-tags i{padding:1px 7px;border-radius:999px;background:rgba(255,255,255,.92);color:var(--ink);font-size:clamp(10px,calc(var(--cell)*.22),12.5px);font-style:normal;font-weight:750;white-space:nowrap}
.tidy-grid{position:relative;border-radius:calc(var(--cell)*.2);background-color:var(--inside);background-image:linear-gradient(to right,var(--grid) 1.5px,transparent 1.5px),linear-gradient(to bottom,var(--grid) 1.5px,transparent 1.5px);background-size:var(--cell) var(--cell);box-shadow:inset 0 0 0 1.5px var(--grid),inset 0 calc(var(--cell)*.12) calc(var(--cell)*.2) rgba(60,36,12,.16)}
.tidy-thing{position:absolute;display:block;padding:0;border:0;border-radius:10px;background:none;color:var(--ink);cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}
.tidy-pic{position:absolute;left:50%;top:50%;object-fit:contain;padding:calc(var(--cell)*.05);pointer-events:none;filter:drop-shadow(0 2px 0 rgba(60,36,12,.22))}
.tidy-pic.is-plain{display:grid;place-items:center;border:1.5px solid #b89466;border-radius:12px;background:#fff3d8;color:var(--ink);font-size:13px;font-weight:800;filter:none}
.tidy-thing.is-in{z-index:2}
.tidy-thing.is-in:hover .tidy-pic{filter:drop-shadow(0 3px 0 rgba(60,36,12,.3)) brightness(1.04)}
.tidy-thing.is-away{visibility:hidden}
.tidy-thing.is-settled{animation:tidy-settle .34s cubic-bezier(.2,1.5,.4,1) both}
@keyframes tidy-settle{0%{transform:scale(1.16) rotate(-2deg)}55%{transform:scale(.95) rotate(1deg)}100%{transform:none}}
.tidy-thing.is-wobble{animation:tidy-wobble .36s ease both}
@keyframes tidy-wobble{0%,100%{transform:none}20%{transform:translateX(-7%) rotate(-7deg)}45%{transform:translateX(6%) rotate(6deg)}70%{transform:translateX(-4%) rotate(-4deg)}}
.tidy-thing.is-held{z-index:4;pointer-events:none;opacity:.94;filter:drop-shadow(0 8px 10px rgba(60,36,12,.32));transform:translateY(-4px) scale(1.04)}
.tidy-thing.is-held.is-wobble{animation:tidy-wobble .36s ease both}
.tidy-thing.is-drag{z-index:9;pointer-events:none;cursor:grabbing;filter:drop-shadow(0 12px 14px rgba(60,36,12,.36));transform:scale(1.07) rotate(3deg);transform-origin:30% 30%}
.tidy-ghost{position:absolute;z-index:1;border:2.5px dashed var(--ok);border-radius:calc(var(--cell)*.18);background:rgba(47,158,91,.2);pointer-events:none}
.tidy-ghost.is-bad{border-color:var(--bad);background:rgba(216,72,63,.2)}
.tidy-ghost.is-hint{border-color:#c98a16;background:rgba(255,205,80,.42);animation:tidy-hint 1s ease-in-out infinite}
@keyframes tidy-hint{50%{background:rgba(255,205,80,.16)}}
.tidy-cursor{position:absolute;z-index:5;border:3px solid #2456c8;border-radius:calc(var(--cell)*.2);box-shadow:0 0 0 2px #fff;pointer-events:none}
.tidy-sparks{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}
.tidy-sparks i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:2px;background:#ffd35a;box-shadow:0 0 0 1.5px #fff;transform:rotate(var(--a)) translateX(0) rotate(45deg);animation:tidy-spark .5s ease-out both}
@keyframes tidy-spark{from{opacity:1}to{opacity:0;transform:rotate(var(--a)) translateX(calc(var(--cell)*1.15)) rotate(45deg) scale(.4)}}
.tidy-tray{position:relative;z-index:3;display:flex;align-items:center;justify-content:center;align-content:center;flex-wrap:wrap;gap:calc(var(--tcell)*.26);height:var(--tray-h);margin:0 max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));padding:10px 14px;border:1.5px solid var(--line);border-radius:22px;background:rgba(255,250,240,.93);color:var(--ink);box-shadow:0 -2px 0 rgba(255,255,255,.6) inset,0 8px 22px rgba(80,52,20,.18);overflow:hidden}
.tidy-thing.is-out{position:relative;flex:none;transition:transform .16s cubic-bezier(.2,1.4,.4,1),filter .16s ease}
.tidy-thing.is-out.is-new{animation:tidy-pop .3s cubic-bezier(.2,1.5,.4,1) both}
@keyframes tidy-pop{from{opacity:0;transform:translateY(18%) scale(.7)}}
.tidy-thing.is-out .tidy-pic{padding:calc(var(--tcell)*.05)}
.tidy-thing.is-out:hover{transform:translateY(-3px)}
.tidy-thing.is-out.is-picked,.tidy-thing.is-out.is-cursor{transform:translateY(-5px) scale(1.06)}
.tidy-thing.is-out.is-picked::after,.tidy-thing.is-out.is-cursor::after{content:'';position:absolute;inset:-5px;border:3px solid #2456c8;border-radius:14px;box-shadow:0 0 0 2px #fff}
.tidy-thing.is-out.is-extra{opacity:.9}
.tidy-thing.is-out.is-wobble{animation:tidy-wobble .36s ease both}
.tidy-crate{position:relative;flex:none;width:calc(var(--tcell)*2.6);height:calc(var(--tcell)*2.2);margin-right:calc(var(--tcell)*.3)}
.tidy-crate img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 3px 0 rgba(60,36,12,.22))}
.tidy-crate b{position:absolute;right:-4px;top:-4px;min-width:24px;height:24px;padding:0 6px;display:grid;place-items:center;border:2px solid #fff;border-radius:999px;background:#c9453c;color:#fff;font-size:13px;font-weight:800;font-variant-numeric:tabular-nums}
.tidy-empty{color:#5c4630;font-size:14px;font-weight:700}
.tidy-done{position:absolute;inset:0;z-index:20;display:grid;place-items:end center;padding:14px max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));background:linear-gradient(to top,rgba(40,26,12,.46),rgba(40,26,12,.08) 46%,rgba(40,26,12,0) 70%);animation:tidy-fade .3s ease both}
.tidy-done[hidden]{display:none}
@keyframes tidy-fade{from{opacity:0}}
.tidy-done-card{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:16px;row-gap:2px;width:min(640px,100%);padding:16px 18px 16px 20px;border:2px solid var(--edge);border-radius:24px;background:var(--paper);color:var(--ink);text-align:left;box-shadow:0 6px 0 rgba(120,84,40,.22),0 22px 46px rgba(40,26,12,.34);animation:tidy-card .46s cubic-bezier(.2,1.5,.4,1) both}
@keyframes tidy-card{from{opacity:0;transform:translateY(26px) scale(.9)}}
.tidy-done-card>svg{grid-row:1/span 3;width:38px;height:38px;color:#b9730f}
.tidy-done-card h2{grid-column:2;margin:0;font-size:21px;font-weight:850;letter-spacing:.02em;color:var(--ink)}
.tidy-done-card p{grid-column:2;margin:0;font-size:14.5px;font-weight:600;line-height:1.55;color:var(--ink)}
.tidy-done-card p:empty{display:none}
.tidy-done-card small{grid-column:2;font-size:12.5px;font-weight:650;color:#5c4630}
.tidy-done-card .tidy-go{grid-column:3;grid-row:1/span 3;margin-top:0}
.tidy-go{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:8px;padding:0 24px;border:2px solid #1f3f9a;border-radius:999px;background:#2f5fd0;color:#fff;font-size:15.5px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #1f3f9a;transition:background-color .16s ease,transform .16s ease,box-shadow .16s ease}
.tidy-go svg{width:18px;height:18px}
.tidy-go:hover{background:#2752b8;color:#fff}
.tidy-go:active{transform:translateY(3px);box-shadow:0 1px 0 #1f3f9a}
.tidy-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.tidy-confetti i{position:absolute;top:-20px;left:calc(6% + var(--i)*6.6%);width:11px;height:11px;border-radius:3px;background:hsl(calc(var(--i)*47),82%,66%);animation:tidy-fall calc(1.5s + var(--i)*.07s) calc(var(--i)*.05s) cubic-bezier(.2,.6,.4,1) both}
@keyframes tidy-fall{from{transform:translateY(0) rotate(0);opacity:1}to{transform:translateY(110vh) rotate(calc(260deg + var(--i)*40deg));opacity:.9}}
@media (max-width:560px){.tidy-done-card{grid-template-columns:auto minmax(0,1fr)}.tidy-done-card .tidy-go{grid-column:1/-1;grid-row:auto;justify-self:stretch;justify-content:center;margin-top:10px}.tidy-tool span{display:none}.tidy-tool{width:40px;padding:0;justify-content:center}.tidy-progress em{display:none}.tidy-note{font-size:13.5px}}
@media (prefers-reduced-motion:reduce){.tidy-thing,.tidy-note,.tidy-done,.tidy-done-card,.tidy-ghost,.tidy-box{animation:none!important;transition:none!important}.tidy-sparks,.tidy-confetti{display:none}}
`,ot=String.raw`(function(){
'use strict';
var app=document.getElementById('app'),D=window.DATA,zh=true,game=null;
var placed=[],released=1,hold=null,drag=null,press=null,cursor={zone:'tray',c:0,x:0,y:0,t:0},keys=false,moves=0,started=false,finished=false,tidied=false;
var hint=null,note='',noteN=0,noteTimer=0,hintTimer=0,doneTimer=0,settled='',wobble='',shown={};
var cell=48,tcell=40,rows=[],trayH=140,grids={},els={},booted=false,audio=null;
function post(m){try{parent.postMessage(m,'*')}catch(e){}}
function t(a,b){var s=zh?a:b;for(var i=2;i<arguments.length;i++)s=s.split('{'+(i-2)+'}').join(String(arguments[i]));return s}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pic(id){if(!id)return'';if(D.art[id])return D.art[id];return /^(https:\/\/|\/)[^\s"'<>]*$/i.test(id)&&id.slice(0,2)!=='//'?id:''}
var ICON={
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 3v4M17 5h4M5 17v3M3.5 18.5h3"/></svg>',
 turn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
 hint:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2.2h5c.1-1 .5-1.700 1.100-2.200A6 6 0 0 0 12 3z"/></svg>',
 reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'};

// ---- rules (the same as src/lib/tidyGame.ts) ----
function itemOf(id){for(var i=0;i<game.items.length;i++)if(game.items[i].id===id)return game.items[i];return null}
function boxOf(id){for(var i=0;i<game.containers.length;i++)if(game.containers[i].id===id)return game.containers[i];return null}
function sizeOf(item,rot){return rot?[item.h,item.w]:[item.w,item.h]}
function accepts(c,item){return !c.accepts.length||c.accepts.indexOf(item.tag)>=0}
function turns(item){return game.rotate&&item.w!==item.h}
function without(list,id){return list.filter(function(p){return p.item!==id})}
function fit(list,at){
 var item=itemOf(at.item),c=boxOf(at.container);if(!item||!c)return'none';if(at.rot&&!game.rotate)return'none';
 var s=sizeOf(item,at.rot),w=s[0],h=s[1];
 if(at.x!==Math.round(at.x)||at.y!==Math.round(at.y)||at.x<0||at.y<0||at.x+w>c.cols||at.y+h>c.rows)return'out';
 if(!accepts(c,item))return'tag';
 for(var i=0;i<list.length;i++){var p=list[i];if(p.item===at.item||p.container!==at.container)continue;var o=itemOf(p.item);if(!o)continue;var os=sizeOf(o,p.rot);if(at.x<p.x+os[0]&&p.x<at.x+w&&at.y<p.y+os[1]&&p.y<at.y+h)return'taken'}
 return'ok'}
function snap(list,at,reach){
 var cx=Math.round(at.x),cy=Math.round(at.y),best=null,bestD=1e9;
 for(var dy=-reach;dy<=reach;dy++)for(var dx=-reach;dx<=reach;dx++){var p={item:at.item,container:at.container,x:cx+dx,y:cy+dy,rot:at.rot};if(fit(list,p)!=='ok')continue;var d=(p.x-at.x)*(p.x-at.x)+(p.y-at.y)*(p.y-at.y);if(d<bestD){bestD=d;best=p}}
 return best}
function lyingAt(container,x,y){for(var i=0;i<placed.length;i++){var p=placed[i];if(p.container!==container)continue;var item=itemOf(p.item);if(!item)continue;var s=sizeOf(item,p.rot);if(x>=p.x&&x<p.x+s[0]&&y>=p.y&&y<p.y+s[1])return p}return null}
/** What lies in the containers when the game opens (only what can really lie there). */
function opening(){var out=[];(game.start||[]).forEach(function(p){var at={item:p.item,container:p.container,x:p.x,y:p.y,rot:!!p.rot};if(!out.some(function(q){return q.item===at.item})&&fit(out,at)==='ok')out.push(at)});return out}
function requiredCount(){return game.items.filter(function(i){return i.required}).length}
function leftCount(){var away={};placed.forEach(function(p){away[p.item]=1});return game.items.filter(function(i){return i.required&&!away[i.id]}).length}
function solve(budget){
 var start=placed.slice(),away={};start.forEach(function(p){away[p.item]=1});
 var todo=game.items.filter(function(i){return i.required&&!away[i.id]}).sort(function(a,b){return b.w*b.h-a.w*a.h||Math.max(b.w,b.h)-Math.max(a.w,a.h)});
 var g={};game.containers.forEach(function(c){g[c.id]=new Uint8Array(c.cols*c.rows)});
 function mark(p,v){var item=itemOf(p.item),c=boxOf(p.container),s=sizeOf(item,p.rot);for(var y=p.y;y<p.y+s[1];y++)for(var x=p.x;x<p.x+s[0];x++)g[c.id][y*c.cols+x]=v}
 start.forEach(function(p){mark(p,1)});
 var out=start.slice(),steps=0;
 function free(c,x,y,w,h){if(x+w>c.cols||y+h>c.rows)return false;for(var yy=y;yy<y+h;yy++)for(var xx=x;xx<x+w;xx++)if(g[c.id][yy*c.cols+xx])return false;return true}
 function place(index){
  if(index>=todo.length)return true;var item=todo[index];
  for(var k=0;k<game.containers.length;k++){var c=game.containers[k];if(!accepts(c,item))continue;
   var rots=turns(item)?[false,true]:[false];
   for(var r=0;r<rots.length;r++){var s=sizeOf(item,rots[r]);
    for(var y=0;y+s[1]<=c.rows;y++)for(var x=0;x+s[0]<=c.cols;x++){if(++steps>budget)return false;if(!free(c,x,y,s[0],s[1]))continue;var p={item:item.id,container:c.id,x:x,y:y,rot:rots[r]};mark(p,1);out.push(p);if(place(index+1))return true;out.pop();mark(p,0)}}}
  return false}
 return place(0)?out:null}

// ---- sound ----
function sound(name){
 try{
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=audio||new AC();if(audio.state==='suspended')audio.resume();
  var ctx=audio,now=ctx.currentTime;
  var tone=function(type,from,to,gain,len,delay){var o=ctx.createOscillator(),g=ctx.createGain(),s=now+(delay||0);o.type=type;o.frequency.setValueAtTime(from,s);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),s+len);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(gain,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(g);g.connect(ctx.destination);o.start(s);o.stop(s+len+.03)};
  if(name==='pick')tone('sine',420,640,.07,.09);
  else if(name==='pop')tone('sine',520,820,.06,.1);
  else if(name==='turn')tone('triangle',700,520,.05,.06);
  else if(name==='wrong'){tone('sine',190,120,.1,.14);tone('sine',150,100,.07,.16,.09)}
  else if(name==='place'){tone('sine',300,150,.12,.1);tone('triangle',1180,1180,.04,.12,.04);tone('sine',1760,1760,.03,.16,.1)}
  else [523,659,784,1047,1319].forEach(function(f,i){tone('sine',f,f,.08,.42,i*.1)});
 }catch(e){}}
function calm(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}

// ---- what lies about ----
function loose(){var away={};placed.forEach(function(p){away[p.item]=1});var list=game.items.filter(function(i){return !away[i.id]});return game.from==='box'?list.filter(function(i){return game.items.indexOf(i)<released}):list}
function trayList(){return loose().filter(function(i){return !(drag&&drag.item===i.id)&&!(hold&&hold.item===i.id&&keys)})}
function pickable(){return loose().filter(function(i){return !(hold&&hold.item===i.id)})}

// ---- layout ----
function layout(){
 var W=app.clientWidth||960,H=app.clientHeight||600;
 var boardW=Math.max(200,W-28),top=58+44;trayH=Math.max(96,Math.min(H*.28,210));var boardH=Math.max(120,H-top-trayH-26);
 var n=game.containers.length,best={cell:0,rows:[game.containers]};
 for(var k=1;k<=Math.min(n,3);k++){
  var per=Math.ceil(n/k),rs=[];for(var i=0;i<n;i+=per)rs.push(game.containers.slice(i,i+per));
  var widest=Math.max.apply(null,rs.map(function(row){return row.reduce(function(s,c){return s+c.cols+1},0)+(row.length-1)*.6}));
  var tall=rs.reduce(function(s,row){return s+Math.max.apply(null,row.map(function(c){return c.rows}))+2.15},0)+(rs.length-1)*.5;
  var c=Math.min(boardW/widest,boardH/tall);if(c>best.cell)best={cell:c,rows:rs}}
 cell=Math.max(20,Math.min(78,Math.floor(best.cell)));rows=best.rows;
 var area=Math.max(1,game.items.reduce(function(s,i){return s+(i.w+.5)*(i.h+.5)},0)+(game.from==='box'?9:0));
 tcell=Math.max(16,Math.min(cell*.82,58,Math.floor(Math.sqrt(((W-40)*(trayH-34)*.62)/area))));
 app.style.setProperty('--cell',cell+'px');app.style.setProperty('--tcell',tcell+'px');app.style.setProperty('--tray-h',trayH+'px')}

// ---- drawing ----
function lookOf(c){return D.looks[c.look]||D.looks.box}
function boxName(c){var l=lookOf(c);return c.name||(zh?l[0]:l[1])}
function picture(item,rot,unit){
 var url=pic(item.image),st='width:'+item.w*unit+'px;height:'+item.h*unit+'px;transform:translate(-50%,-50%)'+(rot?' rotate(90deg)':'');
 return url?'<img class="tidy-pic" src="'+esc(url)+'" alt="" draggable="false" style="'+st+'">':'<span class="tidy-pic is-plain" style="'+st+'">'+esc((item.name||'?').slice(0,2))+'</span>'}
function ghost(p,kind){var item=itemOf(p.item);if(!item)return'';var s=sizeOf(item,p.rot);return'<i class="tidy-ghost '+kind+'" aria-hidden="true" style="left:'+p.x*cell+'px;top:'+p.y*cell+'px;width:'+s[0]*cell+'px;height:'+s[1]*cell+'px"></i>'}
function build(){
 var room=game.room==='day'||game.room==='night'?pic('room-'+game.room):pic(game.room);
 app.setAttribute('data-room',game.room==='night'?'night':'day');
 app.innerHTML=(room?'<div class="tidy-room" aria-hidden="true" style="background-image:url(&quot;'+esc(room)+'&quot;)"></div>':'')+
  '<header class="tidy-top"><p class="tidy-progress" role="status">'+ICON.spark+'<b data-el="count"></b><span data-el="of"></span><em>'+t('收好了','put away')+'</em></p><div class="tidy-tools">'+
  (game.rotate?'<button type="button" class="tidy-tool" data-tidy="turn" title="'+t('轉向（R，或在東西上按右鍵）','Turn (R, or right-click a thing)')+'">'+ICON.turn+'<span>'+t('轉向','Turn')+'</span></button>':'')+
  '<button type="button" class="tidy-tool" data-tidy="hint" title="'+t('提示（H）','Hint (H)')+'">'+ICON.hint+'<span>'+t('提示','Hint')+'</span></button>'+
  '<button type="button" class="tidy-tool" data-tidy="reset">'+ICON.reset+'<span>'+t('重來','Start over')+'</span></button></div></header>'+
  '<p class="tidy-note" role="status" data-el="note"></p><div class="tidy-board" data-el="board"></div>'+
  '<div class="tidy-tray" role="group" data-el="tray" data-from="'+game.from+'" aria-label="'+t('還沒收的東西','Things to put away')+'"></div>'+
  '<span class="tidy-thing is-drag" aria-hidden="true" data-el="drag" hidden></span>'+
  '<div class="tidy-done" role="dialog" aria-modal="true" data-el="done" hidden aria-label="'+t('整理好了','All tidy')+'"></div>';
 var list=app.querySelectorAll('[data-el]');for(var i=0;i<list.length;i++)els[list[i].getAttribute('data-el')]=list[i];
 var html='';
 rows.forEach(function(row){html+='<div class="tidy-row">';row.forEach(function(c){var l=lookOf(c);
  html+='<section class="tidy-box" data-look="'+c.look+'" data-tidy-container="'+esc(c.id)+'"><header><img src="'+esc(pic(l[2]))+'" alt="" draggable="false"><b>'+esc(boxName(c))+'</b>'+
   (c.accepts.length?'<span class="tidy-tags">'+c.accepts.map(function(tag){return'<i>'+esc(tag)+'</i>'}).join('')+'</span>':'')+
   '</header><div class="tidy-grid" role="group" data-grid="'+esc(c.id)+'" aria-label="'+esc(boxName(c))+'" style="width:'+c.cols*cell+'px;height:'+c.rows*cell+'px"></div></section>'});html+='</div>'});
 els.board.innerHTML=html;grids={};
 var gs=els.board.querySelectorAll('[data-grid]');for(var j=0;j<gs.length;j++)grids[gs[j].getAttribute('data-grid')]=gs[j]}
function paint(){
 // (Nothing left lying about to pick: the cell cursor belongs on the containers.)
 if(cursor.zone==='tray'&&!hold&&!pickable().length)cursor.zone='grid';
 var required=requiredCount(),left=leftCount(),heldItem=hold?itemOf(hold.item):null,dragItem=drag?itemOf(drag.item):null;
 app.setAttribute('data-keys',keys?'yes':'no');app.setAttribute('data-dragging',drag?'yes':'no');app.setAttribute('data-tidy-left',left);app.setAttribute('data-tidy-moves',moves);app.setAttribute('data-tidy-finished',finished?'yes':'no');
 els.count.textContent=required-left;els.of.textContent='／'+required;
 var canTurn=game.rotate&&((dragItem&&turns(dragItem))||(heldItem&&turns(heldItem)));
 var tb=app.querySelector('[data-tidy="turn"]');if(tb)tb.disabled=!canTurn;
 app.querySelector('[data-tidy="reset"]').disabled=!moves&&!hold;
 var bubble=note||(!started&&game.intro)||(heldItem&&!keys?t('點一下格子，把「{0}」放進去。','Tap a cell to put “{0}” there.',heldItem.name||t('它','it')):'');
 if(els.note.textContent!==bubble){els.note.textContent=bubble;els.note.style.animation='none';void els.note.offsetWidth;els.note.style.animation=''}
 game.containers.forEach(function(c,index){
  var el=grids[c.id];if(!el)return;var box=el.parentNode;
  box.setAttribute('data-over',drag&&drag.over===c.id?'yes':'no');
  var wrongKind=!!((dragItem||heldItem)&&!accepts(c,dragItem||heldItem));box.setAttribute('data-shut',wrongKind?'yes':'no');
  var html='';
  if(hint&&hint.container===c.id)html+=ghost(hint,'is-hint');
  if(drag&&drag.ghost&&drag.ghost.container===c.id)html+=ghost(drag.ghost,'is-ok');
  placed.forEach(function(p){if(p.container!==c.id)return;var item=itemOf(p.item);if(!item)return;var s=sizeOf(item,p.rot);
   html+='<button type="button" class="tidy-thing is-in'+(settled===p.item?' is-settled':'')+(wobble===p.item?' is-wobble':'')+'" data-tidy-item="'+esc(p.item)+'" data-in="'+esc(c.id)+'" aria-label="'+esc(t('{0}，在{1}裡。拖曳可以移動{2}','{0}, in the {1}. Drag to move it{2}',item.name,boxName(c),turns(item)?t('，點一下轉向。','; tap to turn it.'):t('。','.')))+'" style="left:'+p.x*cell+'px;top:'+p.y*cell+'px;width:'+s[0]*cell+'px;height:'+s[1]*cell+'px">'+picture(item,p.rot,cell)+
    (settled===p.item?'<span class="tidy-sparks" aria-hidden="true">'+[0,1,2,3,4,5].map(function(i){return'<i style="--a:'+(i*60+20)+'deg"></i>'}).join('')+'</span>':'')+'</button>'});
  var cursorHere=keys&&cursor.zone==='grid'&&cursor.c===index;
  if(cursorHere&&hold&&heldItem){var kb={item:hold.item,container:c.id,x:cursor.x,y:cursor.y,rot:hold.rot},hs=sizeOf(heldItem,hold.rot);
   html+=ghost(kb,fit(without(placed,hold.item),kb)==='ok'?'is-ok':'is-bad');
   html+='<span class="tidy-thing is-held'+(wobble===hold.item?' is-wobble':'')+'" aria-hidden="true" style="left:'+cursor.x*cell+'px;top:'+cursor.y*cell+'px;width:'+hs[0]*cell+'px;height:'+hs[1]*cell+'px">'+picture(heldItem,hold.rot,cell)+'</span>'}
  if(cursorHere&&!hold)html+='<i class="tidy-cursor" aria-hidden="true" style="left:'+cursor.x*cell+'px;top:'+cursor.y*cell+'px;width:'+cell+'px;height:'+cell+'px"></i>';
  el.innerHTML=html});
 var tray=trayList(),pick=pickable(),inBox=game.from==='box'?Math.max(0,game.items.length-released):0,th='',now={};
 if(game.from==='box'&&(inBox>0||tray.length>0))th+='<span class="tidy-crate" data-left="'+inBox+'"><img src="'+esc(pic(inBox>0?'box-open':'box-closed'))+'" alt="" draggable="false">'+(inBox>0?'<b aria-label="'+esc(t('箱子裡還有 {0} 樣','{0} more in the box',inBox))+'">'+inBox+'</b>':'')+'</span>';
 tray.forEach(function(item){var index=pick.indexOf(item),inHand=!!(hold&&hold.item===item.id);now[item.id]=1;
  th+='<button type="button" class="tidy-thing is-out'+(shown[item.id]?'':' is-new')+(inHand?' is-picked':'')+(wobble===item.id?' is-wobble':'')+(keys&&cursor.zone==='tray'&&!hold&&index===Math.min(cursor.t,pick.length-1)?' is-cursor':'')+(item.required?'':' is-extra')+'" data-tidy-item="'+esc(item.id)+'" aria-pressed="'+inHand+'" aria-label="'+esc(item.name+(item.required?'':t('（不一定要收）',' (optional)')))+'" title="'+esc(item.name)+'" style="width:'+item.w*tcell+'px;height:'+item.h*tcell+'px">'+picture(item,false,tcell)+'</button>'});
 if(!tray.length&&!inBox&&!hold&&!drag)th+='<span class="tidy-empty">'+(left?'':t('都收好了','All put away'))+'</span>';
 els.tray.innerHTML=th;shown=now;settled='';wobble='';
 paintDrag();
 if(finished&&els.done.hidden){
  els.done.innerHTML='<span class="tidy-confetti" aria-hidden="true">'+Array.apply(null,Array(14)).map(function(_,i){return'<i style="--i:'+i+'"></i>'}).join('')+'</span><div class="tidy-done-card">'+ICON.spark+'<h2>'+t('整理好了！','All tidy!')+'</h2><p>'+esc(game.outro)+'</p><small>'+t('移動了 {0} 次','{0} moves',moves)+'</small><button type="button" class="tidy-go" data-tidy="continue">'+t('繼續','Continue')+ICON.go+'</button></div>';
  els.done.hidden=false;var go=els.done.querySelector('.tidy-go');try{go.focus()}catch(e){}}
 else if(!finished)els.done.hidden=true}
function paintDrag(){
 var el=els.drag,item=drag?itemOf(drag.item):null;
 if(!drag||!item){el.hidden=true;el.innerHTML='';return}
 var s=sizeOf(item,drag.rot),key=drag.item+':'+drag.rot;
 if(el.getAttribute('data-key')!==key){el.innerHTML=picture(item,drag.rot,cell);el.setAttribute('data-key',key)}
 el.hidden=false;el.style.left=(drag.x-drag.gx*cell)+'px';el.style.top=(drag.y-drag.gy*cell)+'px';el.style.width=s[0]*cell+'px';el.style.height=s[1]*cell+'px'}
/** While a thing is dragged only the light parts change: where it would land, which container it is over. */
function paintOver(){
 game.containers.forEach(function(c){var el=grids[c.id];if(!el)return;el.parentNode.setAttribute('data-over',drag&&drag.over===c.id?'yes':'no');
  var old=el.querySelector('.tidy-ghost.is-ok');if(old)old.parentNode.removeChild(old);
  if(drag&&drag.ghost&&drag.ghost.container===c.id)el.insertAdjacentHTML('afterbegin',ghost(drag.ghost,'is-ok'))});
 paintDrag()}

// ---- what happens ----
function say(text){note=text;noteN++;clearTimeout(noteTimer);noteTimer=setTimeout(function(){note='';paint()},2600)}
function why(f,c,item){
 if(f==='tag'&&c&&item)return t('「{0}」不是放在{1}的東西。','“{0}” does not belong in the {1}.',item.name||t('這個','This'),boxName(c)||t('這裡','this place'));
 if(f==='taken')return t('這裡已經有東西了。','Something is already there.');
 return t('這裡放不下，換個位置或轉個方向。','It does not fit here. Try another spot or turn it.')}
function checkDone(){
 var done=requiredCount()>0&&leftCount()===0;
 if(!done){if(!finished){tidied=false;clearTimeout(doneTimer)}return}
 if(tidied||drag||hold)return;
 tidied=true;
 if(game.doneVar)post({type:'larch:set',name:game.doneVar,value:1});
 if(game.movesVar)post({type:'larch:set',name:game.movesVar,value:moves});
 doneTimer=setTimeout(function(){finished=true;sound('done');paint()},calm()?150:650)}
function put(at){
 placed=without(placed,at.item).concat([at]);moves++;started=true;hint=null;settled=at.item;
 if(game.from==='box')released=Math.max(released,Math.min(game.items.length,placed.length+1));
 sound('place');
 try{if(navigator.vibrate&&matchMedia('(pointer: coarse)').matches)navigator.vibrate(12)}catch(e){}
 checkDone();paint()}
function refuse(item,from,text){if(from&&!placed.some(function(p){return p.item===item}))placed=placed.concat([from]);wobble=item;say(text);sound('wrong');checkDone();paint()}
function turn(target){
 if(!game.rotate){say(t('這個遊戲裡東西不能轉向。','Things cannot be turned in this game.'));paint();return}
 var item;
 if(drag){item=itemOf(drag.item);if(item&&turns(item)){var gx=drag.gx;drag.rot=!drag.rot;drag.gx=drag.gy;drag.gy=gx;drag.ghost=null;sound('turn');paintOver()}return}
 if(hold&&(!target||target===hold.item)){item=itemOf(hold.item);if(item&&turns(item)){hold.rot=!hold.rot;sound('turn');paint()}return}
 var lying=null;placed.forEach(function(p){if(p.item===target)lying=p});item=lying&&itemOf(lying.item);
 if(!lying||!item||!turns(item))return;
 var turned=snap(placed,{item:lying.item,container:lying.container,x:lying.x,y:lying.y,rot:!lying.rot},2);
 if(turned){placed=placed.map(function(p){return p.item===lying.item?turned:p});moves++;settled=lying.item;sound('turn')}
 else{wobble=lying.item;say(t('轉過來就放不下了。','Turned, it would not fit here.'));sound('wrong')}
 checkDone();paint()}
function reset(){placed=opening();released=1;hold=null;drag=null;moves=0;hint=null;finished=false;tidied=false;clearTimeout(doneTimer);cursor={zone:'tray',c:0,x:0,y:0,t:0};shown={};sound('pop');paint()}
function showHint(){
 var solved=solve(60000),away={},avail={};placed.forEach(function(p){away[p.item]=1});loose().forEach(function(i){avail[i.id]=1});
 var step=null;if(solved){solved.forEach(function(p){if(!step&&!away[p.item]&&avail[p.item])step=p});if(!step)solved.forEach(function(p){if(!step&&!away[p.item])step=p})}
 if(!step){say(solved?t('都收好了。','Everything is put away.'):t('照現在這樣收不完，先拿出一兩樣再試試。','It cannot be finished as things lie now. Take a thing or two out and try again.'));paint();return}
 hint=step;sound('pop');clearTimeout(hintTimer);hintTimer=setTimeout(function(){hint=null;paint()},2800);
 var item=itemOf(step.item),c=boxOf(step.container);
 say(t('試試把「{0}」放到{1}亮起來的地方。','Try “{0}” on the lit cells of the {1}.',item?item.name:'',c?boxName(c):t('收納處','container')));paint()}
function leave(){post({type:'larch:complete',score:moves,result:'win'})}

// ---- pointer: drag, or tap ----
function target(x,y,held){
 var item=itemOf(held.item);if(!item)return{ghost:null,over:'',exact:null};
 for(var i=0;i<game.containers.length;i++){var c=game.containers[i],el=grids[c.id];if(!el)continue;
  var b=el.getBoundingClientRect(),size=b.width/c.cols;
  if(x<b.left-size*.6||x>b.right+size*.6||y<b.top-size*.6||y>b.bottom+size*.6)continue;
  var at={item:held.item,container:c.id,x:(x-b.left)/size-held.gx,y:(y-b.top)/size-held.gy,rot:held.rot};
  return{ghost:snap(without(placed,held.item),at,1),over:c.id,exact:{item:at.item,container:at.container,x:Math.round(at.x),y:Math.round(at.y),rot:at.rot}}}
 return{ghost:null,over:'',exact:null}}
app.addEventListener('pointerdown',function(e){
 var el=e.target.closest?e.target.closest('.tidy-thing[data-tidy-item]'):null;
 if(!el||finished||(e.pointerType==='mouse'&&e.button!==0))return;
 e.preventDefault();
 var id=el.getAttribute('data-tidy-item'),from=null;if(el.getAttribute('data-in'))placed.forEach(function(p){if(p.item===id)from=p});
 var b=el.getBoundingClientRect();
 press={id:id,x:e.clientX,y:e.clientY,from:from,rot:from?from.rot:(hold&&hold.item===id?hold.rot:false),fx:(e.clientX-b.left)/Math.max(1,b.width),fy:(e.clientY-b.top)/Math.max(1,b.height),pointer:e.pointerId,moved:false,el:el};
 if(keys){keys=false;app.setAttribute('data-keys','no')}});
window.addEventListener('pointermove',function(e){
 var p=press;if(!p||e.pointerId!==p.pointer)return;var item=itemOf(p.id);if(!item)return;
 var rb=app.getBoundingClientRect();
 if(!p.moved){
  if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<7)return;
  p.moved=true;var s=sizeOf(item,p.rot);
  if(p.from)placed=without(placed,p.id);
  hold=null;started=true;sound('pick');
  // (The thing under the finger stays in the page, out of sight, until it is let go: taking it away mid-touch can cut the touch off.)
  p.el.classList.add('is-away');
  drag={item:p.id,rot:p.rot,from:p.from,x:e.clientX-rb.left,y:e.clientY-rb.top,gx:p.fx*s[0],gy:p.fy*s[1],ghost:null,over:''};
  app.setAttribute('data-dragging','yes');paintOver();return}
 if(!drag)return;
 var hit=target(e.clientX,e.clientY,drag);drag.x=e.clientX-rb.left;drag.y=e.clientY-rb.top;drag.ghost=hit.ghost;drag.over=hit.over;paintOver()});
function release(e){
 var p=press;if(!p||e.pointerId!==p.pointer)return;press=null;var item=itemOf(p.id);if(!item)return;
 if(!p.moved){
  if(e.type==='pointercancel')return;
  // A tap. On a thing that lies in a container: turn it. On a thing lying about: take it in hand (or let go of it).
  if(p.from){if(hold)return;if(turns(item))turn(p.id);else{settled=p.id;sound('pop');paint()}return}
  if(hold&&hold.item===p.id){hold=null;sound('pop')}else{hold={item:p.id,rot:false,from:null};started=true;sound('pick')}
  paint();return}
 var d=drag;drag=null;if(!d){paint();return}
 var hit=target(e.clientX,e.clientY,d);
 if(hit.ghost&&e.type!=='pointercancel'){put(hit.ghost);return}
 if(hit.over&&hit.exact){refuse(d.item,d.from,why(fit(without(placed,d.item),hit.exact),boxOf(hit.over),item));return}
 if(d.from){moves++;sound('pop')}
 checkDone();paint()}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
app.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('[data-tidy]'):null;
 if(b){var what=b.getAttribute('data-tidy');if(what==='turn')turn();else if(what==='hint')showHint();else if(what==='reset')reset();else if(what==='continue')leave();return}
 var grid=e.target.closest?e.target.closest('[data-grid]'):null;
 if(!grid||!hold||finished||(e.target.closest&&e.target.closest('.tidy-thing')))return;
 var c=boxOf(grid.getAttribute('data-grid')),item=itemOf(hold.item);if(!c||!item)return;
 var bx=grid.getBoundingClientRect(),size=bx.width/c.cols,s=sizeOf(item,hold.rot);
 var at={item:hold.item,container:c.id,x:(e.clientX-bx.left)/size-s[0]/2,y:(e.clientY-bx.top)/size-s[1]/2,rot:hold.rot},others=without(placed,hold.item),sn=snap(others,at,2);
 if(sn){hold=null;put(sn)}else{wobble=hold.item;say(why(fit(others,{item:at.item,container:at.container,x:Math.round(at.x),y:Math.round(at.y),rot:at.rot}),c,item));sound('wrong');paint()}});
app.addEventListener('contextmenu',function(e){e.preventDefault();var el=e.target.closest?e.target.closest('[data-tidy-item]'):null,id=el?el.getAttribute('data-tidy-item'):'';if(drag||hold||id)turn(id||undefined)});

// ---- keys and controller ----
function act(what){
 if(finished){if(what==='ok')leave();return}
 if(what==='turn'&&drag){turn();return}
 keys=true;started=true;
 var c=cursor,list=pickable(),held=hold,lying;
 if(what==='hint'){showHint();return}
 if(what==='turn'){if(held)turn();else if(c.zone==='grid'){lying=lyingAt((game.containers[c.c]||{}).id||'',c.x,c.y);if(lying)turn(lying.item);else paint()}else paint();return}
 if(what==='back'){if(!held){paint();return}if(held.from&&!placed.some(function(p){return p.item===held.item}))placed=placed.concat([held.from]);else if(!held.from)cursor.zone='tray';hold=null;sound('pop');checkDone();paint();return}
 if(what==='ok'){
  if(held){var box=game.containers[c.c];if(c.zone!=='grid'||!box){paint();return}
   var at={item:held.item,container:box.id,x:c.x,y:c.y,rot:held.rot},others=without(placed,held.item),f=fit(others,at);
   if(f==='ok'){hold=null;put(at)}else{wobble=held.item;say(why(f,box,itemOf(held.item)));sound('wrong');paint()}
   return}
  if(c.zone==='tray'){var item=list[Math.min(c.t,list.length-1)];if(!item){paint();return}hold={item:item.id,rot:false,from:null};cursor.zone='grid';sound('pick');paint();return}
  lying=lyingAt((game.containers[c.c]||{}).id||'',c.x,c.y);
  if(lying){placed=without(placed,lying.item);hold={item:lying.item,rot:lying.rot,from:lying};cursor.x=lying.x;cursor.y=lying.y;sound('pick');checkDone()}
  paint();return}
 if(c.zone==='tray'){
  if(what==='left')c.t=Math.max(0,Math.min(c.t,list.length-1)-1);else if(what==='right')c.t=Math.min(list.length-1,c.t+1);else if(what==='up')c.zone='grid';
  paint();return}
 var container=game.containers[c.c];if(!container){paint();return}
 var hi=held?itemOf(held.item):null,s=hi?sizeOf(hi,held.rot):[1,1],x=c.x,y=c.y,index=c.c;
 if(what==='left'){if(x>0)x--;else if(index>0){index--;x=Math.max(0,game.containers[index].cols-s[0]);y=Math.min(y,game.containers[index].rows-1)}}
 else if(what==='right'){if(x+s[0]<container.cols)x++;else if(index<game.containers.length-1){index++;x=0;y=Math.min(y,game.containers[index].rows-1)}}
 else if(what==='up'){if(y>0)y--}
 else if(what==='down'){if(y+s[1]<container.rows)y++;else if(!held&&list.length){c.zone='tray';c.t=Math.min(c.t,list.length-1);paint();return}}
 c.c=index;c.x=x;c.y=y;paint()}
window.addEventListener('keydown',function(e){
 if(!game||e.metaKey||e.ctrlKey||e.altKey)return;
 var map={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',Enter:'ok',Space:'ok',KeyR:'turn',KeyX:'turn',Backspace:'back',Delete:'back',KeyH:'hint'};
 var what=map[e.code];if(e.code==='Escape'&&hold)what='back';if(!what)return;
 var onButton=e.target&&e.target.closest&&e.target.closest('button');
 if(what==='ok'&&onButton&&!e.target.closest('.tidy-thing'))return;
 e.preventDefault();act(what)},true);
(function pad(){
 // A controller, where the frame this runs in is allowed one (asking without leave throws: then there is none).
 var heldAt={},ok=true;
 function tick(){
  if(!ok)return;requestAnimationFrame(tick);if(!game)return;
  var pads;try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){ok=false;return}
  var p=null;for(var i=0;i<pads.length;i++)if(pads[i]&&pads[i].connected&&pads[i].buttons.length>=4){p=pads[i];break}
  if(!p)return;
  var b=function(n){return !!(p.buttons[n]&&p.buttons[n].pressed)},ax=p.axes[0]||0,ay=p.axes[1]||0;
  var want={left:b(14)||ax<-.55,right:b(15)||ax>.55,up:b(12)||ay<-.55,down:b(13)||ay>.55,ok:b(0),turn:b(1)||b(2),back:b(3)},now=performance.now();
  for(var k in want){if(!want[k]){delete heldAt[k];continue}var since=heldAt[k],rep=k==='left'||k==='right'||k==='up'||k==='down';
   if(since===undefined){heldAt[k]=now+260;act(k)}else if(rep&&now>since){heldAt[k]=now+110;act(k)}}}
 requestAnimationFrame(tick)})();

// ---- start ----
function start(locale){
 if(booted)return;booted=true;
 zh=!locale||/^zh/i.test(String(locale));game=zh?D.zh:D.en;document.documentElement.lang=zh?'zh-Hant':'en';
 // Every round starts from nothing put away: the story may still hold the last round's values.
 if(game.doneVar)post({type:'larch:set',name:game.doneVar,value:0});
 if(game.movesVar)post({type:'larch:set',name:game.movesVar,value:0});
 placed=opening();
 layout();build();paint();
 var again=0;window.addEventListener('resize',function(){clearTimeout(again);again=setTimeout(function(){layout();build();els.done.hidden=true;paint()},60)})}
window.addEventListener('message',function(e){var d=e.data;if(d&&d.type==='larch:init')start(d.locale)});
// (For the checks only: a page never carries a hook, functions do not survive being written into it.)
if(typeof D.hook==='function')D.hook({load:function(g){game=g;placed=[];released=g.items.length},lay:function(list){placed=list},fit:fit,snap:snap,solve:solve,left:leftCount,required:requiredCount});
post({type:'larch:ready'});
// (Nobody answered: a preview pane that only shows the page, or the file opened on its own. It plays all the same.)
setTimeout(function(){if(!booted)start(D.locale)},D.alone?300:1500);
})();`,rt=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),nt=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function st(e){const t=new Set;for(const o of e){for(const a of o.items)a.image&&t.add(a.image);for(const a of o.containers)t.add((le.find(r=>r.id===a.look)||le[1]).art);(o.room==="day"||o.room==="night")&&t.add(`room-${o.room}`),o.from==="box"&&(t.add("box-open"),t.add("box-closed"))}const i={};for(const o of t){const a=T(o);a&&a!==o&&(i[o]=a)}return i}function lt(e,t=e,i={}){const o=[ve(e),ve(t)],a={zh:o[0],en:o[1],art:st(o),alone:!!i.alone,locale:"zh-Hant",looks:Object.fromEntries(le.map(r=>[r.id,[r.name,r.nameEn,r.art]]))};return`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${nt(i.title||"收納小遊戲")}</title><style>${it}</style></head><body><div id="app" class="tidy"></div><script>window.DATA=${rt(a)};<\/script><script>${ot}<\/script></body></html>`}function dt(e,t,i,o,a){const r=Ee.find(c=>c.id===e),n=t.containers.map(c=>`${c.name}（${c.cols}×${c.rows} 格${c.accepts.length?`，只收：${c.accepts.join("、")}`:""}）`).join("、"),p=t.containers.map(c=>`${c.name} (${c.cols}×${c.rows} cells${c.accepts.length?`, takes only: ${c.accepts.join(", ")}`:""})`).join("; "),y=t.items.map(c=>`${c.name} ${c.w}×${c.h}${c.required?"":i?"（可以不收）":" (optional)"}`).join(i?"、":", "),g=t.start.map(c=>t.items.find(E=>E.id===c.item)?.name).filter(Boolean).join(i?"、":", ");return i?`收納小遊戲「${r.name}」：${r.note}。像《Unpacking》那樣的 2D 整理玩法，平塗繪本風。
收納處：${n}。
東西：${y}。${g?`
一開始已經放在裡面（一樣拖得動）：${g}。`:""}
玩法：把東西拖進格子（有落點預覽、會吸附到格線），或點一下東西再點格子；${t.rotate?"東西可以轉 90 度（按鈕、R、右鍵或點一下已放好的東西）；":"東西不能轉向；"}${t.from==="box"?"東西從紙箱一樣一樣拿出來；":"東西一開始全部攤在下面；"}放錯地方會彈回去並說明原因；有提示與重來。方向鍵＋Enter 也能玩。
每一樣一定要收的東西都放好就完成${o?`，把變數 ${o} 設成 1（開始時設回 0）`:""}${a?`、${a} 設成移動次數`:""}，玩家按「繼續」後送出 larch:complete。`:`A tidy-up game, “${r.nameEn}”: ${r.noteEn}. 2D tidying in the manner of Unpacking, flat storybook art.
Containers: ${p}.
Things: ${y}.${g?`
Already inside when it opens (it can be dragged like the rest): ${g}.`:""}
How it plays: drag a thing onto the cells (a ghost shows where it lands and it snaps to the grid), or tap a thing and then a cell; ${t.rotate?"things turn a quarter turn (button, R, right-click, or tap a placed thing); ":"things cannot be turned; "}${t.from==="box"?"things come out of a moving box one at a time; ":"everything lies out at the bottom from the start; "}a wrong place sends the thing back and says why; there is a hint and a start-over. Arrow keys and Enter work too.
It is done when every thing that must be put away is${o?`; it then sets the variable ${o} to 1 (0 at the start)`:""}${a?` and ${a} to the number of moves`:""}, and sends larch:complete when the player presses Continue.`}function ct(e,t=!0,i={}){const o=(i.doneVar||"").trim(),a=(i.movesVar||"").trim(),r=[!0,!1].map(c=>({...Re(e,c),doneVar:o,movesVar:a})),n=Ee.find(c=>c.id===e),p=t?n.name:n.nameEn,y=t?r[0]:r[1],g=y.items.filter(c=>c.image).map(c=>({id:`tidy-${c.image}`,name:c.name,url:T(c.image),kind:"image"}));return{type:"miniGame",title:p,text:"",miniGamePrompt:dt(e,y,t,o,a),miniGameHtml:lt(r[0],r[1],{title:p}),miniGameRuntime:"mcp",miniGamePresentation:"fullscreen",miniGameFrame:{showTitle:!1},miniGameAutoContinue:!0,miniGameSkippable:!0,miniGameAssets:g,miniGameReadVars:[],miniGameWriteVars:[o,a].filter(Boolean)}}const G="lumi-garden",W="online_players",ze="home",Ce="leave",ae="garden_visited",ie="Mana",oe="咕咕婆婆",re="房東樹爺爺",ne="貪睡的小精靈",m=(e,t)=>({do:"say",who:e,text:t});let pt=class{constructor(t,i){this.w=t,this.h=i,this.rows=Array.from({length:i},()=>Array.from({length:t},()=>"."))}w;h;rows;objects=[];counts=new Map;fill(t,i,o,a,r="#"){for(let n=i;n<i+a;n++)for(let p=t;p<t+o;p++)n>=0&&n<this.h&&p>=0&&p<this.w&&(this.rows[n][p]=r);return this}ground(t,i,o){return this.fill(t,o,i-t+1,this.h-o)}put(t,i,o,a={}){const r=(this.counts.get(t)||0)+1;this.counts.set(t,r);const n=je(t,i,0,{id:`${t}${r}`,...a});return n.y=o-n.h,this.objects.push(n),n}};function ut(){const e=new pt(132,20);e.ground(0,27,15).ground(28,33,14),e.ground(34,45,19).fill(34,15,12,4,"~"),e.ground(46,75,15).ground(76,83,14).ground(84,131,15),e.fill(20,9,5,1,"="),e.fill(88,8,4,1,"=").fill(95,5,4,1,"=");const t=(a,r)=>{for(const n of[0,1,2])e.put("decor",a+n,r,{look:"image",image:T("table"),w:1,h:1,depth:0,phys:{...Be("decor"),solid:"top"}})};e.fill(116,0,1,11),e.put("start",3,15,{id:"start"}),e.put("door",0,15,{id:ze,name:"回小屋",actions:[m(ie,"回家看看，東西要不要再換個位置擺。"),{do:"exit"}]}),e.put("trigger",2,15,{id:"intro",w:4,h:4,name:"走進花園",actions:[m("","小屋後面的小路，通到一座開滿花的大花園。"),m(ie,"哇——好大！聽說草原上的大家，下午都會來這裡散步。")]}),e.put("sign",7,15,{id:"sign-others",name:"花園的告示牌",cond:{name:W,op:">=",value:"2"},actions:[m("",`花園裡的其他人，都是現在也在玩這個遊戲的玩家。
想說話，點右上角的對話鈕（鍵盤按 Enter 也行），說的話會浮在頭上。`),m("","點右上角的「線上幾人」：可以換造型、把一起玩的人加為好友，之後還能私訊他。")]}),e.put("sign",7,15,{id:"sign-alone",name:"花園的告示牌",cond:{name:W,op:"<",value:"2"},actions:[m("","現在花園裡只有妳。有其他玩家進來的時候，會出現在妳身邊，也會列在右上角。"),m("","先到處走走吧：池塘可以潛水，蘑菇會把妳彈高，小鹿和摩托車可以騎，魔毯想飛多久就飛多久。")]}),e.put("npc",11,15,{id:"owl",name:oe,look:"owl",actions:[m(oe,"咕咕。新家佈置好了？那就來散散步吧。"),m(oe,"這座花園是大家的。遇到人，打聲招呼就是朋友了。")]}),e.put("sign",15.5,15,{actions:[m("",`跳到蘑菇上，它會把妳彈得很高。
樹梢的木板上有發亮的東西。`)]}),e.put("spring",18,15);for(const a of[20,21,22,23,24])e.put("shard",a,9);e.put("spring",26,15);for(const a of[29,31])e.put("shard",a,11);e.put("sign",31.5,14,{actions:[m("",`池塘不深，放心跳下去：人會浮在水面上。
按住 {key:dive} 潛到水底，放開就浮上來。`)]});for(const a of[37,40,43])e.put("shard",a,19);e.put("npc",47,15,{id:"sprite",name:ne,look:"sprite",actions:[m(ne,"呼嚕……這裡的草，比枕頭還好睡。"),m(ne,"水很涼吧？游完泳，到凳子上曬一下太陽就乾了。")]}),t(51,15),e.put("trigger",51,14,{id:"bench",w:3,h:2,name:"坐一下",press:!0,once:!1,actions:[{do:"pose",act:"duck",seconds:3},m("","在凳子上坐了一會兒。風吹過來，很舒服。")]}),e.put("furniture",55.5,15,{id:"g-table",look:"table"}),e.put("furniture",57,15,{id:"g-teapot",look:"teapot"}),e.put("npc",59.5,15,{id:"deer",name:"霧角",look:"deer",w:2,h:2,actions:[m("","霧角也來了。牠說隧道裡太安靜，偶爾也想聽聽大家說話的聲音。"),m("","牠用鼻子指了指旁邊的魔毯，又指了指山坡上的兩頭小鹿——都可以借妳。")]}),e.put("sign",62.5,15,{actions:[m("",`站到魔毯上，它就帶妳飛：往哪邊推，就往哪邊飛。
按 {key:jump} 就下來。在這裡，它想飛多久都可以。`)]}),e.put("furniture",64,15,{id:"g-rug",look:"rug",time:0}),e.put("sign",68,15,{actions:[m("",`音樂磚塊：從下面跳起來頂一下，就會響。
找朋友一人一塊，敲敲看。`)]});for(const[a,r]of["chime","pickup","sparkle"].entries())e.put("block",69.5+a*1.5,13,{id:`g-note${a+1}`,name:"音樂磚塊",drop:"none",hits:0,actions:[{do:"sound",sound:r}]});e.put("mount",70.5,15,{id:"g-bike",look:"bike",flip:!0}),e.put("sign",74.5,15,{actions:[m("",`草原的小鹿很溫馴：靠近按 {key:interact} 就能騎。
兩頭鹿，剛好可以比賽誰先跑到大樹；旁邊的摩托車跑最快，可是不能下水。`)]}),e.put("mount",77,14,{id:"g-deer",name:"草原的小鹿",look:"deer"}),e.put("mount",80.5,14,{id:"g-deer2",name:"草原的小鹿",look:"deer",flip:!0}),e.put("sign",85,15,{actions:[m("",`羽毛磚：頂出來的羽毛，讓妳一段時間跳得更高。
再加上二段跳，天上的木板也上得去。`)]}),e.put("block",86.5,13,{id:"g-feather",name:"羽毛磚",drop:"power",power:"feather",hits:0,time:12});for(const a of[88,89,90,91])e.put("shard",a,7.5);for(const a of[95,96,97,98])e.put("shard",a,5);e.put("heart",96.5,5),e.put("npc",93,15,{id:"elder",name:re,look:"elder",actions:[m(re,"呵呵，新房客也來啦。這座花園比我的年紀還大。"),m(re,`最裡面那道柵門，要有人幫忙踩著踏板才進得去。
一個人的話……旁邊那個箱子挺重的。`)]}),e.put("sign",99,15,{id:"sign-leave",name:"離開遊戲",actions:[m("",`前面那道門是這趟旅程的終點：走進去，今天就結束了。
想回小屋再佈置一下，往左走到花園入口。`)]}),e.put("door",101,15,{id:Ce,name:"離開遊戲",actions:[m(ie,"太陽快下山了。今天就散步到這裡吧。"),{do:"exit"}]}),e.put("sign",106,15,{actions:[m("",`踏板要有人踩著，柵門才會開：一個人踩著，另一個人進去。
只有一個人的話，把旁邊的箱子推到踏板上。`)]}),e.put("crate",108.5,15,{id:"g-crate"}),e.put("switch",112,15,{id:"g-plate",name:"花園的踏板",plate:!0,targets:["g-gate"]}),e.put("gate",116,15,{id:"g-gate",name:"秘密花園的柵門",w:1,h:4});for(const a of[118,119.5,121,123,124.5])e.put("shard",a,15);e.put("sign",122,15,{id:"sign-secret",name:"秘密花園",actions:[m("",`秘密花園。
謝謝幫妳踩著踏板的那個人（或那個箱子）。`)]}),t(125,15),e.put("trigger",125,14,{id:"bench-wish",w:3,h:2,name:"在許願樹下坐一下",press:!0,once:!1,actions:[{do:"pose",act:"duck",seconds:3},m("","在許願樹下坐了一會兒。許個願吧——說出來也沒關係。")]}),e.put("heart",129,15);for(const[a,r,n]of[[9,12,"#ffe2a8"],[40,12,"#bfeaff"],[80,10.5,"#ffd9a0"],[101,12,"#ffd9a0"],[124,11,"#fff3b0"]])e.put("light",a,r,{look:"orb",color:n,radius:6,flicker:.05});for(const[a,r]of[[50,11.5],[61.5,11.5],[127.5,11.5]])e.put("light",a,r,{look:"lantern",color:"#ffd08a",radius:5,flicker:.12});for(const[a,[r,n,p,y]]of[[5,15,4,7],[21,15,4,8],[29,14,3,6],[48,15,4,7],[60,15,4,7],[71,15,4,8],[89,15,3,6],[98,15,4,7],[110,15,3,6]].entries())e.put("decor",r,n,{look:"tree",w:p,h:y,depth:-1,flip:a%2===1});e.put("decor",121,15,{look:"bigtree",w:8,h:12,depth:-1,glow:!0});for(const a of[51.5,55.5])e.put("decor",a,11.5,{look:"image",image:T("lights"),w:4.5,h:1.5,depth:-1,glow:!0});for(const[a,r]of[[13,15],[32.5,14],[49,15],[54.5,15],[66.5,15],[76,14],[82.5,14],[91,15],[104,15],[118.5,15],[130,15]])e.put("decor",a,r,{look:"flower",w:2,h:1,depth:0,glow:!0});for(const[a,r]of[[22,15],[72,15],[96,15],[113.5,15]])e.put("decor",a,r,{look:"bush",w:3,h:2,depth:-1});for(const[a,r]of[[58.5,15],[76,14],[79.5,14]])e.put("decor",a,r,{look:"bush",w:4,h:3,depth:-1});for(const[a,r]of[[28.5,14],[87.5,15],[128,15]])e.put("decor",a,r,{look:"mushroom",w:2,h:1,depth:0,glow:!0});const i=me.classic,o=qe.find(a=>a.id==="dawn").light;return Oe({w:e.w,h:e.h,rows:e.rows.map(a=>a.join("")),theme:"classic",light:{...o},air:i.air,view:12,style:"storybook",water:"float",hero:{look:"mana",image:"",frames:1,rows:1,row:-1,hp:5,abilities:["attack","tele","double","dash"],gear:{...$e,hand:"wand"},hair:{..._e},bag:6,skills:[],cloth:{...Te}},shardVar:"",wind:{power:.28,dir:1,gusts:.4},objects:e.objects})}function mt(){return{talks:[{id:"garden-walk",x:840,y:1460,title:"散步去",face:"happy",scene:"prairie-day",music:"prairie",lines:[["","搬進新家的第二天。窗外的草原，曬著暖暖的太陽。"],["","咕咕婆婆說過，小屋後面有一座大家都會去的花園。"],["","——去散散步吧！"]]},{id:"garden-back",x:1560,y:1460,title:"回家的路上",scene:"home-night",music:"home",lines:[["","回到小屋的時候，太陽剛好下山。"],["","花園裡的大家都好親切。明天，再去吧。"]]}],level:{id:G,x:1200,y:1460,title:"散步・大草原的花園",doc:ut(),music:"prairie",online:!0,players:8},move:{"move-end-a":{x:1920,y:1330},"move-end-b":{x:1920,y:1620}},edges:[["move-home","garden-walk",void 0,"散步去"],["garden-walk","garden-visited",void 0,void 0],["garden-visited",G,void 0,void 0],[G,"move-home",j(ze),"回小屋"],[G,"garden-back",j(Ce),"離開遊戲"]],revisit:["move-home",G,"回花園",ae],endingsFrom:"garden-back",variable:{id:"var-online-players",name:W,label:"橫向捲軸：線上人數",type:"number",defaultValue:0},mark:{id:"garden-visited",x:1020,y:1640,title:"記下：來過花園",variable:ae},visitedVariable:{id:"var-garden-visited",name:ae,label:"來過花園了",type:"number",defaultValue:0},settings:{[Je]:Ke({...We(),countVar:W})}}}class he{constructor(t,i){this.w=t,this.h=i,this.rows=Array.from({length:i},()=>Array.from({length:t},()=>"."))}w;h;rows;objects=[];counts=new Map;fill(t,i,o,a,r="#"){for(let n=i;n<i+a;n++)for(let p=t;p<t+o;p++)n>=0&&n<this.h&&p>=0&&p<this.w&&(this.rows[n][p]=r);return this}ground(t,i,o){return this.fill(t,o,i-t+1,this.h-o)}put(t,i,o,a={}){const r=(this.counts.get(t)||0)+1;this.counts.set(t,r);const n=je(t,i,0,{id:`${t}${r}`,...a});return n.y=o-n.h,this.objects.push(n),n}keepsake(t,i,o,a,r={},n={}){return this.put("trigger",i,o,{id:t,name:ce.find(p=>p.id===t)?.name||t,w:r.w??1,h:r.h??2,image:T(ce.find(p=>p.id===t)?.art||t),cond:O(t),actions:Q(t,...a),...n})}piece(t,i,o,a,r=1){const n=Fe(t),p=this.put("furniture",i,o,{id:`f-${t}`,look:t});return this.put("trigger",i-r,o,{id:`find-${t}`,name:`找到${n.name}`,w:Math.ceil(n.w)+1+r,h:3,cond:O(t),actions:Q(t,...a)}),p}level(t,i){const o=me[t];return Oe({w:this.w,h:this.h,rows:this.rows.map(a=>a.join("")),theme:t,light:{...o.light},air:o.air,view:12,style:"storybook",art:{"obj.shard":T("cookies")},hero:fe(4,["attack","tele"]),shardVar:"shards",objects:this.objects,...i})}}const d=(e,t)=>({do:"say",who:e,text:t}),v=(e,t)=>({do:"say",who:`找到${e}　{{${Y}}}／${J.length}`,text:t,tip:!0}),b="咕咕婆婆",k="霧角",S="灰塵團大王",u="Mana",K="房東樹爺爺",F="貪睡的小精靈",fe=(e,t)=>({look:"mana",image:"",frames:1,rows:1,row:-1,hp:e,abilities:t,gear:{...$e,hand:"wand"},hair:{..._e},bag:6,skills:[],cloth:{...Te}}),J=["mug","table","photo","plant","alarm","armchair","bear","pillow","lamp","clock","crystalball","guitar","rug","record","shelf","books","teapot","lights","cat"],R="got_",Y="found",pe=3,O=e=>({name:`${R}${e}`,op:"!=",value:"1"}),Ie=e=>({name:`${R}${e}`,op:"=",value:"1"}),Q=(e,...t)=>[{do:"sound",sound:"chime"},{do:"var",name:`${R}${e}`,op:"set",value:"1"},{do:"var",name:Y,op:"add",value:"1"},...t];function Le(){const e=new he(132,22);e.ground(0,21,17).ground(22,30,15),e.ground(31,33,21).fill(31,20,3,1,"^"),e.ground(34,46,15),e.ground(47,49,21).fill(47,20,3,1,"^"),e.ground(50,58,17).ground(59,70,12),e.ground(71,75,21).fill(71,20,5,1,"^"),e.ground(76,82,12).ground(83,92,15),e.ground(93,97,20).fill(93,17,5,3,"~"),e.ground(98,99,17).ground(100,110,15).ground(111,131,17),e.fill(64,9,3,1,"="),e.fill(13,13,3,1,"="),e.fill(103,9,3,1,"="),e.put("start",3,17,{id:"start"}),e.put("trigger",2,17,{id:"intro",w:4,h:4,name:"序幕",actions:[d(u,"不、不會吧——全都被吹走了！？"),d(u,"……沒關係。風是往新家那邊吹的，東西一定都掉在路上。一樣一樣找回來！"),d("","左右移動，按 {key:jump} 跳。看到 Mana 的東西就走過去，碰到就撿回來了。")]}),e.put("block",5,15,{id:"first-block",name:"發亮的磚塊",drop:"shard",value:1,hits:1,actions:[d("","發亮的磚塊裡藏著東西：看到了，就從下面跳起來頂頂看。")]}),e.keepsake("mug",6.5,17,[v("馬克杯","到了新家，第一件事就是泡一杯茶。")]),e.piece("table",10,17,[v("小桌子","靠近傢俱按 {key:interact}，用念力讓它飄起來；再按一次放下。")]),e.put("trigger",12.5,17,{id:"hint-photo",w:1,h:4,name:"相框在上面",cond:O("photo"),actions:[d(u,"相框卡在上面，跳不到……把小桌子搬過來墊腳！")]}),e.keepsake("photo",13.5,12.5,[v("相框","小桌子還用得到：站在它旁邊按 {key:bag}，收進背包帶著走。")],{w:1.5,h:1}),e.put("npc",18,17,{id:"owl",name:b,look:"owl",actions:[{do:"card"},d(b,"喔，差點忘了。剛剛那陣怪風，把妳的東西吹得一路都是——婆婆看著它們一件一件飛過去的。"),d(b,"找到的，婆婆都會幫妳寄到新家。想在路上用的傢俱，再收進背包帶著走。")]}),e.put("trigger",22,15,{id:"teach-magnet",w:1,h:4,name:"樹上的餅乾",actions:[d(u,"餅乾有的掛在樹上，有的掉進尖刺坑……有磁鐵！帶著它走過去，餅乾會自己飛過來。")]}),e.put("power",24,15,{id:"magnet",name:"磁鐵",power:"magnet"});for(const[t,i]of[[25,12],[26,11.5],[27,11.5],[28,11.5],[29,12]])e.put("shard",t,i);for(const[t,i]of[[31,18],[32,18.5]])e.put("shard",t,i);e.put("shard",32,12),e.put("trigger",36,15,{id:"teach-attack",w:1,h:5,name:"第一隻灰塵蟲",actions:[d(u,"灰塵蟲！按 {key:attack} 揮魔法棒，魔法彈會把牠打散。")]}),e.put("enemy",41,15,{type:"crawler"});for(const t of[43.5,45])e.put("shard",t,15);e.put("shard",48,12),e.put("checkpoint",51,17),e.piece("plant",53,17,[v("盆栽","放在地上會長出藤蔓，可以往上爬。")]),e.put("heart",55.5,17),e.put("trigger",57,17,{id:"hint-wall",w:1.5,h:4,name:"高牆",actions:[d(u,"好高的牆……把盆栽搬到牆腳，等藤蔓長出來，按住上就能爬上去！")]}),e.put("ability",61,12,{name:"風的尾巴",ability:"double",actions:[d("","是那陣怪風留下的一小撮風。在空中再按一次 {key:jump}，它會再托妳一把。")]}),e.put("shard",63,12);for(const t of[64,65,66])e.put("shard",t,9);e.put("enemy",68,12,{type:"hopper",hp:2}),e.put("shard",73,9),e.put("enemy",79,12,{type:"crawler"}),e.put("trigger",80.5,12,{id:"hint-blocks",w:1,h:4,name:"一排磚塊",actions:[d(u,"下面那排發亮的磚塊，有一塊在滴答響……跳下去，從下面頂頂看！")]}),e.put("block",85,13,{id:"row-cookies",name:"餅乾磚",drop:"shard",value:1,hits:3}),e.put("block",86,13,{id:"row-alarm",name:"滴答響的磚塊",drop:"thing",dropTarget:"alarm"}),e.put("block",87,13,{id:"row-star",name:"星星磚",drop:"power",power:"star"}),e.keepsake("alarm",86,12,[v("鬧鐘","難怪這塊磚一直滴答響。")],{w:1,h:1},{hidden:!0}),e.put("enemy",90.5,15,{type:"crawler",range:"area",area:{x:-1,y:-2,w:3.5,h:3}}),e.put("enemy",92,15,{type:"crawler",range:"area",area:{x:-2.5,y:-2,w:3.5,h:3}}),e.put("shard",95,17);for(const t of[94,96])e.put("shard",t,20);e.put("enemy",95,14,{type:"flyer",range:"area",area:{x:-2,y:-2.5,w:6,h:5}}),e.piece("armchair",101.5,15,[v("沙發椅","跳到坐墊上，會被彈得很高。")]);for(const[t,i]of[[102,13],[102.5,11.5]])e.put("shard",t,i);e.put("shard",105,9),e.keepsake("bear",103.5,8.5,[v("小熊","怎麼被吹到這麼高……")],{w:1.5,h:1}),e.put("decor",108.5,15,{id:"pillow",name:"枕頭",look:"image",image:T("pillow"),w:1.5,h:1,depth:0,cond:O("pillow")}),e.put("npc",108.5,14.5,{id:"napper",name:F,look:"sprite",w:1.5,h:1,cond:O("pillow"),actions:[d(F,"呼嚕……這顆枕頭好軟。分我三包餅乾，我就還妳。"),{do:"check",what:"shards",name:"",op:">=",value:String(pe)},{do:"give",what:"shard",amount:-pe},...Q("pillow",d(u,"成交！反正這些餅乾，本來就是要分給鄰居的。"))]}),e.put("npc",108.5,15,{id:"napper-fed",name:F,look:"sprite",w:1.5,h:1,cond:Ie("pillow"),actions:[d(F,"餅乾好好吃……前面的隧道很黑，慢慢走喔。")]}),e.put("checkpoint",113,17),e.put("trigger",114.5,17,{id:"hint-plate",w:1,h:4,name:"踏板",actions:[d("","踏板要有東西壓著，柵門才會開。放一件傢俱上去——從背包拿出來（{key:bag}）也行。"),d("","放心，找到過的東西最後都會送到新家，留在這裡也沒關係。")]}),e.put("switch",116,17,{id:"roadplate",name:"踏板",plate:!0,targets:["roadgate"]}),e.put("gate",121,17,{id:"roadgate",name:"路上的柵門",w:1,h:8}),e.put("npc",119,17,{id:"owl-gate",name:b,look:"owl",actions:[d(b,"去吧。找到的東西，婆婆都幫妳寄過去。")]}),e.put("trigger",117.5,17,{id:"cave-mouth",w:1,h:5,name:"隧道口",actions:[d(b,"前面是舊隧道，抄近路的話半天就到新家。"),d(b,"就是黑了一點。風也把幾樣東西吹進去了，仔細找找。")]}),e.put("door",124,17,{id:"exit",name:"走進舊隧道",actions:[{do:"exit"}]}),e.put("light",16.5,12,{look:"orb",color:"#ffe2a8",radius:6}),e.put("light",44,12,{look:"orb",color:"#8ff4ff",radius:5}),e.put("light",127,14,{look:"lantern",color:"#ffd9a0",radius:7});for(const[t,[i,o,a,r]]of[[0,17,4,7],[19,17,3,6],[25,15,5,8],[38,15,3,6],[53,17,4,8],[62,12,3,6],[78,12,4,7],[108,15,3,6],[128,17,4,8]].entries())e.put("decor",i,o,{look:"tree",w:a,h:r,depth:-1,flip:t%2===1});e.put("decor",115,17,{look:"bigtree",w:8,h:12,depth:-1,glow:!0});for(const[t,i]of[[35,15],[60,12],[111,17],[121.5,17]])e.put("decor",t,i,{look:"mushroom",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[28.5,15],[45,15],[69,12],[105,15]])e.put("decor",t,i,{look:"flower",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[19.5,17],[50,17],[99,17]])e.put("decor",t,i,{look:"bush",w:3,h:2,depth:0});return e.level("classic",{wind:{power:.42,dir:1,gusts:.7}})}function De(){const e=new he(124,26);e.fill(0,0,124,4);for(const t of[6,14,22,30,39,53,58,67,74,83,95,103,111,118])e.fill(t,4,2,1+t%3);e.ground(0,15,21),e.ground(16,23,25).fill(16,24,8,1,"^"),e.ground(24,51,21),e.fill(34,4,1,13),e.fill(45,4,1,15).fill(45,19,1,2,"b"),e.ground(52,59,25).fill(52,21,8,4,"~"),e.ground(60,91,21),e.fill(88,4,1,13),e.ground(92,101,25).fill(92,24,10,1,"^"),e.ground(102,123,21),e.fill(70,13,3,1,"="),e.put("start",3,21,{id:"start"}),e.put("trigger",2,21,{id:"intro",w:4,h:4,name:"進隧道",actions:[d("","隧道把早晨的陽光關在外面。"),d(u,"好黑……咦，前面有東西在發亮？")]}),e.piece("lamp",7,21,[v("立燈","按 {key:interact} 用念力舉著它走，就能照亮暗路。")]),e.put("platform",16,22,{w:3,dx:5,dy:0,speed:2.2});for(const t of[18,20,22])e.put("shard",t,18);e.put("enemy",26,21,{type:"crawler"}),e.put("sign",29,21,{actions:[d("","靠近拉桿按 {key:interact}，它會打開旁邊的石門。")]}),e.put("switch",32.5,21,{id:"lever",name:"拉桿",targets:["gate1"]}),e.put("gate",34,21,{id:"gate1",name:"石門",w:1,h:4}),e.put("ability",40,21,{name:"流星步",ability:"dash",actions:[d("",`流星步——按 {key:dash}，像流星一樣往前衝。
有些牆看起來很硬，其實一撞就開。`)]}),e.keepsake("clock",47.5,21,[v("掛鐘","它老是慢五分鐘。")]);for(const t of[49.5,50.5])e.put("shard",t,21);e.put("trigger",50.5,21,{id:"hint-dive",w:1,h:4,name:"水底的光",cond:O("crystalball"),actions:[d("","水底有東西在發亮……在水裡按住 {key:dive}，就能潛下去。")]});for(const t of[54,57])e.put("shard",t,21);e.keepsake("crystalball",55.5,25,[v("水晶球","沉在水底還亮著。")],{w:1,h:1}),e.put("light",55.5,24.5,{id:"ball-glow",look:"none",color:"#9db8ff",radius:4.5,flicker:.1,cond:O("crystalball")}),e.put("enemy",56,14,{type:"flyer",range:"area",area:{x:-5,y:-1,w:10,h:8}}),e.put("checkpoint",61,21),e.keepsake("guitar",64.5,21,[v("吉他","三個和弦，陪過三個房間。")],{w:1,h:1.5}),e.put("npc",66,21,{id:"deer",name:k,look:"deer",w:2,h:2,actions:[{do:"card"},d("","被風吹進隧道的吉他，是霧角一直幫忙顧著的。"),d("","牠彎下前腳，背上亮起一塊霧做的鞍——靠近按 {key:interact}，就能騎上去。"),{do:"sound",sound:"sparkle"},{do:"show",target:"deer",to:"hide"},{do:"show",target:"deer-ride",to:"show"}]}),e.put("mount",66,21,{id:"deer-ride",name:k,hidden:!0}),e.piece("rug",68.5,21,[v("魔毯","站上去就能飛，騎著霧角也能一起上去。")]);for(const t of[18.5,16])e.put("shard",71,t);e.keepsake("record",70.5,13,[v("唱片機","第一首歌放下去，房間才算搬好。")],{w:1.5,h:1.5}),e.put("sign",74,21,{actions:[d("","箱子可以推，也可以用念力搬。踏板要有東西壓著，門才會一直開著。")]}),e.put("crate",76,21),e.put("switch",81,21,{id:"plate",name:"踏板",plate:!0,targets:["gate2"]}),e.put("gate",88,21,{id:"gate2",name:"第二道石門",w:1,h:4}),e.put("enemy",85,21,{type:"hopper",hp:2});for(const t of[93,96,99])e.put("platform",t,22,{w:2,fall:!0,dx:0});for(const t of[94,97,100])e.put("shard",t,18);e.put("checkpoint",104,21),e.put("enemy",110,21,{type:"shooter",hp:2}),e.put("trigger",113,21,{id:"wind",w:2,h:5,name:"風",actions:[d("","風從出口吹進來，帶著青草和太陽的味道。"),d(u,"是大草原！新家就在前面。")]}),e.put("door",118,21,{id:"exit",name:"前往新家",actions:[{do:"exit"}]});for(const[t,i]of[[13,"#b79bff"],[31,"#8ff4ff"],[42,"#b79bff"],[63,"#8ff4ff"],[79,"#b79bff"],[106,"#8ff4ff"],[120,"#ffd9a0"]])e.put("light",t,21,{look:"crystal",color:i,radius:5.5,flicker:.08});e.put("light",56,19,{look:"orb",color:"#7fd0ff",radius:5}),e.put("light",72,12,{look:"orb",color:"#ffd9a0",radius:5});for(const[t,i]of[[11,2],[26,2],[37,3],[107,3]])e.put("decor",t,21,{look:"crystal",w:i,h:2,depth:-1,glow:!0});for(const[t,i,o]of[[10,3,3],[48,2,4],[62,3,3],[90,2,3],[115,3,4]]){const a=e.put("decor",t,0,{look:"vine",w:i,h:o,depth:0,glow:!0});a.y=4}for(const[t,i]of[[24,21],[78,21],[103,21]])e.put("decor",t,i,{look:"mushroom",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[-1,21],[121,21]])e.put("decor",t,i,{look:"rock",w:3,h:2,depth:1});return e.level("cave",{hero:fe(4,["attack","tele","double"]),light:{...me.cave.light,hero:3.2}})}function Ne(){const e=new he(96,32);e.ground(0,95,28),e.fill(12,6,1,19),e.fill(17,11,79,21),e.fill(36,9,1,2,"b"),e.fill(52,7,4,1,"=").fill(72,7,4,1,"="),e.fill(88,0,1,5),e.fill(95,0,1,11),e.fill(24,4,3,1,"="),e.put("start",2,28,{id:"start"}),e.put("trigger",1,28,{id:"intro",w:4,h:4,name:"老屋",actions:[d("","黃昏的時候，Mana 終於站在山丘上的老屋前。"),d(u,"屋子比想像中高……閣樓在最上面。先爬上去再說。")]}),e.put("ability",6,28,{name:"貓爪靴",ability:"wall",actions:[d("",`貓爪靴——貼著牆往下滑的時候按 {key:jump}，就能蹬牆跳開。
在兩面牆之間來回蹬，就能一路往上。`)]}),e.put("checkpoint",9,28);for(const o of[25,21,17,13])e.put("shard",14.5,o);e.piece("shelf",21,11,[v("書櫃","站上去，搆得到更高的地方。")],3);for(const o of[8,6])e.put("shard",23,o);e.keepsake("books",24.5,3.5,[v("那疊書","這次一定看。")],{w:1.5,h:1}),e.put("enemy",27,11,{type:"crawler"}),e.put("enemy",32,11,{type:"crawler"}),e.piece("teapot",38,11,[v("茶壺","在旁邊歇一下，會慢慢恢復精神。")]),e.put("block",39,9,{id:"attic-block",name:"發亮的磚塊",drop:"power",power:"mushroom"}),e.put("checkpoint",40.5,11),e.put("trigger",43,11,{id:"echo",w:1,h:5,name:"霧角的話",cond:{name:"mercy",op:"=",value:"1"},actions:[d("","Mana 想起自己在隧道裡說過的話——"),d(u,"「牠只是太寂寞了。」")]}),e.put("trigger",45,11,{id:"arena",w:2,h:8,name:"灰塵團大王現身",actions:[{do:"shake",power:.7},{do:"sound",sound:"rumble"},{do:"mood",ambient:.16,tint:"#7a2a6a"},{do:"camera",target:"blight",seconds:2.2},d(S,"……誰。"),d(S,"這裡是我的閣樓。我的。出去。"),d(u,"看來得先請牠冷靜一下……按 {key:attack} 揮魔法棒，用魔法彈打散牠的灰塵！")]}),e.keepsake("lights",53,7,[v("燈串","掛上去，陌生的牆就認得我了。")],{w:2,h:1.5}),e.put("block",58,9,{id:"arena-block",name:"生命葉磚",drop:"heart",hits:3}),e.put("enemy",63,6,{id:"blight",name:S,type:"boss",hp:10,w:3,h:3,actions:[{do:"shake",power:1},{do:"sound",sound:"success"},{do:"mood",ambient:.72,tint:"#ffd9a0"},{do:"wait",seconds:1.2},d("","灰塵散開了。最裡面縮著很小、很小的一團，抖個不停。"),{do:"card"},{do:"toggle",target:"heartgate",to:"on"},{do:"sound",sound:"sparkle"}]}),e.put("heart",73,7),e.put("gate",88,11,{id:"heartgate",name:"閣樓的門",w:1,h:6}),e.put("npc",85,11,{id:"watcher",name:K,look:"elder",actions:[d(K,"閣樓那位啊，住了好多年囉。從來沒有人上去跟牠說過話。"),d(K,"妳的東西被風吹散了？呵呵，有一樣比妳還早到，正在門口等妳呢。")]}),e.put("trigger",89,11,{id:"end-give",w:2,h:5,name:"送走",cond:{name:"ending",op:"=",value:"1"},actions:[d("","灰塵團抱著自己的小包袱，從窗戶飄了出去。"),d(u,"……希望牠找得到新的地方住。")]}),e.put("trigger",89,11,{id:"end-share",w:2,h:5,name:"室友",cond:{name:"ending",op:"=",value:"2"},actions:[d("","灰塵團縮成一顆球，乖乖待在書櫃最上面那一層。"),d(u,"那一層歸你。可是不可以鑽進我的東西裡喔。")]}),e.put("decor",93,11,{id:"cat-box",look:"image",image:T("box-open"),w:2,h:1.5,depth:0}),e.put("decor",93.5,10.5,{id:"cat",name:"奶油",look:"image",image:T("cat"),w:1.5,h:1.5,depth:0,cond:O("cat")});const t=()=>[{do:"pose",act:"duck",seconds:.9},...Q("cat",d(u,"奶油！？妳怎麼比我先到……還自己找了個紙箱。"))],i=()=>[d(u,`一、二、三……東西找回了 {{${Y}}} 樣，餅乾撿回了 {{shards}} 包。`),d(u,"來佈置新家吧！"),{do:"exit"}];e.put("trigger",93.1,11,{id:"cat-pick",name:"抱起奶油",w:1.9,h:2.5,press:!0,cond:O("cat"),actions:t()}),e.put("trigger",89.5,11,{id:"cat-hint",w:1,h:4,name:"紙箱在動",cond:O("cat"),actions:[d(u,"門口的紙箱……好像有什麼在動？走過去按 {key:interact} 看看。")]}),e.put("door",91,11,{id:"heart",name:"新家",cond:Ie("cat"),actions:i()}),e.put("door",91,11,{id:"heart-cat",name:"新家",cond:O("cat"),actions:[...t(),...i()]});for(const o of[48,62,76])e.put("light",o,11,{look:"torch",color:"#ffb060",radius:7,flicker:.5});e.put("light",4,26,{look:"orb",color:"#ffb060",radius:5}),e.put("light",14,9,{look:"orb",color:"#fff3b0",radius:6}),e.put("light",27.5,4,{look:"orb",color:"#fff3b0",radius:5}),e.put("light",92,8,{look:"orb",color:"#fff3b0",radius:8,flicker:.05});for(const[o,a]of[[29,6],[35,5],[58,7],[69,6],[82,7]])e.put("decor",o,11,{look:"ruin",w:2,h:a,depth:-1});e.put("decor",89,11,{look:"bigtree",w:7,h:10,depth:-1,glow:!0});for(const[o,a]of[[18,11],[43.5,11],[79,11]])e.put("decor",o,a,{look:"rock",w:3,h:2,depth:1});for(const[o,a]of[[7,28],[30,11],[86,11]])e.put("decor",o,a,{look:"flower",w:2,h:1,depth:0,glow:!0});return e.level("ruins",{hero:fe(5,["attack","tele","double","dash"]),view:13})}const Z={id:"mana-moving",name:"Mana 的搬家日",nameEn:"Mana’s Moving Day",blurb:"剛從魔法學院畢業的小魔女 Mana，要搬去大草原過悠哉的田園生活。背包才收好，一陣怪風就把裡面的東西全吹散了：用魔法棒趕走灰塵怪，用念力搬傢俱，一路上把自己的東西一樣一樣找回來。找到多少，最後的小屋就擺得多滿。佈置好之後，還能去花園跟線上的玩家碰面、聊天、加好友（多人連線）。",blurbEn:"Mana has just graduated from the magic academy and is moving to the prairie for a quiet witch’s life. No sooner is her backpack packed than a strange gust scatters everything in it: her wand sees off the dust monsters, her telekinesis carries the furniture, and she finds her things again one by one along the way. The more she finds, the fuller her cottage at the end. Then, in the garden, she meets the other players online: chat and make friends (multiplayer).",cover:"/side-scroll/mana-moving-cover.webp"},z=(e,t,i,o)=>({id:e,type:"story",position:{x:t,y:i},data:o}),N={[u]:"Chinese (Mandarin)_Crisp_Girl",[b]:"Chinese (Mandarin)_Kind-hearted_Antie",[k]:"Chinese (Mandarin)_Gentle_Senior",[S]:"Chinese (Mandarin)_Cute_Spirit"},Ve=e=>`/packs/larch-side-scroller/v1/voice/${e}.mp3`,ht=e=>{const t=Ve(e),i=Ae(t);return i&&i!==t?i:void 0},ft=e=>Ae(e)||e,ge=e=>Ze(e),$=(e,t=.55)=>({bgm:ge(e),bgmVolume:t,bgmLoop:!0}),D={owl:{name:b,picture:"npc-owl-normal",scale:.84,facesRight:!0},deer:{name:k,picture:"npc-deer-normal",scale:.92},blight:{name:S,picture:"npc-blight-normal",scale:.96},"blight-small":{name:S,picture:"npc-blight-small",scale:.9,lift:24},elder:{name:K,picture:"npc-elder-normal",scale:.88,facesRight:!0}},ee=e=>ft(`/packs/larch-side-scroller/v1/portrait/${e}.webp`),U=(e="")=>{const t=i=>`/side-scroll/portrait/mana${e?`-${e}`:""}.${i}`;return Pe(t("mavatar"),t("webp"))},ye=()=>U(),He={normal:"",happy:"開心",surprised:"驚訝",worried:"難過",serious:"",shy:"害羞"},Se={slot:"right",offsetX:3.6,offsetY:43,scale:.34,enter:"fade",flipX:!0},ue=(e,t)=>{const i=ye();return{id:"actor-mana",characterId:"char-mana",name:u,url:i||de(e),slot:"left",offsetX:-4,offsetY:0,scale:i?.92:.86,enter:"fade",...t}},gt=e=>({id:`actor-${e==="blight-small"?"blight":e}`,characterId:`char-${e==="blight-small"?"blight":e}`,name:D[e].name,url:ee(D[e].picture),slot:"right",offsetX:4,offsetY:D[e].lift||0,scale:D[e].scale,enter:"fade",...D[e].facesRight?{flipX:!0}:{}}),se={[u]:"actor-mana",[b]:"actor-owl",[k]:"actor-deer",[S]:"actor-blight"},A=(e,t,i,o,a,r,n={})=>{const p=!!ye(),y=a.some(([s])=>s===u),g=r||(y?"normal":void 0),c=[...g?[ue(g,n.manaAt)]:[],...n.cast?[gt(n.cast)]:[]],E=a.map(([s,l,f,M],w)=>{const C=`${e}-${M??w+1}`,I=s&&N[s]?ht(C):void 0,V=s===u?He[f||g||"normal"]:"",P=s===u&&f&&!p&&g&&f!==g?{stage:{actors:c.map(X=>X.id==="actor-mana"?ue(f,n.manaAt):X)}}:{},te=n.effects?.[w];return{id:C,speaker:s,text:l,...se[s]&&c.some(X=>X.id===se[s])?{speakerActorId:se[s]}:{},...V?{emotion:V}:{},...I?{voiceUrl:I}:{},...n.pages?.[w]?{background:n.pages[w]}:{},...te?{visualEffects:te,visualEffect:te[0]?.id||"none"}:{},...P}}),_=N[a.find(([s])=>N[s])?.[0]||""];return z(e,t,i,{type:"dialogue",title:o,speaker:a[0][0],text:a[0][1],dialogueLines:E,...n.background?{background:n.background}:{},...n.bgm||{},voiceMode:"ai",voiceProvider:"minimax",..._?{voiceName:_}:{},stage:{actors:c}})},q={clasp:"/sfx/clasp.mp3",swish:"/sfx/swish.mp3",mew:"/sfx/mew.mp3"},Me=[{id:"photo",art:"photo",name:"相框",pop:[12,47,.5,-14],sky:[50,15,.34,160],phone:{pop:[14,30,.3],sky:[50,15,.2]},ms:900,spin:1.6},{id:"teapot",art:"teapot",name:"茶壺",pop:[20,40,.46,10],sky:[66,24,.3,-150],phone:{pop:[25,22,.28],sky:[66,24,.18]},ms:1150,spin:2.1},{id:"armchair",art:"armchair",name:"縮小的沙發椅",pop:[7,37,.34,-8],sky:[38,8,.24,120],phone:{pop:[6,20,.22],sky:[36,9,.15]},ms:1350,spin:1.3},{id:"cookies",art:"cookies",name:"一大袋餅乾",pop:[16,31,.46,6],sky:[79,11,.3,-170],phone:{pop:[17,12,.28],sky:[79,11,.18]},ms:1550,spin:2.4},{id:"cat",art:"cat",name:"奶油",pop:[9,25,.46,-10],sky:[89,27,.32,170],phone:{pop:[7,7,.28],sky:[88,25,.2]},ms:1800,spin:1.8}];function yt(e,t){const i=ye(),o=U("cast"),a=(s,l={})=>({...ue("happy",{enter:"walkInLeft",enterMs:1600}),...i?{mesh:s}:{},...l}),r=(s,[l,f,M,w],[C,I,V],P)=>({id:`prop-gust-${s.id}`,name:s.name,url:T(s.art),x:l,y:f,scale:M,rotation:w,devices:{phone:{x:C,y:I,scale:V}},depth:"front",enter:"glide",...P}),n=Me.map(s=>r(s,s.pop,s.phone.pop,{loop:"shiver",loopStrength:1.4})),p=Me.map(s=>r(s,s.sky,s.phone.sky,{enterMs:s.ms,loop:"rotate",loopSpeed:s.spin,exit:"arcOutRight",exitMs:900+s.ms/2})),y=(s,l,f,M)=>({id:"prop-gust-backpack",name:"空空的背包",url:T("backpack"),x:s,y:l,scale:.5,rotation:f,devices:{phone:{x:s+5,y:64,scale:.3},tablet:{x:s+3,y:64,scale:.4}},depth:"front",enter:"glide",...M}),g=ge("prairie"),E=[{text:"Mana 背起鼓鼓的背包，哼著歌，走上通往大草原的小路。",stage:null,sound:{}},{text:"才走沒多久——呼！一陣怪風從草原那頭捲了過來。",stage:[a({expression:"surprise",motion:"lookAround"},{loop:"sway",loopSpeed:1.8,loopStrength:2})],effects:[{id:"twist",intensity:.35},{id:"speedLines",intensity:1.1,speed:1.3},{id:"petals",intensity:3.2,speed:2.8}],sound:{},bgm:.42},{text:"背包的扣子「啪」地彈開——",stage:[a({expression:"surprise",motion:"surprise"},{loop:"shiver",loopStrength:2.4})],props:n,effects:[{id:"shake",intensity:1.3,once:!0,scope:"screen"},{id:"twist",intensity:.75},{id:"radialBlur",intensity:.28},{id:"speedLines",intensity:1.8,speed:1.8},{id:"petals",intensity:4,speed:3.6}],sound:{sfxUrl:q.clasp,sfxVolume:.9,sfxDelay:.15,sfxKeepPlaying:!0},bgm:.36},{text:"相框、茶壺、用縮小咒收好的傢俱、要送新鄰居的一大袋餅乾，連奶油都被捲上了天。",stage:[a({expression:"surprise"},{loop:"sway",loopSpeed:2.4,loopStrength:2.2})],props:p,effects:[{id:"twist",intensity:.6},{id:"speedLines",intensity:1.5,speed:1.6},{id:"petals",intensity:3.6,speed:3.2}],sound:{sfxUrl:q.swish,sfxVolume:.6,sfxDelay:.1,sfxKeepPlaying:!0,sfxTracks:[{id:"gust-swish-2",url:q.swish,volume:.5,delay:.4,keepPlaying:!0},{id:"gust-mew",url:q.mew,volume:.32,delay:.55,keepPlaying:!0},{id:"gust-swish-3",url:q.swish,volume:.42,delay:.75,keepPlaying:!0}]}},{text:"Mana 一手按住帽子，一手抓緊魔法棒。",stage:[a({expression:"angry"},{loop:"shiver",loopStrength:2,...o?{url:o}:{}})],effects:[{id:"twist",intensity:.3},{id:"speedLines",intensity:1.1,speed:1.4},{id:"petals",intensity:2.8,speed:2.6}],sound:{}},{text:"等風停下來，背包已經輕飄飄的，一樣都不剩了。",stage:[a({expression:"surprise",motion:"tilt"})],props:[y(35,64,-6,{loop:"float",loopStrength:1.6})],effects:[{id:"petals",intensity:.35,speed:.5}],sound:{},bgm:.55},{text:"Mana 把背包倒過來抖一抖——連一點餅乾屑都沒掉出來。",stage:[a({expression:"sad",motion:"sigh"})],props:[y(37,61,180,{loop:"shiver",loopSpeed:1.4,loopStrength:2})],effects:[{id:"petals",intensity:.3,speed:.4}],sound:{}}].map((s,l)=>({id:`move-gust-${l+1}`,speaker:"",text:s.text,narration:!0,...s.sound,...l>0&&s.stage?{stage:{actors:s.stage,props:s.props||[]}}:{},...l>0&&s.effects?{visualEffects:s.effects,visualEffect:s.effects[0].id}:{},...l>0&&s.bgm?{bgm:g,bgmVolume:s.bgm,bgmLoop:!0}:{}})),_=[{id:"petals",intensity:1,speed:.6}];return z("move-gust",e,t,{type:"dialogue",title:"一陣怪風",speaker:"",text:E[0].text,dialogueLines:E,background:H("prairie-day"),...$("prairie"),visualEffects:_,visualEffect:_[0].id,stage:{actors:[a({expression:"smile"},{loop:"sway",loopSpeed:.85})]},autoAdvance:{enabled:!0,mode:"delay",delayMs:1300,pages:["move-gust-3"]}})}const h=(e,t,i,o)=>({id:`e-${e}-${i||"out"}-${t}`,source:e,target:t,animated:!0,...i?{sourceHandle:i}:{},...o?{label:o}:{}}),B=(e,t,i,o,a,r)=>z(e,t,i,{type:"setVariable",title:o,text:"",variableOps:[{id:`${e}-op`,variable:a,kind:"set",value:r}]});function bt(e,t){const i=new Date().toISOString(),o=(l,f,M,w,C,I,V={on:!1,players:4})=>{const P=e();return z(l,f,M,{...P,title:w,...I||{},stage:{actors:[]},pluginValues:{...P.pluginValues||{},level:Xe(C),online:V.on,players:V.players}})},a=mt(),r=(l,f,M,w,C,I)=>z(l,f,M,{...ct(C,!0,{doneVar:I}),title:w,stage:{actors:[]}}),n={id:"char-mana",name:u,slug:"mana",role:"剛畢業的小魔女",summary:"魔法學院的畢業生，會用魔法棒和念力。想搬去大草原，過悠哉的魔女田園生活。",personality:"開朗、有點迷糊，捨不得丟東西。",portraitUrl:de("normal"),tags:["主角","魔女"],expressions:[["normal","平常"],["happy","開心"],["surprised","驚訝"],["worried","煩惱"],["serious","認真"],["shy","害羞"]].map(([l,f])=>({id:`expr-mana-${l}`,name:f,emotion:f,imageUrl:de(l)})),voiceProvider:"minimax",voiceName:N[u]},p=U(),y=U("cast");p&&(n.portraitUrl=p,n.expressions=[{id:"expr-mana-moving",name:"動態立繪",emotion:"",imageUrl:p},...y?[{id:"expr-mana-cast",name:"舉起魔法棒",emotion:"",imageUrl:y}]:[],...n.expressions||[]]);const g=(l,f,M,w)=>({id:`char-${l}`,name:D[l].name,slug:l,role:f,summary:M,portraitUrl:ee(D[l].picture),tags:["配角"],expressions:l==="blight"?[{id:"expr-blight-small",name:"縮成一小團",emotion:"害怕",imageUrl:ee(D["blight-small"].picture)}]:[],...w?{voiceProvider:"minimax",voiceName:w}:{}}),c=[g("owl","送信的貓頭鷹婆婆","森林郵差，戴著小圓眼鏡、背著郵差包。看著 Mana 的東西被風吹過去，會把找到的都寄到新地址。",N[b]),g("deer","隧道裡的霧鹿","住在舊隧道裡的靈鹿，角是一團發光的霧。話不多，知道閣樓的事。",N[k]),g("blight","閣樓的房客","一團在閣樓寂寞了好多年的灰塵，越滾越大。散開以後只剩茶杯那麼大的一小團。",N[S]),g("elder","房東","老屋的房東，一棵慢吞吞的老樹精。")],E=[A("move-intro",-1e3,120,"搬家日",[["","今天是 Mana 搬家的日子。"],["","她剛從魔法學院畢業。同學們去了王都、去了高塔，她卻早就想好了——"],[u,"我要搬去大草原，種菜、泡茶、曬太陽，過悠哉的魔女田園生活！"],[u,"魔法棒帶了，念力也沒忘。剩下的……就是把東西收一收！"],[u,"先整理背包。要帶在身上的，一樣都不能漏。"]],"happy",{background:H("dorm"),pages:{2:H("prairie-day"),3:H("dorm")},bgm:$("prairie")}),r("move-pack",-640,120,"整理背包","backpack","packed"),yt(-280,120),o("lumi-forest",80,120,"第一章・搬家的早晨",Le(),$("prairie")),A("owl-1",480,40,b,[[b,"咕咕。妳就是今天要搬來的小魔女吧？我是送信的咕咕婆婆。",void 0,1],[b,"往東走，穿過舊隧道，就是大草原。山丘上那棟空了很久的小屋，就是妳的新家。",void 0,4],[b,"啊，對了。閣樓好像……早就有人住了。",void 0,5]],"surprised",{cast:"owl"}),z("owl-choice",840,40,{type:"choice",title:"回答咕咕婆婆",text:"「第一次自己搬家，怕不怕？」",choices:["有一點捨不得舊家","超期待的！"]}),A("owl-a",1200,-60,"捨不得也沒關係",[[b,"捨不得就對了。把喜歡的東西帶著，哪裡都是家。"],[b,"去吧。信我會幫妳轉到新地址。"]],"shy",{cast:"owl"}),A("owl-b",1200,160,"很有精神",[[b,"呵，很有精神。等妳拆完箱子再說。"],[b,"去吧。信我會幫妳轉到新地址。"]],"happy",{cast:"owl"}),o("lumi-cave",80,620,"第二章・舊隧道",De(),$("tunnel",.5)),A("deer-1",480,540,"霧角",[[k,"隧道很黑吧。旁邊那張魔毯送妳：站上去，它就會載妳飛。方向鍵控制，跳一下就下來。"],[k,"背包滿了的話……妳得想想，哪一件可以留在這裡。"],[k,"妳要搬去草原上那棟老屋？閣樓住著「灰塵團大王」。"],[k,"牠原本只是一小團灰塵。上一位房客搬走以後，就再也沒有人上去過。"],[k,"一年、兩年……牠越滾越大，大到整個閣樓都是牠的。"]],"worried",{cast:"deer"}),z("deer-choice",840,540,{type:"choice",title:"妳怎麼想？",text:"霧角安靜地看著 Mana。",choices:["那是我的新家，得請牠出去","牠只是太寂寞了"]}),B("deer-set-a",1200,440,"記下：趕走","mercy",0),B("deer-set-b",1200,660,"記下：體諒","mercy",1),A("deer-a",1560,440,"好好說",[[k,"也是。不過在動手以前，先好好說一次吧。"]],"serious",{cast:"deer"}),A("deer-b",1560,660,"記住這句話",[[k,"……記住妳現在說的話。"],[k,"到了閣樓，妳會需要它。"]],"serious",{cast:"deer"}),o("lumi-heart",80,1120,"終章・新家的閣樓",Ne(),$("dust-king",.5)),A("fin-1",480,1040,"灰塵深處",[[S,"上一個人搬走的那天，把燈關了，門也關了。"],[S,"我等了好久。沒有人回來。所以我把這裡塞滿，塞得滿滿的，這樣就不空了。"],[S,"我只是……不想再一個人待在空房間裡。"]],"worried",{cast:"blight-small"}),z("fin-choice",840,1040,{type:"choice",title:"Mana 的決定",text:"那一小團灰塵抬頭看著她。",choices:["請牠搬出去","問牠要不要當室友"]}),B("fin-set-a",1200,940,"結局：送走","ending",1),B("fin-set-b",1200,1160,"結局：室友","ending",2),A("fin-a",1560,940,"送走",[[u,"對不起，這裡以後是我的家了。"],[S,"……嗯。"],[u,"可是我會幫你找一個有人住、不會空的地方。魔女說話算話。"]],"worried",{cast:"blight-small"}),A("fin-b",1560,1160,"室友",[[u,"一個人住的確太大了。要不要……當我的室友？"],["","灰塵團愣了很久，然後整團抖了一下，掉了一地的灰。"],[S,"……我可以，住書櫃最上面嗎。"]],"happy",{cast:"blight-small"}),z("move-home",480,1460,{...Ge(!0,{foundPrefix:R,things:J,doneVar:"home_done",countVar:"home_count"}),title:"佈置小屋",stage:{actors:[]},...$("home",.5)}),...a.talks.map(l=>A(l.id,l.x,l.y,l.title,l.lines,l.face,{background:H(l.scene),bgm:$(l.music,.5)})),B(a.mark.id,a.mark.x,a.mark.y,a.mark.title,a.mark.variable,1),o(a.level.id,a.level.x,a.level.y,a.level.title,a.level.doc,$(a.level.music,.5),{on:a.level.online,players:a.level.players}),A("move-end-a",a.move["move-end-a"].x,a.move["move-end-a"].y,"新家的夜晚",[["","一路找回來的東西，有 {{home_count}} 樣擺進了新家。窗外的大草原很安靜。"],[u,"好——明天開始，種菜、泡茶、曬太陽。"],["","撿回來的 {{shards}} 包餅乾，明天就拿去分給新鄰居。"],["","——《Mana 的搬家日》完——"]],"happy",{background:H("home-night"),bgm:$("home",.5),manaAt:Se}),A("move-end-b",a.move["move-end-b"].x,a.move["move-end-b"].y,"新家的夜晚",[["","一路找回來的東西，有 {{home_count}} 樣擺進了新家。屋子的角落，傳來很小的打呼聲。"],[u,"晚安，室友。明天一起曬太陽。"],["","撿回來的 {{shards}} 包餅乾，第一包先分給室友。"],["","——《Mana 的搬家日》完——"]],"shy",{background:H("home-night"),bgm:$("home",.5),manaAt:Se})],_=[h("move-intro","move-pack"),h("move-pack","move-gust"),h("move-gust","lumi-forest"),h("lumi-forest","owl-1",j("owl"),b),h("owl-1","owl-choice"),h("owl-choice","owl-a","choice-0","捨不得"),h("owl-choice","owl-b","choice-1","超期待"),h("lumi-forest","lumi-cave",j("exit"),"走進舊隧道"),h("lumi-cave","deer-1",j("deer"),k),h("deer-1","deer-choice"),h("deer-choice","deer-set-a","choice-0","請牠出去"),h("deer-choice","deer-set-b","choice-1","太寂寞了"),h("deer-set-a","deer-a"),h("deer-set-b","deer-b"),h("lumi-cave","lumi-heart",j("exit"),"前往新家"),h("lumi-heart","fin-1",j("blight"),S),h("fin-1","fin-choice"),h("fin-choice","fin-set-a","choice-0","請牠搬出去"),h("fin-choice","fin-set-b","choice-1","當室友"),h("fin-set-a","fin-a"),h("fin-set-b","fin-b"),h("lumi-heart","move-home",j("heart"),"新家"),h("lumi-heart","move-home",j("heart-cat"),"新家（抱起奶油）"),{...h(a.revisit[0],a.revisit[1],void 0,a.revisit[2]),data:{label:a.revisit[2],condition:{kind:"variable",variable:a.revisit[3],op:"eq",value:1}}},...a.edges.map(([l,f,M,w])=>h(l,f,M,w)),{...h(a.endingsFrom,"move-end-b",void 0,"有室友"),data:{label:"有室友",condition:{kind:"variable",variable:"ending",op:"eq",value:2}}},{...h(a.endingsFrom,"move-end-a",void 0,"一個人"),id:`e-${a.endingsFrom}-out-move-end-a`}],s=l=>ce.find(f=>f.id===l)?.name||l;return{schemaVersion:1,id:"project-side-scroll-mana",name:Z.name,description:Z.blurb,locale:"zh-Hant",languages:[{code:"zh-Hant",label:"繁體中文"}],createdAt:i,updatedAt:i,startNodeId:"move-intro",nodes:E,edges:_,media:[],characters:[n,...c],variables:[{id:"var-shards",name:"shards",label:"撿回來的餅乾",type:"number",defaultValue:0},{id:"var-found",name:Y,label:"找回了幾樣東西",type:"number",defaultValue:0},{id:"var-mercy",name:"mercy",label:"對灰塵團大王的看法（1＝體諒）",type:"number",defaultValue:0},{id:"var-ending",name:"ending",label:"結局（1＝送走、2＝室友）",type:"number",defaultValue:0},{id:"var-packed",name:"packed",label:"背包整理好了",type:"number",defaultValue:0},{id:"var-home-done",name:"home_done",label:"小屋佈置好了",type:"number",defaultValue:0},{id:"var-home-count",name:"home_count",label:"小屋裡擺了幾件",type:"number",defaultValue:0},a.variable,a.visitedVariable,...J.map(l=>({id:`var-got-${l}`,name:`${R}${l}`,label:`找到了：${s(l)}`,type:"number",defaultValue:0})),{id:"var-ss-bag",name:"ss_bag",label:"橫向捲軸：背包裡的傢俱",type:"string",defaultValue:""},{id:"var-ss-bag-count",name:"ss_bag_count",label:"橫向捲軸：背包裡有幾件",type:"number",defaultValue:0},{id:"var-ss-gear",name:Ue,label:"橫向捲軸：身上的裝備",type:"string",defaultValue:""},{id:"var-ss-abilities",name:Ye,label:"橫向捲軸：學會的能力",type:"string",defaultValue:""}],settings:{resolution:{width:1920,height:1080},textSpeed:32,returnToTitleOnEnd:!0,plugins:{[Qe]:{...t,settings:a.settings}}}}}const Dt=Object.freeze(Object.defineProperty({__proto__:null,SIDE_SCROLL_SAMPLE:Z,SS_MANA_EMOTION:He,SS_SAMPLE_FOUND:Y,SS_SAMPLE_GOT:R,SS_SAMPLE_PILLOW_PRICE:pe,SS_SAMPLE_THINGS:J,SS_SAMPLE_VOICES:N,sideScrollSampleProject:bt,ssManaMoving:U,ssSampleCave:De,ssSampleForest:Le,ssSampleHeart:Ne,ssSampleMusic:ge,ssSamplePortrait:ee,ssSampleVoicePath:Ve},Symbol.toStringTag,{value:"Module"}));function xt({zh:e,onOpened:t,onTry:i,reloadParams:o}){const[a,r]=xe.useState(""),[n,p]=xe.useState(!1),y=Z,g=e?y.name:y.nameEn,c=async(s,l)=>{if(!a){r(s),p(!1);try{await l()}catch(f){if(et(f,o))return;console.error("[side-scroll] sample failed",f),p(!0)}finally{r("")}}},E=()=>c("remix",async()=>{const{createSideScrollSampleProject:s}=await be(async()=>{const{createSideScrollSampleProject:f}=await import("./createSideScrollSample-UWvVyaqS.js");return{createSideScrollSampleProject:f}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43])),l=await s();tt("success"),t?.(),history.pushState({},"",`/studio?project=${encodeURIComponent(l)}`),window.dispatchEvent(new PopStateEvent("popstate"))}),_=()=>c("try",async()=>{const{sideScrollSampleTemplate:s}=await be(async()=>{const{sideScrollSampleTemplate:l}=await import("./createSideScrollSample-UWvVyaqS.js");return{sideScrollSampleTemplate:l}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43]));i?.(await s())});return x.jsx("ul",{className:"l3d-sample-grid ss-sample-grid","aria-label":L(e,"範例遊戲","Sample games"),children:x.jsxs("li",{className:"l3d-sample-card","data-ss-sample-card":y.id,children:[x.jsxs("button",{type:"button",className:"l3d-sample-cover",disabled:!!a,"aria-label":i?L(e,"試玩《{0}》","Play {0}",g):L(e,"Remix《{0}》","Remix {0}",g),onClick:()=>{i?_():E()},children:[x.jsx("img",{src:y.cover,alt:"",loading:"lazy",decoding:"async"}),x.jsx("em",{children:L(e,"橫向捲軸","Side-scroller")}),i&&x.jsx("i",{className:"l3d-sample-play","aria-hidden":"true",children:x.jsx(we,{})})]}),x.jsxs("span",{className:"l3d-sample-text",children:[x.jsx("b",{children:g}),x.jsx("small",{children:n?L(e,"範例遊戲讀取失敗，請稍後再試","The sample could not load. Try again later."):e?y.blurb:y.blurbEn})]}),x.jsxs("span",{className:"l3d-sample-actions",children:[i&&x.jsxs("button",{type:"button",className:"l3d-sample-try","data-ss-sample-try":!0,disabled:!!a,"aria-busy":a==="try",onClick:()=>{_()},children:[a==="try"?x.jsx(ke,{className:"spin"}):x.jsx(we,{}),L(e,"試玩","Play")]}),x.jsxs("button",{type:"button",className:"l3d-sample-go","data-ss-sample":!0,disabled:!!a,"aria-busy":a==="remix",onClick:()=>{E()},children:[a==="remix"?x.jsx(ke,{className:"spin"}):x.jsx(at,{}),a==="remix"?L(e,"建立中…","Making…"):L(e,"Remix 這款","Remix this")]})]})]})})}const Nt=Object.freeze(Object.defineProperty({__proto__:null,default:xt},Symbol.toStringTag,{value:"Module"}));export{Nt as S,Dt as s};
