import{E as ie,p as V,w as ae}from"./akarionMedia-C0cWCU8g.js";import{b as ne,T as K,t as M,c as P,d as _}from"./tidyArt-BIMDicJ2.js";import{M as oe,U as re,j as se,l as F,W as q,X as N,B as le,h as de}from"./sideScroll-BdYKJXaP.js";import{S as ce,d as C}from"./sideScrollCard-pRNVLw6_.js";import"./preload-helper-BXl3LOEh.js";const pe=String.raw`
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
`,ue=String.raw`(function(){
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
 app.querySelector('[data-tidy="reset"]').disabled=!placed.length&&!hold;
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
function reset(){placed=[];released=1;hold=null;drag=null;moves=0;hint=null;finished=false;tidied=false;clearTimeout(doneTimer);cursor={zone:'tray',c:0,x:0,y:0,t:0};shown={};sound('pop');paint()}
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
 layout();build();paint();
 var again=0;window.addEventListener('resize',function(){clearTimeout(again);again=setTimeout(function(){layout();build();els.done.hidden=true;paint()},60)})}
window.addEventListener('message',function(e){var d=e.data;if(d&&d.type==='larch:init')start(d.locale)});
// (For the checks only: a page never carries a hook, functions do not survive being written into it.)
if(typeof D.hook==='function')D.hook({load:function(g){game=g;placed=[];released=g.items.length},lay:function(list){placed=list},fit:fit,snap:snap,solve:solve,left:leftCount,required:requiredCount});
post({type:'larch:ready'});
// (Nobody answered: a preview pane that only shows the page, or the file opened on its own. It plays all the same.)
setTimeout(function(){if(!booted)start(D.locale)},D.alone?300:1500);
})();`,me=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),fe=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function he(e){const t=new Set;for(const a of e){for(const n of a.items)n.image&&t.add(n.image);for(const n of a.containers)t.add((_.find(r=>r.id===n.look)||_[1]).art);(a.room==="day"||a.room==="night")&&t.add(`room-${a.room}`),a.from==="box"&&(t.add("box-open"),t.add("box-closed"))}const i={};for(const a of t){const n=M(a);n&&n!==a&&(i[a]=n)}return i}function ge(e,t=e,i={}){const a=[P(e),P(t)],n={zh:a[0],en:a[1],art:he(a),alone:!!i.alone,locale:"zh-Hant",looks:Object.fromEntries(_.map(r=>[r.id,[r.name,r.nameEn,r.art]]))};return`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${fe(i.title||"收納小遊戲")}</title><style>${pe}</style></head><body><div id="app" class="tidy"></div><script>window.DATA=${me(n)};<\/script><script>${ue}<\/script></body></html>`}function ye(e,t,i,a,n){const r=K.find(l=>l.id===e),s=t.containers.map(l=>`${l.name}（${l.cols}×${l.rows} 格${l.accepts.length?`，只收：${l.accepts.join("、")}`:""}）`).join("、"),u=t.containers.map(l=>`${l.name} (${l.cols}×${l.rows} cells${l.accepts.length?`, takes only: ${l.accepts.join(", ")}`:""})`).join("; "),b=t.items.map(l=>`${l.name} ${l.w}×${l.h}${l.required?"":i?"（可以不收）":" (optional)"}`).join(i?"、":", ");return i?`收納小遊戲「${r.name}」：${r.note}。像《Unpacking》那樣的 2D 整理玩法，平塗繪本風。
收納處：${s}。
東西：${b}。
玩法：把東西拖進格子（有落點預覽、會吸附到格線），或點一下東西再點格子；${t.rotate?"東西可以轉 90 度（按鈕、R、右鍵或點一下已放好的東西）；":"東西不能轉向；"}${t.from==="box"?"東西從紙箱一樣一樣拿出來；":"東西一開始全部攤在下面；"}放錯地方會彈回去並說明原因；有提示與重來。方向鍵＋Enter 也能玩。
每一樣一定要收的東西都放好就完成${a?`，把變數 ${a} 設成 1（開始時設回 0）`:""}${n?`、${n} 設成移動次數`:""}，玩家按「繼續」後送出 larch:complete。`:`A tidy-up game, “${r.nameEn}”: ${r.noteEn}. 2D tidying in the manner of Unpacking, flat storybook art.
Containers: ${u}.
Things: ${b}.
How it plays: drag a thing onto the cells (a ghost shows where it lands and it snaps to the grid), or tap a thing and then a cell; ${t.rotate?"things turn a quarter turn (button, R, right-click, or tap a placed thing); ":"things cannot be turned; "}${t.from==="box"?"things come out of a moving box one at a time; ":"everything lies out at the bottom from the start; "}a wrong place sends the thing back and says why; there is a hint and a start-over. Arrow keys and Enter work too.
It is done when every thing that must be put away is${a?`; it then sets the variable ${a} to 1 (0 at the start)`:""}${n?` and ${n} to the number of moves`:""}, and sends larch:complete when the player presses Continue.`}function be(e,t=!0,i={}){const a=(i.doneVar||"").trim(),n=(i.movesVar||"").trim(),r=[!0,!1].map(f=>({...ne(e,f),doneVar:a,movesVar:n})),s=K.find(f=>f.id===e),u=t?s.name:s.nameEn,b=t?r[0]:r[1],l=b.items.filter(f=>f.image).map(f=>({id:`tidy-${f.image}`,name:f.name,url:M(f.image),kind:"image"}));return{type:"miniGame",title:u,text:"",miniGamePrompt:ye(e,b,t,a,n),miniGameHtml:ge(r[0],r[1],{title:u}),miniGameRuntime:"mcp",miniGamePresentation:"fullscreen",miniGameFrame:{showTitle:!1},miniGameAutoContinue:!0,miniGameSkippable:!0,miniGameAssets:l,miniGameReadVars:[],miniGameWriteVars:[a,n].filter(Boolean)}}const J=e=>ie[e]||e,S=e=>J(`/packs/larch-side-scroller/v1/portrait/mana-${e}.webp`),I=e=>J(`/packs/larch-side-scroller/v1/bg/${e}.webp`),Q=[{id:"table",name:"小桌子",nameEn:"Little table",art:"table",size:.16},{id:"shelf",name:"書櫃",nameEn:"Bookshelf",art:"shelf",size:.18},{id:"lamp",name:"立燈",nameEn:"Floor lamp",art:"lamp",size:.1},{id:"armchair",name:"沙發椅",nameEn:"Armchair",art:"armchair",size:.19},{id:"rug",name:"魔毯",nameEn:"Magic rug",art:"rug",size:.24},{id:"plant",name:"盆栽",nameEn:"Potted plant",art:"plant",size:.12},{id:"teapot",name:"茶壺",nameEn:"Teapot",art:"teapot",size:.09},{id:"box",name:"紙箱",nameEn:"Moving box",art:"box-closed",size:.12},{id:"clock",name:"掛鐘",nameEn:"Clock",art:"clock",size:.09,wall:!0},{id:"photo",name:"相框",nameEn:"Photo",art:"photo",size:.1,wall:!0},{id:"lights",name:"串燈",nameEn:"String lights",art:"lights",size:.3,wall:!0},{id:"bear",name:"小熊",nameEn:"Teddy bear",art:"bear",size:.1},{id:"books",name:"一疊書",nameEn:"Books",art:"books",size:.1},{id:"guitar",name:"吉他",nameEn:"Guitar",art:"guitar",size:.1},{id:"record",name:"唱盤",nameEn:"Record player",art:"record",size:.13},{id:"mug",name:"馬克杯",nameEn:"Mug",art:"mug",size:.06},{id:"cat",name:"貓",nameEn:"Cat",art:"cat",size:.1}],xe=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob: https: http:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; media-src data: blob:;">
<style>
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:#f7ead2;font-family:system-ui,"PingFang TC","Noto Sans TC",sans-serif;color:#3b2a1c;-webkit-user-select:none;user-select:none;touch-action:none}
#room{position:absolute;inset:0 0 var(--tray) 0;overflow:hidden;background:#f3e3c6 center/cover no-repeat}
#night{position:absolute;inset:0;background:center/cover no-repeat;opacity:0;transition:opacity 1.6s ease;pointer-events:none}
#glow{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 55%,rgba(255,206,120,.34),rgba(255,206,120,0) 70%);opacity:0;transition:opacity 1.6s ease;pointer-events:none;mix-blend-mode:screen}
body.done #night,body.done #glow{opacity:1}
.piece{position:absolute;left:0;top:0;transform-origin:50% 100%;cursor:grab;filter:drop-shadow(0 6px 5px rgba(60,36,12,.22));will-change:transform}
.piece img{display:block;width:100%;height:auto;pointer-events:none;-webkit-user-drag:none}
.piece.sel{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 6px rgba(255,255,255,.95)) drop-shadow(0 6px 5px rgba(60,36,12,.22))}
.piece.pop{animation:pop .32s cubic-bezier(.34,1.56,.64,1)}
@keyframes pop{0%{scale:.86}100%{scale:1}}
#mana{position:absolute;left:3%;bottom:2%;height:min(46%,62vw);z-index:8000;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(60,36,12,.2));transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
body.done #mana{transform:translateY(-3%) scale(1.04)}
#top{position:absolute;z-index:9100;left:0;right:64px;top:0;display:flex;gap:8px;align-items:center;padding:10px 12px;pointer-events:none}
#top>*{pointer-events:auto}
.chip{background:rgba(255,250,240,.94);border:1.5px solid #8a6a4a;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;color:#3b2a1c}
button{font:inherit;font-weight:700;color:#3b2a1c;background:#fffaf0;border:1.5px solid #8a6a4a;border-radius:999px;padding:8px 16px;min-height:40px;cursor:pointer}
button:disabled{opacity:.55;cursor:default}button:focus-visible{outline:3px solid #2f6fd8;outline-offset:2px}
#finish{background:#3b2a1c;color:#fffaf0;border-color:#3b2a1c}
#tools{position:absolute;display:none;gap:6px;transform:translate(-50%,8px);z-index:9000}
#tools.on{display:flex}
#tray{position:absolute;left:0;right:0;bottom:0;height:var(--tray);background:#fff7e8;border-top:2px solid #d9bf96;display:flex;gap:10px;align-items:center;padding:8px 12px;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}
#tray .slot{flex:none;width:calc(var(--tray) - 26px);height:calc(var(--tray) - 26px);display:grid;place-items:center;background:#fffdf7;border:1.5px solid #d9bf96;border-radius:14px;cursor:grab;position:relative}
#tray .slot img{max-width:82%;max-height:82%;pointer-events:none;-webkit-user-drag:none}
#tray .slot.used{opacity:.3}
#tray .hint{flex:none;color:#6b5238;font-size:13px;font-weight:600;padding:0 8px;max-width:40ch}
#end{position:absolute;z-index:9500;left:50%;top:18%;transform:translate(-50%,-12px);opacity:0;transition:opacity .8s ease .9s,transform .8s ease .9s;background:rgba(255,250,240,.96);border:1.5px solid #8a6a4a;border-radius:18px;padding:16px 22px;text-align:center;pointer-events:none;max-width:min(88vw,460px)}
body.done #end{opacity:1;transform:translate(-50%,0);pointer-events:auto}
#end b{display:block;font-size:19px;margin-bottom:6px}#end p{margin:0 0 12px;font-size:14px;color:#5a4330}
body.done #top,body.done #tools{display:none}body.done #tray{display:none}body.done #room{bottom:0}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
:root{--tray:118px}@media (max-height:520px){:root{--tray:84px}}
</style></head><body>
<div id="room"><div id="night"></div><img id="mana" alt=""><div id="glow"></div></div>
<div id="top"><span class="chip" id="count"></span><button id="finish" disabled></button></div>
<div id="tools"><button id="flip"></button><button id="back"></button></div>
<div id="tray"></div>
<div id="end"><b id="endTitle"></b><p id="endText"></p><button id="go"></button></div>
<script>
var DATA=__DATA__;
var T={zh:{count:function(a,b){return '擺了 '+a+' / '+b+' 件'},finish:'佈置好了',flip:'翻面',back:'收回去',hint:'把傢俱拖進房間，想放哪就放哪。點一下擺好的傢俱可以翻面或收回去。',empty:'背包是空的：先擺這幾件吧。',endTitle:'新家的第一晚',endText:'燈亮了，茶也泡好了。大草原上，多了一間小魔女的家。',go:'繼續'},
en:{count:function(a,b){return a+' of '+b+' placed'},finish:'All done',flip:'Flip',back:'Put back',hint:'Drag the furniture into the room, wherever you like. Tap a placed piece to flip it or put it back.',empty:'The bag is empty: here are a few things to start with.',endTitle:'The first night at home',endText:'The lamp is lit and the tea is warm. Out on the prairie there is now a little witch\\u2019s house.',go:'Continue'}};
var L=T.zh,zh=true,room=document.getElementById('room'),tray=document.getElementById('tray'),tools=document.getElementById('tools'),pieces=[],placed=[],sel=null,started=false,top=10;
function post(m){try{parent.postMessage(m,'*')}catch(e){}}
function beep(f,d){try{var A=beep.c||(beep.c=new (window.AudioContext||window.webkitAudioContext)());var o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,A.currentTime);g.gain.exponentialRampToValueAtTime(.08*(beep.v==null?1:beep.v),A.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+d);o.connect(g).connect(A.destination);o.start();o.stop(A.currentTime+d+.02)}catch(e){}}
function refresh(){document.getElementById('count').textContent=L.count(placed.length,pieces.length);var f=document.getElementById('finish');f.textContent=L.finish;f.disabled=!placed.length;
 Array.prototype.forEach.call(tray.querySelectorAll('.slot'),function(s){s.classList.toggle('used',placed.some(function(p){return p.id===s.dataset.id}))})}
function layout(p){var w=room.clientWidth,h=room.clientHeight,pw=p.def.size*w*(p.def.wall?1:(.82+.36*(p.y/h)));p.el.style.width=pw+'px';p.el.style.transform='translate('+(p.x-pw/2)+'px,'+(p.y)+'px) translateY(-100%) scaleX('+(p.flip?-1:1)+')';p.el.style.zIndex=String(p.def.wall?5:10+Math.round(p.y))}
function clampInto(p){var w=room.clientWidth,h=room.clientHeight;p.x=Math.max(w*.04,Math.min(w*.96,p.x));p.y=p.def.wall?Math.max(h*.16,Math.min(h*.62,p.y)):Math.max(h*.7,Math.min(h*.985,p.y))}
function select(p){sel=p;pieces.forEach(function(q){if(q.el)q.el.classList.toggle('sel',q===p)});if(!p){tools.classList.remove('on');return}
 tools.classList.add('on');tools.style.left=p.x+'px';tools.style.top=Math.min(room.clientHeight-48,p.y)+'px'}
function place(p,x,y){if(!p.el){p.el=document.createElement('div');p.el.className='piece';var i=document.createElement('img');i.src=p.def.url;i.alt=zh?p.def.name:p.def.nameEn;p.el.appendChild(i);room.insertBefore(p.el,document.getElementById('glow'));drag(p.el,p)}
 p.x=x;p.y=y;clampInto(p);layout(p);if(placed.indexOf(p)<0){placed.push(p);p.el.classList.remove('pop');void p.el.offsetWidth;p.el.classList.add('pop');beep(660,.12)}refresh()}
function unplace(p){var i=placed.indexOf(p);if(i>=0)placed.splice(i,1);if(p.el){p.el.remove();p.el=null}select(null);refresh();beep(330,.1)}
function drag(el,p){el.addEventListener('pointerdown',function(e){if(document.body.classList.contains('done'))return;e.preventDefault();el.setPointerCapture(e.pointerId);var r=room.getBoundingClientRect(),moved=false,ox=e.clientX-r.left-p.x,oy=e.clientY-r.top-p.y;select(null);
  function mv(ev){moved=true;p.x=ev.clientX-r.left-ox;p.y=ev.clientY-r.top-oy;clampInto(p);layout(p)}
  function up(){el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);if(!moved)select(p);else beep(520,.08)}
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})}
function build(ids){tray.innerHTML='';pieces=[];placed=[];
 ids.forEach(function(id,n){var def=DATA.pieces.filter(function(d){return d.id===id})[0];if(!def)return;var p={id:id+'#'+n,def:def,x:0,y:0,flip:false,el:null};pieces.push(p);
  var s=document.createElement('div');s.className='slot';s.dataset.id=p.id;s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label',zh?def.name:def.nameEn);var i=document.createElement('img');i.src=def.url;i.alt='';s.appendChild(i);tray.appendChild(s);
  function drop(cx,cy){var r=room.getBoundingClientRect();if(placed.indexOf(p)>=0)return;place(p,cx==null?r.width*(.2+.6*Math.random()):cx-r.left,cy==null||cy>r.bottom?r.height*(def.wall?.4:.86):cy-r.top)}
  s.addEventListener('pointerdown',function(e){if(placed.indexOf(p)>=0)return;var sx=e.clientX,sy=e.clientY,went=false;
   function mv(ev){if(went||Math.hypot(ev.clientX-sx,ev.clientY-sy)<10||ev.clientY>room.getBoundingClientRect().bottom)return;went=true;drop(ev.clientX,ev.clientY);fin();var r=room.getBoundingClientRect();
    function follow(e2){p.x=e2.clientX-r.left;p.y=e2.clientY-r.top+ (p.el?p.el.offsetHeight*.4:0);clampInto(p);layout(p)}
    function end(){window.removeEventListener('pointermove',follow);window.removeEventListener('pointerup',end)}
    window.addEventListener('pointermove',follow);window.addEventListener('pointerup',end)}
   function fin(){window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',tap)}
   function tap(){fin();if(!went)drop(null,null)}
   window.addEventListener('pointermove',mv);window.addEventListener('pointerup',tap)});
  s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();drop(null,null)}})});
 var h=document.createElement('span');h.className='hint';h.textContent=L.hint;tray.appendChild(h);refresh()}
