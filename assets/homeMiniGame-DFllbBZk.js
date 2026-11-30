import{E as m}from"./akarionMedia-7I8NyiY_.js";import{t as s}from"./tidyArt--HIGV4yK.js";const c=e=>m[e]||e,p=e=>c(`/packs/larch-side-scroller/v1/portrait/mana-${e}.webp`),E=e=>c(`/packs/larch-side-scroller/v1/bg/${e}.webp`),l=[{id:"table",name:"小桌子",nameEn:"Little table",art:"table",size:.15,kind:"floor",top:.1},{id:"shelf",name:"書櫃",nameEn:"Bookshelf",art:"shelf",size:.19,kind:"floor",top:.06},{id:"lamp",name:"立燈",nameEn:"Floor lamp",art:"lamp",size:.11,kind:"floor",glow:{x:.5,y:.18,r:.3}},{id:"armchair",name:"沙發椅",nameEn:"Armchair",art:"armchair",size:.2,kind:"floor",top:.5},{id:"rug",name:"魔毯",nameEn:"Magic rug",art:"rug",size:.3,kind:"rug"},{id:"plant",name:"盆栽",nameEn:"Potted plant",art:"plant",size:.1,kind:"small"},{id:"teapot",name:"茶壺",nameEn:"Teapot",art:"teapot",size:.085,kind:"small"},{id:"box",name:"紙箱",nameEn:"Moving box",art:"box-closed",size:.12,kind:"floor",top:.08},{id:"clock",name:"掛鐘",nameEn:"Wall clock",art:"clock",size:.085,kind:"wall"},{id:"photo",name:"相框",nameEn:"Framed photo",art:"photo",size:.105,kind:"wall"},{id:"lights",name:"燈串",nameEn:"String lights",art:"lights",size:.34,kind:"wall",glow:{x:.5,y:.62,r:.26}},{id:"bear",name:"小熊",nameEn:"Teddy bear",art:"bear",size:.085,kind:"small"},{id:"books",name:"一疊書",nameEn:"Stack of books",art:"books",size:.085,kind:"small"},{id:"guitar",name:"吉他",nameEn:"Guitar",art:"guitar",size:.075,kind:"small"},{id:"record",name:"唱片機",nameEn:"Record player",art:"record",size:.105,kind:"small"},{id:"mug",name:"馬克杯",nameEn:"Mug",art:"mug",size:.05,kind:"small"},{id:"alarm",name:"鬧鐘",nameEn:"Alarm clock",art:"alarm",size:.06,kind:"small"},{id:"pillow",name:"枕頭",nameEn:"Pillow",art:"pillow",size:.09,kind:"small"},{id:"crystalball",name:"水晶球",nameEn:"Crystal ball",art:"crystalball",size:.07,kind:"small",glow:{x:.5,y:.42,r:.1,cool:!0}},{id:"cat",name:"奶油",nameEn:"Butter the cat",art:"cat",size:.095,kind:"small"}],g=["table","lamp","plant"],b=String.raw`
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:#fdf0d5;color:#3b2a1c;font-family:system-ui,-apple-system,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none;touch-action:none}
button{font:inherit}
:root{--tray:124px;--bar:54px}
@media (max-height:520px){:root{--tray:92px}}
/* The room: the picture keeps its own height (so the floor is always the same share of it) and its plain left edge is drawn out sideways behind it on wide screens. */
#stage{position:absolute;left:0;right:0;top:0;bottom:var(--tray);z-index:1}
.room,.room i{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.room i{background-repeat:no-repeat}
.room .side{background-size:500% 100%;background-position:left center}
.room .pic{background-size:auto 100%;background-position:center;-webkit-mask-image:linear-gradient(to right,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(to right,transparent,#000 7%,#000 93%,transparent)}
body.tall .room .pic{-webkit-mask-image:none;mask-image:none}
.room.night{opacity:0;transition:opacity 1.4s ease}
body.done .room.night{opacity:1}
#glows{position:absolute;inset:0;z-index:8500;pointer-events:none;opacity:0;transition:opacity 1.4s ease .3s;mix-blend-mode:screen;overflow:hidden}
body.done #glows{opacity:1}
#glows i{position:absolute;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(255,214,130,.78),rgba(255,196,110,.3) 55%,rgba(255,196,110,0))}
#glows i.cool{background:radial-gradient(closest-side,rgba(170,196,255,.8),rgba(150,176,255,.3) 55%,rgba(150,176,255,0))}
#glows i.moon{background:radial-gradient(closest-side,rgba(150,180,255,.42),rgba(150,180,255,0))}
#glows i.twinkle{animation:twinkle 2.6s ease-in-out infinite}
@keyframes twinkle{50%{opacity:.72}}
.piece{position:absolute;left:0;top:0;padding:0;border:0;background:none;transform-origin:50% 100%;cursor:grab;touch-action:none;filter:drop-shadow(0 5px 4px rgba(60,36,12,.22));transition:filter .9s ease}
.piece img{display:block;width:100%;height:auto;pointer-events:none;-webkit-user-drag:none}
.piece.wall{filter:drop-shadow(0 3px 2px rgba(60,36,12,.2))}
.piece.rug{filter:none}
.piece.sel{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 5px rgba(255,255,255,.95)) drop-shadow(0 5px 4px rgba(60,36,12,.22))}
.piece:focus-visible{outline:3px solid #2f6fd8;outline-offset:3px;border-radius:8px}
.piece.held{cursor:grabbing;z-index:9000!important;filter:drop-shadow(0 16px 12px rgba(60,36,12,.3))}
.piece.held img{transform:translateY(-6px) scale(1.06) rotate(-2deg);transform-origin:50% 100%}
.piece img{transition:transform .18s cubic-bezier(.34,1.56,.64,1)}
.piece.land img{animation:land .34s cubic-bezier(.34,1.56,.64,1)}
@keyframes land{0%{transform:scale(1.08,.9)}55%{transform:scale(.96,1.05)}100%{transform:none}}
body.done .piece{cursor:default;filter:brightness(.74) saturate(.86) drop-shadow(0 5px 4px rgba(20,14,40,.3))}
body.done .piece.lit{filter:brightness(1.06) drop-shadow(0 0 10px rgba(255,214,130,.55))}
#drop{position:absolute;z-index:8000;height:10px;border-radius:50%;background:rgba(60,36,12,.24);transform:translate(-50%,-50%);pointer-events:none;display:none}
#drop.on{display:block}
#drop.up{height:5px;border-radius:5px;background:rgba(47,111,216,.5);box-shadow:0 0 0 2px rgba(255,255,255,.75)}
/* (Her picture has wide empty margins: only the middle of it takes hold of the pointer, so what stands beside her can still be picked up.) */
.piece.mana{pointer-events:none}
/* (…and only roughly her outline — the hat, then the dress — so a picture on the wall beside her hat can still be reached.) */
.piece.mana i{position:absolute;inset:0;pointer-events:auto;cursor:grab;-webkit-clip-path:polygon(28% 2%,58% 2%,96% 26%,96% 36%,78% 41%,84% 98%,20% 98%,18% 46%,4% 38%,4% 27%);clip-path:polygon(28% 2%,58% 2%,96% 26%,96% 36%,78% 41%,84% 98%,20% 98%,18% 46%,4% 38%,4% 27%)}
.piece.mana.hop img{animation:hop .5s cubic-bezier(.34,1.56,.64,1)}
@keyframes hop{40%{transform:translateY(-7%) scale(1.03)}}
body.done .piece.mana{filter:brightness(.88) drop-shadow(0 6px 5px rgba(20,14,40,.3))}
#note{position:absolute;z-index:9080;left:50%;top:58px;transform:translateX(-50%);width:max-content;max-width:min(680px,calc(100% - 28px));margin:0;padding:9px 16px;border:1.5px solid #8a6a4a;border-radius:16px;background:rgba(255,250,240,.97);color:#3b2a1c;font-size:14.5px;font-weight:650;line-height:1.5;text-align:center;box-shadow:0 6px 18px rgba(80,52,20,.2);pointer-events:none;animation:rise .28s cubic-bezier(.34,1.56,.64,1)}
#note[hidden]{display:none}
body.tall #note,body.done #note{display:none}
#top{position:absolute;z-index:9100;left:0;right:64px;top:0;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 12px;pointer-events:none}
#top>*{pointer-events:auto}
.chip{background:rgba(255,250,240,.95);border:1.5px solid #8a6a4a;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;color:#3b2a1c;font-variant-numeric:tabular-nums}
.btn{font-weight:700;font-size:14.5px;color:#3b2a1c;background:#fffaf0;border:1.5px solid #8a6a4a;border-radius:999px;padding:8px 16px;min-height:40px;cursor:pointer;transition:transform .16s cubic-bezier(.34,1.56,.64,1),background-color .16s ease}
.btn:hover:not(:disabled){background:#fff1d6;color:#3b2a1c}
.btn:active:not(:disabled){transform:scale(.96)}
.btn:disabled{background:#f3ead9;color:#6a5843;border-color:#b9a488;cursor:default}
.btn:focus-visible,.slot:focus-visible{outline:3px solid #2f6fd8;outline-offset:2px}
.btn.main{background:#3b2a1c;color:#fffaf0;border-color:#3b2a1c}
.btn.main:hover:not(:disabled){background:#54402e;color:#fffaf0}
.btn.main:disabled{background:#e7dcc8;color:#5c4a36;border-color:#b9a488}
#ask{background:rgba(255,250,240,.97);border:1.5px solid #8a6a4a;border-radius:14px;padding:7px 12px;font-size:13.5px;font-weight:650;color:#3b2a1c;animation:rise .28s cubic-bezier(.34,1.56,.64,1)}
#ask[hidden]{display:none}
@keyframes rise{from{opacity:0;transform:translateY(-6px) scale(.96)}}
#tools{position:absolute;display:none;gap:6px;transform:translate(-50%,0);z-index:9050}
#tools.on{display:flex}
#tools .btn{min-height:36px;padding:6px 13px;font-size:13.5px;box-shadow:0 3px 0 rgba(60,36,12,.18)}
#tray{position:absolute;left:0;right:0;bottom:0;height:var(--tray);z-index:2;background:#fff7e8;color:#3b2a1c;border-top:2px solid #d9bf96;display:flex;gap:10px;align-items:center;padding:8px 12px;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}
.slot{flex:none;width:calc(var(--tray) - 22px);height:calc(var(--tray) - 22px);display:grid;grid-template-rows:minmax(0,1fr) auto;place-items:center;gap:2px;padding:6px 4px 5px;background:#fffdf7;color:#3b2a1c;border:1.5px solid #9c7c55;border-radius:14px;cursor:grab;touch-action:pan-x;transition:transform .16s cubic-bezier(.34,1.56,.64,1),border-color .16s ease,background-color .16s ease}
.slot img{max-width:86%;max-height:100%;min-height:0;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.slot span{font-size:12px;font-weight:700;line-height:1.2;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.slot:hover{border-color:#8a6a4a;background:#fff3dc;color:#3b2a1c;transform:translateY(-2px)}
.slot.used{background:#f1e7d3;color:#6a5843;border-style:dashed;cursor:pointer}
.slot.used img{opacity:.32}
.slot.used:hover{transform:none}
#hint{flex:none;max-width:44ch;padding:0 8px;color:#5a4330;font-size:13px;font-weight:600;line-height:1.5}
#hint b{display:block;color:#3b2a1c;font-weight:750}
#tools .btn[hidden]{display:none}
/* The closing words: where the tray was, under the room (nothing of the room is covered, and it does not change size). */
#end{position:absolute;z-index:3;left:0;right:0;bottom:0;height:var(--tray);display:none;align-items:center;justify-content:center;padding:8px 12px;background:#2a2540;color:#fffaf0;border-top:2px solid #4a4370}
body.done #end{display:flex}
#end section{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:18px;row-gap:2px;width:min(860px,100%);padding:10px 14px 10px 20px;border:1.5px solid #8a6a4a;border-radius:20px;background:#fffaf0;color:#3b2a1c;text-align:left;box-shadow:0 5px 0 rgba(20,14,40,.35);animation:rise .5s cubic-bezier(.34,1.56,.64,1) .9s both}
#end b{grid-column:1;font-size:17px;font-weight:800}
#end p{grid-column:1;margin:0;font-size:14px;line-height:1.5;color:#4a3626}
#end div{grid-column:2;grid-row:1/span 2;display:flex;gap:8px;flex-wrap:nowrap}
@media (max-height:520px){#end b{font-size:15px}#end p{font-size:13px;line-height:1.4}}
body.done #top,body.done #tools,body.done #tray,body.done #drop{display:none}
/* 直的手機：房間在上面（整張圖，三比二），找回來的東西在下面排成幾排，不用左右滑。 */
body.tall #top{position:absolute;right:64px;height:var(--bar);padding:7px 10px}
body.tall #stage{top:var(--bar);bottom:auto;height:66.667vw}
body.tall #tray{top:calc(var(--bar) + 66.667vw);bottom:0;height:auto;flex-wrap:wrap;align-content:flex-start;justify-content:center;gap:8px;padding:10px 10px 14px;overflow-x:hidden;overflow-y:auto;touch-action:pan-y}
body.tall .slot{width:calc((100vw - 46px)/4);height:calc((100vw - 46px)/4);touch-action:none}
body.tall.many .slot{width:calc((100vw - 54px)/5);height:calc((100vw - 54px)/5)}
body.tall #hint{order:-1;flex:1 0 100%;max-width:none;padding:0 2px 2px;text-align:center}
body.tall #end{top:calc(var(--bar) + 66.667vw);height:auto;align-items:flex-start;padding:16px 12px}
body.tall #end section{grid-template-columns:minmax(0,1fr);padding:16px 18px;text-align:center;row-gap:6px}
body.tall #end div{grid-column:1;grid-row:auto;justify-content:center;margin-top:8px;flex-wrap:wrap}
body.tall.done{background:#2a2540}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,y=String.raw`(function(){
'use strict';
var D=window.DATA,zh=true,L=null;
var T={
 zh:{count:function(a,b){return '擺了 '+a+'／'+b+' 樣'},finish:'佈置好了',anyway:'就這樣，佈置好了',ask:function(n){return '還有 '+n+' 樣沒擺進來，就這樣嗎？'},flip:'翻面',back:'收回去',
  how:'把東西拖進房間，喜歡放哪就放哪。小東西可以放在桌上、書櫃上、沙發椅上或窗台上；點一下擺好的東西，可以翻面或收回去。',drag:'把它們從下面拖進房間，喜歡放哪就放哪。',tipTap:'點一下擺好的東西，可以翻面或收回去。',tipSmall:'小東西可以放在桌上、書櫃上、沙發椅上或窗台上。',
  lent:'一樣都還沒找回來：先用房東樹爺爺借妳的這幾件吧。',few:'這趟找回來的不多，房間會空一點。沒關係，家是慢慢住出來的。',all:'一樣都沒少！',some:function(n){return '找回來了 '+n+' 樣。'},
  endTitle:'新家的第一晚',lamp:'燈亮了',moon:'月光從窗戶照進來',tea:'茶也泡好了',photo:'相框掛上了牆',cat:'奶油已經霸佔了最舒服的位置。',
  sparse:'房間還空空的。沒關係，家是慢慢住出來的。',cozy:function(n){return '擺了 '+n+' 樣找回來的東西，已經有家的樣子了。'},full:function(n){return n+' 樣東西都回到了身邊，這裡真的是家了。'},
  go:'繼續',again:'再擺一下',comma:'，',stop:'。',tray:'找回來的東西',placedAt:'，已經擺在房間裡'},
 en:{count:function(a,b){return a+' of '+b+' placed'},finish:'All done',anyway:'Yes, all done',ask:function(n){return n+' still not in the room. Done anyway?'},flip:'Flip',back:'Put back',
  how:'Drag things into the room, wherever you like. Small things can sit on the table, the bookshelf, the armchair or the window sill; tap a placed thing to flip it or put it back.',drag:'Drag them up from the tray, wherever you like.',tipTap:'Tap a placed thing to flip it or put it back.',tipSmall:'Small things can sit on the table, the bookshelf, the armchair or the window sill.',
  lent:'Nothing was found yet: here are a few things the landlord lends you.',few:'Not much was found this time, so the room will be a little bare. That is fine: a home fills up as it is lived in.',all:'Not a single thing missing!',some:function(n){return n+' things found.'},
  endTitle:'The first night at home',lamp:'The lamp is lit',moon:'Moonlight comes in through the window',tea:'the tea is warm',photo:'the photo is up on the wall',cat:'Butter has already taken the comfiest spot.',
  sparse:'The room is still bare. That is fine: a home fills up as it is lived in.',cozy:function(n){return n+' things found again are in their places, and it already feels like home.'},full:function(n){return 'All '+n+' things are back with her. This really is home now.'},
  go:'Continue',again:'Keep arranging',comma:', ',stop:'.',tray:'Things found',placedAt:', already in the room'}};
function el(id){return document.getElementById(id)}
var stage=el('stage'),tray=el('tray'),tools=el('tools'),drop=el('drop'),glows=el('glows');
var pieces=[],placed=[],sel=null,started=false,asked=false,lent=false,found=0,held=null,told={tap:false,small:false},tipTimer=0;
// Mana herself stands in the room and can be moved like the furniture (never put away, not one of the things to place).
var me={id:'mana',def:{id:'mana',name:'Mana',nameEn:'Mana',kind:'floor',size:.17},url:'',x:0,y:0,nx:-.36,ny:.965,flip:false,on:'',el:null,slot:null,fixed:true};
// The room as it is drawn now: w, h (the stage), img (the picture's width), u (the room's width that sizes things).
var G={w:0,h:0,img:0,u:0};
// Shares of the picture's height: where the floor begins and ends, where things hang, and the window sill (a ledge for small things).
var FLOOR0=.745,FLOOR1=.985,WALL0=.17,WALL1=.655,SILL={y:.527,x0:-.172,x1:.172};
function post(m){try{parent.postMessage(m,'*')}catch(e){}}
function beep(f,d){try{var A=beep.c||(beep.c=new (window.AudioContext||window.webkitAudioContext)());var o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,A.currentTime);g.gain.exponentialRampToValueAtTime(.08,A.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+d);o.connect(g).connect(A.destination);o.start();o.stop(A.currentTime+d+.02)}catch(e){}}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
/** A word over the room for a few seconds. */
function tip(text,ms){var n=el('note');n.hidden=true;n.textContent=text;void n.offsetWidth;n.hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(function(){n.hidden=true},ms)}
function isDone(){return document.body.classList.contains('done')}
function nameOf(def){return zh?def.name:def.nameEn}

// ---- where things are ----
function measure(){
 document.body.classList.toggle('tall',window.innerHeight>window.innerWidth*1.15);
 var r=stage.getBoundingClientRect();G.w=r.width;G.h=r.height;G.img=G.h*1.5;G.u=Math.min(G.w,G.img)}
function depth(y){return .86+.28*clamp((y/G.h-FLOOR0)/(FLOOR1-FLOOR0),0,1)}
function widthOf(p){return p.def.size*G.u*(p.def.kind==='wall'||p.on?1:depth(p.y))}
/** The ledges small things can stand on right now: the window sill, and the top of every table and bookshelf in the room. */
function ledges(except){
 var list=[{id:'sill',x0:G.w/2+SILL.x0*G.img,x1:G.w/2+SILL.x1*G.img,y:SILL.y*G.h}];
 placed.forEach(function(c){if(c===except||!c.def.top||!c.el||c.on)return;var w=c.el.offsetWidth,h=c.el.offsetHeight;list.push({id:c.id,x0:c.x-w*.44,x1:c.x+w*.44,y:c.y-h*(1-c.def.top)})});
 return list}
/** Where a thing let go at x, y (its foot) comes to rest: { x, y, on }. Nothing is ever a wrong place. */
function rest(p,x,y){
 var k=p.def.kind,half=p.def.size*G.u*.5;
 x=clamp(x,Math.min(half,G.w*.5),Math.max(G.w-half,G.w*.5));
 if(k==='wall')return{x:x,y:clamp(y,G.h*WALL0,G.h*WALL1),on:''};
 if(k==='small'){
  var best=null,reach=G.h*.05;
  ledges(p).forEach(function(s){if(x<s.x0||x>s.x1||s.y<y-reach)return;if(!best||s.y<best.y)best=s});
  if(best)return{x:clamp(x,best.x0+half*.5,best.x1-half*.5),y:best.y,on:best.id}}
 return{x:x,y:clamp(y,G.h*(FLOOR0+(k==='rug'?.09:.02)),G.h*FLOOR1),on:''}}
function riders(c){return placed.filter(function(q){return q.on===c.id})}
/** What stands on a piece, put back on its top (after the piece moved: it is a little bigger nearer the front). */
function seat(c){var top=null;ledges(null).forEach(function(l){if(l.id===c.id)top=l});if(!top)return;riders(c).forEach(function(q){q.y=top.y;q.x=clamp(q.x,top.x0,top.x1);paint(q)})}
function zOf(p){
 if(p.def.kind==='wall')return 100+Math.round(p.x/10);
 if(p.def.kind==='rug')return 500+Math.round(p.y/10);
 if(p.on==='sill')return 300+Math.round(p.x/10);
 if(p.on){var c=null;placed.forEach(function(q){if(q.id===p.on)c=q});return (c?zOf(c):1000)+1}
 return 1000+Math.round(p.y)*2}
function paint(p){
 if(!p.el)return;
 var w=widthOf(p);
 p.el.style.width=w+'px';
 p.el.style.transform='translate('+(p.x-w/2)+'px,'+p.y+'px) translateY(-100%) scaleX('+(p.flip?-1:1)+')';
 if(held!==p)p.el.style.zIndex=String(zOf(p));
 p.nx=(p.x-G.w/2)/G.u;p.ny=p.y/G.h}
function paintMana(){me.x=clamp(G.w/2+me.nx*G.u,me.def.size*G.u*.5,G.w-me.def.size*G.u*.5);me.y=me.ny*G.h;paint(me)}
/** After the window changed size: everything back to its own place in the new room, small things back on their ledges. */
function relayout(){
 measure();
 placed.forEach(function(p){p.x=G.w/2+p.nx*G.u;p.y=p.ny*G.h;paint(p)});
 placed.forEach(function(p){if(!p.on)return;var s=null;ledges(p).forEach(function(l){if(l.id===p.on)s=l});if(s){p.y=s.y;p.x=clamp(p.x,s.x0,s.x1)}else{var r=rest(p,p.x,G.h*FLOOR1);p.y=r.y;p.on=r.on}paint(p)});
 paintMana();select(null);if(isDone())light()}

// ---- the tray, the count, the buttons ----
function refresh(){
 el('count').textContent=L.count(placed.length,pieces.length);
 var f=el('finish'),left=pieces.length-placed.length;
 f.disabled=!placed.length;f.textContent=asked&&left?L.anyway:L.finish;
 var a=el('ask');a.hidden=!(asked&&left);a.textContent=L.ask(left);
 pieces.forEach(function(p){var used=placed.indexOf(p)>=0;p.slot.classList.toggle('used',used);p.slot.setAttribute('aria-label',nameOf(p.def)+(used?L.placedAt:''))})}
function select(p){
 sel=p;pieces.concat([me]).forEach(function(q){if(q.el)q.el.classList.toggle('sel',q===p)});
 if(!p||!p.el){tools.classList.remove('on');return}
 tools.classList.add('on');el('back').hidden=!!p.fixed;
 // (Under its foot; near the bottom of the room, over its head instead.)
 var below=p.y+8,over=p.y-p.el.offsetHeight-46;
 tools.style.left=clamp(p.x,84,G.w-84)+'px';tools.style.top=(below+44>G.h?Math.max(4,over):below)+'px'}
function make(p){
 if(p.el)return;
 var b=document.createElement('button');b.type='button';b.className='piece '+p.def.kind+(p.fixed?' mana':'');b.setAttribute('aria-label',nameOf(p.def));
 var i=document.createElement('img');i.src=p.url;i.alt='';i.draggable=false;b.appendChild(i);
 if(p.fixed)b.appendChild(document.createElement('i'));
 // (A picture that comes late changes how tall the thing is: whatever stands on it is put back on its top.)
 i.addEventListener('load',function(){seat(p)});
 stage.insertBefore(b,glows);p.el=b;grab(b,p);
 b.addEventListener('keydown',function(e){
  if(isDone())return;var step=e.shiftKey?G.h*.05:G.h*.015,dx=0,dy=0;
  if(e.key==='ArrowLeft')dx=-step;else if(e.key==='ArrowRight')dx=step;else if(e.key==='ArrowUp')dy=-step;else if(e.key==='ArrowDown')dy=step;
  else if(e.key==='f'||e.key==='F'){e.preventDefault();flip(p);return}
  else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();if(!p.fixed)unplace(p);return}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();select(sel===p?null:p);return}
  else return;
  e.preventDefault();if(p.fixed){var r=rest(p,p.x+dx,p.y+dy);p.x=r.x;p.y=r.y;paint(p)}else settle(p,p.x+dx,p.y+dy,false);select(p)})}