function start(locale,vars){if(started)return;started=true;zh=!/^en/i.test(locale||'zh');L=zh?T.zh:T.en;
 room.style.backgroundImage='url("'+DATA.day+'")';document.getElementById('night').style.backgroundImage='url("'+DATA.night+'")';document.getElementById('mana').src=DATA.mana;
 var raw=String((vars&&vars[DATA.bagVar])||'').split(',').map(function(s){return s.trim()}).filter(Boolean);
 var ids=raw.filter(function(id){return DATA.pieces.some(function(d){return d.id===id})});
 if(!ids.length)ids=DATA.fallback.slice();ids=ids.concat(DATA.always);
 document.getElementById('flip').textContent=L.flip;document.getElementById('back').textContent=L.back;document.getElementById('endTitle').textContent=L.endTitle;document.getElementById('endText').textContent=L.endText;document.getElementById('go').textContent=L.go;
 build(ids);if(DATA.doneVar)post({type:'larch:set',name:DATA.doneVar,value:0})}
document.getElementById('flip').onclick=function(){if(sel){sel.flip=!sel.flip;layout(sel);beep(600,.06)}};
document.getElementById('back').onclick=function(){if(sel)unplace(sel)};
room.addEventListener('pointerdown',function(e){if(e.target===room||e.target.id==='night')select(null)});
document.getElementById('finish').onclick=function(){if(!placed.length)return;select(null);document.body.classList.add('done');document.getElementById('mana').src=DATA.manaHappy;[523,659,784,1047].forEach(function(f,i){setTimeout(function(){beep(f,.3)},i*130)});
 if(DATA.doneVar)post({type:'larch:set',name:DATA.doneVar,value:1});if(DATA.countVar)post({type:'larch:set',name:DATA.countVar,value:placed.length})};