/** Put a thing down at x, y (its foot): it comes to rest by the room's rules, and what stands on it comes along. */
function settle(p,x,y,sound){
 var was={x:p.x,y:p.y},fresh=placed.indexOf(p)<0;
 make(p);
 var r=rest(p,x,y);p.x=r.x;p.y=r.y;p.on=r.on;
 if(fresh)placed.push(p);
 paint(p);
 if(!fresh){riders(p).forEach(function(q){q.x+=p.x-was.x;q.y+=p.y-was.y;paint(q)});seat(p)}
 p.el.classList.remove('land');void p.el.offsetWidth;p.el.classList.add('land');
 if(sound!==false)beep(fresh?660:520,fresh?.12:.08);
 if(fresh){asked=false;hop();if(!told.tap){told.tap=true;tip(L.tipTap,4200)}else if(!tipTimer)el('note').hidden=true}
 refresh()}
function unplace(p){
 var i=placed.indexOf(p);if(i<0)return;placed.splice(i,1);
 // (What stood on it drops to the floor where it was.)
 riders(p).forEach(function(q){var r=rest(q,q.x,G.h*(FLOOR0+.06));q.x=r.x;q.y=r.y;q.on=r.on;paint(q)});
 if(p.el){p.el.remove();p.el=null}p.on='';p.flip=false;select(null);refresh();beep(330,.1);try{p.slot.focus()}catch(e){}}
function flip(p){p.flip=!p.flip;paint(p);beep(600,.06)}
function hop(){if(!me.el)return;me.el.classList.remove('hop');void me.el.offsetWidth;me.el.classList.add('hop')}
/** A shadow where the held thing would come to rest (a line on a ledge), so nothing lands by surprise. */
function guide(p,x,y){
 if(!p||p.def.kind==='wall'){drop.className='';return}
 var r=rest(p,x,y),w=p.def.size*G.u;
 drop.className='on'+(r.on?' up':'');drop.style.left=r.x+'px';drop.style.top=r.y+'px';drop.style.width=w*(r.on?.8:.9)+'px'}
function inRoom(e){var r=stage.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
/** A thing in the room: drag it about (down onto the tray puts it back), or tap it to choose it. */
function grab(b,p){b.addEventListener('pointerdown',function(e){
 if(isDone()||(e.pointerType==='mouse'&&e.button!==0))return;
 e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}
 var r=stage.getBoundingClientRect(),ox=e.clientX-r.left-p.x,oy=e.clientY-r.top-p.y,sx=e.clientX,sy=e.clientY,moved=false,from={x:p.x,y:p.y,on:p.on},carried=riders(p);
 function mv(ev){
  if(!moved){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;moved=true;held=p;select(null);b.classList.add('held');document.body.classList.add('dragging');beep(440,.05)}
  var x=ev.clientX-r.left-ox,y=ev.clientY-r.top-oy,dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;p.on='';paint(p);
  carried.forEach(function(q){q.x+=dx;q.y+=dy;paint(q)});guide(p,x,y)}
 function up(ev){
  b.removeEventListener('pointermove',mv);b.removeEventListener('pointerup',up);b.removeEventListener('pointercancel',up);
  if(!moved){select(sel===p?null:p);return}
  held=null;b.classList.remove('held');document.body.classList.remove('dragging');guide(null);
  if(ev.type==='pointercancel'){var dx=from.x-p.x,dy=from.y-p.y;p.x=from.x;p.y=from.y;p.on=from.on;paint(p);carried.forEach(function(q){q.x+=dx;q.y+=dy;paint(q)});return}
  if(!inRoom(ev)){if(p.fixed){var bx=from.x-p.x,by=from.y-p.y;p.x=from.x;p.y=from.y;paint(p);return}unplace(p);return}
  var was={x:p.x,y:p.y},rr=rest(p,p.x,p.y);p.x=rr.x;p.y=rr.y;p.on=rr.on;paint(p);
  carried.forEach(function(q){q.x+=p.x-was.x;q.y+=p.y-was.y;paint(q)});seat(p);
  b.classList.remove('land');void b.offsetWidth;b.classList.add('land');beep(520,.08)}
 b.addEventListener('pointermove',mv);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)})}