document.getElementById('go').onclick=function(){post({type:'larch:complete',score:placed.length,result:'win'})};
window.addEventListener('resize',function(){placed.forEach(function(p){clampInto(p);layout(p)});select(null)});
window.addEventListener('message',function(e){var d=e.data;if(!d)return;if(d.type==='larch:init')start(d.locale,d.variables);else if(d.type==='larch:volume')beep.v=Math.max(0,Math.min(1,Number(d.soundVolume)))});
setTimeout(function(){start(navigator.language,{})},1500);
post({type:'larch:ready'});
<\/script></body></html>`;function ve(e){const t={bagVar:e.bagVar,doneVar:e.doneVar||"",countVar:e.countVar||"",day:M("room-day"),night:M("room-night"),mana:S("normal"),manaHappy:S("happy"),pieces:Q.map(i=>({id:i.id,name:i.name,nameEn:i.nameEn,url:M(i.art),size:i.size,wall:!!i.wall})),fallback:["table","lamp","plant"],always:["photo","lights","cat"]};return xe.replace("__DATA__",JSON.stringify(t).replace(/</g,"\\u003c"))}function we(e=!0,t={}){const i=t.bagVar||"ss_bag",a=(t.doneVar||"").trim(),n=(t.countVar||"").trim(),r=Q.map(s=>({id:`home-${s.id}`,name:e?s.name:s.nameEn,url:M(s.art),kind:"image"}));return{type:"miniGame",title:e?"佈置小屋":"Make it home",text:"",miniGamePrompt:e?`佈置小屋：把背包裡帶回家的傢俱（故事變數 ${i}，逗號分隔的傢俱代號）自由擺進房間。從下面的托盤把傢俱拖進房間，地上的傢俱越靠前越大，掛的東西只能掛牆上；點一下擺好的傢俱可以翻面或收回去。按「佈置好了」房間轉成夜晚、燈亮起來，Mana 開心地站在旁邊，再按繼續。${a?`完成時把 ${a} 設成 1。`:""}${n?`擺了幾件寫進 ${n}。`:""}平塗繪本風，滑鼠與觸控都能玩。`:`Make it home: place the furniture carried home in the bag (story variable ${i}, a comma list of furniture ids) anywhere in the room. Drag pieces from the tray; things on the floor get bigger towards the front, things that hang stay on the wall; tap a placed piece to flip it or put it back. “All done” turns the room to evening with the lights on and a happy Mana, then Continue.${a?` Sets ${a} to 1 when done.`:""}${n?` Writes how many were placed to ${n}.`:""} Flat storybook art, mouse and touch.`,miniGameHtml:ve({bagVar:i,doneVar:a,countVar:n}),miniGameRuntime:"mcp",miniGamePresentation:"fullscreen",miniGameFrame:{showTitle:!1},miniGameAutoContinue:!0,miniGameSkippable:!0,miniGameAssets:r,miniGameReadVars:[i],miniGameWriteVars:[a,n].filter(Boolean)}}class R{constructor(t,i){this.w=t,this.h=i,this.rows=Array.from({length:i},()=>Array.from({length:t},()=>"."))}w;h;rows;objects=[];counts=new Map;fill(t,i,a,n,r="#"){for(let s=i;s<i+n;s++)for(let u=t;u<t+a;u++)s>=0&&s<this.h&&u>=0&&u<this.w&&(this.rows[s][u]=r);return this}ground(t,i,a){return this.fill(t,a,i-t+1,this.h-a)}put(t,i,a,n={}){const r=(this.counts.get(t)||0)+1;this.counts.set(t,r);const u={...le(t,i,0,{id:`${t}${r}`}),...n};return u.y=a-u.h,this.objects.push(u),u}say(t,i){return{do:"say",who:t,text:i}}level(t,i){const a=F[t];return de({w:this.w,h:this.h,rows:this.rows.map(n=>n.join("")),theme:t,light:{...a.light},air:a.air,view:12,style:"storybook",art:{"obj.shard":M("box-closed")},hero:{look:"mana",image:"",frames:1,rows:1,row:-1,hp:4,abilities:["attack","tele"],gear:{...N,hand:"wand"},hair:{...q},fur:!1,bag:6},shardVar:"shards",music:"",objects:this.objects,...i})}}const o=(e,t)=>({do:"say",who:e,text:t}),m="咕咕婆婆",g="霧角",y="灰塵團大王",d="Mana";function ke(){const e=new R(132,22);e.ground(0,21,17).ground(22,30,15),e.ground(31,33,21).fill(31,20,3,1,"^"),e.ground(34,46,15),e.ground(47,49,21).fill(47,20,3,1,"^"),e.ground(50,58,17).ground(59,70,12),e.ground(71,75,21).fill(71,20,5,1,"^"),e.ground(76,82,12).ground(83,90,15).ground(91,92,17),e.ground(93,97,20).fill(93,17,5,3,"~"),e.ground(98,99,17).ground(100,110,15).ground(111,131,17),e.fill(84,11,1,1,"b").fill(85,11,2,1,"?").fill(87,11,1,1,"b"),e.fill(64,9,3,1,"=").fill(104,12,3,1,"="),e.put("start",3,17,{id:"start"}),e.put("trigger",2,17,{id:"intro",w:4,h:4,name:"序幕",actions:[o("","載行李的掃帚在半空中打了個大噴嚏，傢俱和紙箱沿著小路掉了一地。"),o(d,"啊——我的箱子！"),o(d,"沒關係，新家就在大草原的另一頭。一路撿過去就好。"),o(d,"還好學院教過念力：靠近傢俱按【E】讓它飄起來，再按一次放下；按【Q】收進背包。"),o("","背包只有六格，書櫃、沙發椅這種大件的要佔兩格。帶哪些、留哪些，一路上都得自己拿主意。")]}),e.put("furniture",6.5,17,{id:"f-table",look:"table"}),e.put("furniture",14,17,{id:"f-plant",look:"plant"}),e.put("furniture",19.5,17,{id:"f-lamp",look:"lamp"}),e.put("npc",10,17,{id:"owl",name:m,look:"owl",actions:[{do:"card"}]}),e.put("sign",17,17,{actions:[o("",`【空白鍵】跳躍，按久一點跳得更高。按【C】揮魔法棒，魔法彈會一直往前飛。
路上的紙箱都是 Mana 的行李，看到就撿起來。`)]});for(const t of[24,26,28])e.put("shard",t,15);e.put("shard",32,12),e.put("sign",36,15,{actions:[o("","灰塵蟲最愛鑽進紙箱。從牠的頭頂踩下去，牠就會散掉。")]}),e.put("enemy",41,15,{type:"crawler"}),e.put("shard",48,12),e.put("checkpoint",51,17),e.put("sign",52.5,17,{actions:[o("",`前面的牆太高了。把盆栽放在牆腳，它會長出藤蔓讓妳爬；小桌子也能墊腳。
每一件傢俱都有自己的用處。`)]}),e.put("heart",54,17),e.put("ability",56,17,{name:"掃帚的風",ability:"double",actions:[o(m,`是掃帚的風！在空中再按一次跳躍，風會再托妳一把。
前面那道高牆，現在跳得上去了。`)]});for(const t of[61,63])e.put("shard",t,12);for(const t of[64,65,66])e.put("shard",t,9);e.put("enemy",68,12,{type:"hopper",hp:2}),e.put("shard",73,9),e.put("enemy",79,12,{type:"crawler"}),e.put("sign",83,15,{actions:[o("","從下面往上頂，發亮的磚裡藏著一箱行李。")]}),e.put("shard",95,19),e.put("enemy",105,9,{type:"flyer"}),e.put("furniture",101.5,15,{id:"f-armchair",look:"armchair"}),e.put("sign",100,15,{actions:[o("",`一張沙發椅！坐墊彈力很好，放在地上可以把妳彈得很高。
背包滿了的話，就得留下別的。`)]});for(const t of[104,105,106])e.put("shard",t,12);e.put("checkpoint",113,17),e.put("sign",114.5,17,{actions:[o("",`踏板要有東西一直壓著，柵門才會開。
留下一件傢俱吧——有捨，才有得。`)]}),e.put("switch",116,17,{id:"roadplate",name:"踏板",plate:!0,targets:["roadgate"]}),e.put("gate",121,17,{id:"roadgate",name:"路上的柵門",w:1,h:8}),e.put("trigger",118,17,{id:"cave-mouth",w:2,h:5,name:"隧道口",actions:[o(m,"前面是舊隧道，抄近路的話半天就到新家。"),o(m,"就是黑了一點。慢慢走，婆婆在出口等妳。")]}),e.put("door",124,17,{id:"exit",name:"走進舊隧道",actions:[{do:"exit"}]}),e.put("light",13,14,{look:"orb",color:"#ffe2a8",radius:6}),e.put("light",44,12,{look:"orb",color:"#8ff4ff",radius:5}),e.put("light",88,12,{look:"crystal",color:"#8ff4ff",radius:5}),e.put("light",127,14,{look:"lantern",color:"#ffd9a0",radius:7});for(const[t,i,a,n]of[[6,17,4,7],[19,17,3,6],[27,15,4,7],[38,15,3,6],[53,17,4,8],[62,12,3,6],[78,12,4,7],[101,15,3,6],[128,17,4,8]])e.put("decor",t,i,{look:"tree",w:a,h:n,depth:-1});e.put("decor",115,17,{look:"bigtree",w:8,h:12,depth:-1,glow:!0});for(const[t,i]of[[12,17],[35,15],[60,12],[90,15],[111,17],[121,17]])e.put("decor",t,i,{look:"mushroom",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[23,15],[45,15],[69,12],[108,15]])e.put("decor",t,i,{look:"flower",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[15,17],[57,17],[99,17]])e.put("decor",t,i,{look:"bush",w:3,h:2,depth:0});return e.level("classic",{wind:{power:.42,dir:1,gusts:.7}})}function Ae(){const e=new R(124,26);e.fill(0,0,124,4);for(const t of[6,14,22,30,39,53,58,67,74,83,95,103,111,118])e.fill(t,4,2,1+t%3);e.ground(0,15,21),e.ground(16,23,25).fill(16,24,8,1,"^"),e.ground(24,51,21),e.fill(34,4,1,13),e.fill(45,4,1,15).fill(45,19,1,2,"b"),e.ground(52,59,24).fill(52,21,8,3,"~"),e.ground(60,91,21),e.fill(88,4,1,13),e.ground(92,101,25).fill(92,24,10,1,"^"),e.ground(102,123,21),e.put("start",3,21,{id:"start"}),e.put("trigger",2,21,{id:"intro",w:4,h:4,name:"進隧道",actions:[o("","隧道把早晨的陽光關在外面。"),o(d,"好黑……把立燈拿出來吧，帶著走也會亮。"),o("","（背包裡有立燈的話，按【Q】拿出來。）")]}),e.put("light",9,19,{look:"lantern",color:"#ffd9a0",radius:6}),e.put("platform",16,22,{w:3,dx:5,dy:0,speed:2.2});for(const t of[18,20,22])e.put("shard",t,18);e.put("sign",25,21,{actions:[o("","靠近拉桿按【E】。它會打開前面的石門。")]}),e.put("switch",27,21,{id:"lever",name:"拉桿",targets:["gate1"]}),e.put("enemy",30,21,{type:"crawler"}),e.put("gate",34,21,{id:"gate1",name:"石門",w:1,h:4}),e.put("ability",40,21,{name:"流星步",ability:"dash",actions:[o("",`流星步——按【Shift】像流星一樣往前衝。
有些牆看起來很硬，其實一撞就開。`)]});for(const t of[47,48,49])e.put("shard",t,21);for(const t of[54,57])e.put("shard",t,24);e.put("enemy",56,14,{type:"flyer"}),e.put("checkpoint",61,21),e.put("npc",66,21,{id:"deer",name:g,look:"deer",w:2,h:2,actions:[{do:"card"}]}),e.put("furniture",68.5,21,{id:"f-rug",look:"rug"}),e.put("sign",73,21,{actions:[o("","箱子可以推，也可以用念力搬。踏板要有東西壓著，門才會一直開著。")]}),e.put("crate",76,21),e.put("switch",81,21,{id:"plate",name:"踏板",plate:!0,targets:["gate2"]}),e.put("gate",88,21,{id:"gate2",name:"第二道石門",w:1,h:4}),e.put("enemy",85,21,{type:"hopper",hp:2});for(const t of[93,96,99])e.put("platform",t,22,{w:2,fall:!0,dx:0});for(const t of[94,97,100])e.put("shard",t,18);e.put("checkpoint",104,21),e.put("enemy",110,21,{type:"shooter",hp:2}),e.put("trigger",113,21,{id:"wind",w:2,h:5,name:"風",actions:[o("","風從出口吹進來，帶著青草和太陽的味道。"),o(d,"是大草原！新家就在前面。")]}),e.put("door",118,21,{id:"exit",name:"前往新家",actions:[{do:"exit"}]});for(const[t,i]of[[13,"#b79bff"],[31,"#8ff4ff"],[42,"#b79bff"],[63,"#8ff4ff"],[79,"#b79bff"],[106,"#8ff4ff"],[120,"#ffd9a0"]])e.put("light",t,21,{look:"crystal",color:i,radius:5.5,flicker:.08});e.put("light",56,19,{look:"orb",color:"#7fd0ff",radius:5});for(const[t,i]of[[11,2],[26,2],[37,3],[69,4],[107,3]])e.put("decor",t,21,{look:"crystal",w:i,h:2,depth:-1,glow:!0});for(const[t,i,a]of[[10,3,3],[48,2,4],[62,3,3],[90,2,3],[115,3,4]]){const n=e.put("decor",t,0,{look:"vine",w:i,h:a,depth:0,glow:!0});n.y=4}for(const[t,i]of[[24,21],[70,21],[103,21]])e.put("decor",t,i,{look:"mushroom",w:2,h:1,depth:0,glow:!0});for(const[t,i]of[[1,21],[50,21],[91,21]])e.put("decor",t,i,{look:"rock",w:3,h:2,depth:1});return e.level("cave",{hero:{look:"mana",image:"",frames:1,rows:1,row:-1,hp:4,abilities:["attack","tele","double"],gear:{...N,hand:"wand"},hair:{...q},fur:!1,bag:6},light:{...F.cave.light,hero:3.2}})}function Ee(){const e=new R(96,32);e.ground(0,95,28),e.fill(12,6,1,19),e.fill(17,11,79,21),e.fill(36,9,1,2,"b"),e.fill(52,7,4,1,"=").fill(72,7,4,1,"="),e.fill(88,0,1,5),e.fill(95,0,1,11),e.put("start",2,28,{id:"start"}),e.put("trigger",1,28,{id:"intro",w:4,h:4,name:"老屋",actions:[o("","黃昏的時候，Mana 終於站在山丘上的老屋前。"),o(d,"屋子比想像中高……閣樓在最上面。先爬上去再說。")]}),e.put("ability",6,28,{name:"貓爪靴",ability:"wall",actions:[o("",`貓爪靴——貼著牆往下滑的時候按跳躍，就能蹬牆跳開。
在兩面牆之間來回蹬，就能一路往上。`)]}),e.put("checkpoint",9,28);for(const t of[25,21,17,13])e.put("shard",14.5,t);e.put("furniture",21,11,{id:"f-shelf",look:"shelf"}),e.put("sign",23,11,{actions:[o("","上一位房客留下的書櫃。很高，站上去搆得到更高的地方，可是要佔背包兩格。")]}),e.put("furniture",38,11,{id:"f-teapot",look:"teapot"}),e.put("sign",39.5,11,{actions:[o("","茶壺還是溫的。在它旁邊歇一下，會慢慢恢復精神。")]}),e.put("enemy",27,11,{type:"crawler"}),e.put("enemy",32,11,{type:"crawler"}),e.put("checkpoint",39,11),e.put("heart",41,11),e.put("trigger",42,11,{id:"echo",w:1,h:5,name:"霧角的話",cond:{name:"mercy",op:"=",value:"1"},actions:[o("","Mana 想起自己在隧道裡說過的話——"),o(d,"「牠只是太寂寞了。」")]}),e.put("trigger",45,11,{id:"arena",w:2,h:8,name:"灰塵團大王現身",actions:[{do:"shake",power:.7},{do:"sound",sound:"rumble"},{do:"mood",ambient:.16,tint:"#7a2a6a"},{do:"camera",target:"blight",seconds:2.2},o(y,"……誰。"),o(y,"這裡是我的閣樓。我的。出去。")]}),e.put("enemy",63,6,{id:"blight",name:y,type:"boss",hp:10,w:3,h:3,actions:[{do:"shake",power:1},{do:"sound",sound:"success"},{do:"mood",ambient:.72,tint:"#ffd9a0"},{do:"wait",seconds:1.2},o("","灰塵散開了。最裡面縮著很小、很小的一團，抖個不停。"),{do:"card"},{do:"toggle",target:"heartgate",to:"on"},{do:"sound",sound:"sparkle"}]}),e.put("heart",73,7),e.put("gate",88,11,{id:"heartgate",name:"閣樓的門",w:1,h:6}),e.put("npc",85,11,{id:"watcher",name:"房東樹爺爺",look:"elder",actions:[o("房東樹爺爺","閣樓那位啊，住了好多年囉。從來沒有人上去跟牠說過話。"),o("房東樹爺爺","進去吧，箱子我都幫妳搬到門口了。")]}),e.put("trigger",89,11,{id:"end-give",w:2,h:5,name:"送走",cond:{name:"ending",op:"=",value:"1"},actions:[o("","灰塵團抱著自己的小包袱，從窗戶飄了出去。"),o(d,"……希望牠找得到新的地方住。")]}),e.put("trigger",89,11,{id:"end-share",w:2,h:5,name:"室友",cond:{name:"ending",op:"=",value:"2"},actions:[o("","灰塵團縮成一顆球，乖乖待在書櫃最上面那一層。"),o(d,"那一層歸你。可是不可以鑽進我的箱子喔。")]}),e.put("door",91,11,{id:"heart",name:"新家",actions:[o(d,"一、二、三……撿回了 {{shards}} 箱，背包裡還有 {{ss_bag_count}} 件傢俱。"),o(d,"來佈置新家吧！"),{do:"exit"}]});for(const t of[48,62,76])e.put("light",t,11,{look:"torch",color:"#ffb060",radius:7,flicker:.5});e.put("light",4,26,{look:"orb",color:"#ffb060",radius:5}),e.put("light",14,9,{look:"orb",color:"#fff3b0",radius:6}),e.put("light",92,8,{look:"orb",color:"#fff3b0",radius:8,flicker:.05});for(const[t,i]of[[24,6],[35,5],[58,7],[69,6],[82,7]])e.put("decor",t,11,{look:"ruin",w:2,h:i,depth:-1});e.put("decor",89,11,{look:"bigtree",w:7,h:10,depth:-1,glow:!0});for(const[t,i]of[[19,11],[43,11],[79,11]])e.put("decor",t,i,{look:"rock",w:3,h:2,depth:1});for(const[t,i]of[[7,28],[30,11],[86,11]])e.put("decor",t,i,{look:"flower",w:2,h:1,depth:0,glow:!0});return e.level("ruins",{hero:{look:"mana",image:"",frames:1,rows:1,row:-1,hp:5,abilities:["attack","tele","double","dash"],gear:{...N,hand:"wand"},hair:{...q},fur:!1,bag:6},view:13})}const X={name:"Mana 的搬家日",blurb:"剛從魔法學院畢業的小魔女 Mana，要搬去大草原過悠哉的田園生活。用魔法棒趕走灰塵怪，用念力搬傢俱；背包只有六格，一路上撿到什麼、留下什麼，最後都會擺進她的小屋。"},w=(e,t,i,a)=>({id:e,type:"story",position:{x:t,y:i},data:a}),T={[d]:"Chinese (Mandarin)_Crisp_Girl",[m]:"Chinese (Mandarin)_Kind-hearted_Antie",[g]:"Chinese (Mandarin)_Gentle_Senior",[y]:"Chinese (Mandarin)_Cute_Spirit"},Te=e=>`/packs/larch-side-scroller/v1/voice/${e}.mp3`,Me=e=>{const t=Te(e),i=V(t);return i&&i!==t?i:void 0},Z=e=>V(e)||e,ze=e=>Z(`/packs/larch-side-scroller/v1/music/${e}.mp3`),E=(e,t=.55)=>({bgm:ze(e),bgmVolume:t,bgmLoop:!0}),O={owl:{name:m,picture:"npc-owl-normal",scale:.84},deer:{name:g,picture:"npc-deer-normal",scale:.92},blight:{name:y,picture:"npc-blight-normal",scale:.96},"blight-small":{name:y,picture:"npc-blight-small",scale:.9},elder:{name:"房東樹爺爺",picture:"npc-elder-normal",scale:.88}},j=e=>Z(`/packs/larch-side-scroller/v1/portrait/${e}.webp`),G=(e="")=>{const t=n=>`/packs/larch-side-scroller/v1/portrait/mana${e?`-${e}`:""}.${n}`,i=V(t("mavatar")),a=V(t("webp"));return i&&i!==t("mavatar")?ae(i,a&&a!==t("webp")?a:void 0):""},ee=()=>G(),Ce={normal:"",happy:"開心",surprised:"驚訝",worried:"難過",serious:"",shy:"害羞"},U={slot:"right",offsetX:3.6,offsetY:43,scale:.34,enter:"fade"},W=(e,t)=>{const i=ee();return{id:"actor-mana",characterId:"char-mana",name:d,url:i||S(e),slot:"left",offsetX:-4,offsetY:0,scale:i?.92:.86,enter:"fade",...t}},Oe=e=>({id:`actor-${e==="blight-small"?"blight":e}`,characterId:`char-${e==="blight-small"?"blight":e}`,name:O[e].name,url:j(O[e].picture),slot:"right",offsetX:4,offsetY:0,scale:O[e].scale,enter:"fade"}),H={[d]:"actor-mana",[m]:"actor-owl",[g]:"actor-deer",[y]:"actor-blight"},x=(e,t,i,a,n,r,s={})=>{const u=!!ee(),b=n.some(([p])=>p===d),l=r||(b?"normal":void 0),f=[...l?[W(l,s.manaAt)]:[],...s.cast?[Oe(s.cast)]:[]],B=n.map(([p,k,v],A)=>{const z=`${e}-${A+1}`,L=p&&T[p]?Me(z):void 0,Y=p===d?Ce[v||l||"normal"]:"",te=p===d&&v&&!u&&l&&v!==l?{stage:{actors:f.map($=>$.id==="actor-mana"?W(v,s.manaAt):$)}}:{};return{id:z,speaker:p,text:k,...H[p]&&f.some($=>$.id===H[p])?{speakerActorId:H[p]}:{},...Y?{emotion:Y}:{},...L?{voiceUrl:L}:{},...s.pages?.[A]?{background:s.pages[A]}:{},...te}}),h=T[n.find(([p])=>T[p])?.[0]||""];return w(e,t,i,{type:"dialogue",title:a,speaker:n[0][0],text:n[0][1],dialogueLines:B,...s.background?{background:s.background}:{},...s.bgm||{},voiceMode:"ai",voiceProvider:"minimax",...h?{voiceName:h}:{},stage:{actors:f}})},c=(e,t,i,a)=>({id:`e-${e}-${i||"out"}-${t}`,source:e,target:t,animated:!0,...i?{sourceHandle:i}:{},...a?{label:a}:{}}),D=(e,t,i,a,n,r)=>w(e,t,i,{type:"setVariable",title:a,text:"",variableOps:[{id:`${e}-op`,variable:n,kind:"set",value:r}]});function Ve(e,t){const i=new Date().toISOString(),a=(h,p,k,v,A,z)=>{const L=e();return w(h,p,k,{...L,title:v,...z||{},pluginValues:{...L.pluginValues||{},level:se(A),online:!1,players:4}})},n=(h,p,k,v,A,z)=>w(h,p,k,{...be(A,!0,{doneVar:z}),title:v,stage:{actors:[]}}),r={id:"char-mana",name:d,slug:"mana",role:"剛畢業的小魔女",summary:"魔法學院的畢業生，會用魔法棒和念力。想搬去大草原，過悠哉的魔女田園生活。",personality:"開朗、有點迷糊，捨不得丟東西。",portraitUrl:S("normal"),tags:["主角","魔女"],expressions:[["normal","平常"],["happy","開心"],["surprised","驚訝"],["worried","煩惱"],["serious","認真"],["shy","害羞"]].map(([h,p])=>({id:`expr-mana-${h}`,name:p,emotion:p,imageUrl:S(h)})),voiceProvider:"minimax",voiceName:T[d]},s=G(),u=G("cast");s&&(r.portraitUrl=s,r.expressions=[{id:"expr-mana-moving",name:"動態立繪",emotion:"",imageUrl:s},...u?[{id:"expr-mana-cast",name:"舉起魔法棒",emotion:"",imageUrl:u}]:[],...r.expressions||[]]);const b=(h,p,k,v)=>({id:`char-${h}`,name:O[h].name,slug:h,role:p,summary:k,portraitUrl:j(O[h].picture),tags:["配角"],expressions:h==="blight"?[{id:"expr-blight-small",name:"縮成一小團",emotion:"害怕",imageUrl:j(O["blight-small"].picture)}]:[],...v?{voiceProvider:"minimax",voiceName:v}:{}}),l=[b("owl","送信的貓頭鷹婆婆","森林郵差，戴著小圓眼鏡、背著郵差包。看著 Mana 出發，也會把信轉到新地址。",T[m]),b("deer","隧道裡的霧鹿","住在舊隧道裡的靈鹿，角是一團發光的霧。話不多，知道閣樓的事。",T[g]),b("blight","閣樓的房客","一團在閣樓寂寞了好多年的灰塵，越滾越大。散開以後只剩茶杯那麼大的一小團。",T[y]),b("elder","房東","老屋的房東，一棵慢吞吞的老樹精。")],f=[x("move-intro",-720,120,"搬家日",[["","今天是 Mana 搬家的日子。"],["","她剛從魔法學院畢業。同學們去了王都、去了高塔，她卻早就想好了——"],[d,"我要搬去大草原，種菜、泡茶、曬太陽，過悠哉的魔女田園生活！"],[d,"魔法棒帶了，念力也沒忘。剩下的……就是把東西收一收！"],[d,"先整理背包。要帶在身上的，一樣都不能漏。"]],"happy",{background:I("dorm"),pages:{2:I("prairie-day"),3:I("dorm")},bgm:E("prairie")}),n("move-pack",-320,120,"整理背包","backpack","packed"),a("lumi-forest",80,120,"第一章・搬家的早晨",ke(),E("prairie")),x("owl-1",480,40,m,[[m,"咕咕。妳就是今天要搬來的小魔女吧？我是送信的咕咕婆婆。"],[m,"妳的掃帚剛剛從這裡飛過去，箱子和傢俱掉了一路喔。"],[m,"路上看到的東西，喜歡就用念力帶走。只是背包就那麼大，帶了這件，就得放下那件。"],[m,"往東走，穿過舊隧道，就是大草原。山丘上那棟空了很久的小屋，就是妳的新家。"],[m,"啊，對了。閣樓好像……早就有人住了。"]],"surprised",{cast:"owl"}),w("owl-choice",840,40,{type:"choice",title:"回答咕咕婆婆",text:"「第一次自己搬家，怕不怕？」",choices:["有一點捨不得舊家","超期待的！"]}),x("owl-a",1200,-60,"捨不得也沒關係",[[m,"捨不得就對了。把喜歡的東西帶著，哪裡都是家。"],[m,"去吧。信我會幫妳轉到新地址。"]],"shy",{cast:"owl"}),x("owl-b",1200,160,"很有精神",[[m,"呵，很有精神。等妳拆完箱子再說。"],[m,"去吧。信我會幫妳轉到新地址。"]],"happy",{cast:"owl"}),a("lumi-cave",80,620,"第二章・舊隧道",Ae(),E("tunnel",.5)),x("deer-1",480,540,"霧角",[[g,"隧道很黑吧。旁邊那張魔毯送妳：站上去，它就會載妳飛。方向鍵控制，跳一下就下來。"],[g,"背包滿了的話……妳得想想，哪一件可以留在這裡。"],[g,"妳要搬去草原上那棟老屋？閣樓住著「灰塵團大王」。"],[g,"牠原本只是一小團灰塵。上一位房客搬走以後，就再也沒有人上去過。"],[g,"一年、兩年……牠越滾越大，大到整個閣樓都是牠的。"]],"worried",{cast:"deer"}),w("deer-choice",840,540,{type:"choice",title:"妳怎麼想？",text:"霧角安靜地看著 Mana。",choices:["那是我的新家，得請牠出去","牠只是太寂寞了"]}),D("deer-set-a",1200,440,"記下：趕走","mercy",0),D("deer-set-b",1200,660,"記下：體諒","mercy",1),x("deer-a",1560,440,"好好說",[[g,"也是。不過在動手以前，先好好說一次吧。"]],"serious",{cast:"deer"}),x("deer-b",1560,660,"記住這句話",[[g,"……記住妳現在說的話。"],[g,"到了閣樓，妳會需要它。"]],"serious",{cast:"deer"}),a("lumi-heart",80,1120,"終章・新家的閣樓",Ee(),E("dust-king",.5)),x("fin-1",480,1040,"灰塵深處",[[y,"上一個人搬走的那天，把燈關了，門也關了。"],[y,"我等了好久。沒有人回來。所以我把這裡塞滿，塞得滿滿的，這樣就不空了。"],[y,"我只是……不想再一個人待在空房間裡。"]],"worried",{cast:"blight-small"}),w("fin-choice",840,1040,{type:"choice",title:"Mana 的決定",text:"那一小團灰塵抬頭看著她。",choices:["請牠搬出去","問牠要不要當室友"]}),D("fin-set-a",1200,940,"結局：送走","ending",1),D("fin-set-b",1200,1160,"結局：室友","ending",2),x("fin-a",1560,940,"送走",[[d,"對不起，這裡以後是我的家了。"],[y,"……嗯。"],[d,"可是我會幫你找一個有人住、不會空的地方。魔女說話算話。"]],"worried",{cast:"blight-small"}),x("fin-b",1560,1160,"室友",[[d,"一個人住的確太大了。要不要……當我的室友？"],["","灰塵團愣了很久，然後整團抖了一下，掉了一地的灰。"],[y,"……我可以，住書櫃最上面嗎。"]],"happy",{cast:"blight-small"}),w("move-home",480,1420,{...we(!0,{doneVar:"home_done",countVar:"home_count"}),title:"佈置小屋",stage:{actors:[]},...E("home",.5)}),x("move-end-a",880,1340,"新家的第一晚",[["","燈亮著，茶還溫著。窗外的大草原很安靜。"],[d,"好——明天開始，種菜、泡茶、曬太陽。"],["","——《Mana 的搬家日》完——"]],"happy",{background:I("home-night"),bgm:E("home",.5),manaAt:U}),x("move-end-b",880,1520,"新家的第一晚",[["","燈亮著，茶還溫著。屋子的角落，傳來很小的打呼聲。"],[d,"晚安，室友。明天一起曬太陽。"],["","——《Mana 的搬家日》完——"]],"shy",{background:I("home-night"),bgm:E("home",.5),manaAt:U})],B=[c("move-intro","move-pack"),c("move-pack","lumi-forest"),c("lumi-forest","owl-1",C("owl"),m),c("owl-1","owl-choice"),c("owl-choice","owl-a","choice-0","捨不得"),c("owl-choice","owl-b","choice-1","超期待"),c("lumi-forest","lumi-cave",C("exit"),"走進舊隧道"),c("lumi-cave","deer-1",C("deer"),g),c("deer-1","deer-choice"),c("deer-choice","deer-set-a","choice-0","請牠出去"),c("deer-choice","deer-set-b","choice-1","太寂寞了"),c("deer-set-a","deer-a"),c("deer-set-b","deer-b"),c("lumi-cave","lumi-heart",C("exit"),"前往新家"),c("lumi-heart","fin-1",C("blight"),y),c("fin-1","fin-choice"),c("fin-choice","fin-set-a","choice-0","請牠搬出去"),c("fin-choice","fin-set-b","choice-1","當室友"),c("fin-set-a","fin-a"),c("fin-set-b","fin-b"),c("lumi-heart","move-home",C("heart"),"新家"),{...c("move-home","move-end-b",void 0,"有室友"),data:{label:"有室友",condition:{kind:"variable",variable:"ending",op:"eq",value:2}}},{...c("move-home","move-end-a",void 0,"一個人"),id:"e-move-home-out-move-end-a"}];return{schemaVersion:1,id:"project-side-scroll-mana",name:X.name,description:X.blurb,locale:"zh-Hant",languages:[{code:"zh-Hant",label:"繁體中文"}],createdAt:i,updatedAt:i,startNodeId:"move-intro",nodes:f,edges:B,media:[],characters:[r,...l],variables:[{id:"var-shards",name:"shards",label:"撿回來的紙箱",type:"number",defaultValue:0},{id:"var-mercy",name:"mercy",label:"對灰塵團大王的看法（1＝體諒）",type:"number",defaultValue:0},{id:"var-ending",name:"ending",label:"結局（1＝送走、2＝室友）",type:"number",defaultValue:0},{id:"var-packed",name:"packed",label:"背包整理好了",type:"number",defaultValue:0},{id:"var-home-done",name:"home_done",label:"小屋佈置好了",type:"number",defaultValue:0},{id:"var-home-count",name:"home_count",label:"小屋裡擺了幾件",type:"number",defaultValue:0},{id:"var-ss-bag",name:"ss_bag",label:"橫向捲軸：背包裡的傢俱",type:"string",defaultValue:""},{id:"var-ss-bag-count",name:"ss_bag_count",label:"橫向捲軸：背包裡有幾件",type:"number",defaultValue:0},{id:"var-ss-gear",name:oe,label:"橫向捲軸：身上的裝備",type:"string",defaultValue:""},{id:"var-ss-abilities",name:re,label:"橫向捲軸：學會的能力",type:"string",defaultValue:""}],settings:{resolution:{width:1920,height:1080},textSpeed:32,returnToTitleOnEnd:!0,plugins:{[ce]:{...t}}}}}export{X as SIDE_SCROLL_SAMPLE,Ce as SS_MANA_EMOTION,T as SS_SAMPLE_VOICES,Ve as sideScrollSampleProject,G as ssManaMoving,Ae as ssSampleCave,ke as ssSampleForest,Ee as ssSampleHeart,ze as ssSampleMusic,j as ssSamplePortrait,Te as ssSampleVoicePath};