/** Where a thing goes when its slot is only tapped: the least crowded place of its own kind (Mana counts as standing there). */
function spot(p){
 var k=p.def.kind,w=p.def.size*G.u;
 if(k==='rug')return{x:G.w/2,y:G.h*.93};
 if(k==='wall'&&p.def.size>.25)return{x:G.w/2,y:G.h*.2};
 // (The first small things go onto the window sill, side by side.)
 if(k==='small'){var sill=placed.filter(function(q){return q.on==='sill'}).length;if(sill<3)return{x:G.w/2+[-.1,.1,0][sill]*G.img,y:G.h*SILL.y}}
 var xs=[-.36,.36,-.24,.24,-.12,.12,-.44,.44,0],ys=k==='wall'?[.36,.47]:k==='small'?[.95,.9]:[.84,.89],best=null,n=0;
 ys.forEach(function(fy){xs.forEach(function(fx){
  // (Where it would really stand: the room's edge holds it in.)
  var x=clamp(G.w/2+fx*G.u,w*.5,G.w-w*.5),y=G.h*fy,crowd=n++*.002;
  placed.concat(k==='wall'?[]:[me]).forEach(function(o){
   if((o.def.kind==='wall')!==(k==='wall')||o.def.kind==='rug'||o.on)return;
   // (Behind Mana a thing is out of sight; a small thing in front of the furniture is not.)
   var weight=o===me?2:o.def.kind===k?1:.35;
   crowd+=weight*Math.max(0,1-Math.abs(o.x-x)/((o.def.size*G.u*(o===me?1.25:1)+w)*.5))});
  if(!best||crowd<best.crowd)best={x:x,y:y,crowd:crowd}})});
 return best}
/** A slot of the tray: drag the thing out into the room, or tap to have it put somewhere free. A slot already used shows where its thing is. */
function slotOf(p){
 var s=document.createElement('button');s.type='button';s.className='slot';
 var i=document.createElement('img');i.src=p.url;i.alt='';i.draggable=false;s.appendChild(i);
 var t=document.createElement('span');t.textContent=nameOf(p.def);s.appendChild(t);
 s.addEventListener('pointerdown',function(e){
  if(isDone()||(e.pointerType==='mouse'&&e.button!==0))return;
  if(placed.indexOf(p)>=0)return;
  var sx=e.clientX,sy=e.clientY,out=false,pid=e.pointerId;
  function mv(ev){
   if(ev.pointerId!==pid)return;
   var r=stage.getBoundingClientRect();
   if(!out){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<8)return;out=true;make(p);held=p;p.on='';p.el.classList.add('held');document.body.classList.add('dragging');beep(440,.05);if(p.def.kind==='small'&&!told.small&&told.tap){told.small=true;tip(L.tipSmall,3800)}}
   ev.preventDefault();p.x=ev.clientX-r.left;p.y=ev.clientY-r.top+(p.el.offsetHeight||40)*.45;paint(p);if(inRoom(ev))guide(p,p.x,p.y);else guide(null)}
  function end(ev){
   if(ev.pointerId!==pid)return;
   window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end);
   if(!out)return;
   held=null;document.body.classList.remove('dragging');guide(null);p.el.classList.remove('held');
   if(ev.type==='pointercancel'||!inRoom(ev)){p.el.remove();p.el=null;p.skip=true;setTimeout(function(){p.skip=false},80);return}
   settle(p,p.x,p.y)}
  window.addEventListener('pointermove',mv,{passive:false});window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)});
 s.addEventListener('click',function(){
  if(isDone()||held||p.skip)return;
  if(placed.indexOf(p)>=0){select(p);try{p.el.focus()}catch(e){}return}
  if(p.el)return;var at=spot(p);settle(p,at.x,at.y);select(null)});
 p.slot=s;return s}
function build(ids){
 tray.innerHTML='';pieces=[];placed=[];
 ids.forEach(function(it,n){var def=null;D.pieces.forEach(function(d){if(d.id===it.id)def=d});if(!def)return;
  var p={id:it.id+'#'+n,def:def,url:it.image||def.url,x:0,y:0,nx:0,ny:0,flip:false,on:'',el:null,slot:null};pieces.push(p);tray.appendChild(slotOf(p))});
 document.body.classList.toggle('many',pieces.length>16);
 var h=document.createElement('p');h.id='hint';var n=pieces.length,total=Object.keys(D.found||{}).length;
 var words=lent?L.lent:total&&found>=total?L.all:n<=5?L.few:L.some(n);
 var b=document.createElement('b');b.textContent=words;h.appendChild(b);h.appendChild(document.createTextNode(L.how));tray.appendChild(h);
 // (Said over the room too, where it is seen at once; it goes when the first thing is put down.)
 var note=el('note');note.textContent=words+(zh?'':' ')+L.drag;note.hidden=false;
 tray.setAttribute('aria-label',L.tray);refresh()}

// ---- the first night ----
/** The lights of the room as it was made: the lamp and the string of lights glow where they stand; with neither, the moon does. */
function light(){
 glows.innerHTML='';var any=false;
 placed.forEach(function(p){
  p.el.classList.toggle('lit',!!p.def.glow);if(!p.def.glow)return;if(!p.def.glow.cool)any=true;
  var w=p.el.offsetWidth,h=p.el.offsetHeight,g=document.createElement('i'),gx=p.flip?1-p.def.glow.x:p.def.glow.x,r=p.def.glow.r*G.u;
  g.style.left=(p.x-w/2+w*gx)+'px';g.style.top=(p.y-h+h*p.def.glow.y)+'px';g.style.width=(p.def.size>.25?w*1.25:r*2)+'px';g.style.height=r*2*(p.def.size>.25?.7:1)+'px';if(p.def.size>.25)g.className='twinkle';if(p.def.glow.cool)g.className='cool';glows.appendChild(g)});
 if(!any){var m=document.createElement('i');m.className='moon';m.style.left=G.w/2+'px';m.style.top=G.h*.6+'px';m.style.width=G.img*.7+'px';m.style.height=G.h*.9+'px';glows.appendChild(m)}
 return any}
function has(id){return placed.some(function(p){return p.def.id===id})}
/** The closing words, from what stands in the room. */
function ending(lit){
 var first=[lit?L.lamp:L.moon];
 if(has('teapot')||has('mug'))first.push(L.tea);else if(has('photo'))first.push(L.photo);
 var n=placed.length,all=n===pieces.length;
 var second=n<=4?L.sparse:all&&n>=12?L.full(n):L.cozy(n);
 return first.join(L.comma)+L.stop+(zh?'':' ')+second+(has('cat')?(zh?'':' ')+L.cat:'')}
function finish(){
 if(!placed.length)return;
 var left=pieces.length-placed.length;
 // (Things still in the tray: one more press to be sure, said beside the button — no window in the way.)
 if(left&&!asked){asked=true;refresh();beep(392,.1);return}
 select(null);measure();
 el('endText').textContent=ending(light());
 document.body.classList.add('done');me.el.firstChild.src=D.manaHappy;hop();
 [523,659,784,1047].forEach(function(f,i){setTimeout(function(){beep(f,.3)},i*130)});
 if(D.doneVar)post({type:'larch:set',name:D.doneVar,value:1});if(D.countVar)post({type:'larch:set',name:D.countVar,value:placed.length});
 setTimeout(function(){try{el('go').focus()}catch(e){}},1700)}
function again(){document.body.classList.remove('done');asked=false;me.el.firstChild.src=D.mana;glows.innerHTML='';placed.forEach(function(p){p.el.classList.remove('lit')});refresh();if(D.doneVar)post({type:'larch:set',name:D.doneVar,value:0})}

// ---- start ----
function start(locale,vars){
 if(started)return;started=true;zh=!/^en/i.test(locale||'zh');L=zh?T.zh:T.en;document.documentElement.lang=zh?'zh-Hant':'en';
 var day=[].slice.call(document.querySelectorAll('.room.day i')),night=[].slice.call(document.querySelectorAll('.room.night i'));
 day.forEach(function(i){i.style.backgroundImage='url("'+D.day+'")'});night.forEach(function(i){i.style.backgroundImage='url("'+D.night+'")'});me.url=D.mana;
 // What was found: every thing whose variable says so, then whatever the backpack brought besides (a second table is a second table).
 var ids=[],seen={};vars=vars||{};
 D.pieces.forEach(function(d){var name=(D.found||{})[d.id],v=name?vars[name]:0;if(v===true||Number(v)>0||v==='true'){ids.push({id:d.id,image:''});seen[d.id]=1}});
 found=ids.length;
 String(vars[D.bagVar]==null?'':vars[D.bagVar]).split(',').forEach(function(word){
  word=word.trim();var cut=word.indexOf('~'),id=cut<0?word:word.slice(0,cut),image='';
  if(!D.pieces.some(function(d){return d.id===id}))return;
  if(cut>=0){try{image=decodeURIComponent(word.slice(cut+1))}catch(e){image=''}if(!/^(https:\/\/|\/)[^\s"'<>]*$/i.test(image)||image.slice(0,2)==='//')image=''}
  if(seen[id]&&!image){seen[id]=0;return}
  ids.push({id:id,image:image})});
 if(!ids.length){lent=true;ids=D.lent.map(function(id){return{id:id,image:''}})}
 el('flip').textContent=L.flip;el('back').textContent=L.back;el('endTitle').textContent=L.endTitle;el('go').textContent=L.go;el('again').textContent=L.again;
 measure();build(ids);make(me);paintMana();
 if(D.doneVar)post({type:'larch:set',name:D.doneVar,value:0})}
el('flip').onclick=function(){if(sel)flip(sel)};
el('back').onclick=function(){if(sel)unplace(sel)};
el('finish').onclick=finish;
el('again').onclick=again;
el('go').onclick=function(){post({type:'larch:complete',score:placed.length,result:'win'})};
stage.addEventListener('pointerdown',function(e){if(!(e.target.closest&&e.target.closest('.piece,#tools')))select(null)});
window.addEventListener('keydown',function(e){if(e.key==='Escape')select(null)});
var again2=0;window.addEventListener('resize',function(){if(!started)return;clearTimeout(again2);again2=setTimeout(relayout,60)});
window.addEventListener('message',function(e){var d=e.data;if(d&&d.type==='larch:init')start(d.locale,d.variables)});
// (For the checks only: a page never carries a hook, functions do not survive being written into it.)
if(typeof D.hook==='function')D.hook({state:function(){return{pieces:pieces.map(function(p){return p.def.id}),placed:placed.map(function(p){return{id:p.def.id,x:p.x,y:p.y,on:p.on,nx:p.nx,ny:p.ny}}),lent:lent,found:found,room:G}},settle:function(n,x,y){settle(pieces[n],x,y,false)},rest:function(n,x,y){return rest(pieces[n],x,y)},ending:function(){return ending(placed.some(function(p){return !!p.def.glow}))}});
post({type:'larch:ready'});
// (Nobody answered: a preview pane that only shows the page, or the file opened on its own. It plays all the same.)
setTimeout(function(){start(D.locale||navigator.language,{})},D.alone?300:1500);
})();`,x=`<div id="stage"><div class="room day"><i class="side"></i><i class="pic"></i></div><div class="room night"><i class="side"></i><i class="pic"></i></div><p id="note" role="status" hidden></p><i id="drop" aria-hidden="true"></i><div id="glows" aria-hidden="true"></div><div id="tools"><button type="button" class="btn" id="flip"></button><button type="button" class="btn" id="back"></button></div></div>
<div id="top"><span class="chip" id="count" role="status"></span><button type="button" class="btn main" id="finish" disabled></button><span id="ask" role="status" hidden></span></div>
<div id="tray" role="group"></div>
<div id="end" role="dialog" aria-labelledby="endTitle"><section><b id="endTitle"></b><p id="endText"></p><div><button type="button" class="btn" id="again"></button><button type="button" class="btn main" id="go"></button></div></section></div>`,w=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),f=(e,n)=>e?Object.fromEntries(l.filter(t=>!n||n.includes(t.id)).map(t=>[t.id,`${e}${t.id}`])):{};function v(e){const n={bagVar:e.bagVar||"",found:f(e.foundPrefix||"",e.things),doneVar:e.doneVar||"",countVar:e.countVar||"",day:s("room-day"),night:s("room-night"),mana:p("normal"),manaHappy:p("happy"),pieces:l.map(t=>({...t,url:s(t.art)})),lent:g,alone:!!e.alone,locale:e.locale||""};return`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>佈置小屋</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob: https: http:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; media-src data: blob:;">
<style>${b}</style></head><body>${x}<script>window.DATA=${w(n)};<\/script><script>${y}<\/script></body></html>`}function z(e=!0,n={}){const t=n.bagVar??"ss_bag",i=(n.foundPrefix||"").trim(),a=(n.doneVar||"").trim(),r=(n.countVar||"").trim(),h=Object.values(f(i,n.things)),u=l.map(o=>({id:`home-${o.id}`,name:e?o.name:o.nameEn,url:s(o.art),kind:"image"})),d=l.filter(o=>!n.things||n.things.includes(o.id)).map(o=>o.id).join(e?"、":", ");return{type:"miniGame",title:e?"佈置小屋":"Make it home",text:"",miniGamePrompt:e?`佈置小屋：把一路找回來的東西自由擺進房間。房間裡有哪些東西看故事變數：${i?`每一樣一個變數（${i}加上代號，1＝找到了；代號有 ${d}）`:""}${i&&t?"，還有":""}${t?`背包帶回來的傢俱（變數 ${t}，逗號分隔的代號）`:""}。找到幾樣就只有幾樣，找得少房間就空一點，開場會說一句話；一樣都沒有才借三件基本的。
玩法：從下面把東西拖進房間（點一下也會自己擺好）。傢俱和地毯站在地板上，越靠前越大；小東西會落到最近的檯面（小桌子、書櫃、窗台）或地板，搬動傢俱時上面的東西跟著走；掛的東西留在牆上。點一下擺好的東西可以翻面或收回去，也可以拖回下面。還有東西沒擺就按「佈置好了」，按鈕旁邊會先問一次。
佈置好了房間轉成夜晚，立燈和燈串在自己的位置亮起來（都沒有就是月光），結尾那句話照房間裡有什麼來寫，可以「再擺一下」或「繼續」。${a?`完成時把 ${a} 設成 1。`:""}${r?`擺了幾樣寫進 ${r}。`:""}平塗繪本風；滑鼠、觸控、鍵盤都能玩；直的手機上房間在上、東西在下排成幾排。`:`Make it home: place the things found along the way anywhere in the room. Which things are there is read from story variables: ${i?`one a thing (${i} plus its id, 1 = found; the ids are ${d})`:""}${i&&t?", and ":""}${t?`the furniture the backpack brought (variable ${t}, a comma list of ids)`:""}. Only what was found is offered; with little found the room is barer and a line says so; with nothing at all three basic pieces are lent.
How it plays: drag things up from the tray (a tap places them too). Furniture and the rug stand on the floor, bigger towards the front; small things drop onto the nearest ledge (the table, the bookshelf, the window sill) or the floor and travel with the furniture they stand on; things that hang stay on the wall. Tap a placed thing to flip it or put it back, or drag it back down. Pressing “All done” with things left asks once, beside the button.
Then the room turns to night: the lamp and the string lights glow where they stand (moonlight when there are none), the closing line is written from what is in the room, and the player may keep arranging or continue.${a?` Sets ${a} to 1 when done.`:""}${r?` Writes how many were placed to ${r}.`:""} Flat storybook art; mouse, touch and keys; on an upright phone the room is on top and the things sit below in rows.`,miniGameHtml:v({bagVar:t,foundPrefix:i,things:n.things,doneVar:a,countVar:r}),miniGameRuntime:"mcp",miniGamePresentation:"fullscreen",miniGameFrame:{showTitle:!1},miniGameAutoContinue:!0,miniGameSkippable:!0,miniGameAssets:u,miniGameReadVars:[t,...h].filter(Boolean),miniGameWriteVars:[a,r].filter(Boolean)}}export{l as H,E as a,z as h,p as m};
