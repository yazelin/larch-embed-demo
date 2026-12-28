const e=`
:root{--bg0:#eef2f8;--bg1:#f7f9fc;--panel:#ffffff;--panel2:#f3f5fa;--line:#e3e8f1;--line2:#d2d9e6;--gold:#ffb938;--gold2:#ffc53d;--red:#e5484d;--teal:#12b886;--blue:#2a66d6;--ink:#2b3350;--muted:#5f6886;--green:#17834a;--shadow:0 .5rem 1.4rem #2b335022,0 .12rem .3rem #2b335014;--font:"PingFang TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;--serif:var(--font);--spring:cubic-bezier(.2,1.7,.35,1);--out:cubic-bezier(.2,.9,.25,1);color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:clip;background:var(--bg0);color:var(--ink);font:600 16px/1.45 var(--font);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
html{font-size:clamp(10px,min(1.2vw,2.05vh),18px)}
button{font:inherit;color:inherit}
button:focus-visible,[tabindex]:focus-visible{outline:.2rem solid var(--blue);outline-offset:.2rem}
[hidden]{display:none!important}
#app{position:fixed;inset:0;overflow:clip;background:radial-gradient(120% 80% at 50% 0%,#ffffff 0%,var(--bg1) 40%,var(--bg0) 100%)}
.scr{position:absolute;inset:0;display:none}
.scr.on{display:block;animation:scr-in .45s var(--out)}
@keyframes scr-in{from{opacity:0;transform:scale(1.015)}}
.stars{display:none}
.motes{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.motes i{position:absolute;bottom:-2rem;width:.6rem;height:.6rem;border-radius:50%;background:#ffffff;box-shadow:0 0 .6rem #ffffffcc;animation:mote 9s linear infinite;opacity:.8}
.motes i:nth-child(2n){left:18%;animation-duration:12s;animation-delay:-3s;background:#ffe9a8}.motes i:nth-child(3n){left:46%;animation-duration:10s;animation-delay:-6s}.motes i:nth-child(4n){left:74%;animation-duration:14s;animation-delay:-1s;background:#d6e8ff}.motes i:nth-child(5n){left:88%;animation-delay:-8s}.motes i:nth-child(1){left:8%}
@keyframes mote{to{transform:translate(3rem,-110vh);opacity:0}}

/* ---- 按鈕：扁平、圓潤、底下一條深色邊，按下去會彈 ---- */
.btn{--b1:#ffd25e;--b2:#ffc53d;--b3:#e09a12;--bt:#3d2a00;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:2.9rem;padding:.6em 1.4em;border:0;border-radius:1.1rem;background:linear-gradient(180deg,var(--b1),var(--b2) 55%);color:var(--bt);font-weight:900;font-size:1.05rem;letter-spacing:.04em;box-shadow:0 .28rem 0 var(--b3),0 .5rem 1rem #2b33502e,inset 0 .14rem 0 #ffffff80;cursor:pointer;transition:transform .4s var(--spring),box-shadow .12s,filter .2s;white-space:nowrap}
.btn .cri{width:1.25em;height:1.25em}
.btn:hover{transform:translateY(-.15rem) scale(1.045)}
.btn:active{transform:translateY(.22rem) scale(.97);box-shadow:0 .06rem 0 var(--b3),0 .2rem .4rem #2b33502e,inset 0 .14rem 0 #ffffff80;transition-duration:.08s}
.btn.blue{--b1:#3d7be6;--b2:#2a66d6;--b3:#1c4a9e;--bt:#fff}
.btn.purple{--b1:#3d7be6;--b2:#2a66d6;--b3:#1c4a9e;--bt:#fff}
.btn.red{--b1:#e5484d;--b2:#d93a3a;--b3:#a32323;--bt:#fff}
.btn.green{--b1:#1f9455;--b2:#17834a;--b3:#0f5c33;--bt:#fff}
.btn.ghost{--b1:#ffffff;--b2:#ffffff;--b3:#d2d9e6;--bt:#2b3350;box-shadow:0 .28rem 0 var(--b3),0 .5rem 1rem #2b33501f,inset 0 0 0 .12rem #e3e8f1}
.btn.ghost:active{box-shadow:0 .06rem 0 var(--b3),inset 0 0 0 .12rem #e3e8f1}
.btn.small{min-height:2.3rem;padding:.35em .95em;font-size:.9rem;border-radius:.85rem}
.btn.big{min-height:3.6rem;padding:.7em 2.2em;font-size:1.3rem;border-radius:1.35rem}
.btn:disabled{background:#e9edf4;color:#5f6886;box-shadow:0 .2rem 0 #d2d9e6;cursor:not-allowed;transform:none}
.btn.pulse{animation:btn-pulse 1.6s ease-in-out infinite}
@keyframes btn-pulse{50%{box-shadow:0 .28rem 0 var(--b3),0 0 0 .45rem color-mix(in srgb,var(--b2) 28%,transparent),inset 0 .14rem 0 #ffffff80}}
.icon-btn{display:grid;place-items:center;width:2.7rem;height:2.7rem;padding:0;border:0;border-radius:.9rem;background:#fff;color:var(--ink);cursor:pointer;transition:transform .35s var(--spring),background .2s;box-shadow:0 .22rem 0 #d2d9e6,var(--shadow)}
.icon-btn:hover{transform:scale(1.08);background:#f7f9fc}
.icon-btn:active{transform:scale(.94)}
.icon-btn .cri{width:1.35rem;height:1.35rem}
.panel{background:#fff;border:0;border-radius:1.6rem;box-shadow:0 .35rem 0 #e3e8f1,0 1.2rem 3rem #2b335026}
.tag{display:inline-flex;align-items:center;gap:.3em;padding:.2em .7em;border-radius:99rem;background:var(--panel2);color:var(--muted);font-size:.78rem;font-weight:800}

/* ---- 標題 ---- */
.scr-title{display:none;text-align:center}
.scr-title.on{display:grid;place-items:center}
.title-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.title-bg+.title-moon{display:none}
.title-moon{position:absolute;left:50%;top:8%;width:min(30vh,34vw);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:#fff3c4;box-shadow:0 0 0 1.2rem #fff3c455,0 0 0 2.6rem #fff3c422;animation:moon 7s ease-in-out infinite alternate}
@keyframes moon{to{transform:translateX(-50%) translateY(.8rem)}}
.title-tower{display:none}
.title-box{position:relative;z-index:2;display:grid;justify-items:center;gap:.9rem;margin-top:8vh;padding:2rem 2.6rem 2.2rem;border-radius:2rem;background:#ffffffeb;box-shadow:0 .4rem 0 #e3e8f1,0 1.4rem 3rem #2b335026}
.title-box h1{margin:0;font:900 clamp(2.4rem,6vw,4.6rem)/1.1 var(--font);letter-spacing:.1em;color:var(--ink);text-shadow:0 .25rem 0 #ffc53d}
.title-box p{margin:0;color:var(--muted);font-weight:800;letter-spacing:.2em}
.title-actions{display:grid;gap:.85rem;margin-top:1rem;min-width:16rem}
.title-foot{position:absolute;left:50%;bottom:1.2rem;transform:translateX(-50%);padding:.25rem .9rem;border-radius:99rem;background:#ffffffd9;color:var(--muted);font-size:.78rem;font-weight:800;letter-spacing:.15em;white-space:nowrap}
.title-actions .btn{width:100%}

/* ---- 遊戲大廳（run.hub，fb-fd06e5fb）：背景填滿畫面；按鈕擺在置中的 16:9 舞台上（直放是 9:16），位置與大小都是舞台的 %，
   所以電腦、手機橫放看起來一樣。字跟著按鈕的高與寬縮放（--n 是字數）。直放沒有自己排過時，按鈕在下面排成兩欄。 ---- */
.scr-hub{overflow:clip}
.scr-hub.on{display:grid;place-items:center}
.hub-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.hub-bg.tall{display:none}
.hub-stage{position:relative;z-index:2;width:min(100vw,calc(100dvh * 16 / 9));height:min(100dvh,calc(100vw * 9 / 16));container-type:size}
.hub-col{position:absolute;inset:0}
.scr-hub .hub-btn{position:absolute;left:calc(var(--x) * 1%);top:calc(var(--y) * 1%);width:calc(var(--w) * 1%);height:calc(var(--h) * 1%);min-height:0;min-width:0;padding:0 .55em;gap:.35em;border-radius:.7em;font-size:max(11px,min(calc(var(--h) * .36cqh),calc(var(--w) * .97cqw / var(--n))));letter-spacing:.04em;white-space:nowrap}
.scr-hub .hub-btn .cri{width:1.15em;height:1.15em}
.hub-label{min-width:0;overflow:hidden;text-overflow:ellipsis}
/* 內建樣式的顏色：跟遊戲按鈕同一套立體按鈕，底色調到白字也有 4.5:1；背景色另外寫一份實色，對比照它算。 */
.scr-hub .hub-btn.btn{background:linear-gradient(180deg,var(--b1),var(--b2) 55%) var(--b2);color:var(--bt)}
.scr-hub .hub-btn.t-green{--b1:#17834a;--b2:#17834a;--b3:#0f5c33;--bt:#fff}
.scr-hub .hub-btn.t-blue{--b1:#2f6fdc;--b2:#2a66d6;--b3:#1c4a9e;--bt:#fff}
.scr-hub .hub-btn.t-red{--b1:#cf3030;--b2:#c92a2a;--b3:#8f1d1d;--bt:#fff}
.scr-hub .hub-btn.t-white{--b1:#fff;--b2:#fff;--b3:#d2d9e6;--bt:#2b3350;box-shadow:0 .28rem 0 var(--b3),0 .5rem 1rem #2b33501f,inset 0 0 0 .12rem #c5cddb}
/* 作者自己畫的按鈕：整張圖就是按鈕（不變形），名字寫在下緣的白色膠囊上（字畫在圖上時可以不寫）。 */
.scr-hub .hub-btn.art{display:block;padding:0;border:0;border-radius:.5em;background:none;color:var(--ink);cursor:pointer;font-size:max(11px,min(calc(var(--h) * .2cqh),calc(var(--w) * .97cqw / var(--n))));transition:transform .4s var(--spring),filter .2s}
.hub-btn.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;filter:drop-shadow(0 .3rem .45rem #2b335040)}
.hub-btn.art:hover:not([aria-disabled="true"]){transform:translateY(-.15rem) scale(1.045)}
.hub-btn.art:hover:not([aria-disabled="true"]) img{filter:drop-shadow(0 .45rem .6rem #2b335052) brightness(1.06)}
.hub-btn.art:active:not([aria-disabled="true"]){transform:translateY(.15rem) scale(.97);transition-duration:.08s}
.hub-cap{position:absolute;left:50%;bottom:0;max-width:100%;transform:translate(-50%,45%);padding:.22em .85em;border-radius:99rem;background:#fff;color:var(--ink);font-weight:900;line-height:1.3;overflow:hidden;text-overflow:ellipsis;box-shadow:0 .15rem 0 #d2d9e6,0 .35rem .7rem #2b335026}
/* 鍵盤焦點：藍框外面再一圈白，任何背景上都看得到。 */
.scr-hub .hub-btn:focus-visible{outline:.22rem solid #1c4a9e;outline-offset:.22rem}
.scr-hub .hub-btn:focus-visible::after{content:"";position:absolute;inset:-.22rem;border-radius:inherit;box-shadow:0 0 0 .22rem #fff;pointer-events:none}
/* 這次按不了（例如不能連線）：灰掉、掛一個鎖，按下去跳原因。 */
.scr-hub .hub-btn[aria-disabled="true"]{filter:grayscale(.9);opacity:.72;cursor:not-allowed}
.scr-hub .hub-btn[aria-disabled="true"]:hover,.scr-hub .hub-btn[aria-disabled="true"]:active{transform:none}
.hub-lock{position:absolute;top:-.5em;right:-.5em;z-index:1;display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;background:var(--ink);color:#fff;font-size:max(10px,.62em);box-shadow:0 0 0 .14em #fff}
.hub-lock .cri{width:1em;height:1em}
@media (orientation:portrait){
  .hub-bg.wide{display:none}
  .hub-bg.tall{display:block}
  .hub-stage{width:min(100vw,calc(100dvh * 9 / 16));height:min(100dvh,calc(100vw * 16 / 9))}
  .scr-hub .hub-btn{left:calc(var(--px) * 1%);top:calc(var(--py) * 1%);width:calc(var(--pw) * 1%);height:calc(var(--ph) * 1%);font-size:max(11px,min(calc(var(--ph) * .36cqh),calc(var(--pw) * .97cqw / var(--n))))}
  .scr-hub .hub-btn.art{font-size:max(11px,min(calc(var(--ph) * .2cqh),calc(var(--pw) * .97cqw / var(--n))))}
  /* 沒有自己排直放：從下往上兩欄，開始冒險、繼續冒險佔整列；按鈕多時可以往上捲。 */
  .hub-stage.auto{display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}
  .hub-stage.auto .hub-col{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:1.1rem .8rem;margin-top:auto;padding:1.4rem 1rem calc(1.6rem + env(safe-area-inset-bottom))}
  .hub-stage.auto .hub-btn{position:relative;left:auto;top:auto;width:auto;height:auto;min-height:3.1rem;font-size:1rem}
  .hub-stage.auto .hub-btn.art{height:auto;aspect-ratio:calc(var(--w) * 16) / calc(var(--h) * 9);max-height:30vh;font-size:.9rem}
  .hub-stage.auto .hub-btn:is([data-action="climb"],[data-action="continue"]),.hub-stage.auto .hub-btn:nth-last-child(1):nth-child(odd){grid-column:1 / -1}
  .hub-stage.auto .hub-btn.btn:is([data-action="climb"],[data-action="continue"]){min-height:3.6rem;font-size:1.2rem}
}

/* ---- 頂部狀態列：白色膠囊 ---- */
.hud{position:absolute;z-index:30;left:0;right:0;top:0;display:flex;align-items:center;gap:.7rem;padding:.6rem calc(1rem + var(--host-right,0px)) .6rem 1rem;pointer-events:none}
.hud>*{pointer-events:auto}
.hud-hero{display:flex;align-items:center;gap:.55rem;min-width:0;padding:.25rem .9rem .25rem .25rem;border-radius:99rem;background:#fff;box-shadow:var(--shadow)}
.hud-face{width:2.6rem;height:2.6rem;border-radius:50%;overflow:hidden;border:.16rem solid var(--hero,#e5484d);background:var(--panel2);flex:none}
.hud-face img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.hud-name{display:grid;line-height:1.15;min-width:0}
.hud-name strong{font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hud-name small{color:var(--muted);font-size:.72rem;font-weight:800}
.hud-stat{display:flex;align-items:center;gap:.35rem;flex:none;white-space:nowrap;padding:.35rem .8rem;border-radius:99rem;background:#fff;box-shadow:var(--shadow);font-weight:900;font-variant-numeric:tabular-nums}
.hud-stat .cri{width:1.25rem;height:1.25rem}
.hud-party{border:0;color:var(--ink);font:inherit;font-weight:900;cursor:pointer;transition:transform .2s var(--spring)}
.hud-party:hover:not(:disabled){transform:translateY(-.1rem)}
.hud-party:focus-visible{outline:.16rem solid #2a66d6;outline-offset:.12rem}
.hud-party:disabled{cursor:default;opacity:.62}
.hud-hp .cri{color:#e5484d}.hud-gold .cri{color:#e09a12}
.hud-gold.bump{animation:bump .5s var(--spring)}
@keyframes bump{40%{transform:scale(1.25)}}
.hud-potions{display:flex;gap:.3rem;padding:.25rem;border-radius:99rem;background:#fff;box-shadow:var(--shadow)}
.potion-slot{position:relative;display:grid;place-items:center;width:2.3rem;height:2.3rem;padding:0;border-radius:50%;border:.12rem dashed #c3cbdb;background:var(--panel2);cursor:pointer;transition:transform .3s var(--spring)}
.potion-slot.full{border:0;background:color-mix(in srgb,var(--pc,#ff6b3d) 16%,#fff)}
.potion-slot.full:hover{transform:scale(1.12) rotate(-6deg)}
.potion-slot img{width:86%;height:86%;object-fit:contain}
.potion-slot .cri{width:1.4rem;height:1.4rem;color:var(--pc,#ff6b3d)}
.hud-relics{display:flex;flex-wrap:wrap;align-content:flex-start;gap:.25rem;flex:1;min-width:0;padding:.2rem}
/* 遺物排成一排橫向滑的時候（手機）：還有遺物在看不到的那一邊就淡出，提示可以滑。 */
.hud-relics[data-more=right]{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 1.8rem),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 1.8rem),transparent)}
.hud-relics[data-more=left]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 1.8rem);mask-image:linear-gradient(90deg,transparent,#000 1.8rem)}
.hud-relics[data-more=both]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 1.8rem,#000 calc(100% - 1.8rem),transparent);mask-image:linear-gradient(90deg,transparent,#000 1.8rem,#000 calc(100% - 1.8rem),transparent)}
/* 手機直拿時狀態列折成兩排的換行點；其他時候不佔位子。 */
.hud-br{display:none}
.relic{position:relative;flex:none;display:grid;place-items:center;width:2.5rem;height:2.5rem;padding:0;border:0;border-radius:50%;background:#fff;box-shadow:0 .15rem 0 #d2d9e6,0 .3rem .6rem #2b33501f;cursor:help;transition:transform .35s var(--spring)}
.relic:hover{transform:scale(1.15)}
.relic img{width:86%;height:86%;object-fit:contain}
.relic .cri{width:1.35rem;height:1.35rem;color:#e09a12}
.relic b{position:absolute;right:-.2rem;bottom:-.2rem;min-width:1.1rem;height:1.1rem;padding:0 .2rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.65rem;line-height:1.1rem;text-align:center}
.relic.flash{animation:relic-flash .7s var(--spring)}
@keyframes relic-flash{30%{transform:scale(1.5);box-shadow:0 0 0 .3rem #ffc53d,0 0 1.2rem #ffc53d}}
.hud-floor{padding:.4rem .8rem;border-radius:99rem;background:#fff;box-shadow:var(--shadow);color:var(--muted);font-weight:900;font-size:.85rem;white-space:nowrap}
.hud-right{display:flex;align-items:center;gap:.45rem;margin-left:auto}
.hud-deck{position:relative}
.hud-deck b{position:absolute;right:-.35rem;bottom:-.35rem;min-width:1.3rem;height:1.3rem;padding:0 .25rem;border-radius:99rem;background:var(--blue);color:#fff;font-size:.72rem;line-height:1.3rem;font-weight:900}

/* ---- 地圖：白色圓角卡片、圓形房間鈕 ---- */
.scr-map{overflow:clip}
.map-scroll{position:absolute;inset:var(--hud-h,4.3rem) 0 0;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scroll-behavior:smooth}
.map-scroll.can-pan{cursor:grab}
#s-map.panning,#s-map.panning *{cursor:grabbing!important}
#s-map.panning .map-scroll{scroll-behavior:auto}
/* 地圖填滿畫面寬度（fb-fd06e5fb「橫向時地圖要填滿整個畫面」）：紙張（連底圖）左右各留 --map-gutter，房間分布在中間最寬 --map-field，
   大螢幕不會拉得太開；手機橫拿再貼齊左右、收矮（見下面的 max-height:500px）。 */
.map-paper{position:relative;width:calc(100% - 2 * var(--map-gutter,clamp(.75rem,2vw,2rem)));margin:.6rem auto 3rem;border-radius:1.8rem;background:#fff;box-shadow:0 .4rem 0 #e3e8f1,0 1.4rem 3rem #2b33501f;color:var(--ink)}
.map-paper::before{content:'';position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle,#dfe5f0 .09rem,transparent .1rem) 0 0/1.6rem 1.6rem;opacity:.9;pointer-events:none}
.map-head{position:sticky;top:0;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.4rem .7rem;border-radius:1.8rem 1.8rem 0 0;background:linear-gradient(180deg,#fff,#fffffff2 70%,#fff0)}
.map-head h2{margin:0;font:900 1.4rem/1.2 var(--font);color:var(--ink);letter-spacing:.06em}
.map-head small{color:var(--muted);font-weight:800}
.map-legend{display:flex;flex-wrap:wrap;gap:.35rem .7rem;font-size:.75rem;font-weight:800;color:var(--muted)}
.map-legend span{display:flex;align-items:center;gap:.2rem}.map-legend .cri{width:1rem;height:1rem}
/* 高度：平常照房間層數（--map-h）。大螢幕一眼就看完整張、沒東西可以捲，所以拉高到比畫面高三成多（最多 --map-max，房間不會離太遠），
   一路往上爬。作者放了自己的地圖底圖時照原本的比例，底圖上畫的東西才對得準。 */
.map-board{position:relative;height:calc(max(var(--map-h),min(var(--map-max),var(--map-fill,0px))) * var(--map-squash,1));margin:0 max(1rem,calc((100% - var(--map-field,1120px)) / 2))}
@media (min-width:901px) and (min-height:501px){.map-paper:not(.has-bg) .map-board{--map-fill:calc((100vh - var(--hud-h,4.3rem)) * 1.35)}}
.map-paper.has-bg::before{display:none}
.map-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit;pointer-events:none}
.map-paper.has-bg .map-head{background:linear-gradient(180deg,#fffffff2,#ffffffd9 70%,#fff0)}
.node.own-icon{overflow:visible}
.node-img{width:78%;height:78%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 .1rem 0 #fff)}
.map-legend img{width:1rem;height:1rem;object-fit:contain}
.map-lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.map-lines path{fill:none;stroke:#c3cbdb;stroke-width:3;stroke-dasharray:2 9;stroke-linecap:round}
.map-lines path.done{stroke:#2a66d6;stroke-dasharray:none;stroke-width:4}
.map-lines path.next{stroke:#ffb938;stroke-width:4;stroke-dasharray:2 8;animation:dash 1s linear infinite}
@keyframes dash{to{stroke-dashoffset:-18}}
.node{position:absolute;display:grid;place-items:center;width:3.3rem;height:3.3rem;margin:-1.65rem 0 0 -1.65rem;padding:0;border:0;border-radius:50%;background:#fff;color:#5f6886;box-shadow:0 .22rem 0 #d2d9e6,0 .4rem .8rem #2b33501f,inset 0 0 0 .14rem #e3e8f1;cursor:default;transition:transform .45s var(--spring)}
.node .cri{width:1.75rem;height:1.75rem}
.node[data-kind=fight]{color:#5f6886}.node[data-kind=elite]{color:#d93a3a;background:#fff1f0}.node[data-kind=boss]{width:5.4rem;height:5.4rem;margin:-2.7rem 0 0 -2.7rem;color:#fff;background:#e5484d;box-shadow:0 .3rem 0 #a32323,0 .6rem 1.2rem #e5484d55}
.node[data-kind=boss] .cri{width:3rem;height:3rem}
.map-board.sized .node{width:calc(3.3rem*var(--node-scale));height:calc(3.3rem*var(--node-scale));margin:calc(-1.65rem*var(--node-scale)) 0 0 calc(-1.65rem*var(--node-scale))}
.map-board.sized .node .cri{width:calc(1.75rem*var(--node-scale));height:calc(1.75rem*var(--node-scale))}
.map-board.sized .node[data-kind=boss]{width:calc(5.4rem*var(--node-scale));height:calc(5.4rem*var(--node-scale));margin:calc(-2.7rem*var(--node-scale)) 0 0 calc(-2.7rem*var(--node-scale))}
.map-board.sized .node[data-kind=boss] .cri{width:calc(3rem*var(--node-scale));height:calc(3rem*var(--node-scale))}
.node[data-kind=rest]{color:#d9480f;background:#fff4e6}.node[data-kind=shop]{color:#1c64c8;background:#eef4ff}.node[data-kind=treasure]{color:#b35c00;background:#fff8db}.node[data-kind=event]{color:#0b7285;background:#e6fcf5}
.node.done{opacity:.55;box-shadow:0 .1rem 0 #d2d9e6,inset 0 0 0 .14rem #2a66d6}
.node.done::after{content:'';position:absolute;inset:-.25rem;border-radius:50%;border:.2rem solid #2a66d6}
.node.here{opacity:1;box-shadow:0 0 0 .3rem #fff,0 0 0 .5rem #2a66d6,0 .4rem 1rem #2a66d655}
.node.can{cursor:pointer;animation:node-bob 1.4s ease-in-out infinite;box-shadow:0 .22rem 0 #e09a12,0 0 0 .25rem #ffc53d,0 .5rem 1.2rem #ffb93877}
.node.can:hover{transform:scale(1.22);animation:none}
.node.can:active{transform:scale(1.05)}
@keyframes node-bob{50%{transform:translateY(-.3rem) scale(1.08)}}
.node.voted{box-shadow:0 .22rem 0 #d2d9e6,0 0 0 .35rem var(--vote,#2a66d6),0 0 1.2rem var(--vote,#2a66d6)}
/* 誰選了這一格：那個人的頭像掛在房間下緣，外圈是他的顏色；人多就疊著排。有名字的劇情點，名字在下面，頭像改掛上緣。 */
.node:has(.node-votes){z-index:3}
.node-votes{position:absolute;left:50%;bottom:-1.6rem;transform:translateX(-50%);display:flex;pointer-events:none}
.node:has(.node-label) .node-votes{top:-1.35rem;bottom:auto}
.node-votes i{position:relative;flex:none;box-sizing:border-box;width:2.5rem;height:2.5rem;overflow:hidden;border-radius:50%;border:.17rem solid var(--c);background:var(--panel2);box-shadow:0 0 0 .12rem #fff,0 .2rem .5rem #2b335066}
.node-votes i+i{margin-left:-.5rem}
.node-votes:is([data-n="3"],[data-n="4"]) i{width:2.1rem;height:2.1rem}
.node-votes i.new{animation:vote-in .5s var(--spring) backwards}
.node-votes img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.node-votes .unit-emblem{width:100%;height:100%;margin:0;border-radius:50%;box-shadow:none}
.node-votes .unit-emblem .cri{width:62%;height:62%}
@keyframes vote-in{from{opacity:0;transform:translateY(-1rem) scale(.3)}}
/* 畫在地圖上的筆跡：深色邊襯著玩家的顏色，白紙、羊皮紙、作者的底圖上都看得清楚。 */
.map-ink{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.map-ink path{fill:none;stroke:var(--c);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.map-ink path.edge{stroke:#2b3350;stroke-width:7.5}
#s-map.drawing,#s-map.drawing *{cursor:crosshair!important}
#s-map.inking .map-scroll{cursor:crosshair;touch-action:none}
#s-map.inking .node{pointer-events:none}
.map-tools{position:absolute;right:max(1.2rem,env(safe-area-inset-right,0px));bottom:max(1.2rem,env(safe-area-inset-bottom,0px));z-index:21;display:flex;gap:.45rem}
.map-tools .icon-btn[hidden]{display:none}
.map-tools .icon-btn:focus-visible{outline:.16rem solid var(--blue);outline-offset:.14rem}
.map-tools .icon-btn[aria-pressed=true]{background:var(--blue);color:#fff;box-shadow:0 .22rem 0 #1c4a9e,var(--shadow)}
.map-avatar{position:absolute;width:2.4rem;height:2.4rem;margin:-3.4rem 0 0 -1.2rem;border-radius:50%;overflow:hidden;border:.18rem solid #fff;box-shadow:0 .3rem .6rem #2b335040;transition:left .7s var(--out),top .7s var(--out);pointer-events:none;background:var(--panel2)}
.map-avatar img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.map-wait{position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:.7rem;max-width:calc(100vw - 2rem);padding:.6rem 1.1rem;border-radius:99rem;background:var(--ink);color:#fff;font-weight:800;box-shadow:var(--shadow)}

/* ---- 戰鬥 ---- */
.scr-battle{overflow:clip}
.bt-bg{position:absolute;inset:0;background:linear-gradient(180deg,#cfe6ff 0%,#eaf4ff 55%,#e6f3df 56%,#d5ebc9 100%);background-size:cover;background-position:center}
.bt-bg img{width:100%;height:100%;object-fit:cover}
.bt-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#ffffff26,transparent 22%,transparent 60%,#eef2f8d9 84%,#eef2f8 100%)}
.bt-floor{position:absolute;left:-10%;right:-10%;top:58%;height:30%;background:radial-gradient(60% 40% at 50% 20%,#ffffff40,transparent 70%);pointer-events:none}
.bt-stage{position:absolute;left:0;right:0;top:max(18%,calc(var(--hud-h,0px) + 3rem));bottom:32%;display:flex;justify-content:space-between;align-items:flex-end;padding:0 6%}
.bt-side{position:relative;display:flex;align-items:flex-end;gap:1.5rem;height:100%}
.bt-enemies{justify-content:flex-end;gap:2.2rem}
.unit{--sz:15rem;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:var(--sz);height:100%;transition:filter .3s,opacity .5s}
.bt-players .unit{--sz:16rem}
.bt-players[data-n="2"] .unit{--sz:13rem}.bt-players[data-n="3"] .unit,.bt-players[data-n="4"] .unit{--sz:10.5rem}
.bt-players[data-n="3"],.bt-players[data-n="4"]{gap:.4rem}
.bt-enemies[data-n="3"] .unit{--sz:12rem}.bt-enemies[data-n="4"] .unit{--sz:10rem}.bt-enemies[data-n="5"] .unit{--sz:9rem}
.bt-enemies[data-n="6"] .unit{--sz:7.8rem}.bt-enemies[data-n="7"] .unit,.bt-enemies[data-n="8"] .unit{--sz:6.8rem}
.bt-enemies[data-n="5"]{gap:1rem}.bt-enemies[data-n="6"],.bt-enemies[data-n="7"],.bt-enemies[data-n="8"]{gap:.35rem}
.bt-enemies .unit.gone{display:none}
.unit-figure{position:relative;flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;min-height:0;transform-origin:50% 100%}
.unit-figure img{position:relative;max-width:100%;max-height:100%;object-fit:contain;transform:translate(var(--lx,0),var(--ly,0)) scale(var(--ls,1)) scaleX(var(--lf,1));transform-origin:50% 100%;filter:drop-shadow(0 .35rem .4rem #2b335033);pointer-events:none}
.unit-figure .aura{position:absolute;left:10%;right:10%;bottom:5%;height:55%;border-radius:50%;background:radial-gradient(closest-side,var(--aura,#ffffff66),transparent);filter:blur(.6rem);opacity:.55}
.unit.breathe .unit-figure{animation:breathe 3.6s ease-in-out infinite}
@keyframes breathe{50%{transform:scaleY(1.018) scaleX(.992)}}
.unit-emblem{display:grid;place-items:center;width:70%;aspect-ratio:1;border-radius:50%;background:var(--c,#8d95a8);box-shadow:0 .4rem 0 color-mix(in srgb,var(--c,#8d95a8) 70%,#000),0 1rem 1.6rem #2b335033,inset 0 0 0 .3rem #ffffff55;color:#fff;margin-bottom:8%}
.unit-emblem .cri{width:50%;height:50%}
.unit-shadow{position:absolute;bottom:-.3rem;left:18%;right:18%;height:1rem;border-radius:50%;background:radial-gradient(closest-side,#2b335040,transparent)}
.unit-plate{position:relative;width:min(100%,12rem);margin-top:.5rem;display:grid;gap:.3rem;justify-items:center}
.unit-name{padding:.12rem .7rem;border-radius:99rem;background:#fff;color:var(--ink);font-weight:900;font-size:.85rem;box-shadow:0 .15rem 0 #d2d9e6;white-space:nowrap}
.hpbar{position:relative;width:100%;height:1.25rem;border-radius:99rem;background:#dfe4ee;box-shadow:0 0 0 .18rem #fff,0 .25rem .5rem #2b335026;overflow:hidden}
.hpbar i{position:absolute;left:0;top:0;bottom:0;border-radius:inherit}
.hpbar .ghost{background:#ffd8d8;transition:width .9s .35s var(--out)}
.hpbar .fill{background:#f25c5c;box-shadow:inset 0 .25rem 0 #ffffff40;transition:width .35s var(--out)}
.unit.has-block .hpbar .fill{background:#3d8bfd}
.unit.poisoned .hpbar .fill{background:#40c057}
.hpbar span{position:absolute;inset:0;display:grid;place-items:center;font-size:.78rem;font-weight:900;color:#fff;-webkit-text-stroke:.14rem #2b3350;paint-order:stroke;font-variant-numeric:tabular-nums;white-space:nowrap}
.unit-block{position:absolute;left:-1.6rem;top:50%;display:grid;place-items:center;width:2.4rem;height:2.6rem;transform:translateY(-50%) scale(0);transition:transform .45s var(--spring)}
.unit-block .cri{position:absolute;inset:0;width:100%;height:100%;color:#1c4a9e;filter:drop-shadow(0 .12rem 0 #fff)}
.unit-block .cri path{fill:#2a66d6}
.unit-block b{position:relative;color:#fff;font-size:.9rem;font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums}
.unit .unit-block b.long{font-size:.68rem;-webkit-text-stroke:.14rem #1c4a9e;paint-order:stroke}
.unit-block:has(b.long){z-index:2}
.unit.has-block .unit-block{transform:translateY(-50%) scale(1)}
.unit-block[data-left]::after{content:attr(data-left);position:absolute;left:-.3rem;bottom:-.2rem;min-width:.9rem;height:.9rem;padding:0 .15rem;border-radius:99rem;background:#fff;color:#1c4a9e;box-shadow:inset 0 0 0 .09rem #1c4a9e;font-size:.56rem;line-height:.9rem;font-weight:900;text-align:center;font-variant-numeric:tabular-nums}
.unit-status{--chip:1.7rem;--st-max:3;display:flex;flex-wrap:wrap;justify-content:center;gap:.25rem;min-height:1.6rem}
/*
 * 狀態多到超過 --st-max 行（fb-57014e42）：只留這麼多行的高度、可以上下滑，最後一行露出一半讓人知道下面還有；立繪不會再被擠掉。
 * 要注意的（狀態、屬性、禁牌、倒數、標記、下一張牌）在前面，持續能力其次，數值加成排最後。內距是給圖示角落的數字用的，用負的外距抵掉。
 */
.unit-status.many{box-sizing:content-box;max-height:calc((var(--chip) + .25rem) * (var(--st-max) - .45));margin:-.4rem -.4rem -.1rem;padding:.4rem .4rem .1rem;overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none}
.unit-status.many::-webkit-scrollbar{display:none}
.unit-status.many>[data-power]{order:1}
.unit-status.many>:is([data-def],[data-dodge],[data-crit],[data-boost]){order:2}
.unit-status.more-down{-webkit-mask-image:linear-gradient(#000 calc(100% - .9rem),#0003);mask-image:linear-gradient(#000 calc(100% - .9rem),#0003)}
.unit-status.more-up{-webkit-mask-image:linear-gradient(#0003,#000 1.1rem);mask-image:linear-gradient(#0003,#000 1.1rem)}
.unit-status.more-up.more-down{-webkit-mask-image:linear-gradient(#0003,#000 1.1rem,#000 calc(100% - .9rem),#0003);mask-image:linear-gradient(#0003,#000 1.1rem,#000 calc(100% - .9rem),#0003)}
.st-ico{position:relative;display:grid;place-items:center;width:1.7rem;height:1.7rem;border-radius:.5rem;background:#fff;color:var(--sc,#5f6886);box-shadow:0 .15rem 0 #d2d9e6;cursor:help;animation:st-in .4s var(--spring)}
.st-ico .cri{width:1.1rem;height:1.1rem}
.st-ico b{position:absolute;right:-.35rem;bottom:-.35rem;min-width:1rem;height:1rem;padding:0 .2rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.62rem;line-height:1rem;font-weight:900;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
.st-ico .st-left{position:absolute;left:-.35rem;top:-.35rem;min-width:.9rem;height:.9rem;padding:0 .15rem;border-radius:99rem;background:#fff;color:#2b3350;box-shadow:inset 0 0 0 .09rem #2b3350;font-size:.56rem;line-height:.9rem;font-style:normal;font-weight:900;text-align:center;font-variant-numeric:tabular-nums}
.st-ico.power{--sc:#b35c00;border-radius:50%}
/* 升級版的持續能力（fb-a88fc4b3）：左上角綠色「+」，跟卡面的升級標記同色；張數照其他圖示寫在右下角。 */
.st-ico .st-up{position:absolute;left:-.35rem;top:-.35rem;min-width:.9rem;height:.9rem;padding:0 .15rem;border-radius:99rem;background:#fff;color:#16804a;box-shadow:inset 0 0 0 .09rem #16804a;font-size:.66rem;line-height:.9rem;font-style:normal;font-weight:900;text-align:center}
@keyframes st-in{from{transform:scale(0)}}
.unit-intent{position:absolute;top:-.4rem;left:50%;z-index:3;display:flex;align-items:center;gap:.25rem;padding:.25rem .7rem .25rem .4rem;border-radius:99rem;background:#fff;box-shadow:0 .2rem 0 #d2d9e6,0 .4rem .8rem #2b335026;transform:translateX(-50%);animation:intent-bob 2s ease-in-out infinite;cursor:help;white-space:nowrap}
.unit-intent .cri{width:1.7rem;height:1.7rem}
.unit-intent b{font-size:1.1rem;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums}
.unit-intent small{font-size:.75rem;color:var(--muted);font-weight:900}
.unit-intent[data-kind^=attack] .cri{color:#d93a3a}.unit-intent[data-kind=defend] .cri,.unit-intent[data-kind=defendBuff] .cri{color:#2a66d6}.unit-intent[data-kind=buff] .cri{color:#b35c00}.unit-intent[data-kind=debuff] .cri,.unit-intent[data-kind=curse] .cri{color:#0b7285}.unit-intent[data-kind=heal] .cri{color:#17834a}.unit-intent[data-kind=asleep] .cri{color:#5f3dc4}.unit-intent[data-kind=flee] .cri{color:#6b4f2a}
/* 這一招要打誰：那個人的頭像，外圈是他的顏色；一次打好幾個人就疊著排 */
.unit-intent .who-list{display:flex;flex:none;margin:-.2rem -.35rem -.2rem .1rem}
.unit-intent .who{flex:none;box-sizing:border-box;width:1.85rem;height:1.85rem;overflow:hidden;border-radius:50%;border:.15rem solid var(--c);background:var(--panel2);box-shadow:0 0 0 .1rem #fff}
.unit-intent .who+.who{margin-left:-.45rem}
.unit-intent .who img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.unit-intent .who .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.unit-intent .who .unit-emblem .cri{width:62%;height:62%}
@keyframes intent-bob{50%{transform:translateX(-50%) translateY(-.3rem)}}
.unit.targetable{cursor:crosshair}
.bt-enemies .unit.back .unit-figure{scale:.86}
.unit-row{padding:.05rem .55rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:.68rem;font-weight:900;white-space:nowrap}
.unit-bond{padding:.05rem .55rem;border-radius:99rem;background:#6a3fb0;color:#fff;font-size:.68rem;font-weight:900;white-space:nowrap;cursor:help}
.unit-bond.waiting{background:#fff;color:#5b3596;box-shadow:inset 0 0 0 .1rem #6a3fb0}
.unit.dead:has(.unit-bond.waiting){opacity:.55;filter:grayscale(1)}
.unit-lock{position:absolute;left:50%;top:42%;z-index:4;display:none;flex-direction:column;align-items:center;gap:.3rem;transform:translate(-50%,-50%);pointer-events:none}
.unit.locked .unit-lock{display:flex}
.unit.locked{cursor:not-allowed}
.unit.locked .unit-figure img,.unit.locked .unit-emblem{filter:grayscale(.6) opacity(.65)}
.unit-lock .cri{width:2.4rem;height:2.4rem;padding:.45rem;border-radius:50%;background:#fff;color:#2b3350;box-shadow:0 .2rem 0 #d2d9e6,0 .4rem .8rem #2b335033}
.unit-lock b{padding:.15rem .6rem;border-radius:99rem;background:#fff;color:#2b3350;font-size:.78rem;font-weight:900;white-space:nowrap;box-shadow:0 .15rem 0 #d2d9e6}
/* 無視隱身（fb-10ee0ccd）：拿著看得穿的牌瞄準時，隱身的對手照樣選得到：身影變清楚一點（隱身的條紋還在），血條上面標準星眼睛＋「無視隱身」。 */
.unit-sight{position:absolute;left:50%;bottom:100%;z-index:4;display:none;align-items:center;gap:.3rem;padding:.2rem .65rem .2rem .3rem;border-radius:99rem;background:#fff;color:#2b3350;transform:translate(-50%,-.45rem);box-shadow:0 .15rem 0 #d5cbf5,0 .4rem .8rem #2b335033;pointer-events:none}
.unit.seen .unit-sight{display:flex;animation:sight-in .35s var(--spring)}
@keyframes sight-in{from{opacity:0;transform:translate(-50%,0) scale(.6)}}
.unit-sight .cri{width:1.35rem;height:1.35rem;color:#6741d9}
.unit-sight b{color:#2b3350;font-size:.78rem;font-weight:900;white-space:nowrap}
.unit.stealthed.seen .unit-figure{opacity:.85;filter:saturate(.85)}
.bt-players .unit.targetable .unit-figure img,.bt-players .unit.targetable .unit-emblem{filter:drop-shadow(0 0 .5rem #2fb47a99)}
.bt-players .unit.aimed .unit-figure img,.bt-players .unit.aimed .unit-emblem{filter:drop-shadow(0 0 .2rem #fff) drop-shadow(0 0 .9rem #17834a) brightness(1.06)}
.bt-players .unit.aimed::before{border-color:#17834a}
.unit.aimed .unit-figure img,.unit.aimed .unit-emblem{filter:drop-shadow(0 0 .2rem #fff) drop-shadow(0 0 .9rem #e5484d) brightness(1.06)}
.unit.aimed::before{content:'';position:absolute;left:50%;bottom:4.5rem;width:70%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;border:.25rem dashed #e5484d;animation:reticle 4s linear infinite;pointer-events:none}
@keyframes reticle{to{transform:translateX(-50%) rotate(360deg)}}
.unit.hit .unit-figure{animation:hit .38s ease-out}
.unit.hit .unit-figure img{filter:drop-shadow(0 .35rem .4rem #2b335033) brightness(1.6) sepia(.6) hue-rotate(-30deg) saturate(4)}
@keyframes hit{20%{transform:translateX(-.9rem) rotate(-2deg)}45%{transform:translateX(.6rem)}70%{transform:translateX(-.3rem)}}
.unit.lunge-r .unit-figure{animation:lunge-r .5s var(--out)}
.unit.lunge-l .unit-figure{animation:lunge-l .5s var(--out)}
@keyframes lunge-r{35%{transform:translateX(3.5rem) scale(1.06)}}
@keyframes lunge-l{35%{transform:translateX(-3.5rem) scale(1.06)}}
.unit.cast .unit-figure{animation:cast .55s var(--spring)}
@keyframes cast{40%{transform:translateY(-.8rem) scale(1.04)}}
.unit.posing .unit-figure img,.unit.posing .unit-emblem{animation:pose-in .5s var(--spring)}
@keyframes pose-in{from{opacity:.2;scale:.8}to{opacity:1;scale:1}}
.unit.dead{opacity:0;filter:blur(.4rem) grayscale(1);transform:translateY(1rem);transition:opacity .8s .2s,filter .8s,transform .8s;pointer-events:none}
.unit.down .unit-figure{filter:grayscale(1) opacity(.55);transform:rotate(-8deg) translateY(1rem)}
.unit.ended .unit-plate::after{content:'✓';position:absolute;right:-1.6rem;top:-1.6rem;display:grid;place-items:center;width:1.6rem;height:1.6rem;border-radius:50%;background:#17834a;color:#fff;font-weight:900;box-shadow:0 0 0 .14rem #fff}
.unit-me{position:absolute;top:-1.7rem;left:50%;transform:translateX(-50%);padding:.1rem .55rem;border-radius:99rem;background:var(--c);color:#2b3350;font-size:.7rem;font-weight:900;box-shadow:0 .15rem 0 #2b335033,0 0 0 .14rem #fff;white-space:nowrap}
.unit-handc{position:absolute;right:-.4rem;top:-1.7rem;display:flex;align-items:center;gap:.15rem;padding:.1rem .45rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:0 .15rem 0 #d2d9e6;font-size:.72rem;font-weight:900}
.unit-handc .cri{width:.9rem;height:.9rem}
/* 玩家對戰、擂台：別人現在的能量與其他資源（fb-fd06e5fb） */
.unit-holds{display:flex;flex-wrap:wrap;justify-content:center;gap:.25rem;max-width:100%}
.unit-holds>span{display:inline-flex;align-items:center;gap:.2rem;padding:.08rem .45rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:0 .12rem 0 #d2d9e6;font-size:max(.75rem,11px);font-weight:900;line-height:1.35;white-space:nowrap;font-variant-numeric:tabular-nums}
.unit-holds .cri{width:1em;height:1em}
.unit-holds [data-hold=energy] .cri{color:#b35c00}
/* 能量和資源付一種就好：問要用哪一種 */
.pay-panel{width:min(26rem,100%);text-align:center}.pay-panel .room-title{justify-content:center}
.pay-ways{display:flex;flex-wrap:wrap;justify-content:center;gap:.8rem;margin:1rem 0}
.pay-way{flex:1 1 8rem;display:grid;justify-items:center;gap:.25rem;min-height:7rem;padding:1rem .8rem;border:3px solid var(--rc);border-radius:1.1rem;background:#fff;color:#2b3350;font:inherit;cursor:pointer}
.pay-way .res-mark{font-size:1.7rem;color:color-mix(in srgb,var(--rc) 55%,#2b3350)}.pay-way b{font-size:1.7rem;font-weight:900;line-height:1}.pay-way span{font-weight:800}
.pick-panel.ex-panel[data-few]{width:min(40rem,100%)}
.list-panel.ex-panel>.ex-body{flex:0 1 auto;min-height:0;overflow-y:auto}
.ex-list{display:grid;grid-auto-rows:max-content;align-content:start;gap:.7rem;padding:.5rem .3rem;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-width:thin}
.ex-opt{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.9rem;width:100%;min-height:44px;padding:.8rem 1rem;border:0;border-radius:1rem;background:#fff;color:#2b3350;font:inherit;text-align:left;cursor:pointer;box-shadow:inset 0 0 0 .14rem #8a94ad}
.ex-opt:hover:not(:disabled){background:#f4f6fb}.ex-opt:focus-visible{outline:3px solid #2b3350;outline-offset:2px}.ex-opt:active:not(:disabled){background:#eef3fd}
.ex-opt.on{background:#eaf1ff;box-shadow:inset 0 0 0 .2rem #2a66d6}
.ex-opt:disabled{background:#eef1f6;color:#545d7a;cursor:not-allowed;box-shadow:inset 0 0 0 .12rem #c3cad8}
.ex-tick{display:grid;place-items:center;width:1.7rem;height:1.7rem;border-radius:.5rem;background:#fff;color:transparent;box-shadow:inset 0 0 0 .14rem #737d99}.ex-opt.on .ex-tick{background:#2a66d6;color:#fff;box-shadow:none}
.ex-text{display:grid;gap:.25rem;min-width:0;overflow-wrap:anywhere;line-height:1.4}.ex-text b{font-size:max(1.1rem,14px);font-weight:900}
.ex-cost{font-size:max(1rem,13px);font-weight:900;color:#a02a1c}.ex-opt:disabled .ex-cost{color:inherit}.ex-cost em{margin-left:.5em;padding:.1em .6em;border-radius:99em;background:#2b3350;color:#fff;font-style:normal;font-size:.85em}
.ex-does{font-size:max(1rem,13px);font-weight:700}.ex-opt small{font-size:max(.85rem,12px);font-weight:800;color:#a02a1c}
.ex-panel .sum-grid .summon-pick.on{background:#eaf1ff;box-shadow:inset 0 0 0 .24rem #2a66d6}
.pick-panel.ex-panel .room-foot{margin-inline:0}.pick-panel.ex-panel .room-foot .btn{min-height:44px;font-size:max(1rem,13px)}
.pay-way:hover{background:#f4f6fb}.pay-way:focus-visible{outline:3px solid #2b3350;outline-offset:3px}.pay-way:active{transform:translateY(2px)}
.res-mark{display:inline-grid;place-items:center;width:1.15em;height:1.15em;font-style:normal;color:var(--rc)}
.res-mark :is(.cri,img,svg){width:100%;height:100%;object-fit:contain}
.unit.party-pick{cursor:pointer}
.unit.party-on .unit-me{outline:.14rem solid #2b3350;outline-offset:.06rem}
.unit.party-on .hpbar{box-shadow:0 0 0 .16rem #2b3350}

/* 手牌區自成一層：出牌飛到中間時再高的 z-index 也只在這一層裡比，大字、演出、彈出視窗一律在它前面。 */
.bt-bottom{position:absolute;left:0;right:0;bottom:0;height:39%;pointer-events:none;z-index:20}
.bt-bottom>*{pointer-events:auto}
.bt-hand{position:absolute;left:13%;right:13%;bottom:0;height:100%;pointer-events:none}
.hcard{position:absolute;left:0;top:0;font-size:var(--cs,12.6px);transform-origin:50% 100%;will-change:transform;pointer-events:auto;cursor:grab;touch-action:none}
.hcard.dragging{cursor:grabbing}
/* 打出去還在排隊的牌：疊在出牌位置的左邊（位置見 lineUp），點不到。輪到了才飛到中間 */
.hcard.lined{pointer-events:none}
.bt-lined{position:absolute;z-index:591;transform:translateX(-50%);padding:.25rem .75rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:max(.8rem,12px);font-weight:800;white-space:nowrap;box-shadow:0 0 0 .14rem #fff,0 .4rem .8rem #2b335040;pointer-events:none;animation:fade .25s .3s backwards}
.hcard .crc-body{transition:box-shadow .25s}
.hcard.playable .crc-body{box-shadow:0 .5em 1.2em #2b335033,0 0 0 .2em #40c057,0 0 1.2em #40c05799}
.hcard.unplayable .crc-body{filter:saturate(.55) brightness(.94)}
.hcard.sealed .crc-body{filter:grayscale(.85) brightness(.82)}
.hc-seal{position:absolute;left:0;top:0;z-index:4;width:12.5em;height:17.5em;box-sizing:border-box;padding-top:1.9em;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.35em;border-radius:1.1em;background:repeating-linear-gradient(135deg,#1d234026 0 .7em,#1d234040 .7em 1.4em);color:#fff;pointer-events:none;text-align:center}
.hc-seal .cri{width:3em;height:3em;padding:.5em;border-radius:50%;background:#a61e1e;color:#fff;box-shadow:0 .2em 0 #6b1010,0 .4em .9em #0006}
.hc-seal-tag{display:flex;align-items:stretch;border-radius:.5em;overflow:hidden;box-shadow:0 .15em 0 #6b1010,0 .3em .7em #0005;white-space:nowrap}
.hc-seal b{padding:.15em .55em;background:#a61e1e;color:#fff;font-size:1.05em;font-weight:900;letter-spacing:.06em}
.hc-seal small{display:flex;align-items:center;padding:.15em .55em;background:#fff;color:#a61e1e;font-size:.95em;font-weight:800}
.hc-once .cri{background:#39405e;box-shadow:0 .2em 0 #20253a,0 .4em .9em #0006}
.hc-once .hc-seal-tag{box-shadow:0 .15em 0 #20253a,0 .3em .7em #0005}
.hc-once b{background:#39405e}
.hc-once small{color:#39405e}
.hcard.selected .crc-body{box-shadow:0 .5em 1.2em #2b335033,0 0 0 .24em #ffc53d,0 0 1.6em #ffb938}
.hcard.ready .crc-body{box-shadow:0 0 0 .24em #ffc53d,0 0 2.2em #ffb938}
.bt-energy{position:absolute;left:3%;bottom:calc(2.5% + 6.2rem);display:grid;place-items:center;width:6.4rem;height:6.4rem;border-radius:50%;background:radial-gradient(circle at 50% 30%,#ffd25e,#ffb938 70%);box-shadow:0 0 0 .4rem #fff,0 .55rem 0 .4rem #e3e8f1,0 1rem 2rem #2b335033,inset 0 -.45rem 0 #e09a12;pointer-events:auto}
.bt-energy::before{content:'';position:absolute;inset:-1rem;border-radius:50%;border:.18rem dashed #ffb938aa;animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.bt-energy b{font-size:2.5rem;font-weight:900;line-height:1;color:#fff;-webkit-text-stroke:.18rem #3d2a00;paint-order:stroke;font-variant-numeric:tabular-nums}
.bt-energy b.long{font-size:1.45rem;-webkit-text-stroke-width:.14rem;white-space:nowrap}
.bt-energy small{position:absolute;bottom:1rem;font-size:.8rem;font-weight:900;color:#3d2a00}
.bt-energy.empty{background:#e9edf4;box-shadow:0 0 0 .4rem #fff,0 .55rem 0 .4rem #e3e8f1,inset 0 -.45rem 0 #d2d9e6}
.bt-energy.empty b{color:#e9edf4;-webkit-text-stroke-color:#5f6886}.bt-energy.empty small{color:#5f6886}
.bt-energy.bump{animation:bump .5s var(--spring)}
.bt-pile{position:absolute;bottom:2.5%;display:grid;place-items:center;width:4.4rem;height:4.4rem;padding:0;border:0;border-radius:1.1rem;background:#fff;box-shadow:0 .25rem 0 #d2d9e6,var(--shadow);cursor:pointer;transition:transform .35s var(--spring)}
.bt-pile:hover{transform:scale(1.1)}
.bt-pile .cri{width:2rem;height:2rem;color:var(--blue)}
.bt-pile b{position:absolute;right:-.4rem;bottom:-.4rem;min-width:1.6rem;height:1.6rem;padding:0 .3rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.85rem;line-height:1.6rem;font-weight:900;text-align:center;box-shadow:0 0 0 .14rem #fff}
.bt-draw{left:2.2%}.bt-discard{right:2.2%}.bt-exhaust{right:8.4%;width:3.4rem;height:3.4rem}.bt-exhaust .cri{color:#d9480f}
.bt-pile.bump{animation:bump .45s var(--spring)}
.bt-end{position:absolute;right:2.6%;bottom:calc(2.5% + 5.8rem);min-width:9.5rem}
.bt-coop{position:absolute;right:1rem;top:calc(var(--hud-h,4.3rem) - .1rem);display:grid;gap:.3rem;z-index:5}
/* 試打（卡牌編輯視窗）：再拿一張、重新開始；放在左上，不擋回合數、出牌順序和右邊的傷害統計。 */
.bt-try{position:absolute;left:calc(1rem + env(safe-area-inset-left,0px));top:calc(var(--hud-h,4.3rem) + .35rem);z-index:41;display:flex;gap:.5rem}
@media (max-aspect-ratio:4/5){.bt-try{left:.6rem;top:calc(var(--hud-h,4.3rem) + 2.2rem);flex-direction:column;align-items:flex-start}}
.bt-turn{position:absolute;left:50%;top:calc(var(--hud-h,4.3rem) - .1rem);transform:translateX(-50%);padding:.3rem 1rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:var(--shadow);font-weight:900;font-size:.85rem;z-index:5}
.bt-meter{position:absolute;right:calc(1rem + env(safe-area-inset-right,0px));top:calc(var(--hud-h,4.3rem) + .35rem);bottom:.8rem;z-index:41;display:flex;flex-direction:column;align-items:flex-end;pointer-events:none}
#app:not([data-scr="s-battle"]) .hud-meter{display:none}
.bt-meter>*{pointer-events:auto}
.hud-meter[aria-expanded=true],.hud-chat[aria-expanded=true]{background:var(--ink);color:#fff;box-shadow:0 .22rem 0 #151a2e,var(--shadow)}
.hud-meter[aria-expanded=true]:hover,.hud-chat[aria-expanded=true]:hover{background:#3a4366;color:#fff}
.hud-meter:focus-visible,.bt-meter-tabs button:focus-visible{outline:.18rem solid var(--blue);outline-offset:.15rem}
.bt-meter-panel{display:flex;flex-direction:column;width:min(max(17.5rem,230px),calc(100vw - 2rem));min-height:0;max-height:100%;padding:.75rem .85rem .7rem;border-radius:1.2rem;background:#fff;color:var(--ink);box-shadow:0 .3rem 0 #e3e8f1,0 1rem 2.4rem #2b335033;transform-origin:85% 0;animation:meterIn .34s var(--spring)}
.bt-meter-panel[hidden]{display:none}
@keyframes meterIn{from{opacity:0;transform:translateY(-.35rem) scale(.94)}to{opacity:1;transform:none}}
.bt-meter-panel header{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem}
.bt-meter-panel header strong{font-size:max(.95rem,14px);font-weight:900;color:var(--ink)}
.bt-meter-panel header small{color:var(--muted);font-size:max(.72rem,11px);font-weight:800}
.bt-meter-tabs{display:flex;flex:none;margin:.45rem 0 .4rem;border-bottom:.1rem solid var(--line2)}
.bt-meter-tabs button{flex:1;margin-bottom:-.1rem;padding:.4rem .2rem .35rem;border:0;border-bottom:.18rem solid transparent;border-radius:0;background:none;color:var(--muted);font:900 max(.8rem,12px) var(--font);cursor:pointer;transition:color .2s,border-color .2s}
.bt-meter-tabs button:hover{background:none;color:var(--ink)}
.bt-meter-tabs button[aria-selected=true]{background:none;color:var(--ink);border-bottom-color:var(--blue)}
.bt-meter-rows{display:grid;align-content:start;gap:.45rem;min-height:0;margin:0;padding:.15rem .1rem;overflow-y:auto;list-style:none;scrollbar-width:thin}
.bt-meter-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;column-gap:.45rem;row-gap:.22rem}
.bt-meter-row .hud-face{grid-row:span 2;width:max(1.95rem,28px);height:max(1.95rem,28px);border-width:.12rem}
.bt-meter-other{display:grid;place-items:center;color:var(--muted)}
.bt-meter-other .cri{width:1rem;height:1rem}
.bt-meter-name{overflow:hidden;color:var(--ink);font-size:max(.8rem,12px);font-weight:900;white-space:nowrap;text-overflow:ellipsis}
.bt-meter-row b{color:var(--ink);font-size:max(.86rem,13px);font-weight:900;font-variant-numeric:tabular-nums}
.bt-meter-row small{min-width:max(2.7rem,38px);color:var(--muted);font-size:max(.7rem,11px);font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.bt-meter-bar{grid-column:2/-1;height:max(.42rem,5px);overflow:hidden;border-radius:99rem;background:var(--panel2);box-shadow:inset 0 0 0 .06rem var(--line2)}
.bt-meter-bar>i{display:block;width:var(--w);height:100%;border-radius:inherit;background:var(--hero);transition:width .5s var(--spring)}
.bt-meter-sum{flex:none;margin:.45rem 0 0;padding-top:.4rem;border-top:.1rem solid var(--line);color:var(--muted);font-size:max(.74rem,11px);font-weight:800;text-align:right}
.bt-queue{position:absolute;left:50%;top:calc(var(--hud-h,4.3rem) + 1.95rem);transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:.3rem;max-width:min(36rem,92vw);margin:0;padding:0;list-style:none;pointer-events:none;z-index:5}
.bt-queue li{display:flex;align-items:center;gap:.3rem;padding:.18rem .55rem .18rem .2rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:var(--shadow);font-size:.74rem;font-weight:800;white-space:nowrap}
.bt-queue li b{display:grid;place-items:center;min-width:1.15rem;height:1.15rem;border-radius:50%;background:var(--c);color:#2b3350;font-size:.68rem;font-weight:900}
.bt-queue li span{color:var(--muted);font-weight:700}
.bt-arrow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:60;overflow:visible}
.bt-arrow path{fill:none;stroke:#2a66d6;stroke-width:9;stroke-linecap:round;stroke-dasharray:1 16;filter:drop-shadow(0 0 0 #fff) drop-shadow(0 .12rem 0 #fff);animation:dash 0.6s linear infinite}
.bt-arrow.hot path{stroke:#e5484d}
.bt-arrow polygon{fill:#2a66d6;stroke:#fff;stroke-width:3;stroke-linejoin:round}
.bt-arrow.hot polygon{fill:#e5484d}
.bt-arrow.friendly path{stroke:#17834a}.bt-arrow.friendly polygon{fill:#17834a}
/* 月圓之夜的排版：沒有主角立繪，敵人站在中間；玩家是左下角的小卡（頭像、生命、格擋、狀態），多人時一人一張。 */
#s-battle[data-layout=moon] .bt-stage{justify-content:center}
#s-battle[data-layout=moon] .bt-enemies{justify-content:center;gap:3rem}
#s-battle[data-layout=moon] .bt-enemies .unit{--sz:18rem}
#s-battle[data-layout=moon] .bt-enemies[data-n="3"] .unit{--sz:14rem}#s-battle[data-layout=moon] .bt-enemies[data-n="4"] .unit,#s-battle[data-layout=moon] .bt-enemies[data-n="5"] .unit{--sz:11rem}
#s-battle[data-layout=moon] .bt-enemies[data-n="5"]{gap:1.5rem}#s-battle[data-layout=moon] .bt-enemies[data-n="6"],#s-battle[data-layout=moon] .bt-enemies[data-n="7"],#s-battle[data-layout=moon] .bt-enemies[data-n="8"]{gap:.6rem}
#s-battle[data-layout=moon] .bt-enemies[data-n="6"] .unit{--sz:9.5rem}#s-battle[data-layout=moon] .bt-enemies[data-n="7"] .unit,#s-battle[data-layout=moon] .bt-enemies[data-n="8"] .unit{--sz:8.2rem}
#s-battle[data-layout=moon] .bt-players{position:absolute;left:1.2rem;top:auto;bottom:-1.5rem;height:auto;z-index:6;flex-direction:column;align-items:stretch;gap:.5rem}
#s-battle[data-layout=moon] .bt-players .unit{--sz:auto;width:15.5rem;height:auto;flex-direction:row;align-items:center;gap:.7rem;padding:.55rem .8rem .55rem .55rem;border-radius:1.3rem;background:#fffffff2;box-shadow:0 .25rem 0 #d2d9e6,var(--shadow);animation:none}
#s-battle[data-layout=moon] .bt-players .unit-figure{flex:none;width:4.4rem;height:4.4rem;border-radius:50%;overflow:hidden;background:color-mix(in srgb,var(--aura,#c0d4f5) 30%,#eef2f8);box-shadow:0 0 0 .2rem #fff,0 0 0 .32rem #d2d9e6;animation:none}
#s-battle[data-layout=moon] .bt-players .unit-figure img{width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:50% 10%;transform:none;filter:none}
#s-battle[data-layout=moon] .bt-players .unit-figure .aura,#s-battle[data-layout=moon] .bt-players .unit-shadow{display:none}
#s-battle[data-layout=moon] .bt-players .unit-emblem{width:100%;margin:0;box-shadow:none}
#s-battle[data-layout=moon] .bt-players .unit-plate{flex:1;width:auto;margin:0;justify-items:stretch}
#s-battle[data-layout=moon] .bt-players .unit-name{justify-self:start}
/* 英雄卡跟著內容變寬：狀態區要有上限，不然狀態一多整張卡蓋到敵人（fb-57014e42） */
#s-battle[data-layout=moon] .bt-players .unit-status{justify-content:flex-start;min-height:0;max-width:15rem}
#s-battle[data-layout=moon] .bt-players .unit-block{left:-1.5rem;top:-.4rem;width:2.1rem;height:2.3rem;transform:scale(0);z-index:2}
#s-battle[data-layout=moon] .bt-players .unit.has-block .unit-block{transform:scale(1)}
#s-battle[data-layout=moon] .bt-players .unit.aimed::before{left:2.75rem;bottom:auto;top:50%;width:5.4rem;transform:translate(-50%,-50%)}
/* 多人：「你／名字」的小牌子、對方的手牌數、結束回合的勾都放進卡片裡，不要壓在邊框上。 */
#s-battle[data-layout=moon] .bt-players .unit-me{position:static;justify-self:start;transform:none;margin-bottom:.1rem;box-shadow:0 0 0 .12rem #fff}
#s-battle[data-layout=moon] .bt-players .unit-handc{top:.55rem;right:.6rem;box-shadow:0 0 0 .1rem #d2d9e6}
#s-battle[data-layout=moon] .bt-players .unit.ended .unit-plate::after{right:auto;left:-1.4rem;top:auto;bottom:-.3rem;width:1.4rem;height:1.4rem;font-size:.8rem}
#s-battle[data-layout=moon] .bt-players .unit-plate{padding-right:2.6rem}
#s-battle[data-layout=moon] .bt-players .hpbar{min-width:5.6rem}
#s-battle[data-layout=moon] .bt-players .unit{width:max-content;min-width:15.5rem}
#s-lobby.still .seat,.still #s-room .room-card,.still #s-room .reward,.still #s-room .pick,.still #s-room .seat,.still #s-end .room-card{animation:none!important}
#s-battle[data-layout=moon] .bt-players .unit.down .unit-figure{transform:none;filter:grayscale(1) opacity(.55)}
.bt-playline{position:absolute;left:0;right:0;top:56%;height:.25rem;background:linear-gradient(90deg,transparent,#2a66d699,transparent);opacity:0;transition:opacity .2s;pointer-events:none}
.bt-playline.on{opacity:1}
.fx-layer{position:absolute;inset:0;pointer-events:none;z-index:70;overflow:hidden}
/* 隕石、藥水的火焰碎片畫在這張 canvas 上（cardRogueStageFx.ts）；戰鬥結束時很快淡掉。 */
.fx-stage{position:absolute;inset:0;width:100%;height:100%;transition:opacity .25s}
.fx-num{position:absolute;font:900 2.6rem/1 var(--font);color:#f03e3e;-webkit-text-stroke:.22rem #fff;paint-order:stroke;text-shadow:0 .25rem 0 #2b335040;animation:num 1.1s var(--out) forwards;white-space:nowrap}
.fx-num.block{color:#2a66d6;font-size:1.8rem}
.fx-num.heal{color:#17834a}
.fx-num.poison{color:#5c940d}
.fx-num.status{font-size:1.25rem;-webkit-text-stroke-width:.16rem;color:#b35c00}
.fx-num.status.bad{color:#0b7285}
.fx-num.big{font-size:3.6rem}
.fx-num.crit{color:#ff8a00;-webkit-text-stroke-color:#2b3350;font-size:4.4rem;animation-duration:1.15s}
.fx-num.crit-tag{color:#ffd43b;-webkit-text-stroke:.2rem #2b3350;font-size:1.9rem;letter-spacing:.04em}
.fx-num.elem{color:var(--el,#fff);-webkit-text-stroke:.18rem var(--el-stroke,#2b3350);font-size:1.5rem}
.fx-num.elem.weak,.fx-num.elem.immune{font-size:1.2rem}
.fx-num.total{color:#ffd43b;-webkit-text-stroke:.24rem #2b3350;font-size:3.2rem;z-index:2}
.fx-num.total.turn-total{animation-name:num-hold}
.st-ico.el{background:#fff;box-shadow:inset 0 0 0 .14rem var(--sc,#5f6886);color:#2b3350;width:auto;padding:0 .4rem;gap:.2rem;display:inline-flex;align-items:center}
.st-ico.el em{font-style:normal;font-weight:900;font-size:.68rem;color:#2b3350}
.st-ico.el .el-dot{width:.55rem;height:.55rem;border-radius:50%;background:var(--sc,#5f6886)}
.st-ico.el .el-pic{width:.95rem;height:.95rem;object-fit:contain}
.fx-num.st-dmg{color:var(--el,#5c940d);-webkit-text-stroke-color:var(--el-stroke,#fff)}
.st-ico.st-custom .el-pic{width:66%;height:66%;object-fit:contain}
.st-ico.st-custom.pale{color:var(--sc-ink,#2b3350);box-shadow:0 .15rem 0 #d2d9e6,inset 0 0 0 .14rem var(--sc,#5f6886)}
@keyframes num{0%{transform:translate(-50%,0) scale(.3);opacity:0}18%{transform:translate(-50%,-1.5rem) scale(1.35);opacity:1}35%{transform:translate(-50%,-2rem) scale(1)}100%{transform:translate(-50%,-4.5rem) scale(.9);opacity:0}}
@keyframes num-hold{0%{transform:translate(-50%,0) scale(.3);opacity:0}12%{transform:translate(-50%,-1rem) scale(1.2);opacity:1}22%{transform:translate(-50%,-1rem) scale(1);opacity:1}85%{transform:translate(-50%,-1.4rem) scale(1);opacity:1}100%{transform:translate(-50%,-2rem) scale(.95);opacity:0}}
.fx-slash{position:absolute;width:12rem;height:12rem;margin:-6rem 0 0 -6rem;background:linear-gradient(135deg,transparent 44%,#fff 47%,#ffc53d 50%,#fff 53%,transparent 56%);filter:drop-shadow(0 0 .3rem #ffb938);animation:slash .35s ease-out forwards}
@keyframes slash{from{clip-path:inset(0 100% 100% 0);opacity:1}to{clip-path:inset(0 0 0 0);opacity:0}}
.fx-burst{position:absolute;width:9rem;height:9rem;margin:-4.5rem 0 0 -4.5rem;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,var(--c,#ffc53d) 30%,transparent 66%);animation:burst .55s var(--out) forwards}
@keyframes burst{from{transform:scale(.2);opacity:1}to{transform:scale(1.6);opacity:0}}
.fx-card{position:absolute;left:0;top:0;font-size:var(--cs,12.6px);z-index:80;pointer-events:none;will-change:transform}
.fx-card.burn .crc{animation:burn .7s ease-in forwards}
@keyframes burn{to{filter:brightness(1.6) sepia(.8) hue-rotate(-20deg) blur(.3rem);opacity:0;transform:scale(1.15)}}
.banner{position:absolute;left:0;right:0;top:38%;z-index:90;display:grid;place-items:center;height:6.5rem;pointer-events:none;opacity:0}
.banner.show{animation:banner 1.15s cubic-bezier(.4,0,.6,1) forwards}
.banner::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#ffffffeb 20%,#ffffffeb 80%,transparent);box-shadow:0 .3rem 0 #e3e8f166}
.banner strong{position:relative;font:900 2.6rem/1 var(--font);letter-spacing:.3em;color:var(--blue);text-shadow:0 .2rem 0 #d6e4ff}
.banner.enemy strong{color:#d93a3a;text-shadow:0 .2rem 0 #ffe0e0}
.banner.win strong{font-size:3.4rem;color:#b35c00;text-shadow:0 .25rem 0 #ffe8a8}
/* 使用卡牌／出招時的影片：蓋住戰場（橫幅之上、彈出視窗之下），點哪裡都能跳過。 */
.use-video{position:absolute;inset:0;z-index:95;display:grid;place-items:center;background:#0b0e17f2;cursor:pointer;animation:fade .18s}
.use-video.out{opacity:0;transition:opacity .18s}
.use-video video{width:100%;height:100%;object-fit:contain;pointer-events:none}
.use-video-wait{position:absolute;left:50%;top:50%;margin:0;transform:translate(-50%,-50%);color:#f4f6fb;font-weight:900;display:none}
.use-video.loading .use-video-wait{display:block;animation:fade .2s .3s both}
.use-video-skip{position:absolute;right:calc(1rem + var(--host-right,0px));bottom:1.2rem;background:linear-gradient(180deg,var(--b1),var(--b2) 55%);color:var(--bt)}
@keyframes banner{0%{opacity:0;transform:scale(.7)}12%{opacity:1;transform:scale(1.06)}20%{transform:scale(1)}74%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(0)}}
.shake{animation:shake .4s ease-out}
@keyframes shake{20%{transform:translate(-.5rem,.3rem)}40%{transform:translate(.4rem,-.3rem)}60%{transform:translate(-.3rem,.2rem)}80%{transform:translate(.2rem,0)}}

/* ---- 特殊效果：倒戈、隱身、變身、召喚物、記號與下一張牌的加成 ---- */
.unit.charmed .unit-figure img,.unit.charmed .unit-emblem{scale:-1 1;filter:drop-shadow(0 0 .2rem #fff) drop-shadow(0 0 .7rem #f783ac)}
.bt-players .unit.charmed{--sz:11.5rem}
.unit.charmed .unit-name{background:#fff0f6;color:#a61e4d;box-shadow:0 .15rem 0 #fcc2d7}
.unit.charmed .unit-figure::after{content:'♥';position:absolute;top:8%;right:14%;font:900 1.5rem/1 var(--font);color:#e64980;-webkit-text-stroke:.14rem #fff;paint-order:stroke;animation:intent-bob 1.6s ease-in-out infinite}
.unit-intent .charm-mark{display:grid;color:#e64980}.unit-intent .charm-mark .cri{width:1.1rem;height:1.1rem}
.unit-intent[data-kind=stunned] .cri{color:#e67700}
.unit.stealthed .unit-figure{opacity:.42;filter:saturate(.6)}
.unit.stealthed .unit-figure::before{content:'';position:absolute;inset:8% 14% 0;border-radius:45%;background:repeating-linear-gradient(115deg,#ffffff00 0 .9rem,#ffffff66 .9rem 1.3rem);animation:stealth 1.8s linear infinite;pointer-events:none}
@keyframes stealth{to{background-position:6rem 0}}
.unit.dodge .unit-figure{animation:dodge .5s var(--out)}
@keyframes dodge{40%{transform:translateX(-2.2rem) skewX(-8deg);opacity:.5}}
.unit.formed .unit-figure img[data-form],.unit.formed .unit-emblem[data-form]{animation:pose-in .55s var(--spring)}
.st-ico .st-emoji{font-style:normal;font-size:1.05rem;line-height:1}
.st-ico.mark{--sc:#b35c00}
.st-ico.mod{width:auto;min-width:1.7rem;padding:0 .4rem;background:#fff4d6;color:#8a4b00;box-shadow:0 .15rem 0 #f0c674}
.st-ico.mod em{font-style:normal;font-size:.72rem;font-weight:900;white-space:nowrap}
.st-ico.mod.ban{background:#ffe3e3;color:#a61e1e;box-shadow:0 .15rem 0 #f1a3a3;padding-right:.75rem;margin-right:.3rem}
.st-ico.timer{--sc:#1971c2;border-radius:50%}
.st-ico.timer.swallow{--sc:#8a4b00;background:#fff4d6;box-shadow:0 0 0 .14rem #c2410c}
.st-ico.swallow img{width:70%;height:70%;object-fit:contain}
.st-ico.immune::after{content:'';position:absolute;left:.25rem;right:.25rem;top:calc(50% - .08rem);height:.16rem;border-radius:99rem;background:var(--sc);box-shadow:0 0 0 .1rem #fff;transform:rotate(-45deg)}
.unit-summons{position:absolute;bottom:calc(5.4rem + var(--st-extra,0px));left:50%;translate:-50% 0;z-index:4;display:flex;flex-direction:row;align-items:flex-end;gap:.5rem;max-width:calc(100% + .8rem);padding:.7rem .45rem 1.8rem;overflow:auto hidden;scrollbar-width:thin;scrollbar-color:#2b335040 transparent;overscroll-behavior-x:contain;pointer-events:auto}
.unit-summons:empty{display:none}
/* 這一邊只有一個人（一個人玩、玩家對戰的對手）：旁邊沒有別人，那一排可以比他寬一些 */
@media (min-width:901px){.bt-side[data-n="1"] .unit-summons{translate:none;max-width:calc(100% + 9rem)}.bt-players[data-n="1"] .unit-summons{left:0}.bt-enemies[data-n="1"] .unit-summons{left:auto;right:0}}
/* 多人時腳邊有名字牌（.unit-me）與手牌數：排在它們上面 */
.unit:has(.unit-plate>.unit-me:not([hidden])) .unit-summons{bottom:calc(7.1rem + var(--st-extra,0px))}
/* 狀態多到換行（fb-dc453188）：名字牌往上長，召喚物那一排跟著往上移（--st-extra 是多出來那幾行的高度，一行時是 0） */
/* 召喚物在角色腳邊橫向平排（fb-fd06e5fb）：每一隻下面直接寫攻擊與生命；排不下先縮小（--summon-k），還是放不下就橫向捲動 */
.unit-summons>.summon{flex:none}
.unit-summons>.summon:first-child{margin-left:auto}.unit-summons>.summon:last-child{margin-right:auto}
.unit-summons.over{-webkit-mask:linear-gradient(90deg,#000 calc(100% - 1.4rem),#0000);mask:linear-gradient(90deg,#000 calc(100% - 1.4rem),#0000)}
.summon{--summon-x:calc(var(--summon-k,1) * var(--summon-scale,1) * var(--summon-f,1));--summon-d:max(1.9rem,calc(3rem * var(--summon-x)));position:relative;display:flex;justify-content:center;min-width:2.7rem;cursor:help;animation:summon-in .55s var(--spring)}
.summon-pic{display:grid;place-items:center;width:var(--summon-d);height:var(--summon-d);overflow:hidden;border-radius:50%;background:#fff;box-shadow:0 .2rem 0 #d2d9e6,0 .4rem .9rem #2b335026,inset 0 0 0 .16rem #e3e8f1;color:var(--ink)}
.summon.weapon .summon-pic{border-radius:.8rem;background:#fff4d6;box-shadow:0 .2rem 0 #f0c674,0 .4rem .9rem #2b335026}
.summon.totem .summon-pic{border-radius:.8rem .7rem 1.1rem 1.1rem;background:#e6fcf5;box-shadow:0 .2rem 0 #96f2d7,0 .4rem .9rem #2b335026}
.summon-pic img{width:100%;height:100%;object-fit:contain}
.summon-pic i{font-style:normal;font-size:.8rem;font-weight:900;line-height:1.1;color:var(--ink);text-align:center;padding:0 .2rem}
.summon-pic .cri{width:55%;height:55%}
/* 攻擊、生命掛在圖下面（不算進召喚物的框，按住拖的是圖） */
.summon-atk,.summon-hp{position:absolute;left:50%;translate:-50% 0;z-index:1;display:flex;align-items:center;justify-content:center;gap:.05rem;min-width:1.2rem;height:1.05rem;padding:0 .28rem;border-radius:99rem;color:#fff;font-size:.66rem;font-weight:900;line-height:1.05rem;white-space:nowrap;font-variant-numeric:tabular-nums;box-shadow:0 0 0 .12rem #fff}
.summon-atk{top:calc(var(--summon-d) - .5rem);background:#d93a3a}
.summon-hp{top:calc(var(--summon-d) + .67rem);background:#17834a}
.summon-atk[hidden]+.summon-hp{top:calc(var(--summon-d) - .5rem)}
.summon-atk .cri{width:.7rem;height:.7rem}
.summon-turns{position:absolute;top:-.35rem;right:-.35rem;z-index:1;min-width:1.1rem;height:1.1rem;border-radius:99rem;background:var(--ink);color:#fff;font:900 .62rem/1.1rem var(--font);font-style:normal;text-align:center;box-shadow:0 0 0 .12rem #fff}
.summon [hidden]{display:none}
/* 每回合攻擊次數不是固定 1 次的召喚物（fb-fd06e5fb）：圖的右下角寫「×次數」 */
.summon-times{position:absolute;top:calc(var(--summon-d) - 1.5rem);right:-.5rem;z-index:1;min-width:1.35rem;height:1.05rem;padding:0 .2rem;border-radius:99rem;background:#ffd43b;color:#2b3350;font:900 .62rem/1.05rem var(--font);font-style:normal;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;box-shadow:0 0 0 .12rem #fff}
/* 強化卡給召喚物的格擋（fb-fd06e5fb）：左上角的小盾牌寫數字，跟角色的格擋同色 */
.summon-block{position:absolute;top:-.45rem;left:-.45rem;z-index:1;display:grid;place-items:center;width:1.3rem;height:1.4rem;pointer-events:none}
.summon-block .cri{position:absolute;inset:0;width:100%;height:100%;color:#1c4a9e;filter:drop-shadow(0 .1rem 0 #fff)}
.summon-block .cri path{fill:#2a66d6}
.summon-block b{position:relative;color:#fff;font-size:.56rem;font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
/* 拿著可以給召喚物的強化卡：可以接的召喚物標綠框，指到的那隻加深、放大一點（跟選隊友同色） */
.summon.buffable{cursor:copy}
.summon.buffable .summon-pic{outline:.18rem solid #2fb47a;outline-offset:.14rem}
.summon.buffaim{scale:1.08}
.summon.buffaim .summon-pic{outline-color:#17834a;outline-width:.24rem}
.summon.figure.buffable .summon-pic{outline:none}.summon.figure.buffable .summon-pic img{filter:drop-shadow(0 0 .35rem #2fb47a) drop-shadow(0 .35rem .35rem #2b335038)}
/* 可以指定攻擊、可以選來用牌的對手召喚物標紅框，指到的那隻加深、放大一點 */
.summon.hitable{cursor:crosshair}
.summon.hitable .summon-pic{outline:.18rem solid #d93a3a;outline-offset:.14rem}
.summon.hitaim{scale:1.08}
.summon.hitaim .summon-pic{outline-color:#a81e1e;outline-width:.24rem}
.summon.figure.hitable .summon-pic{outline:none}.summon.figure.hitable .summon-pic img{filter:drop-shadow(0 0 .1rem #fff) drop-shadow(0 0 .14rem #d93a3a) drop-shadow(0 0 .3rem #d93a3a)}
.unit-summons.pick-row{flex-wrap:wrap-reverse;justify-content:center;gap:.9rem .1rem;width:max-content;max-width:calc(100% + 1.6rem);padding-inline:0;overflow:visible;-webkit-mask:none;mask:none}
.summon.figure.hitaim .summon-pic img{filter:drop-shadow(0 0 .2rem #fff) drop-shadow(0 0 .6rem #a81e1e)}
.summon.figure.buffaim .summon-pic img{filter:drop-shadow(0 0 .2rem #fff) drop-shadow(0 0 .6rem #17834a)}
/* 點召喚物放大（fb-fd06e5fb）：同一邊有兩隻以上時，點到的那隻放大、其他暫時縮小；點旁邊、出手後回復。放大有上限，不會蓋滿畫面 */
.summon{touch-action:manipulation}
.summon-pic{transition:width .2s ease,height .2s ease}
.sum-focus .summon{--summon-f:.72}
.sum-focus .summon.focus{--summon-f:1.45;z-index:2}
.sum-focus .summon.focus{--summon-d:min(4.6rem,max(1.9rem,calc(3rem * var(--summon-x))))}
.sum-focus .summon.figure.focus{--summon-d:min(7rem,max(2.6rem,calc(5rem * var(--summon-x))))}
/* 召喚物身上的狀態（fb-dc453188）：圖上面的小圖示，一排 3 個、從下往上排；有狀態時那一排上面多留高度，捲動框不會切到 */
.unit-summons.has-st{padding-top:calc(.7rem + var(--summon-st-rows,1) * 1.1rem)}
.summon-st{position:absolute;bottom:calc(100% + .45rem);left:50%;translate:-50% 0;z-index:1;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:.15rem .12rem;width:calc(3 * .95rem + 2 * .12rem);pointer-events:none}
.st-mini{position:relative;display:grid;place-items:center;width:.95rem;height:.95rem;border-radius:.3rem;background:#fff;color:var(--sc,#5f6886);box-shadow:0 .1rem 0 #d2d9e6;font-style:normal}
.st-mini .cri{width:.7rem;height:.7rem}
.st-mini b{position:absolute;right:-.3rem;bottom:-.3rem;min-width:.75rem;height:.75rem;padding:0 .12rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.5rem;line-height:.75rem;font-weight:900;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
/* 有自己去背圖的召喚物：不要圓牌，直接站在主人腳邊 */
.summon.figure{--summon-d:max(2.6rem,calc(5rem * var(--summon-x)))}
.summon.figure .summon-pic{overflow:visible;border-radius:0;background:none;box-shadow:none}
.summon.figure.weapon .summon-pic{width:calc(var(--summon-d) * .75)}
.summon.figure .summon-pic img{filter:drop-shadow(0 .35rem .35rem #2b335038)}
.summon.figure .summon-turns{top:0;right:0}
.unit[data-side=e] .summon.figure .summon-pic img{scale:-1 1}
.unit[data-side=p] .summon.figure.like .summon-pic img{scale:-1 1}.unit[data-side=e] .summon.figure.like .summon-pic img{scale:1 1}
.summon.act{animation:summon-act .45s var(--spring)}
.summon.stealthed .summon-pic{opacity:.45;filter:saturate(.6)}
.summon.cmd{cursor:grab;touch-action:pan-x}
/* 拖召喚物去攻擊是按著圖拖；排太長要捲動時，手指按在下面的攻擊、生命上左右滑 */
.summon.cmd .summon-pic{touch-action:none}
.summon.cmd .summon-pic{outline:.18rem solid #f5a524;outline-offset:.14rem;animation:summon-ready 1.6s ease-in-out infinite}
.summon.figure.cmd .summon-pic{outline:none;animation:none}.summon.figure.cmd .summon-pic img{filter:drop-shadow(0 0 .35rem #f5a524) drop-shadow(0 .35rem .35rem #2b335038)}
.summon.cmd.aiming{cursor:grabbing;scale:1.08}
.summon.cmd.aiming .summon-pic{outline-color:#d93a3a;animation:none}
.summon.spent{filter:grayscale(.7);opacity:.72}
@keyframes summon-ready{50%{outline-offset:.3rem}}
.summon.hit{animation:hit .38s ease-out}
@keyframes summon-in{from{transform:scale(0) rotate(-30deg)}}
@keyframes summon-act{40%{transform:scale(1.25) translateY(-.4rem)}}
#s-battle[data-layout=moon] .bt-players .unit-summons{position:static;translate:none;flex:0 1 auto;min-width:0;max-width:100%;margin-left:.2rem;padding:.4rem .4rem 1.8rem}
#s-battle[data-layout=moon] .bt-players .unit-summons.has-st{padding-top:calc(.4rem + var(--summon-st-rows,1) * 1.1rem)}
#s-battle[data-layout=moon] .bt-players .summon{--summon-d:2.2rem}
#s-battle[data-layout=moon] .bt-players .summon.figure{--summon-d:2.6rem}

/* ---- 特殊效果的演出（api.vfx）：粗線、平塗、圓圓的，跟遊戲介面同一套 ---- */
.vfx{position:absolute;pointer-events:none}
.vfx-dot{display:grid;place-items:center;margin:-.6rem 0 0 -.6rem;width:1.2rem;height:1.2rem;font:900 1.4rem/1 var(--font);animation:vfx-fly-out .75s var(--dl,0ms) var(--out) both}
@keyframes vfx-fly-out{0%{transform:translate(0,0) scale(.3) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1) rotate(var(--rot,0deg));opacity:0}}
.vfx-ember{border-radius:50%;background:#ffa94d;box-shadow:0 0 0 .14rem #fff3bf}
.vfx-flame{width:1.5rem;height:2rem;margin:-1rem 0 0 -.75rem;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(circle at 50% 70%,#ffe066 0 28%,#ff922b 30% 60%,#f03e3e 62%);border:.14rem solid #2b3350;animation-duration:.9s}
.vfx-shard{width:.8rem;height:1.6rem;margin:-.8rem 0 0 -.4rem;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:linear-gradient(#e7f5ff,#74c0fc)}
.vfx-plus{color:#2fb47a;-webkit-text-stroke:.14rem #fff;paint-order:stroke;animation-duration:1s}
.vfx-heart{color:#f06595;-webkit-text-stroke:.14rem #fff;paint-order:stroke;animation-duration:1s}
.vfx-star{color:#fcc419;-webkit-text-stroke:.14rem #fff;paint-order:stroke}
.vfx-bub{border-radius:50%;background:#b2f2bb99;box-shadow:inset 0 0 0 .14rem #2f9e44;animation-duration:1s}
.vfx-bub.bubble,.vfx-bub.water{background:#a5d8ff99;box-shadow:inset 0 0 0 .14rem #1c7ed6}
.vfx-puff{width:2.4rem;height:2.4rem;margin:-1.2rem 0 0 -1.2rem;border-radius:50%;background:#dee2e6;box-shadow:inset 0 -.3rem 0 #ced4da;animation-duration:.8s}
.vfx-rock{width:1.8rem;height:1.6rem;margin:-.8rem 0 0 -.9rem;border-radius:40% 55% 45% 50%;background:#a9a39b;border:.18rem solid #2b3350;animation:vfx-drop .45s var(--dl,0ms) ease-in both}
.vfx-boom{width:10rem;height:10rem;margin:-5rem 0 0 -5rem;border-radius:50%;background:radial-gradient(circle,#fff 0 16%,#ffe066 18% 34%,var(--c,#ff922b) 36% 58%,transparent 60%);animation:burst .6s var(--out) forwards}
.vfx-boom.big{width:15rem;height:15rem;margin:-7.5rem 0 0 -7.5rem}
.vfx-bolt{width:3rem;height:var(--h,60vh);margin-left:-1.5rem;transform:translateY(-100%);animation:vfx-blink .38s steps(2) both}
.vfx-bolt svg{width:100%;height:100%;overflow:visible}
.vfx-bolt path{fill:#ffe066;stroke:#2b3350;stroke-width:2.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
@keyframes vfx-blink{0%,60%{opacity:1}30%,100%{opacity:0}}
.vfx-ring{width:6rem;height:6rem;margin:-3rem 0 0 -3rem;border-radius:50%;border:.35rem solid #74c0fc;animation:burst .55s var(--out) forwards}
.vfx-beam{height:1.2rem;width:var(--w);margin-top:-.6rem;border-radius:99rem;transform:rotate(var(--a));transform-origin:0 50%;background:linear-gradient(90deg,#fff,var(--c,#74c0fc) 30%,#fff);box-shadow:0 0 0 .18rem #2b3350;animation:vfx-beam .5s var(--out) both}
@keyframes vfx-beam{0%{clip-path:inset(0 100% 0 0)}45%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
.vfx-pillar{width:6rem;height:100vh;margin-left:-3rem;transform:translateY(-100%);background:linear-gradient(90deg,#fff9db00,#fff3bf 30%,#fff 50%,#fff3bf 70%,#fff9db00);animation:vfx-pillar .6s var(--out) both}
@keyframes vfx-pillar{0%{transform:translateY(-100%) scaleX(0)}30%{transform:translateY(-100%) scaleX(1)}100%{transform:translateY(-100%) scaleX(.2);opacity:0}}
.vfx-dome{width:12rem;height:12rem;margin:-8rem 0 0 -6rem;border-radius:50% 50% 40% 40%;border:.3rem solid var(--c,#4dabf7);background:radial-gradient(circle at 35% 30%,#ffffffaa,#a5d8ff44 60%);animation:vfx-dome .6s var(--spring) both}
@keyframes vfx-dome{0%{transform:scale(.2);opacity:0}40%{transform:scale(1.05);opacity:1}100%{transform:scale(1);opacity:0}}
.vfx-swirl{width:9rem;height:9rem;margin:-4.5rem 0 0 -4.5rem;border-radius:50%;border:.3rem solid transparent;border-top-color:#63e6be;border-left-color:#c3fae8;animation:vfx-swirl .6s var(--dl,0ms) linear both}
@keyframes vfx-swirl{from{transform:rotate(0) scale(.4);opacity:1}to{transform:rotate(540deg) scale(1.3);opacity:0}}
.vfx-portal{width:9rem;height:3rem;margin:-1.5rem 0 0 -4.5rem;border-radius:50%;border:.3rem solid #4dabf7;background:radial-gradient(closest-side,#d0ebff,#74c0fc88 70%,transparent);box-shadow:0 0 0 .2rem #fff;animation:vfx-portal .7s var(--out) both}
.vfx-portal.small{width:5rem;height:1.6rem;margin:-.8rem 0 0 -2.5rem}
@keyframes vfx-portal{0%{transform:scale(0)}35%{transform:scale(1.1)}100%{transform:scale(.6);opacity:0}}
.vfx-drop{width:.5rem;height:1.4rem;margin-left:-.25rem;border-radius:99rem;background:#74c0fc;top:0!important;animation:vfx-rain .55s var(--dl,0ms) ease-in both}
.vfx-drop.glyph{width:auto;height:auto;background:none;font-size:2rem;line-height:1}
@keyframes vfx-rain{from{transform:translateY(-12vh);opacity:0}15%{opacity:1}to{transform:translateY(var(--fall));opacity:1}}
@keyframes vfx-drop{from{transform:translateY(-60vh) rotate(-90deg)}to{transform:translateY(0) rotate(0)}}
.vfx-fly{display:grid;place-items:center;transform:translate(-50%,-50%)}
.vfx-proj b{display:block;width:1.6rem;height:1.6rem;border-radius:50%;background:#ffd43b;border:.18rem solid #2b3350}
.vfx-proj i,.vfx-orb i{font-style:normal;font-size:2.1rem;line-height:1}
.vfx-orb{width:1.5rem;height:1.5rem;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#f783ac 60%);box-shadow:0 0 0 .16rem #fff,0 0 1rem #f783ac}
.vfx-orb.alt{background:radial-gradient(circle at 35% 35%,#fff,#4dabf7 60%);box-shadow:0 0 0 .16rem #fff,0 0 1rem #4dabf7}
.vfx-orb.steal{background:radial-gradient(circle at 35% 35%,#fff,#fcc419 60%);box-shadow:0 0 0 .16rem #fff,0 0 1rem #fcc419}
.vfx-orb.steal:has(i){width:auto;height:auto;background:none;box-shadow:none}
.vfx-orb.summon{width:1rem;height:1rem;background:#ffd43b;box-shadow:0 0 0 .14rem #2b3350}
.vfx-flash{position:absolute;inset:0;background:var(--c,#fff);animation:vfx-flash .5s ease-out both}
.vfx-flash.dark{background:radial-gradient(circle,transparent 30%,var(--c,#1d2340) 85%);animation-duration:.8s}
@keyframes vfx-flash{0%{opacity:0}20%{opacity:.75}100%{opacity:0}}

/* ---- 卡牌的攻擊特效（card.fx）：作者的特效圖，飛、落、爆開、發光都由 playCardFx 用 Web Animations 演 ---- */
.cfx{width:var(--s);height:var(--s);margin:calc(var(--s) / -2) 0 0 calc(var(--s) / -2);will-change:transform,opacity}
.cfx img{display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 .25rem .35rem #2b335040)}
.cfx.glow img{filter:drop-shadow(0 0 .6rem #ffffffe6) drop-shadow(0 0 1.3rem #ffffff8c)}
.cfx-hit{width:4.6rem;height:4.6rem;margin:-2.3rem 0 0 -2.3rem;border-radius:50%;background:radial-gradient(circle,#fff 0 20%,#ffe39acc 34%,transparent 68%);animation:burst .42s var(--out) forwards}

/* ---- AI 即興技能：玩家當場說一句話 ---- */
.improv{width:min(30rem,100%);padding:1.3rem 1.3rem 1.1rem;animation:pop .45s var(--spring)}
.improv-head{display:flex;align-items:center;gap:.7rem}
.improv-head>.cri{flex:none;width:2.6rem;height:2.6rem;padding:.45rem;border-radius:1rem;background:#fff4d6;color:#b35c00}
.improv-head h3{margin:0;font:900 1.25rem/1.2 var(--font);color:var(--ink)}
.improv-head small{color:var(--muted);font-weight:800}
.improv .note{text-align:left;margin:.7rem 0}
.improv-row{display:flex;gap:.5rem}
.improv-row input{flex:1;min-width:0;height:2.9rem;padding:0 1rem;border:0;border-radius:1rem;background:var(--panel2);color:var(--ink);font:800 1rem var(--font);box-shadow:inset 0 0 0 .14rem var(--line2);outline:none;-webkit-user-select:text;user-select:text}
.improv-row input:focus-visible{box-shadow:inset 0 0 0 .18rem var(--blue)}
.improv-row input.shake{animation:shake .4s ease-out}
.improv-row .icon-btn{height:2.9rem;width:2.9rem}
.improv-row .icon-btn.on{background:#d93a3a;color:#fff;box-shadow:0 .22rem 0 #a51d1d}
.improv-ideas{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.7rem}
.improv-wait{display:flex;align-items:center;justify-content:center;gap:.4rem;margin:.8rem 0 0;color:#8a4b00;font-weight:900}
.improv-wait .cri{width:1.2rem;height:1.2rem;animation:spin 1.2s linear infinite}
.improv-wait[hidden]{display:none}
.improv-actions{display:flex;justify-content:flex-end;gap:.6rem;margin-top:1rem}
.improv.busy .improv-ideas,.improv.busy .improv-actions{opacity:.45;pointer-events:none}
/* 即興技能暫時收起來：左邊中間一顆「看戰場」，收起來後同一個位置換成「繼續說技能」。直放的手機左邊沒空位，改放在狀態列下面。 */
.improv[hidden]{display:none}
.improv-eye{position:absolute;z-index:1;left:max(1.2rem,env(safe-area-inset-left,0px));top:50%;translate:0 -50%;pointer-events:auto}
.improv-over.folded .improv-eye{box-shadow:0 .28rem 0 var(--b3),0 0 0 .22rem #fff,0 .8rem 1.6rem #2b335040}
@media (max-aspect-ratio:4/5){.improv-eye{top:calc(var(--hud-h,4.3rem) + 4rem);left:.8rem;translate:none}.btn.small.improv-eye{min-height:max(2.6rem,42px);font-size:max(.95rem,14px)}}

/* ---- 覆蓋層：獎勵、選牌、牌組、商店、休息、事件、寶箱、結算 ---- */
.overlay{position:absolute;inset:0;z-index:100;display:grid;place-items:center;padding:4.5rem 1rem 1rem;background:#2b335066;-webkit-backdrop-filter:blur(.35rem);backdrop-filter:blur(.35rem);animation:fade .3s}
@keyframes fade{from{opacity:0}}
.room{position:absolute;inset:0;display:grid;place-items:center;padding:max(4.6rem,calc(var(--hud-h,4.3rem) + .8rem)) 1rem max(1.2rem,calc(env(safe-area-inset-bottom,0px) + 1rem));overflow:auto}
.room-card{position:relative;width:min(58rem,100%);padding:1.6rem;animation:pop .55s var(--spring)}
@keyframes pop{from{transform:scale(.85) translateY(1.5rem);opacity:0}}
.room-title{display:flex;align-items:center;gap:.7rem;margin:0 0 1rem}
.room-title h2{margin:0;font:900 1.8rem/1.1 var(--font);letter-spacing:.06em;color:var(--ink)}
.room-title .cri{width:2.2rem;height:2.2rem;padding:.35rem;border-radius:.8rem;background:#fff4d6;color:#b35c00}
.room-foot{display:flex;flex-wrap:wrap;justify-content:center;gap:.8rem;margin-top:1.3rem}
/* 面板比畫面高時（手機、遺物很多）：遮罩可以上下捲，面板從頂端排起，最上面不會被切掉；放得下時照舊置中。 */
.overlay{overflow-y:auto;overscroll-behavior:contain}
.overlay>.room-card,.overlay>div:not(.panel),.room>.room-card{align-self:start;margin-block:auto}
/* 長清單的面板（賣出遺物、看牌組／選牌，Discord 夜影如月 12-05）：面板最高到畫面可用高度，清單自己捲，標題、說明和按鈕一直看得到。
   清單留一點內距，按鈕滑過時往右移和陰影才不會被捲動範圍切掉。 */
.list-panel{display:flex;flex-direction:column;max-height:calc(100vh - 5.5rem);max-height:calc(100dvh - 5.5rem)}
.list-panel>*{flex:none}
.list-panel>:is(.reward-list,.deck-grid){flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-width:thin}
.list-panel>.reward-list{width:100%;max-width:31rem;margin:-.3rem auto;padding:.3rem .8rem .5rem .3rem}
/* 作者設的房間外觀（run.roomLook，Discord 夜影如月 11-30）：戰利品、營火、商店、奇遇、寶箱都在 #s-room。
   顏色由播放器算好放在 #s-room 的變數上（字色照底色挑 4.5:1）；選項一直是實心的，面板透明時字也看得清楚。 */
#s-room[data-look-bg]{background:var(--room-color,transparent) var(--room-img,none) 50% 50%/cover no-repeat}
@media (orientation:portrait){#s-room[data-look-bg]{background-image:var(--room-img-tall,none)}}
#s-room[data-look-panel] .panel{--ink:var(--room-ink);--muted:var(--room-muted);--panel2:var(--room-soft);--line:var(--room-line);--line2:var(--room-line2);background:var(--room-panel);color:var(--room-ink);box-shadow:0 .35rem 0 var(--room-line2),0 1.2rem 3rem #0e122633;-webkit-backdrop-filter:blur(.3rem);backdrop-filter:blur(.3rem)}
#s-room[data-look-panel] :is(.reward,.choice-big,.event-choice,.shop-item,.sub-opt){background:var(--room-card);color:var(--room-ink);box-shadow:0 .22rem 0 var(--room-line2),inset 0 0 0 .12rem var(--room-line)}
#s-room[data-look-panel] :is(.reward,.choice-big,.event-choice,.shop-item,.sub-opt):is(:hover,:focus-visible){box-shadow:0 .22rem 0 var(--room-line2),inset 0 0 0 .16rem var(--room-b2,#2a66d6)}
#s-room[data-look-panel] .event-choice.picked{box-shadow:0 .22rem 0 #e09a12,inset 0 0 0 .18rem #ffb938}
#s-room[data-look-panel] .event-choice.locked{background:var(--room-soft);box-shadow:inset 0 0 0 .12rem var(--room-line2)}
#s-room[data-look-panel] .sub-opt.chosen{box-shadow:0 .3rem 0 var(--room-line2),inset 0 0 0 .22rem #e09a12}
#s-room[data-look-panel] .relic b{background:#2b3350}
#s-room[data-look-panel] .panel .hud-stat{color:#1d2236}
#s-room[data-look-panel] .reward .ri .cri{color:var(--room-ink)}
#s-room[data-look-panel] .btn.ghost{--b1:var(--room-card);--b2:var(--room-card);--b3:var(--room-line2);--bt:var(--room-ink);box-shadow:0 .28rem 0 var(--b3),0 .5rem 1rem #0e12261f,inset 0 0 0 .12rem var(--room-line)}
#s-room[data-look-see] .panel :is(.room-title h2,.note,.event-text,.duel-given){text-shadow:0 0 .2em var(--room-card),0 0 .45em var(--room-card),0 0 .8em var(--room-card)}
#s-room[data-look-btn] .btn:not(.ghost,.blue,.purple,.red,.green,:disabled){--b1:var(--room-b1);--b2:var(--room-b2);--b3:var(--room-b3);--bt:var(--room-bt)}
#s-room[data-look-btn] .btn.ghost:not(:disabled){box-shadow:0 .28rem 0 var(--room-b3),0 .5rem 1rem #0e12261f,inset 0 0 0 .14rem var(--room-b2)}
.lobby-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem;margin:1rem 0 .4rem}
.mode-chip{display:flex;align-items:flex-start;gap:.65rem;padding:.8rem .9rem;border:.14rem solid var(--line);border-radius:1.1rem;background:#fff;color:var(--ink);font:inherit;text-align:left;cursor:pointer;transition:transform .3s var(--spring),border-color .2s}
.mode-chip:hover{transform:translateY(-.1rem)}
.mode-chip>.cri{flex:none;width:1.6rem;height:1.6rem;padding:.3rem;border-radius:.7rem;background:var(--panel2);color:var(--ink)}
.mode-chip span{display:grid;gap:.15rem}
.mode-chip b{font-size:.98rem;font-weight:900}
.mode-chip small{color:var(--muted);font-size:.78rem;font-weight:700;line-height:1.45}
.mode-chip[aria-pressed="true"]{border-color:var(--blue);background:#eef4ff}
.mode-chip[aria-pressed="true"]>.cri{background:var(--blue);color:#fff}
.mode-chip[data-mode="pvp"][aria-pressed="true"]{border-color:var(--red);background:#fff1f1}
.mode-chip[data-mode="pvp"][aria-pressed="true"]>.cri{background:var(--red);color:#fff}
.mode-chip[aria-disabled="true"]{cursor:default}.mode-chip[aria-disabled="true"]:hover{transform:none}
.mode-chip:focus-visible{outline:.15rem solid var(--blue);outline-offset:.15rem}
.lobby-turns{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .7rem;margin:.5rem 0 .3rem;color:var(--ink)}
.lobby-turns>span{font-size:.85rem;font-weight:900}
.lobby-turns>small{flex:1 1 12rem;color:var(--muted);font-size:.76rem;font-weight:700;line-height:1.4}
.turns-seg{display:flex;border:.12rem solid var(--line2);border-radius:0;background:#fff}
.turns-chip{padding:.35rem .85rem;border:0;border-radius:0;background:#fff;color:var(--ink);font:inherit;font-size:.82rem;font-weight:800;cursor:pointer}
.turns-chip+.turns-chip{border-left:.12rem solid var(--line2)}
.turns-chip:hover{background:var(--panel2);color:var(--ink)}
.turns-chip[aria-pressed="true"]{background:var(--blue);color:#fff}
.turns-chip[aria-disabled="true"]{cursor:default}.turns-chip[aria-disabled="true"]:hover{background:#fff;color:var(--ink)}
.turns-chip[aria-disabled="true"][aria-pressed="true"]:hover{background:var(--blue);color:#fff}
.turns-chip:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem}
.dev-seg{flex-wrap:wrap;width:fit-content;max-width:100%;border-color:#7d87a6}
.dev-seg[hidden]{display:none}
.dev-seg .turns-chip+.turns-chip{border-left-color:#7d87a6}
.dev-panel>.dev-seg,.dev-panel>.dev-row{margin-bottom:.7rem}
.dev-list{display:grid;gap:.4rem;max-height:min(50vh,26rem);margin:.7rem 0;padding:.15rem;overflow-y:auto}
.dev-row{display:grid;gap:.3rem;color:var(--ink);text-align:left}
.dev-row>b{font-size:.85rem}
.dev-row>span{display:flex;flex-wrap:wrap;gap:.35rem}
.dev-item{display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.45rem .75rem;border:.12rem solid #7d87a6;border-radius:.7rem;background:#fff;color:var(--ink);font:inherit;font-size:.9rem;text-align:left;cursor:pointer}
.dev-item small{color:var(--muted);font-weight:700}
.dev-item:hover{background:var(--panel2)}
.dev-item:active{background:var(--line)}
.dev-item:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem}
.lobby-mode-note{margin:0 0 .4rem}
.lobby-card [data-coop-stage]{margin:.5rem 0}
.lobby-card [data-coop-stage] h3{margin:0;overflow-wrap:anywhere}
.unit.active-turn .aura{opacity:.95;background:radial-gradient(closest-side,#ffd25e,transparent)}
.unit.active-turn .unit-me::after{content:'';display:inline-block;width:.45rem;height:.45rem;margin-left:.35rem;border-radius:50%;background:#e5484d;box-shadow:0 0 0 .14rem #fff;vertical-align:.08rem;animation:mic-on 1.1s ease-in-out infinite}
.duel-given{display:flex;align-items:center;justify-content:center;gap:.4rem;margin:.45rem 0;color:var(--ink);font-weight:700}
.duel-given .cri{width:1.05rem;height:1.05rem;color:var(--blue)}
.duel-cards{max-height:min(46vh,30rem);margin-top:.6rem}
.duel-rows{display:grid;gap:.4rem;margin:.9rem 0 .2rem}
.duel-row{display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:.55rem;padding:.55rem .8rem;border-radius:.9rem;background:var(--panel2);color:var(--ink);font-size:.9rem}
.duel-row small{color:var(--muted);font-weight:700}
.duel-row>span:last-child{display:inline-flex;align-items:center;gap:.3rem;font-weight:800}
.duel-row.won{background:#fff4d6;color:#5a3b00}
.duel-row.won small{color:#6b4a00}
.duel-row .cri{width:1.05rem;height:1.05rem}
.duel-dot{width:.7rem;height:.7rem;border-radius:50%;background:var(--c);box-shadow:0 0 0 .14rem #2b335040}
.wait-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;margin-top:1rem}
.wait-actions .cri{width:1.05rem;height:1.05rem}
.map-wait .btn{flex:none}.map-wait .cri{width:1rem;height:1rem}
.map-wait.peek{background:#fff;color:var(--ink)}
.map-ping{position:absolute;z-index:3;width:3.3rem;height:3.3rem;margin:-1.65rem 0 0 -1.65rem;border:.28rem solid var(--c);border-radius:50%;box-shadow:0 0 0 .14rem #2b335066;pointer-events:none;animation:map-ping 1.6s ease-out forwards}
@keyframes map-ping{0%{scale:.5;opacity:1}70%{opacity:.85}100%{scale:2.1;opacity:0}}
.bt-wait{position:absolute;right:2.6%;bottom:calc(2.5% + 9.6rem)}
.bt-wait .wait-actions{margin:0;justify-content:flex-end}
.unit-peek{position:absolute;z-index:6;top:0;left:50%;font-size:clamp(5px,.5rem,8px);transform:translate(calc(-50% + var(--dx,0px)),-22%);pointer-events:none;filter:drop-shadow(0 .5rem .7rem #2b335047);animation:fade .2s}
.unit-peek .peek-tag{position:absolute;z-index:2;left:50%;top:0;transform:translate(-50%,-115%);display:inline-flex;align-items:center;gap:.3rem;padding:.2rem .65rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.72rem;font-weight:800;white-space:nowrap}
.unit-peek .peek-tag .cri{width:.9rem;height:.9rem}
.unit-peek.choosing{transform:translate(calc(-50% + var(--dx,0px)),-28%)}
.unit-peek.choosing .look-cards{padding-top:3.4em}
.unit-peek.choosing .peek-tag:only-child{position:static;transform:none}
/* 一排在挑的牌（戰鬥中在隊友頭上、其他畫面在右下角的頭像上面）：扇形疊著，看著的那張拿起來 */
.look-cards{display:flex;justify-content:center;align-items:flex-end}
.look-card{position:relative;flex:none;font-style:normal;transform-origin:50% 100%;transform:translateY(calc(max(var(--i),-1 * var(--i)) * .7em)) rotate(calc(var(--i) * 4deg));transition:transform .28s var(--spring)}
.look-card+.look-card{margin-left:-5.4em}
.look-cards[data-n="1"] .look-card{transform:rotate(-4deg)}
.look-card.at{z-index:3;transform:translateY(-1em) scale(1.12)}
.look-cards[data-n="1"] .look-card.at{transform:rotate(-4deg)}
.look-card.at .crc-body{box-shadow:0 0 0 .3em #ffc53d,0 .6em 1.4em #2b335066}
.look-card.on .crc-body{box-shadow:0 0 0 .3em #17834a,0 .6em 1.4em #2b335066}
.look-mark{position:absolute;z-index:4;right:-.6em;top:-.6em;display:grid;place-items:center;width:3em;height:3em;border-radius:50%;background:#17834a;color:#fff;box-shadow:0 0 0 .25em #fff}
.look-mark .cri{width:2em;height:2em}
/* 戰利品、升級、商店…這些畫面沒有角色站著：右下角出現隊友的頭像，他在挑的牌在頭上。只給看，不擋點擊 */
#mates{position:absolute;z-index:120;right:max(1.2rem,env(safe-area-inset-right,0px));bottom:max(1.1rem,env(safe-area-inset-bottom,0px));display:flex;align-items:flex-end;gap:1.4rem;pointer-events:none}
.mate-bust{display:grid;justify-items:center;min-width:6.5rem;font-size:clamp(5.5px,.52rem,8.5px);filter:drop-shadow(0 .4rem .8rem #2b335040);animation:pop .4s var(--spring) backwards}
.mate-bust .look-cards{margin-bottom:.55rem}
.mate-face{box-sizing:border-box;width:3.9rem;height:3.9rem;overflow:hidden;border-radius:50%;border:.22rem solid var(--c);background:var(--panel2);box-shadow:0 0 0 .14rem #fff}
.mate-face img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.mate-face .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.mate-say{display:inline-flex;gap:.4rem;margin-top:-.7rem;padding:.28rem .8rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:max(.8rem,12px);font-weight:700;white-space:nowrap;box-shadow:0 0 0 .14rem #fff}
.mate-say b{max-width:8rem;overflow:hidden;text-overflow:ellipsis;font-weight:900}
/* 自己也開著視窗（在選牌、看牌組）：縮小排到最上面那條空位，不蓋住自己的牌和按鈕。 */
:root:has(#overlays>*) #mates{left:.5rem;right:.5rem;top:max(.3rem,env(safe-area-inset-top,0px));bottom:auto;justify-content:center;align-items:flex-start;gap:1.2rem}
:root:has(#overlays>*) .mate-bust{grid-template-columns:auto auto;align-items:center;column-gap:.7rem;min-width:0;font-size:clamp(3.2px,.3rem,5px);animation:none}
:root:has(#overlays .list-panel,#overlays .mate-panel) .mate-bust{font-size:3.2px}
:root:has(#overlays>*) .mate-bust .look-cards{grid-area:1/2/3/3;margin:0;padding-top:1.4em}
:root:has(#overlays>*) .mate-bust .look-card.at{transform:translateY(-.4em) scale(1.08)}
:root:has(#overlays>*) .mate-face{grid-area:1/1;width:2.4rem;height:2.4rem;border-width:.16rem}
:root:has(#overlays>*) .mate-say{grid-area:2/1;margin-top:-.5rem;padding:.12rem .55rem;font-size:max(.72rem,11px)}
:root:has(#overlays>*) .mate-say b{max-width:4.6rem}
:root:has(#overlays>*) .mate-say span{display:none}
/* 手機的商店排滿東西：橫著放在「離開商店」旁邊那條空位，不蓋住最下面的商品。 */
@media (max-width:640px){
  :root:not(:has(#overlays>*)) #mates:has([data-w=shop]){gap:.6rem;right:.4rem;bottom:max(.3rem,env(safe-area-inset-bottom,0px))}
  .mate-bust[data-w=shop]{grid-template-columns:auto auto;align-items:center;column-gap:.4rem;min-width:0;font-size:3.2px}
  .mate-bust[data-w=shop] .look-cards{grid-area:1/2/3/3;margin:0}
  .mate-bust[data-w=shop] .mate-face{grid-area:1/1;width:2.4rem;height:2.4rem;border-width:.16rem}
  .mate-bust[data-w=shop] .mate-say{grid-area:2/1;margin-top:-.5rem;padding:.12rem .55rem;font-size:11px}
  .mate-bust[data-w=shop] .mate-say b{max-width:4.6rem}
  .mate-bust[data-w=shop] .mate-say span{display:none}
}
/* ---- 看隊友的牌 ---- */
.hud-mate{border:0;color:var(--ink);font:inherit;font-weight:900;cursor:pointer;transition:transform .2s var(--spring)}
.hud-mate:hover{transform:translateY(-.1rem)}
.hud-mate:focus-visible{outline:.16rem solid #2a66d6;outline-offset:.12rem}
.unit.mate-look .unit-figure,.unit.mate-look .unit-handc{cursor:pointer}
.mate-panel{width:min(70rem,100%)}
.mate-head{display:flex;align-items:center;gap:.8rem}
.mate-head .hud-face{width:3.4rem;height:3.4rem;border-width:.2rem}
.mate-who{min-width:0;margin-right:auto}
.mate-who h2{margin:0;font-size:1.35rem;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mate-who small{color:var(--muted);font-size:max(.8rem,12px);font-weight:800}
.mate-stats{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:.35rem .9rem}
.mate-stat{display:inline-flex;align-items:center;gap:.3rem;font-weight:900;font-variant-numeric:tabular-nums}
.mate-stat .cri{width:1.35rem;height:1.35rem}
.mate-stat[data-stat=hp] .cri{color:#e5484d}.mate-stat[data-stat=energy] .cri{color:#b35c00}.mate-stat[data-stat=block] .cri{color:#2a66d6}.mate-stat[data-stat=gold] .cri{color:#c27c00}
.mate-stat[data-stat=res] small{color:var(--muted);font-size:max(.8rem,12px);font-weight:800}
.mate-round{grid-column:1/-1;justify-self:stretch;margin:0;padding-bottom:.2rem;border-bottom:.12rem solid #d2d9e6;color:var(--ink);text-align:left;font-size:max(.95rem,13px);font-weight:900}
.mate-items{display:flex;flex-wrap:wrap;gap:.35rem}
/* 還有其他資源時：一行放不下就把數字換到下一行，名字才不會被擠掉。 */
.mate-head:has([data-stat=res]){flex-wrap:wrap}.mate-head:has([data-stat=res])>.mate-who{flex:1 1 9rem}.mate-head:has([data-stat=res])>.mate-stats{justify-content:flex-start}
.mate-items[hidden]{display:none}
.mate-sum{display:flex;flex-wrap:wrap;gap:.15rem .9rem;margin:0;text-align:left;font-size:max(.92rem,13px)}
.mate-tabs{margin:0}
.mate-tabs[hidden]{display:none}
.mate-tabs button{flex:0 1 auto;padding:.5rem 1rem .45rem;font-size:max(.95rem,13px);white-space:nowrap}
.mate-tabs button i{margin-left:.4em;font-style:normal;font-variant-numeric:tabular-nums;opacity:.85}
.mate-panel>.mate-grid{flex:1 1 auto;min-height:13rem}
.reward-list{display:grid;gap:.6rem;max-width:30rem;margin:0 auto}
.reward{display:flex;align-items:center;gap:.9rem;width:100%;padding:.7rem 1rem;border:0;border-radius:1.1rem;background:#fff;box-shadow:0 .22rem 0 #d2d9e6,inset 0 0 0 .12rem #e3e8f1;color:var(--ink);font-weight:900;font-size:1.05rem;text-align:left;cursor:pointer;transition:transform .4s var(--spring),opacity .3s;animation:pop .5s var(--spring) backwards}
.reward:nth-child(2){animation-delay:.08s}.reward:nth-child(3){animation-delay:.16s}.reward:nth-child(4){animation-delay:.24s}
.reward:hover{transform:translateX(.4rem) scale(1.02);box-shadow:0 .22rem 0 #d2d9e6,inset 0 0 0 .14rem #2a66d6}
.reward:active{transform:scale(.97)}
.reward .ri{display:grid;place-items:center;width:2.8rem;height:2.8rem;border-radius:.9rem;background:var(--panel2);flex:none}
.reward .ri img{width:85%;height:85%;object-fit:contain}.reward .ri .cri{width:1.6rem;height:1.6rem;color:var(--blue)}
.reward small{display:block;color:var(--muted);font-size:.78rem;font-weight:700}
.sell-relic .sell-relic-name{flex:1;min-width:0}
.sell-relic-price{display:flex;align-items:center;gap:.25rem;flex:none;color:#3d2a00;font-weight:900;white-space:nowrap}
.sell-relic-price .cri{width:1.1rem;height:1.1rem;color:#b5760a}
.reward.taken{opacity:0;transform:translateX(2rem) scale(.9);pointer-events:none;height:0;padding:0;margin:-.3rem 0;transition:all .45s var(--out)}
.pick-row{display:flex;flex-wrap:wrap;justify-content:center;gap:1.6rem;margin:1rem 0}
.pick{position:relative;padding:0;border:0;background:none;cursor:pointer;font-size:clamp(10px,1.35rem,20px);animation:deal .65s var(--spring) backwards;transition:transform .45s var(--spring)}
.pick:nth-child(2){animation-delay:.1s}.pick:nth-child(3){animation-delay:.2s}.pick:nth-child(4){animation-delay:.3s}.pick:nth-child(5){animation-delay:.4s}
.pick:hover{transform:translateY(-.8rem) scale(1.06);z-index:2}
.pick:active{transform:scale(.97)}
@keyframes deal{from{transform:translateY(8rem) rotate(-12deg) scale(.6);opacity:0}}
.pick-price{position:absolute;left:50%;bottom:-1.4rem;transform:translateX(-50%);display:flex;align-items:center;gap:.25rem;padding:.2rem .75rem;border-radius:99rem;background:#fff;color:#3d2a00;font-weight:900;font-size:.95rem;white-space:nowrap;box-shadow:0 .18rem 0 #d2d9e6,0 .3rem .6rem #2b335026}
.pick-price .cri{width:1.1rem;height:1.1rem;color:#e09a12}
.pick-price.poor{color:#d93a3a}
.pick.sold{opacity:.3;pointer-events:none;filter:grayscale(1)}
.pick-sale{position:absolute;right:-.6rem;top:-.6rem;z-index:8;padding:.15rem .55rem;border-radius:.6rem;background:#d93a3a;color:#fff;font-weight:900;font-size:.8rem;transform:rotate(12deg);box-shadow:0 .2rem 0 #a32323}
.deck-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:1.4rem 1rem;justify-items:center;max-height:min(70vh,46rem);overflow:auto;padding:1.1rem 1rem 1.5rem;font-size:clamp(9px,.85rem,13px)}
.deck-grid .pick,.shop-grid .pick{font-size:inherit;animation:none}
.deck-grid .pick:hover{transform:translateY(-.4rem) scale(1.04)}
.deck-tools{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.toggle{display:inline-flex;align-items:center;gap:.5rem;font-weight:800;color:var(--muted);cursor:pointer}
.toggle input{width:1.2rem;height:1.2rem;accent-color:var(--blue)}
.shop-grid{display:grid;gap:2.4rem 1.2rem;grid-template-columns:repeat(auto-fill,minmax(10.6rem,1fr));justify-items:center;font-size:clamp(9px,.8rem,12.5px);padding-bottom:1rem}
.shop-row{display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:2rem}
/* 作者指定賣什麼的商店可以擺很多件：換行時留出價錢的高度，不被下一排蓋住。 */
.shop-row.own{row-gap:2rem;margin-bottom:.8rem}
.shop-item{position:relative;display:grid;justify-items:center;gap:.3rem;width:7rem;padding:.8rem .4rem 1.6rem;border:0;border-radius:1.2rem;background:#fff;box-shadow:0 .22rem 0 #d2d9e6,inset 0 0 0 .12rem #e3e8f1;color:var(--ink);cursor:pointer;transition:transform .4s var(--spring)}
.shop-item:hover{transform:translateY(-.3rem) scale(1.05)}
.shop-item .si{display:grid;place-items:center;width:3.6rem;height:3.6rem;border-radius:50%;background:var(--panel2)}
.shop-item .si img{width:100%;height:100%;object-fit:contain}.shop-item .si .cri{width:2.2rem;height:2.2rem;color:var(--blue)}
.shop-item strong{font-size:.85rem;text-align:center;line-height:1.2}
.shop-keeper{position:absolute;right:2%;bottom:0;height:62%;pointer-events:none;filter:drop-shadow(0 .5rem .6rem #2b335033)}
.rest-fire{position:relative;width:12rem;height:12rem;margin:0 auto}
.rest-fire i{position:absolute;left:50%;bottom:30%;width:5.4rem;height:5.4rem;margin-left:-2.7rem;border-radius:50% 0 50% 50%;background:#ff8a3d;border:.24rem solid #2b3350;transform:rotate(-45deg);transform-origin:50% 50%;animation:fire 1s ease-in-out infinite alternate}
.rest-fire i:nth-child(2){width:3.6rem;height:3.6rem;margin-left:-1.8rem;bottom:31%;background:#ffc53d;animation-duration:.8s}
.rest-fire i:nth-child(3){width:1.9rem;height:1.9rem;margin-left:-.95rem;bottom:32%;background:#fff3bf;animation-duration:1.2s}
.rest-fire::before{content:'';position:absolute;left:18%;right:18%;bottom:20%;height:1.5rem;border-radius:.75rem;background:#b0703f;border:.22rem solid #2b3350;transform:rotate(-10deg)}
.rest-fire::after{content:'';position:absolute;left:18%;right:18%;bottom:20%;height:1.5rem;border-radius:.75rem;background:#c98250;border:.22rem solid #2b3350;transform:rotate(10deg)}
@keyframes fire{to{transform:rotate(-45deg) scale(1.08) translate(.15rem,-.15rem)}}
@keyframes glow{to{opacity:.6;transform:scale(1.1)}}
.rest-choices{display:flex;flex-wrap:wrap;justify-content:center;gap:1.4rem;margin-top:1.2rem}
.choice-big{display:grid;justify-items:center;gap:.4rem;width:13rem;padding:1.2rem 1rem;border:0;border-radius:1.4rem;background:#fff;box-shadow:0 .3rem 0 #d2d9e6,inset 0 0 0 .14rem #e3e8f1;color:var(--ink);cursor:pointer;transition:transform .45s var(--spring)}
.choice-big:hover{transform:translateY(-.4rem) scale(1.05);box-shadow:0 .3rem 0 #d2d9e6,inset 0 0 0 .16rem #2a66d6}
.choice-big:active{transform:scale(.96)}
.choice-big .cri{width:3rem;height:3rem;color:#d9480f}
.choice-big strong{font-size:1.25rem}
.choice-big small{color:var(--muted);font-weight:700;text-align:center}
.choice-big:disabled{opacity:.5;cursor:not-allowed;transform:none}
.event-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:1.6rem;align-items:center}
.event-art{position:relative;aspect-ratio:4/3;border-radius:1.3rem;overflow:hidden;background:var(--panel2);box-shadow:0 .25rem 0 #e3e8f1,inset 0 0 0 .12rem #e3e8f1}
.event-art img{width:100%;height:100%;object-fit:cover}
.event-art .cri{position:absolute;inset:25%;width:50%;height:50%;color:#c3cbdb}
.event-text{font-size:1.08rem;line-height:1.75;color:var(--ink);font-weight:600;white-space:pre-wrap}
.event-choices{display:grid;gap:.6rem;margin-top:1rem}
.event-choice{display:grid;gap:.15rem;width:100%;padding:.75rem 1.1rem;border:0;border-radius:1.1rem;background:#fff;box-shadow:0 .22rem 0 #d2d9e6,inset 0 0 0 .12rem #e3e8f1;color:var(--ink);text-align:left;cursor:pointer;transition:transform .4s var(--spring)}
.event-choice:hover{transform:translateX(.4rem);box-shadow:0 .22rem 0 #d2d9e6,inset 0 0 0 .14rem #2a66d6}
.event-choice strong{font-size:1.02rem}.event-choice small{color:var(--muted);font-weight:700}
.event-choice:disabled{opacity:.5;cursor:not-allowed;transform:none}
.event-choice.picked{box-shadow:0 .22rem 0 #e09a12,inset 0 0 0 .18rem #ffb938}
.event-choice.locked{opacity:1;background:var(--panel2);box-shadow:inset 0 0 0 .12rem var(--line2);color:var(--muted)}
.event-need{display:flex;align-items:center;gap:.35em;margin-top:.2rem;color:#b4232a;font-size:.86rem;font-weight:800}
.event-need .cri{flex:none;width:1em;height:1em}
.chest{position:relative;width:13rem;height:11rem;margin:1.6rem auto 1rem;cursor:pointer;isolation:isolate}
.chest-lid,.chest-base{position:absolute;left:0;right:0;border-radius:1rem;background:linear-gradient(90deg,transparent 16%,#c97a2a 16% 24%,transparent 24% 76%,#c97a2a 76% 84%,transparent 84%),#e8a04a;box-shadow:inset 0 0 0 .28rem #2b3350,inset 0 -.6rem 0 #c97a2a}
.chest-base{bottom:0;height:58%}
.chest-lid{top:6%;height:42%;border-radius:1.8rem 1.8rem .6rem .6rem;transform-origin:8% 100%;transition:transform .7s var(--spring)}
.chest-lock{position:absolute;left:50%;top:40%;width:2.2rem;height:2.6rem;margin-left:-1.1rem;border-radius:.5rem;background:#ffc53d;box-shadow:0 0 0 .22rem #2b3350;z-index:2;transition:opacity .3s}
.chest.open{margin-top:3.4rem}
.chest.open .chest-lid{transform:translate(-.4rem,-.7rem) rotate(-15deg)}
.chest.open .chest-lock{opacity:0}
.chest-rays{position:absolute;left:50%;top:40%;width:24rem;height:24rem;margin:-12rem 0 0 -12rem;background:repeating-conic-gradient(#ffc53d66 0 8deg,transparent 8deg 22deg);border-radius:50%;opacity:0;transition:opacity .6s;animation:spin 12s linear infinite;-webkit-mask:radial-gradient(closest-side,#000,transparent);mask:radial-gradient(closest-side,#000,transparent);z-index:-1}
.chest.open .chest-rays{opacity:1}
.chest:not(.open){animation:node-bob 1.6s ease-in-out infinite}
.end-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:1.6rem;align-items:center}
.end-hero{height:min(52vh,30rem);display:flex;align-items:flex-end;justify-content:center}
.end-hero img{max-height:100%;max-width:100%;object-fit:contain;filter:drop-shadow(0 .6rem .8rem #2b335033)}
.end-stats{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin:1.2rem 0}
.end-stat{padding:.7rem .9rem;border-radius:1.1rem;background:var(--panel2)}
.end-stat small{display:block;color:var(--muted);font-weight:800;font-size:.78rem}
.end-stat b{font-size:1.6rem;font-variant-numeric:tabular-nums}
.end-title{margin:0;font:900 3rem/1.1 var(--font);letter-spacing:.12em;overflow-wrap:anywhere}
.note.end-text{text-align:left;white-space:pre-line;overflow-wrap:anywhere}
.end-title.win{color:#b35c00;text-shadow:0 .25rem 0 #ffe8a8}
.end-title.lose{color:#d93a3a;text-shadow:0 .25rem 0 #ffe0e0}
.rays{position:absolute;left:50%;top:40%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;background:repeating-conic-gradient(#ffc53d1f 0 6deg,transparent 6deg 18deg);animation:spin 40s linear infinite;pointer-events:none}

/* ---- 角色選擇與大廳 ---- */
.scr-heroes{overflow:hidden}
.hs-stage{position:absolute;left:0;top:0;bottom:0;width:56%;display:flex;align-items:flex-end;justify-content:center}
.hs-stage::before{content:'';position:absolute;left:12%;right:12%;bottom:6%;height:4.5rem;border-radius:50%;background:#dfe5f0}
.hs-stage .aura{position:absolute;left:14%;right:14%;bottom:14%;height:70%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--aura,#ff6b5b) 40%,#fff),transparent);opacity:.6;filter:blur(1.4rem);animation:glow 2.4s ease-in-out infinite alternate}
.hs-figure{position:relative;height:84%;margin-bottom:4%;display:flex;align-items:flex-end;animation:breathe 3.6s ease-in-out infinite;transform-origin:50% 100%}
.hs-figure img{height:100%;max-width:52vw;object-fit:contain;transform:translate(var(--lx,0),var(--ly,0)) scale(var(--ls,1)) scaleX(var(--lf,1));transform-origin:50% 100%;filter:drop-shadow(0 .5rem .6rem #2b335026);animation:hero-in .7s var(--spring)}
@keyframes hero-in{from{opacity:0;transform:translateX(-3rem) scale(.92)}}
/* 在下面那排角色頭像上方的空間置中；太高（牌組種類多、矮的橫向畫面）就自己上下捲，不超出畫面、不被頭像蓋住。 */
.hs-info{position:absolute;right:4%;top:calc(50% - 3.5rem);width:min(36rem,42%);max-height:calc(100% - 8.6rem);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;transform:translateY(-50%);padding:1.6rem;animation:pop .5s var(--spring)}
.hs-info h2{margin:.2rem 0 0;font:900 2.5rem/1.1 var(--font);letter-spacing:.06em;color:var(--ink)}
.hs-info .title{display:inline-block;padding:.15rem .7rem;border-radius:99rem;background:color-mix(in srgb,var(--hero,#e5484d) 14%,#fff);color:color-mix(in srgb,var(--hero,#e5484d) 70%,#2b3350);font-weight:900;font-size:.85rem;letter-spacing:.12em}
.hs-info p{color:var(--ink);font-weight:600;line-height:1.7;margin:.8rem 0}
.hero-badges{display:inline-flex;flex-wrap:wrap;gap:.35rem;vertical-align:middle}
.hs-info .title+.hero-badges{margin-left:.4rem}
.hero-badge{display:inline-flex;align-items:center;gap:.3em;padding:.12rem .65rem;border:.12rem solid var(--bd-line);border-radius:99rem;background:var(--bd-bg);color:var(--bd-fg);font-weight:900;font-size:.85rem;line-height:1.35;letter-spacing:.06em;white-space:nowrap}
.hero-badge i{font-style:normal}
.hero-badge.glow{box-shadow:0 0 .5rem color-mix(in srgb,var(--bd-line) 65%,transparent),inset 0 0 .3rem color-mix(in srgb,var(--bd-line) 40%,transparent);animation:badge-glow 2.6s ease-in-out infinite}
@keyframes badge-glow{50%{box-shadow:0 0 .95rem var(--bd-line),inset 0 0 .4rem color-mix(in srgb,var(--bd-line) 55%,transparent)}}
.coll-tile .hero-badges{justify-content:center}
.coll-tile .hero-badge{font-size:.72rem;padding:.08rem .5rem}
.hs-stats{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}
.hs-relic{display:flex;align-items:center;gap:.7rem;padding:.6rem .8rem;border-radius:1.1rem;background:var(--panel2)}
.hs-relic .relic{cursor:default}
.hs-relic small{display:block;color:var(--muted);font-weight:700}
.diff-row{display:grid;grid-template-columns:auto auto minmax(0,1fr);align-items:center;gap:.35rem .7rem;margin:.8rem 0 0;padding:.55rem .75rem;border-radius:1.1rem;background:var(--panel2);color:var(--ink)}
.diff-label{display:inline-flex;align-items:center;gap:.3em;color:var(--muted);font-weight:900;font-size:.85rem;cursor:help}
.diff-label .cri{width:1.15em;height:1.15em}
.diff-step{display:flex;align-items:center;gap:.35rem}
/* ‹、數字、› 三個一樣高、一樣圓角和底線陰影；按不了的 ‹ › 淡掉但留著位置，數字不會跟著左右跑（Yapi 12-05：間距排好） */
.diff-step .icon-btn,.diff-pick,.diff-num{height:2.25rem;border-radius:.75rem;background:#fff;box-shadow:0 .16rem 0 var(--line2)}
.diff-step .icon-btn{width:2.25rem}
.diff-step .icon-btn .cri{width:1.15rem;height:1.15rem}
.diff-step .icon-btn.next .cri{transform:scaleX(-1)}
.diff-step .icon-btn:not([disabled]):hover{transform:translateY(-.08rem)}
.diff-step .icon-btn:not([disabled]):active,.diff-pick:active{transform:translateY(.1rem);box-shadow:none}
.diff-step .icon-btn:focus-visible,.diff-pick:focus-visible{outline:.16rem solid var(--blue);outline-offset:.12rem}
.diff-step .icon-btn[disabled]{opacity:.4;box-shadow:none;cursor:default}
.diff-step b{font:900 1.35rem/1 var(--font);color:var(--ink);font-variant-numeric:tabular-nums}
.diff-row.on .diff-step b{color:#c4262b}
.diff-num{display:grid;place-items:center;min-width:3.4rem;padding:0 .5rem}
/* 中間的數字點開等級選單 */
.diff-pick{display:inline-flex;align-items:center;justify-content:center;gap:.3rem;min-width:3.4rem;padding:0 .55rem 0 .7rem;border:0;color:var(--ink);font:inherit;cursor:pointer;transition:transform .2s var(--out)}
.diff-pick:hover{transform:translateY(-.08rem)}
.diff-pick[aria-expanded="true"]{box-shadow:0 .16rem 0 var(--line2),inset 0 0 0 .12rem var(--blue)}
.diff-caret{display:grid;place-items:center;color:var(--muted);transition:transform .2s var(--out)}
.diff-caret .cri{width:.85rem;height:.85rem;transform:rotate(-90deg)}
.diff-pick[aria-expanded="true"] .diff-caret{transform:rotate(180deg)}
.diff-menu{position:fixed;z-index:210;width:min(20rem,calc(100vw - 1rem));padding:.7rem;border-radius:1.1rem;background:#fff;color:var(--ink);box-shadow:0 .22rem 0 var(--line2),0 .9rem 2rem #2b335033;animation:tip .18s var(--out)}
.diff-menu-head{display:flex;align-items:center;gap:.3em;margin:0 .15rem .55rem;color:var(--muted);font-size:.82rem;font-weight:900}
.diff-menu-head .cri{width:1.1em;height:1.1em}
.diff-menu-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.35rem}
.diff-opt{position:relative;display:grid;place-items:center;height:2.25rem;padding:0;border:0;border-radius:.7rem;background:var(--panel2);color:var(--ink);font:inherit;cursor:pointer;box-shadow:0 .14rem 0 var(--line2);transition:transform .15s var(--out),background .15s}
.diff-opt b{font:900 1.02rem/1 var(--font);font-variant-numeric:tabular-nums}
.diff-opt:not([disabled]):hover{background:#e8edf7;transform:translateY(-.06rem)}
.diff-opt:focus-visible{outline:.16rem solid var(--blue);outline-offset:.08rem}
.diff-opt.on{background:#c4262b;color:#fff;box-shadow:0 .14rem 0 #8f1a1e}
.diff-opt.on:hover{background:#c4262b}
.diff-opt.locked{background:transparent;color:#a3aac0;box-shadow:inset 0 0 0 .1rem var(--line);cursor:not-allowed}
.diff-opt.locked b{font-size:.88rem;transform:translateY(-.22rem)}
.diff-opt.locked .cri{position:absolute;bottom:.2rem;left:50%;width:.7rem;height:.7rem;transform:translateX(-50%)}
.diff-menu-foot{display:flex;align-items:center;gap:.3em;margin:.6rem .15rem 0;color:var(--muted);font-size:.74rem;font-weight:700;line-height:1.3}
.diff-menu-foot .cri{flex:none;width:1em;height:1em}
.diff-row p.diff-rule{margin:0;font-size:.85rem;font-weight:800;line-height:1.35;color:var(--ink)}
.diff-rule small{display:block;color:var(--muted);font-weight:700;font-size:.75rem}
.diff-row p.diff-next{grid-column:1/-1;display:flex;align-items:center;gap:.3em;margin:0;font-size:.76rem;font-weight:700;line-height:1.3;color:var(--muted)}
.diff-next .cri{width:1em;height:1em}
.diff-row p.diff-drops{grid-column:1/-1;margin:0}
.lobby-diff{margin:.6rem 0 .2rem}
.lobby-diff .diff-row{margin:0}
.tip .diff-rules{margin:.35rem 0 0;padding-left:1.3em;display:grid;gap:.15rem}
.end-diff{margin:.1rem 0 .3rem;color:#c4262b}
.end-diff .cri{width:1em;height:1em}
.hud-diff{display:inline-flex;align-items:center;gap:.25em;color:#c4262b;cursor:help}
.hud-diff .cri{width:1.1em;height:1.1em}
/* 起始牌組：每種卡一格小卡、排不下就換行，重複的卡在右上角標張數，點一下放大看；高度跟著內容，不會疊到下面的難度（fb-fd06e5fb）。 */
.hs-deck-title{display:flex;align-items:center;gap:.35rem;margin:.9rem 0 0;color:var(--ink);font-size:.9rem;font-weight:900}
.hs-deck-title .cri{width:1.1rem;height:1.1rem;color:var(--muted)}
.hs-deck{display:grid;grid-template-columns:repeat(auto-fill,12.5em);justify-content:start;gap:.9rem .7rem;padding:.6rem .4rem .3rem .7em;font-size:clamp(4.8px,.38rem,5.6px)}
.hs-deck .pick{font-size:inherit;animation:none}
.hs-deck .pick:hover{transform:translateY(-.3rem) scale(1.04)}
.hs-deck .deckb-n{right:-.25rem;top:-.45rem;font-size:max(11px,.78rem)}
.hs-tabs{position:absolute;left:50%;bottom:1.2rem;transform:translateX(-50%);display:flex;gap:.8rem;width:max-content;max-width:calc(100% - 2rem);padding:.5rem;border-radius:1.6rem;background:#fff;box-shadow:var(--shadow);z-index:5}
.hs-tabs[data-more]{padding-top:.8rem;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:none}
.hs-tabs[data-more=right]{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 2.6rem),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 2.6rem),transparent)}
.hs-tabs[data-more=left]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 2.6rem);mask-image:linear-gradient(90deg,transparent,#000 2.6rem)}
.hs-tabs[data-more=both]{-webkit-mask-image:linear-gradient(90deg,transparent,#000 2.6rem,#000 calc(100% - 2.6rem),transparent);mask-image:linear-gradient(90deg,transparent,#000 2.6rem,#000 calc(100% - 2.6rem),transparent)}
.hs-tab{position:relative;flex:none;width:4.4rem;height:4.4rem;padding:0;border:0;border-radius:1.1rem;overflow:hidden;background:var(--panel2);cursor:pointer;transition:transform .4s var(--spring)}
.hs-tab img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.hs-tab:hover{transform:translateY(-.3rem) scale(1.06)}
.hs-tab[aria-pressed=true]{box-shadow:inset 0 0 0 .22rem var(--c),0 .3rem 0 color-mix(in srgb,var(--c) 70%,#000);transform:translateY(-.4rem) scale(1.08)}
.hs-tab .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.hs-back{position:absolute;left:1rem;top:1rem;z-index:5}
.hs-party{display:grid;gap:.4rem;margin:.7rem 0 .2rem}
.hs-party>strong{color:var(--ink);font-size:.9rem}
.hs-party-row{display:flex;flex-wrap:wrap;gap:.4rem}
.hs-party .hs-party-need{margin:0;color:var(--ink);font-size:.85rem;font-weight:700}
.hs-party-slot{display:inline-flex;align-items:center;gap:.35rem;min-height:2.1rem;padding:.2rem .6rem .2rem .25rem;border-radius:99rem;background:color-mix(in srgb,var(--c,#2a66d6) 12%,#fff);color:var(--ink);font-size:.82rem;font-weight:800;box-shadow:inset 0 0 0 .1rem var(--c,#2a66d6)}
.hs-party-slot .hud-face{width:1.6rem;height:1.6rem;border-width:.1rem}
.hs-party-slot.empty{padding:.2rem .8rem;background:#fff;color:#5a6478;box-shadow:inset 0 0 0 .1rem #8a93a6}
.hs-party-badge{position:absolute;right:.2rem;top:.2rem;display:grid;place-items:center;width:1.25rem;height:1.25rem;border-radius:50%;background:#2b3350;color:#fff;font-size:.75rem;font-style:normal;font-weight:900}
.hs-links{position:absolute;left:1rem;top:1rem;z-index:5;display:flex;flex-wrap:wrap;gap:.5rem}
/* 選角畫面的圖（fb-fd06e5fb）：背景填滿畫面、置中裁切，手機直放可以換一張；腳下的灰色地板換成淡淡的影子。
   資訊框的底圖拉伸填滿整個框，框的四個邊都看得到（電腦和手機上的框長寬不一樣，裁切會切掉其中兩邊的框）；
   內容放在 86% 的白底上（作者可以在 run.heroSelect.panelOpacity／角色的 selectPanelOpacity 調，見下面 data-see），字與圖示的顏色寫死（較淡的字、綠、紅都加深一點），疊在全黑的圖上也有 4.5:1。 */
.hs-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;pointer-events:none}
.hs-bg.tall{display:none}
@media (orientation:portrait){.hs-bg.wide{display:none}.hs-bg.tall{display:block}}
.scr-heroes.has-bg .hs-stage::before{background:radial-gradient(closest-side,#1d234066,transparent)}
.hs-info.framed{display:flex;flex-direction:column;overflow:hidden;padding:1.3rem;background:none;box-shadow:none;color:var(--ink)}
.hs-frame{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;border-radius:inherit;pointer-events:none;filter:drop-shadow(0 .5rem 1rem #2b335040)}
.hs-info-in{position:relative;flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:1.1rem 1.2rem;border-radius:1.1rem;background:rgb(255 255 255/var(--hs-a,.86));color:var(--ink);--muted:#454e6b;--green:#0f6b3a}
.hs-info-in .deck-state.bad{color:#a3242a}
/* 白底調到一半以下（Discord 夜影如月 11-29）：直接放在底圖上的字加一圈白光，深色的底圖上也讀得到；生命、遺物、難度、卡片本來就有自己的底。 */
.hs-info-in[data-see] :is(h2,p,.hs-deck-title,.deck-state,.hs-party>strong,.hs-party-need,.lock-note){text-shadow:0 0 .2em #fff,0 0 .45em #fff,0 0 .8em #fff}
.hs-info-in[data-see] .hs-deck-title .cri{color:var(--ink);filter:drop-shadow(0 0 .12em #fff) drop-shadow(0 0 .3em #fff)}
.lobby-card{width:min(52rem,100%);padding:1.6rem}
.lobby-code{display:flex;align-items:center;justify-content:center;gap:.8rem;margin:.6rem 0 1.2rem}
.lobby-code b{padding:.3rem 1rem;border-radius:1rem;background:#eef4ff;font:900 2.4rem/1.2 ui-monospace,Menlo,monospace;letter-spacing:.3em;color:var(--blue);box-shadow:inset 0 0 0 .14rem #d6e4ff}
.lobby-seats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.8rem}
.seat{position:relative;display:grid;justify-items:center;gap:.4rem;padding:.8rem .5rem;border-radius:1.2rem;background:var(--panel2);min-height:11rem;animation:pop .45s var(--spring)}
.seat.empty{background:none;border:.16rem dashed #c3cbdb}
.seat.empty small,.seat.empty strong{color:var(--muted)}
.seat-face{width:5rem;height:5rem;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 .22rem var(--c,#fff)}
.seat-face img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.seat strong{font-size:.95rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.seat small{color:var(--muted);font-weight:800}
.seat .ready{color:var(--green)}
.seat-host{position:absolute;top:.4rem;right:.5rem;padding:.05rem .45rem;border-radius:99rem;background:#fff4d6;color:#8a5a00;font-size:.7rem;font-weight:900}
.lobby-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.7rem;margin-top:1rem}
.field{display:grid;gap:.3rem;font-weight:800;color:var(--muted);font-size:.85rem}
.field input{min-width:0;padding:.65rem .9rem;border:.14rem solid var(--line2);border-radius:.9rem;background:#fff;color:var(--ink);font:900 1.2rem/1.2 var(--font);letter-spacing:.1em;outline:none;-webkit-user-select:text;user-select:text}
.field input:focus{border-color:var(--blue);box-shadow:0 0 0 .25rem #2a66d626}
.hero-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;margin-top:.8rem}
.hero-pill{display:flex;align-items:center;gap:.45rem;padding:.3rem .8rem .3rem .3rem;border:0;border-radius:99rem;background:#fff;color:var(--ink);font-weight:900;cursor:pointer;box-shadow:0 .18rem 0 #d2d9e6,inset 0 0 0 .12rem #e3e8f1;transition:transform .35s var(--spring)}
.hero-pill img,.hero-pill .dot{width:2rem;height:2rem;border-radius:50%;object-fit:cover;object-position:50% 12%;background:color-mix(in srgb,var(--c) 18%,#fff)}
.hero-pill:hover{transform:scale(1.05)}
.hero-pill[aria-pressed=true]{background:color-mix(in srgb,var(--c) 14%,#fff);box-shadow:0 .18rem 0 color-mix(in srgb,var(--c) 60%,#2b3350),inset 0 0 0 .16rem var(--c)}
.note{margin:.6rem 0 0;color:var(--muted);font-weight:700;text-align:center}
.note.err{color:#d93a3a}
.chat{position:absolute;inset:0;z-index:40;pointer-events:none}
/* 聊天鍵在右上角那一排，面板從它下面打開：上面是這一局講過的話，下面是輸入列與快捷句。沿用共用的面板、圖示鍵與按鈕，作者換了樣式就一起換。 */
.hud-chat{position:relative}
.hud-chat.unread::after{content:'';position:absolute;top:-.2rem;right:-.2rem;width:.75rem;height:.75rem;border-radius:50%;background:var(--red);box-shadow:0 0 0 .14rem #fff}
.hud-chat:focus-visible{outline:.15rem solid var(--blue);outline-offset:.12rem}
.chat-panel{position:absolute;top:calc(var(--hud-h,4.3rem) + .35rem);right:calc(1rem + env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:.55rem;width:min(23rem,calc(100% - 2rem));max-height:min(30rem,calc(100% - var(--hud-h,4.3rem) - 1.2rem));padding:.75rem;border-radius:1.2rem;color:var(--ink);pointer-events:auto;transform-origin:85% 0;animation:meterIn .3s var(--spring)}
.chat:not(.open) .chat-panel{display:none}
.chat.open .chat-log{display:none}
.chat-history{flex:1 1 13rem;min-height:3.5rem;margin:0;padding:.1rem .2rem;overflow-y:auto;overscroll-behavior:contain;list-style:none;scrollbar-width:thin}
.chat-history:empty::before{content:attr(data-empty);display:block;padding:1.2rem 0;color:var(--muted);font-size:max(.85rem,12px);font-weight:700;text-align:center}
.chat-history li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.1rem .5rem;align-items:baseline;padding:.32rem 0;font-size:max(.86rem,13px);font-weight:700;line-height:1.45}
.chat-history b{overflow:hidden;font-size:max(.78rem,12px);font-weight:900;text-overflow:ellipsis;white-space:nowrap}
.chat-history b::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.3rem;border-radius:50%;background:var(--c);box-shadow:0 0 0 .12rem #2b335040;vertical-align:.05rem}
.chat-history time{color:var(--muted);font-size:max(.72rem,11px);font-variant-numeric:tabular-nums}
.chat-history span{grid-column:1/-1;overflow-wrap:anywhere}
.chat-history .voice-play{grid-column:1/-1;justify-self:start}
.chat-history .sys span{color:var(--muted)}
.chat-history:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem;border-radius:.5rem}
.chat-log{position:absolute;left:1rem;bottom:1rem;width:min(18rem,calc(100% - 2rem))}
#app[data-scr="s-map"] .chat-log{bottom:4.2rem}
#app[data-scr="s-battle"] .chat-log{display:none}
@media (max-width:900px),(max-height:500px){
  .chat-panel{right:max(.5rem,env(safe-area-inset-right,0px));padding:.6rem}
  #app[data-scr="s-map"] .chat-log{bottom:3.6rem}
}
@media (max-height:500px){
  .phrases{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.phrases::-webkit-scrollbar{display:none}.phrase{flex:none}
}
.chat-log{display:flex;flex-direction:column;gap:.25rem;pointer-events:none}
.chat-log p{align-self:flex-start;max-width:100%;margin:0;padding:.32rem .75rem;border-radius:.9rem;background:#fffffff2;color:var(--ink);font-size:.82rem;font-weight:700;line-height:1.45;overflow-wrap:anywhere;box-shadow:0 .15rem 0 #d2d9e6;animation:fade .25s;transition:opacity .9s}
.chat-log p.old{opacity:0}
.chat-log p.sys{background:#fff4d6;color:#5a3b00}
.chat-log b{margin-right:.4rem;font-weight:900}
.chat-log b::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.3rem;border-radius:50%;background:var(--c);box-shadow:0 0 0 .12rem #2b335040;vertical-align:.05rem}
.chat-box{display:flex;flex:none;align-items:center;gap:.35rem}
.chat-box input{flex:1;min-width:0;height:2.3rem;padding:0 .85rem;border:0;border-radius:99rem;background:var(--panel2);color:var(--ink);font:inherit;font-size:.9rem;font-weight:700;outline:none}
.chat-box input::placeholder{color:var(--muted);opacity:1}
.chat-box input:focus-visible{box-shadow:inset 0 0 0 .14rem var(--blue)}
.icon-btn.chat-btn{flex:none;width:2.3rem;height:2.3rem;border-radius:.8rem}
.chat-btn .cri{width:1.15rem;height:1.15rem}
.chat-btn.send{background:var(--blue);color:#fff}
.chat-btn.on{background:var(--red);color:#fff;animation:mic-on 1.1s ease-in-out infinite}
@keyframes mic-on{50%{box-shadow:0 0 0 .35rem #e5484d40}}
.chat-btn:focus-visible,.phrase:focus-visible{outline:.15rem solid var(--blue);outline-offset:.12rem}
.chat-box[hidden]{display:none}
.voice-bar{align-items:center}
.voice-state{flex:1;min-width:0;padding-left:.35rem;color:var(--ink);font-size:.85rem;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.voice-bar.on .voice-state::before{content:'';display:inline-block;width:.6rem;height:.6rem;margin-right:.4rem;border-radius:50%;background:var(--red);animation:mic-on 1.1s ease-in-out infinite}
.voice-level{flex:0 1 4rem;height:.4rem;border-radius:99rem;background:var(--panel2);overflow:hidden}
.voice-level>i{display:block;width:100%;height:100%;border-radius:inherit;background:var(--blue);transform:scaleX(var(--v,0));transform-origin:0 50%;transition:transform .1s linear}
.chat-btn:disabled{opacity:.5;cursor:default;transform:none}
.voice-play{display:inline-flex;align-items:center;gap:.25rem;padding:.12rem .6rem .12rem .4rem;border:0;border-radius:99rem;background:var(--blue);color:#fff;font:inherit;font-weight:800;cursor:pointer;pointer-events:auto}
.voice-play:hover,.bubble.voice:hover{filter:brightness(1.08)}
.voice-play:focus-visible,.bubble.voice:focus-visible{outline:.15rem solid var(--blue);outline-offset:.12rem}
.voice-play .cri,.bubble.voice .cri{width:1rem;height:1rem;vertical-align:-.15em}
.bubble.speech.voice{animation-name:voiceBubble}
@keyframes voiceBubble{0%{opacity:0}3%,92%{opacity:1}100%{opacity:0}}
.bubble.speech.voice{display:flex;align-items:center;gap:.3rem;white-space:nowrap}
.bubble.voice{border:0;font-family:inherit;pointer-events:auto;cursor:pointer}
.potion-menu .give-mate{display:flex;align-items:center;justify-content:center;gap:.45rem;min-width:0}
.give-mate .hud-face{width:1.6rem;height:1.6rem;border-width:.12rem}
.give-mate>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.phrases{display:flex;flex:none;flex-wrap:wrap;gap:.35rem}
.btn.phrase{flex:none;min-height:2.1rem;padding:.25em .8em;font-size:max(.82rem,12px)}
.bubble{position:absolute;z-index:95;max-width:16rem;padding:.45rem .8rem;text-align:center;overflow-wrap:anywhere;border-radius:1rem;background:#fff;color:var(--ink);font-weight:900;font-size:.95rem;box-shadow:0 .2rem 0 #d2d9e6,0 .4rem .8rem #2b335033;transform:translate(-50%,-100%);animation:bubble 2.6s var(--out) forwards;pointer-events:none;white-space:nowrap}
.bubble::after{content:'';position:absolute;left:50%;bottom:-.45rem;margin-left:-.45rem;border:.45rem solid transparent;border-top-color:#fff;border-bottom:0}
.bubble.speech{width:max-content;max-width:min(17rem,calc(100% - 1rem));white-space:normal;line-height:1.35;text-wrap:balance;animation-duration:var(--life,2.6s)}
/* 減少動態效果時動畫會直接跳到結尾（透明），頭上的話就整句看不到：改成不動、一直看得到，時間到由程式拿掉。 */
@media (prefers-reduced-motion:reduce){.bubble.speech{animation:none!important}}
.bubble.speech::after{left:calc(50% + var(--tail,0px))}
.move-pop{position:absolute;z-index:96;display:flex;flex-direction:column;align-items:center;gap:.05rem;width:max-content;max-width:min(16rem,90vw);padding:.3rem .85rem;text-align:center;overflow-wrap:anywhere;border-radius:.7rem;border:.14rem solid var(--blue);background:var(--ink);color:#fff;box-shadow:var(--shadow);transform:translateX(-50%);animation:move-pop 1.6s var(--out) forwards;pointer-events:none}
.move-pop.foe{border-color:var(--red)}
.move-pop small{font-size:.68rem;font-weight:700;line-height:1.2;color:#dfe5f4}
.move-pop b{font-size:1rem;font-weight:900;line-height:1.25}
@keyframes move-pop{0%{opacity:0;transform:translateX(-50%) scale(.7)}10%{opacity:1;transform:translateX(-50%) scale(1.04)}18%{transform:translateX(-50%) scale(1)}85%{opacity:1}100%{opacity:0;transform:translateX(-50%) translateY(-.4rem)}}
@keyframes bubble{0%{opacity:0;transform:translate(-50%,-80%) scale(.6)}12%{opacity:1;transform:translate(-50%,-100%) scale(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-120%)}}
.tip{position:fixed;z-index:200;max-width:18rem;padding:.7rem .9rem;border-radius:1rem;background:#fff;color:var(--ink);box-shadow:0 .2rem 0 #d2d9e6,0 .8rem 1.6rem #2b335033;font-size:.88rem;font-weight:600;line-height:1.55;white-space:pre-line;pointer-events:none;animation:tip .2s var(--out)}
/* 點召喚物：召喚牠的那張牌與完整效果（fb-fd06e5fb） */
.sum-peek{position:fixed;z-index:60;display:grid;grid-template-columns:auto minmax(0,15rem);align-items:start;gap:.8rem;box-sizing:border-box;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);padding:.8rem;overflow-y:auto;border-radius:1rem;background:#fff;color:var(--ink);box-shadow:0 .2rem 0 #d2d9e6,0 .8rem 1.6rem #2b335040;font-size:max(.88rem,13px);line-height:1.5;animation:tip .2s var(--out)}
.sum-peek.small{display:block;padding:0;overflow:visible;border-radius:99rem}
.sum-peek.small button{display:flex;align-items:center;gap:.35rem;min-height:34px;max-width:min(16rem,calc(100vw - 16px));padding:.2rem .9rem .2rem .7rem;border:0;border-radius:99rem;background:#fff;color:var(--ink);font:inherit;font-weight:900;cursor:pointer}
.sum-peek.small button:hover{background:#eef3fd}
.sum-peek.small button:focus-visible{outline:.18rem solid #2a66d6;outline-offset:.12rem}
.sum-peek.small .cri{flex:none;width:1.2rem;height:1.2rem;color:#2a66d6}
.sum-peek.small span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.peek-card{padding:0;border:0;border-radius:.9em;background:none;color:inherit;font:inherit;font-size:clamp(9.5px,.78rem,13px);cursor:zoom-in;transition:transform .2s var(--spring)}
.peek-card:hover{transform:translateY(-.15rem)}
.peek-card:focus-visible{outline:.18rem solid #2a66d6;outline-offset:.2rem}
.peek-now{min-width:0;font-weight:600;overflow-wrap:anywhere;white-space:pre-line}
.peek-now strong{display:block;color:#2a66d6;font-size:1.08em;font-weight:900}
.peek-text{padding-bottom:.5rem;margin-bottom:.5rem;border-bottom:.1rem solid #d2d9e6;white-space:normal}
.peek-text strong{color:var(--ink)}
.peek-text .crc-full{text-align:left;font-weight:600}
.tip strong{display:block;color:var(--blue);font-size:.98rem}
.tip small{display:block;margin-top:.3rem;color:var(--muted);font-style:italic}
@keyframes tip{from{opacity:0;transform:translateY(.3rem)}}
/* 滑鼠停在牌上時，牌旁邊的說明（附魔、費用改動、關鍵字、狀態）。只給看，不擋點擊。 */
.card-keys{position:fixed;z-index:490;left:0;top:0;display:grid;gap:.4rem;width:max-content;max-width:min(18rem,calc(100vw - 1rem));pointer-events:none}
.card-keys.two{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;max-width:min(33rem,calc(100vw - 1rem))}
.card-keys p{margin:0;padding:.5rem .8rem;border-radius:.8rem;background:#fff;color:var(--ink);font-size:max(.86rem,12.5px);font-weight:600;line-height:1.5;overflow-wrap:anywhere;box-shadow:0 0 0 .1rem #d2d9e6,0 .2rem 0 .1rem #d2d9e6,0 .6rem 1.3rem #2b335040}
.card-keys b{color:#8f4a00;font-weight:900}
.card-keys p>.cri{width:1.05em;height:1.05em;margin-right:.25em;vertical-align:-.16em;color:#8f4a00}
.key-mark{display:inline-grid;place-items:center;width:1.2em;height:1.2em;margin-right:.3em;vertical-align:-.24em;color:var(--c);font-style:normal}
.key-mark :is(.cri,img,svg){width:100%;height:100%;object-fit:contain}
.card-keys.pop p{animation:keys-in .24s var(--out) backwards}
.card-keys.pop p:nth-child(2){animation-delay:.03s}.card-keys.pop p:nth-child(3){animation-delay:.06s}.card-keys.pop p:nth-child(n+4){animation-delay:.09s}
@keyframes keys-in{from{opacity:0;transform:translateX(-.5rem)}}
.inspect{display:grid;justify-items:center;gap:1.2rem}
.inspect-cards{display:flex;align-items:center;gap:1.6rem;font-size:clamp(14px,2.1vh,24px)}
.inspect-cards .arrow .cri{width:2.4rem;height:2.4rem;color:#fff;filter:drop-shadow(0 .15rem 0 #2b335066)}
.inspect>p.note{margin:0;padding:.45rem 1.1rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:0 .15rem 0 #d2d9e6}
.overlay>div:not(.panel)>.room-title{margin:0;padding:.35rem 1.2rem .35rem .4rem;border-radius:99rem;background:#fff;box-shadow:0 .2rem 0 #d2d9e6,var(--shadow)}
.overlay>div:not(.panel)>.room-title h2{font-size:1.4rem}
.inspect-keys{display:grid;gap:.4rem;max-width:34rem}
.inspect-keys p{margin:0;padding:.5rem .85rem;border-radius:.8rem;background:#fff;color:var(--ink);font-size:.88rem;box-shadow:0 .15rem 0 #d2d9e6}
.inspect-keys b{color:#b35c00}
/* 卡面說明被「…」截掉時，放大的畫面裡另外排出完整說明 */
.inspect-cards{flex-wrap:wrap;justify-content:center;row-gap:1rem}
.inspect-one{display:grid;grid-template-columns:min-content;align-content:start;gap:.6rem;cursor:zoom-out}
.inspect-full{box-sizing:border-box;padding:.6rem .9rem;border-radius:.8rem;background:#fff;color:var(--ink);font-size:clamp(13px,.66em,16px);box-shadow:0 .15rem 0 #d2d9e6}
.inspect-foot{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem}
/* 矮的畫面（手機橫向）排不下牌＋完整說明：整個放大畫面可以上下捲，放得下時照舊置中。 */
.overlay:has(>.inspect){overflow-y:auto;overscroll-behavior:contain}
.overlay>.inspect{align-self:start;margin-block:auto}
.bt-full{position:fixed;z-index:500;left:0;top:0;width:max-content;padding:.55rem .85rem;border-radius:.8rem;background:#fff;color:var(--ink);font-size:clamp(12.5px,.95rem,15px);box-shadow:0 .2rem 0 #d2d9e6,var(--shadow);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;animation:fade .15s}
.bt-full[hidden]{display:none}
/* 選單不超出畫面：面板高度跟著視窗，排不下時清單自己捲，最下面的「放棄」捲得到。清單留一點內距，按鈕的陰影和焦點框才不會被捲動範圍切掉。 */
.overlay:has(>.menu-panel){--menu-top:max(4.5rem,calc(env(safe-area-inset-top,0px) + .6rem));--menu-bottom:max(1rem,calc(env(safe-area-inset-bottom,0px) + .6rem));padding-top:var(--menu-top);padding-bottom:var(--menu-bottom)}
.menu-panel{display:flex;flex-direction:column;max-height:calc(100vh - var(--menu-top) - var(--menu-bottom));max-height:calc(100dvh - var(--menu-top) - var(--menu-bottom))}
.menu-panel .room-title{flex:none}
.menu-list{flex:0 1 auto;display:grid;grid-auto-rows:max-content;gap:.7rem;min-width:min(20rem,80vw);min-height:0;margin:-.4rem;padding:.4rem;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.menu-list .btn{width:100%}
.menu-list .note{font-size:.9rem}
/* 手機橫向這種矮畫面：狀態列本來就被遮罩蓋著，上面不用再留位子，間距也收緊 */
@media (max-height:500px){
  .overlay:has(>.menu-panel){--menu-top:max(.6rem,calc(env(safe-area-inset-top,0px) + .4rem));--menu-bottom:max(.6rem,calc(env(safe-area-inset-bottom,0px) + .4rem))}
  .menu-panel{padding:.8rem 1.1rem 1rem}
  .menu-panel .room-title{margin-bottom:.5rem}
  .menu-panel .room-title h2{font-size:1.4rem}
  .menu-panel .room-title .cri{width:1.8rem;height:1.8rem;padding:.25rem}
  .menu-list{gap:.45rem}
}
/* 選單的設定卡：音效、背景音樂、動畫同一張白卡，每一列同高、圖示和右邊的值對齊 */
.menu-settings{display:grid;overflow:hidden;border:.1rem solid var(--line2);border-radius:1.1rem;background:#fff;color:var(--ink);box-shadow:0 .2rem 0 var(--line),0 .4rem 1rem #2b335014}
.menu-row{display:grid;grid-template-columns:2.1rem minmax(0,1fr) auto;align-items:center;gap:.75rem;width:100%;min-height:3.2rem;padding:.45rem .85rem;border:0;background:#fff;color:var(--ink);font-size:.98rem;font-weight:800;letter-spacing:.02em;line-height:1.2;text-align:left}
.menu-row+.menu-row{border-top:.08rem solid var(--line)}
.menu-row b{color:var(--muted);font-weight:800;font-variant-numeric:tabular-nums;text-align:right}
button.menu-row{cursor:pointer;transition:background .15s}
button.menu-row:hover{background:var(--panel2);color:var(--ink)}
button.menu-row:active{background:#e9edf4;color:var(--ink)}
button.menu-row:focus-visible{outline-offset:-.2rem}
.menu-icon{display:grid;place-items:center;width:2.1rem;height:2.1rem;padding:0;border:0;border-radius:.7rem;background:var(--bg0);color:var(--ink);transition:transform .25s var(--spring),background .15s}
.menu-icon .cri{width:1.25rem;height:1.25rem}
button.menu-row:hover .menu-icon{background:#fff;color:var(--ink)}
button.menu-icon{cursor:pointer}
button.menu-icon:hover{background:var(--line);color:var(--ink);transform:scale(1.06)}
button.menu-icon:active{background:var(--line2);color:var(--ink);transform:scale(.94)}
button.menu-icon:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem}
.menu-volume{grid-template-columns:2.1rem minmax(0,1fr)}
/* 音效、角色語音、背景音樂三條疊在一起：名稱欄至少四個字寬，滑桿才會對齊 */
.menu-volume label{display:grid;grid-template-columns:minmax(4em,auto) minmax(4.5rem,1fr) 2.8rem;align-items:center;gap:.75rem;min-width:0}
/* 滑桿：還沒填滿的那段也要跟白底有 3:1，看得出是一條軌道 */
.menu-volume input{--track:#8a92ab;-webkit-appearance:none;appearance:none;width:100%;height:1.6rem;margin:0;background:transparent;cursor:pointer}
.menu-volume input::-webkit-slider-runnable-track{height:.42rem;border-radius:99rem;background:linear-gradient(90deg,var(--blue) var(--fill),var(--track) var(--fill))}
.menu-volume input::-webkit-slider-thumb{-webkit-appearance:none;width:1.2rem;height:1.2rem;margin-top:-.39rem;border:.24rem solid var(--blue);border-radius:50%;background:#fff;box-shadow:0 .1rem .25rem #2b335040;transition:transform .2s var(--spring)}
.menu-volume input:hover::-webkit-slider-thumb{transform:scale(1.12)}
.menu-volume input:active::-webkit-slider-thumb{transform:scale(1.22)}
.menu-volume input::-moz-range-track{height:.42rem;border-radius:99rem;background:var(--track)}
.menu-volume input::-moz-range-progress{height:.42rem;border-radius:99rem;background:var(--blue)}
.menu-volume input::-moz-range-thumb{box-sizing:border-box;width:1.2rem;height:1.2rem;border:.24rem solid var(--blue);border-radius:50%;background:#fff;box-shadow:0 .1rem .25rem #2b335040;transition:transform .2s var(--spring)}
.menu-volume input:hover::-moz-range-thumb{transform:scale(1.12)}
.menu-volume input:active::-moz-range-thumb{transform:scale(1.22)}
.menu-volume input:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem;border-radius:.5rem}
.loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);font-weight:800;letter-spacing:.2em}
.toast{position:absolute;left:50%;top:calc(var(--hud-h,4.3rem) + .7rem);z-index:150;transform:translateX(-50%);padding:.6rem 1.1rem;border-radius:1.4rem;background:var(--ink);color:#fff;font-weight:800;box-shadow:0 .4rem .8rem #2b335040;animation:toast 2.8s var(--out) forwards;pointer-events:none;width:max-content;max-width:min(40rem,calc(100% - 2rem));text-align:center;line-height:1.4;overflow-wrap:anywhere}
@keyframes toast{0%{opacity:0;transform:translate(-50%,-.6rem)}10%,85%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
.collection-filter{display:flex;flex-wrap:wrap;gap:.4rem}
.chip{padding:.35rem .85rem;border:0;border-radius:99rem;background:var(--panel2);color:var(--ink);font-weight:800;font-size:.85rem;cursor:pointer;box-shadow:inset 0 0 0 .1rem var(--line)}
.chip[aria-pressed=true]{background:var(--blue);color:#fff;box-shadow:0 .15rem 0 #1c4a9e}

/* ---- 對話（奇遇、劇情點）：立繪＋對話框，點一下換下一句 ---- */
.talking .story-card{visibility:hidden}
.talk{position:absolute;inset:0;z-index:160;cursor:pointer;background:linear-gradient(180deg,transparent 45%,#2b335040);animation:fade .25s}
.talk-face{position:absolute;bottom:0;height:min(72vh,46rem);max-width:46vw;object-fit:contain;filter:drop-shadow(0 .6rem .8rem #2b335033);animation:talk-in .45s var(--spring)}
.talk-face.left{left:4%}.talk-face.right{right:4%}
@keyframes talk-in{from{opacity:0;transform:translateY(2rem) scale(.96)}}
.talk-box{position:absolute;left:50%;bottom:1.4rem;width:min(52rem,92vw);transform:translateX(-50%);padding:1.4rem 1.6rem 1.6rem;border-radius:1.6rem;background:#fff;color:var(--ink);box-shadow:0 .35rem 0 #e3e8f1,0 1.2rem 2.6rem #2b335033;animation:pop .35s var(--spring)}
.talk-name{position:absolute;top:-1rem;left:1.4rem;padding:.25rem 1rem;border-radius:99rem;background:#fff;color:var(--ink);font-size:1rem;box-shadow:0 0 0 .2rem var(--c),0 .2rem 0 .2rem color-mix(in srgb,var(--c) 60%,#2b3350)}
.talk-box.right .talk-name{left:auto;right:1.4rem}
.talk-box p{margin:0;font-size:1.15rem;line-height:1.75;font-weight:600;white-space:pre-wrap}
.talk-next{position:absolute;right:1.1rem;bottom:.6rem;color:var(--blue);font-size:.9rem;animation:intent-bob 1.4s ease-in-out infinite}
.talk-next .cri{width:1rem;height:1rem}
/* ---- 地圖：劇情點與塗鴉 ---- */
.node[data-kind=story]{color:#fff;background:#2a66d6;box-shadow:0 .22rem 0 #1c4a9e,0 .4rem .8rem #2a66d655}
.node[data-kind=story].can{box-shadow:0 .22rem 0 #1c4a9e,0 0 0 .25rem #ffc53d,0 .5rem 1.2rem #ffb93877}
.node-label{position:absolute;left:50%;top:calc(100% - .6rem);z-index:2;transform:translateX(-50%);padding:.05rem .55rem;border-radius:99rem;background:#fff;color:var(--ink);font-size:.68rem;font-weight:900;line-height:1.35;white-space:nowrap;box-shadow:0 0 0 .1rem #d2d9e6;pointer-events:none}
/* 作者替房間取的名字（fb-c7df8ad5）：同一層可能好幾間都有名字，長的折行，不壓到隔壁。 */
.node:not([data-kind=story])>.node-label{width:max-content;max-width:7rem;border-radius:.7rem;white-space:normal;overflow-wrap:anywhere;text-align:center}
/* ---- 鎖住的角色、卡牌與新解鎖 ---- */
.hs-tab.locked img,.hs-tab.locked .unit-emblem{filter:grayscale(1) brightness(.9);opacity:.55}
.lock-badge{position:absolute;right:.2rem;bottom:.2rem;display:grid;place-items:center;width:1.5rem;height:1.5rem;border-radius:50%;background:var(--ink);color:#fff}
.lock-badge .cri{width:.95rem;height:.95rem}
.scr-heroes.is-locked .hs-figure img{filter:grayscale(1) brightness(.85) drop-shadow(0 .5rem .6rem #2b335026);opacity:.6}
.lock-note{display:flex;align-items:center;gap:.5rem;margin:0;padding:.7rem 1rem;border-radius:1rem;background:var(--panel2);color:var(--ink);font-weight:800}
.lock-note .cri{width:1.3rem;height:1.3rem;color:var(--muted)}
.pick.locked .crc{filter:grayscale(1) brightness(.92);opacity:.55}
.lock-cover{position:absolute;inset:0 0 auto;height:50%;display:grid;place-content:center;justify-items:center;gap:.4rem;padding:1rem;text-align:center;color:var(--ink);font-size:.85em;font-weight:900;z-index:9}
.lock-cover .cri{width:2.2em;height:2.2em;padding:.4em;border-radius:50%;background:#fff;box-shadow:var(--shadow)}
.lock-cover b{padding:.2em .7em;border-radius:99rem;background:#fff;box-shadow:0 .15rem 0 #d2d9e6}
.pal-list,.pub-list{display:grid;gap:.5rem;margin:0 0 1rem;padding:.8rem;border-radius:1.2rem;background:var(--panel2)}
.pal-list h3,.pub-list h3{display:flex;align-items:center;gap:.4rem;margin:0 0 .2rem;font-size:.95rem;color:var(--ink)}
.pal-list h3 .cri,.pub-list h3 .cri{width:1.1rem;height:1.1rem;color:var(--blue)}
.pal-row,.pub-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.7rem;padding:.5rem .6rem;border-radius:1rem;background:#fff;box-shadow:0 .15rem 0 #e3e8f1}
.pal-row.invite{box-shadow:0 0 0 .16rem #ffc53d,0 .15rem 0 #e3e8f1;animation:pop .45s var(--spring)}
.pal-row span,.pub-row span{display:grid;min-width:0}
.pal-row b,.pub-row b{overflow:hidden;color:var(--ink);text-overflow:ellipsis;white-space:nowrap}
.pal-row small,.pub-row small{color:var(--muted);font-weight:700;font-size:.8rem}
.pal-face{display:grid;place-items:center;width:2.6rem;height:2.6rem;border-radius:50%;object-fit:cover;background:#e8f0ff;color:var(--blue);font-weight:900;box-shadow:0 0 0 .14rem #fff,0 0 0 .26rem #d2d9e6}
.pal-empty{margin:0 0 .8rem}
.coll-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1rem;margin:.6rem 0 .2rem}
.coll-count{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .9rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-weight:900}
.coll-count .cri{width:1.1rem;height:1.1rem;color:#b35c00}
.pick.unseen .crc{filter:grayscale(1);opacity:.4}
.coll-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(11rem,1fr));gap:1rem;margin-top:.8rem;max-height:62vh;overflow:auto;padding:.3rem}
.coll-tile{display:grid;justify-items:center;gap:.25rem;padding:.8rem .7rem 1rem;border-radius:1.3rem;background:var(--panel2);text-align:center;color:var(--ink)}
.coll-pic{display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:end center;width:100%;height:10rem}
.coll-pic img{width:100%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 .3rem .4rem #2b335026)}
.coll-tile small{display:inline-flex;align-items:center;gap:.25rem;color:var(--muted);font-weight:700;font-size:.8rem}
.coll-tile small .cri{width:.9rem;height:.9rem}
.coll-tile.unseen .coll-pic img{filter:brightness(0) opacity(.32)}
.coll-tile.unseen.locked .coll-pic img{filter:grayscale(1) opacity(.45)}
.coll-tile.enemy[data-tier=boss]{box-shadow:inset 0 0 0 .14rem #e5484d55}
/* 角色卡點了看造型（fb-78dc32ab）：滑過浮起來、外框變藍（只在有滑鼠時，手機點過不會一直亮著），按下去縮一點。 */
button.coll-tile{border:0;cursor:pointer;transition:transform .35s var(--spring),box-shadow .2s}
@media (hover:hover){button.coll-tile:hover{transform:translateY(-.15rem);box-shadow:inset 0 0 0 .14rem var(--blue)}}
button.coll-tile:active{transform:translateY(0) scale(.98);transition-duration:.08s}
/* 角色的造型：上面一排方角分頁（分類控制項，選到的實心），下面一張圖；還沒有的是剪影＋怎麼拿到。 */
.coll-skin-tabs{margin-top:.5rem}
.coll-skin-tabs .chip{display:inline-flex;align-items:center;gap:.45rem;padding:.25rem .8rem .25rem .25rem;border-radius:0}
@media (hover:hover){.coll-skin-tabs .chip:hover{box-shadow:inset 0 0 0 .14rem var(--blue)}}
.coll-skin-tabs .chip[aria-selected=true]{background:var(--blue);color:#fff;box-shadow:0 .15rem 0 #1c4a9e}
.coll-skin-tabs .chip:active{transform:translateY(.08rem)}
.coll-skin-thumb{position:relative;display:block;width:2.4rem;height:2.4rem;overflow:hidden;background:var(--panel);color:var(--ink);flex:none}
.coll-skin-thumb img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.coll-skin-thumb .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.coll-skin-tabs [data-locked] .coll-skin-thumb img{filter:brightness(0) opacity(.32)}
.coll-skin-tabs [data-locked] .coll-skin-thumb .unit-emblem{filter:grayscale(1);opacity:.45}
.coll-skin-thumb .lock-badge{right:.1rem;bottom:.1rem;width:1.1rem;height:1.1rem}
.coll-skin-thumb .lock-badge .cri{width:.7rem;height:.7rem}
.coll-skin-tabs .coll-skin-worn{width:1rem;height:1rem}
.coll-skin-stage{display:grid;justify-items:center;gap:.7rem;margin-top:.9rem}
.coll-skin-big{position:relative;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:end center;width:100%;height:min(28rem,50vh);padding:.8rem;border:0;border-radius:1.3rem;background:var(--panel2);color:var(--ink)}
.coll-skin-big img{width:100%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 .3rem .4rem #2b335026)}
.coll-skin-big .unit-emblem{width:min(10rem,50%)}
.coll-skin-big.locked img{filter:brightness(0) opacity(.32)}
.coll-skin-big.locked .unit-emblem{filter:grayscale(1);opacity:.45}
button.coll-skin-big{cursor:zoom-in;transition:box-shadow .2s}
@media (hover:hover){button.coll-skin-big:hover{box-shadow:inset 0 0 0 .16rem var(--blue)}}
button.coll-skin-big:active img{transform:scale(.99)}
.coll-skin-zoom{position:absolute;right:.7rem;bottom:.7rem;display:grid;place-items:center;width:2.3rem;height:2.3rem;border-radius:50%;background:var(--ink);color:#fff}
.coll-skin-zoom .cri{width:1.25rem;height:1.25rem}
.coll-skin-cap{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.4rem .7rem;text-align:center}
.coll-skin-cap>b{color:var(--ink);font-size:1.15rem}
.coll-skin-cap>small{color:var(--muted);font-size:.85rem;font-weight:700}
.coll-skin-cap .tag .cri{width:.9rem;height:.9rem}
.coll-skin-how{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .9rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-weight:900}
.coll-skin-how .cri{width:1rem;height:1rem;color:#8a4600}
@media (max-aspect-ratio:4/5){.coll-skin-big{height:min(34rem,44vh)}}
/* 大圖：深色底，整張圖塞進畫面（手機也是），右上角一顆叉叉。 */
.overlay:has(>.coll-full){padding:max(4rem,60px,calc(env(safe-area-inset-top,0px) + 3.6rem)) max(.8rem,env(safe-area-inset-right,0px)) max(.8rem,env(safe-area-inset-bottom,0px)) max(.8rem,env(safe-area-inset-left,0px));background:#0d1120e6;color:#fff}
.coll-full{display:grid;justify-items:center;gap:.6rem;min-width:0;max-width:100%;margin:auto}
.coll-full img{display:block;max-width:100%;max-height:calc(100vh - max(8.5rem,120px));max-height:calc(100dvh - max(8.5rem,120px) - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));object-fit:contain;cursor:zoom-out}
.coll-full figcaption{padding:.35rem 1rem;border-radius:99rem;background:#fff;color:var(--ink);font-weight:900}
.coll-full-x{position:absolute;top:max(.8rem,env(safe-area-inset-top,0px));right:max(.8rem,env(safe-area-inset-right,0px));width:max(2.7rem,44px);height:max(2.7rem,44px)}
.gift-list{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;margin:.6rem 0 1rem}
.gift-item{display:inline-flex;align-items:center;gap:.5rem;padding:.6rem 1rem;border-radius:1.1rem;background:var(--panel2);color:var(--ink);font-size:1.05rem}
.gift-item .cri,.gift-item img{width:1.8rem;height:1.8rem}
.gift-card{font-size:11px;animation:pop .55s var(--spring)}
.end-unlocks{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin:0 0 1rem;padding:.7rem .9rem;border-radius:1.1rem;background:#fff4d6;color:#5a3b00}
.end-unlocks .cri{width:1.2rem;height:1.2rem;color:#b35c00}
.end-unlocks span{padding:.15rem .6rem;border-radius:99rem;background:#fff;font-size:.85rem;font-weight:800}

/* ---- 手機橫向、播放器裡的矮框 ----
   手牌區是最下面一條（牌的大小由程式照它的高度算），左欄放能量與抽牌堆、右欄放結束回合與棄牌堆，
   敵人和名牌都站在手牌區上面。狀態列只排一行，遺物多了就橫向捲。 */
@media (max-height:500px) and (min-aspect-ratio:801/1000){
  #s-battle{--hand-h:clamp(6.5rem,44vh,15rem);--safe-b:env(safe-area-inset-bottom,0px);--safe-l:env(safe-area-inset-left,0px);--safe-r:env(safe-area-inset-right,0px)}
  .hud{gap:.4rem;padding:.35rem calc(max(.6rem,env(safe-area-inset-right,0px)) + var(--host-right,0px)) .35rem max(.6rem,env(safe-area-inset-left,0px))}
  .hud-hero{padding-right:.7rem}
  .hud-face{width:2.2rem;height:2.2rem}
  .hud-name small{display:none}
  .hud-stat{padding:.25rem .6rem}
  .hud-potions{gap:.2rem;padding:.2rem}
  .potion-slot{width:2rem;height:2rem}
  .hud-relics{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding:.25rem}
  .hud-relics::-webkit-scrollbar{display:none}
  .relic{width:2.1rem;height:2.1rem}
  .relic .cri{width:1.15rem;height:1.15rem}
  .hud-right{min-width:0}
  .hud .icon-btn{width:2.3rem;height:2.3rem;flex:none}
  .hud-floor{min-width:0;overflow:hidden;text-overflow:ellipsis;padding:.3rem .6rem;font-size:.78rem}
  /* 地圖（fb-fd06e5fb）：橫拿手機很矮，紙張貼齊左右（留安全區）、標題列收成一行、層與層之間收 80%，看得到多一兩層。 */
  .map-paper{width:auto;margin:.35rem max(.5rem,env(safe-area-inset-right,0px)) 1.6rem max(.5rem,env(safe-area-inset-left,0px));border-radius:1.2rem}
  .map-head{gap:.8rem;padding:.5rem 1rem .45rem;border-radius:1.2rem 1.2rem 0 0}
  .map-head>div{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .7rem;min-width:0}
  .map-head h2{font-size:1.25rem;letter-spacing:.04em}
  .map-head small{font-size:.88rem}
  .map-legend{flex:0 1 auto;justify-content:flex-end;gap:.2rem .6rem}
  .map-board{--map-squash:.8}
  .bt-stage{top:calc(var(--hud-h,3.4rem) + 1rem);bottom:calc(var(--hand-h) + var(--safe-b));padding:0 max(4%,var(--safe-r)) 0 max(4%,var(--safe-l))}
  .unit-plate{grid-auto-rows:max-content;margin-top:.3rem;gap:.2rem}
  .unit-name{max-width:100%;overflow:hidden;text-overflow:ellipsis}
  .unit-status{--st-max:2;min-height:1.2rem}
  .bt-bottom{height:calc(var(--hand-h) + var(--safe-b))}
  .bt-hand{left:calc(6.2rem + var(--safe-l));right:calc(9rem + var(--safe-r));top:auto;bottom:var(--safe-b);height:var(--hand-h)}
  .bt-energy{left:calc(.9rem + var(--safe-l));bottom:calc(var(--safe-b) + 4.4rem);width:4.4rem;height:4.4rem;z-index:320}
  .bt-energy::before{inset:-.45rem}
  .bt-energy b{font-size:1.7rem;transform:translateY(-.25rem)}
  .bt-energy b.long{font-size:1rem;-webkit-text-stroke-width:.12rem}
  .bt-energy small{bottom:.35rem;font-size:.68rem}
  .bt-pile{width:3rem;height:3rem;z-index:320}
  .bt-pile .cri{width:1.5rem;height:1.5rem}
  .bt-pile b{min-width:1.3rem;height:1.3rem;font-size:.72rem;line-height:1.3rem}
  .bt-draw{left:calc(1.6rem + var(--safe-l));bottom:calc(var(--safe-b) + .6rem)}
  .bt-discard{right:calc(.9rem + var(--safe-r));bottom:calc(var(--safe-b) + .6rem)}
  .bt-exhaust{right:calc(4.6rem + var(--safe-r));bottom:calc(var(--safe-b) + .6rem);width:2.8rem;height:2.8rem}
  .bt-end{right:calc(.7rem + var(--safe-r));bottom:calc(var(--safe-b) + 4.6rem);min-width:7.6rem;min-height:2.6rem;padding:.4em .9em;font-size:.95rem;z-index:320}
  .bt-wait{right:calc(.7rem + var(--safe-r));bottom:calc(var(--safe-b) + 8rem);z-index:320}
  #s-battle[data-layout=moon] .bt-stage{padding-left:calc(13.5rem + var(--safe-l))}
  #s-battle[data-layout=moon] .bt-players{left:calc(.6rem + var(--safe-l));bottom:.2rem}
  #s-battle[data-layout=moon] .bt-players .unit{width:max-content;min-width:12.5rem;gap:.5rem;padding:.4rem .6rem .4rem .4rem}
  #s-battle[data-layout=moon] .bt-players .unit-figure{width:3.4rem;height:3.4rem}
  #s-battle[data-layout=moon] .bt-players .unit-status{max-width:10rem}
}

/* ---- 手機直向 ---- */
@media (max-aspect-ratio:4/5){
  html{font-size:clamp(9px,2.6vw,15px)}
  /* 跟橫向一樣一排：英雄在左、敵人在右。照站幾個人平均分寬度，名牌、血條、意圖跟著等比縮。 */
  .bt-stage{top:max(12%,calc(var(--hud-h,0px) + 2.5rem));bottom:30%;gap:1.2rem;padding:0 3%;--fit:calc((94vw - 1.2rem - (var(--pn,1) + var(--en,1) - 2) * .4rem) / (var(--pn,1) + var(--en,1)))}
  #s-battle[data-layout] .bt-side[data-n]{gap:.4rem;min-width:0}
  #s-battle .bt-side[data-n] .unit{--sz:min(13rem,var(--fit));flex:0 1 auto;min-width:0;height:min(100%,calc(var(--sz) * 1.25 + 5.5rem + var(--st-extra,0px)))}
  .bt-side .unit-plate{gap:.2rem}
  .bt-side .unit-name{font-size:clamp(.6rem,calc(var(--sz) * .066),.85rem);padding:.1rem clamp(.35rem,calc(var(--sz) * .055),.7rem)}
  .bt-side .hpbar{height:clamp(.85rem,calc(var(--sz) * .096),1.25rem)}
  .bt-side .hpbar span{font-size:clamp(.6rem,calc(var(--sz) * .06),.78rem)}
  .bt-side .unit-status{--chip:clamp(1.15rem,calc(var(--sz) * .13),1.7rem);min-height:clamp(1.1rem,calc(var(--sz) * .12),1.6rem)}
  .bt-side .st-ico{width:clamp(1.15rem,calc(var(--sz) * .13),1.7rem);height:clamp(1.15rem,calc(var(--sz) * .13),1.7rem)}
  /* 寫字的圖示（加成、禁牌）照字的寬度，不然字會蓋到隔壁。 */
  .bt-side .st-ico.mod{width:auto;padding:0 .3rem}
  .bt-side .st-ico.mod em{font-size:.62rem}
  .bt-side .st-ico.mod.ban{padding-right:.6rem}
  .bt-side .st-ico .cri{width:65%;height:65%}
  .bt-side .unit-intent{gap:.15rem;padding:.2rem clamp(.4rem,calc(var(--sz) * .054),.7rem) .2rem .3rem}
  .bt-side .unit-intent .cri{width:clamp(1.1rem,calc(var(--sz) * .13),1.7rem);height:clamp(1.1rem,calc(var(--sz) * .13),1.7rem)}
  .bt-side .unit-intent b{font-size:clamp(.8rem,calc(var(--sz) * .085),1.1rem)}
  .bt-side .unit-intent small{font-size:clamp(.58rem,calc(var(--sz) * .058),.75rem)}
  .bt-side .unit-intent .who{width:clamp(max(1.35rem,21px),calc(var(--sz) * .15),1.85rem);height:clamp(max(1.35rem,21px),calc(var(--sz) * .15),1.85rem)}
  .bt-side .unit-block{left:clamp(-1.6rem,calc(var(--sz) * -.12),-1rem);width:clamp(1.7rem,calc(var(--sz) * .185),2.4rem);height:clamp(1.85rem,calc(var(--sz) * .2),2.6rem)}
  .bt-side .unit-block b{font-size:clamp(.7rem,calc(var(--sz) * .07),.9rem)}
  .bt-hand{left:1%;right:1%}
  .bt-bottom{height:25%}
  .bt-energy{left:2%;bottom:auto;top:-2.6rem;width:4.4rem;height:4.4rem}
  .bt-energy b{font-size:1.7rem}
  .bt-energy b.long{font-size:1rem;-webkit-text-stroke-width:.12rem}
  .bt-energy small{bottom:.35rem;font-size:.68rem}
  .bt-energy b{transform:translateY(-.25rem)}
  .bt-end{right:2%;bottom:auto;top:-2.3rem;min-width:7.5rem}
  .bt-wait{right:2%;bottom:auto;top:-5.6rem}
  .bt-draw{left:6.2rem;bottom:auto;top:-2rem;width:3rem;height:3rem}.bt-discard{right:9.6rem;bottom:auto;top:-2rem;width:3rem;height:3rem}.bt-exhaust{right:13rem;bottom:auto;top:-2rem;width:2.8rem;height:2.8rem}
  .bt-pile .cri{width:1.5rem;height:1.5rem}
  .hs-stage{width:100%;height:58%;bottom:auto}
  .hs-info{position:absolute;left:3%;right:3%;top:auto;bottom:7rem;width:auto;transform:none;padding:1rem;max-height:38%;overflow:auto}
  .hs-info.framed{padding:.8rem}
  .hs-info-in{padding:.8rem .9rem;border-radius:.9rem}
  .hs-figure img{max-width:90vw}
  .event-wrap,.end-wrap{grid-template-columns:1fr}
  .event-art{max-height:28vh}
  .end-hero{height:24vh}
  .lobby-seats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .lobby-modes{grid-template-columns:1fr}
  .match-row .btn{flex:1 1 auto}
  .relic{width:2.1rem;height:2.1rem}
  .relic .cri{width:1.15rem;height:1.15rem}
  /*
   * 狀態列兩排（fb-fd06e5fb「手機直拿看不到持有的遺物」）：一排塞不下時遺物、頭像、章節層數都被擠掉。
   * 上排：頭像＋名字、隊友、章節層數、牌組、選單；下排：生命、金幣、藥水，遺物用下排剩下的寬度，太多就橫向滑（右邊淡出）。
   */
  .hud{flex-wrap:wrap;gap:.3rem .35rem;padding:max(.4rem,env(safe-area-inset-top,0px)) calc(max(.5rem,env(safe-area-inset-right,0px)) + var(--host-right,0px)) .3rem max(.5rem,env(safe-area-inset-left,0px))}
  .hud-hero{order:1;flex:0 3 auto;min-width:2.6rem;padding:.2rem .75rem .2rem .2rem}
  .hud-face{width:2.2rem;height:2.2rem}
  .hud-name{min-width:0;overflow:hidden}
  .hud-name strong{font-size:.95rem}
  .hud-name small{display:none}
  .hud-ally{order:2}
  .hud-right{order:3;flex:0 1 auto;gap:.3rem;min-width:0}
  .hud-br{display:block;order:4;flex-basis:100%;height:0}
  .hud-hp{order:5}.hud-gold{order:6}
  .hud-stat{gap:.25rem;padding:.25rem .55rem}
  .hud-stat .cri{width:1.05rem;height:1.05rem}
  /* 個人多角色、多人連線：隊友只留頭像（血量看場上），不然選單會被擠出畫面。 */
  .hud-party,.hud-ally{padding:.15rem}
  .hud-party-hp{display:none}
  .hud-potions{order:7;flex:none;gap:.15rem;padding:.2rem}
  .potion-slot{width:1.9rem;height:1.9rem}
  .hud-relics{order:8;flex:1 1 0;min-width:2.6rem;flex-wrap:nowrap;gap:.2rem;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:none;touch-action:pan-x;padding:.2rem}
  .hud-relics::-webkit-scrollbar{display:none}
  .hud .icon-btn{width:2.3rem;height:2.3rem;flex:none}
  .hud-floor{min-width:0;overflow:hidden;text-overflow:ellipsis;padding:.3rem .6rem;font-size:.85rem}
  /* 地圖：標題一行、說明一行，圖例另起一排，不再把標題擠成兩行。 */
  .map-head{flex-direction:column;align-items:stretch;gap:.35rem;padding:.8rem 1rem .5rem}
  .map-head h2{font-size:1.25rem;letter-spacing:.04em}
  .map-legend{gap:.2rem .65rem}
  /* 由下往上：手牌區、能量／牌堆／結束回合一排、戰場。牌的大小由程式照手牌區的高度算。 */
  #s-battle{--hand-h:clamp(8rem,22vh,15rem);--ctl-h:5rem;--safe-b:env(safe-area-inset-bottom,0px)}
  .bt-stage{top:calc(var(--hud-h,3.6rem) + 1.4rem);bottom:calc(var(--hand-h) + var(--ctl-h) + var(--safe-b))}
  .unit-plate{grid-auto-rows:max-content}
  .unit-name{max-width:100%;overflow:hidden;text-overflow:ellipsis}
  .bt-bottom{height:calc(var(--hand-h) + var(--ctl-h) + var(--safe-b))}
  .bt-hand{top:auto;bottom:var(--safe-b);height:var(--hand-h);left:max(1%,env(safe-area-inset-left,0px));right:max(1%,env(safe-area-inset-right,0px))}
  .bt-energy{top:.3rem;z-index:320}
  .bt-energy::before{inset:-.45rem}
  .bt-end{top:1.05rem;z-index:320}
  .bt-wait{top:auto;bottom:calc(100% + .3rem);z-index:320}
  .bt-pile{z-index:320}
  .bt-draw,.bt-discard{top:1rem}.bt-exhaust{top:1.1rem}
  /* 月圓之夜：英雄卡改成直的小卡站在敵人左邊同一排（隊友往上疊），敵人在剩下的寬度置中。 */
  #s-battle[data-layout=moon] .bt-stage{justify-content:space-between;padding-left:max(3%,env(safe-area-inset-left,0px));--fit:calc((94vw - 1.2rem - (var(--en,1) - 1) * .4rem) / (var(--en,1) + 1))}
  #s-battle[data-layout=moon] .bt-enemies[data-n]{flex:1 1 0;justify-content:center;height:100%;padding-bottom:0}
  #s-battle[data-layout=moon] .bt-enemies[data-n] .unit{--sz:min(14rem,var(--fit))}
  #s-battle[data-layout=moon] .bt-players[data-n]{position:relative;left:auto;bottom:auto;flex:none;justify-content:flex-end;align-items:stretch;height:100%}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit{--sz:min(9.5rem,var(--fit));width:var(--sz);height:auto;flex:none;flex-direction:column;align-items:stretch;gap:.35rem;padding:.5rem .45rem .45rem}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-figure{align-self:center;width:min(4.4rem,62%);height:auto;aspect-ratio:1}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-plate{padding-right:0;justify-items:stretch}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-name,#s-battle[data-layout=moon] .bt-players[data-n] .unit-me{justify-self:center}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-status{justify-content:center}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-handc{top:.35rem;right:.35rem}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit.aimed::before{left:50%;top:calc(.5rem + min(2.2rem,31%));width:min(5.4rem,80%)}
  #s-battle[data-layout=moon] .bt-players[data-n] .unit-summons{align-self:stretch;margin:0}
  /* 手機直式只有一張自己的卡片（一個人玩、玩家對戰）：召喚物排在卡片上方的空位，不用擠在卡片裡捲動 */
  #s-battle[data-layout=moon] .bt-players[data-n="1"] .unit-summons{position:absolute;left:0;bottom:calc(100% + 1.4rem);max-width:calc(100vw - 1.6rem);margin:0;padding-left:.2rem}
  #s-battle[data-layout=moon] .bt-players[data-n="1"] .unit-summons>.summon:first-child{margin-left:0}
}
/* ---- 2026-12-23：第二資源、充能球、戰鬥中挑牌、睡著與逃走的敵人 ---- */
/* 第二、第三…種資源：能量圓章右邊一塊一塊的小方章，圖示在上、點數在中間、名字在底下；第一塊在右上角，三塊一直行，再多就往右一行 */
.bt-ress{position:absolute;left:calc(3% + 6.8rem);bottom:2.5%;display:flex;flex-flow:column wrap;align-content:flex-start;gap:1.5rem;height:14.7rem;pointer-events:none}
.bt-res{position:relative;flex:none;display:grid;place-items:center;width:3.9rem;height:3.9rem;border-radius:1.2rem;background:#fff;box-shadow:0 0 0 .22rem var(--rc),0 .4rem 0 .22rem color-mix(in srgb,var(--rc) 65%,#2b3350),0 .8rem 1.4rem #2b335033;pointer-events:auto;cursor:help}
.bt-res[hidden]{display:none}
/* 月圓之夜、牌桌的角色名片就在能量上面：往下一點，不壓到名片 */
@media (min-height:501px) and (min-aspect-ratio:801/1000){#s-battle:is([data-layout=moon],[data-layout=versus],.tabled) .bt-ress{left:calc(3% + 6.6rem);bottom:2.5%;gap:.9rem 1.4rem;height:11.7rem}#s-battle:is([data-layout=moon],[data-layout=versus],.tabled) .bt-res{width:3.3rem;height:3.3rem}
  /* 三種以上：縮小一點，最下面那塊的名字也留在畫面裡 */
  #s-battle[data-res=many] .bt-ress{bottom:calc(2.5% + 1.1rem);gap:1.4rem 1.5rem;height:13.7rem}#s-battle[data-res=many] .bt-res{width:3.6rem;height:3.6rem}
  #s-battle:is([data-layout=moon],[data-layout=versus],.tabled)[data-res=many] .bt-ress{gap:1.1rem 1.4rem;height:10.7rem}#s-battle:is([data-layout=moon],[data-layout=versus],.tabled)[data-res=many] .bt-res{width:2.8rem;height:2.8rem}#s-battle:is([data-layout=moon],[data-layout=versus],.tabled)[data-res=many] .bt-res b{font-size:1.4rem}
  /* 排到第二行以後（四種以上），手牌區往右讓 */
  #s-battle[data-res=many] .bt-hand{left:max(13%,calc(3% + 6.8rem + (var(--res-cols,1) - 1) * 5.4rem))}}
.bt-res>:is(.cri,.cr-pic,.cr-emoji){position:absolute;right:-.75rem;top:-.75rem;display:grid;place-items:center;width:1.8rem;height:1.8rem;padding:.22rem;border-radius:50%;background:#fff;color:color-mix(in srgb,var(--rc) 55%,#2b3350);box-shadow:0 0 0 .16rem var(--rc)}.bt-res>.cr-emoji{padding:0;font-size:1.15rem}
.bt-res b{grid-area:1/1;position:relative;font-size:1.9rem;font-weight:900;line-height:1;color:#2b3350;-webkit-text-stroke:.24rem #fff;paint-order:stroke;font-variant-numeric:tabular-nums}
.bt-res b.long{font-size:1.25rem}
.bt-res small{position:absolute;left:50%;bottom:-.95rem;max-width:7rem;padding:.12rem .6rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:.78rem;font-weight:900;line-height:1.3;transform:translateX(-50%);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-shadow:0 0 0 .14rem #fff}
.bt-res.empty{background:#e9edf4}.bt-res.empty b{color:#5f6886}
.bt-res.bump{animation:bump .5s var(--spring)}
/* 選了形狀的第二資源：數字寫在那個形狀上（跟卡片上方的一樣），名字照樣在下面 */
.bt-res[data-shape]{border-radius:0;background:none;box-shadow:none}
.bt-res[data-shape] .crc-gem{grid-area:1/1;width:112%;height:112%;overflow:visible}
.bt-res[data-shape] small{bottom:-1.1rem}
.bt-res[data-shape] b{translate:0 -.12rem;color:#fff;-webkit-text-stroke:.2rem #2b3350}.bt-res[data-shape].empty .crc-gem path:not(.lo){fill:#8d95a8}.bt-res[data-shape].empty b{color:#fff}
/* 充能球：角色頭上一圈球位；位置由程式算好（--ox、--oy、--od、--oh） */
.unit-orbs{position:absolute;left:50%;top:var(--oh,0px);z-index:3;width:0;height:0}
.orb{position:absolute;left:var(--ox,0);top:var(--oy,0);display:grid;place-items:center;width:var(--od,2.4rem);height:var(--od,2.4rem);margin:calc(var(--od,2.4rem) / -2) 0 0 calc(var(--od,2.4rem) / -2);border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,color-mix(in srgb,var(--oc) 34%,#fff) 48%,color-mix(in srgb,var(--oc) 78%,#fff));box-shadow:0 0 0 .14rem #fff,0 0 0 .26rem color-mix(in srgb,var(--oc) 80%,#2b3350),0 .3rem .7rem color-mix(in srgb,var(--oc) 45%,transparent);cursor:help;transition:left .4s var(--spring),top .4s var(--spring);animation:orb-bob 3.4s ease-in-out infinite}
.orb:nth-child(2n){animation-delay:-1.1s}.orb:nth-child(3n){animation-delay:-2.2s}
.orb>:is(.cri,.cr-pic,.cr-emoji){width:66%;height:66%;color:color-mix(in srgb,var(--oc) 40%,#1d2236)}.orb>.cr-emoji{font-size:calc(var(--od,2.4rem) * .55)}
.orb b{position:absolute;right:-.35rem;bottom:-.3rem;min-width:1.25rem;padding:0 .28rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:max(.72rem,10px);font-weight:900;line-height:1.25rem;text-align:center;box-shadow:0 0 0 .1rem #fff}
.orb.first::after{content:'';position:absolute;inset:-.5rem;border-radius:50%;border:.14rem dashed color-mix(in srgb,var(--oc) 75%,#2b3350);animation:spin 14s linear infinite;pointer-events:none}
.orb.empty{background:#ffffff80;box-shadow:inset 0 0 0 .14rem #7d8597;animation:none}
.orb.in{animation:orb-in .5s var(--spring),orb-bob 3.4s ease-in-out .5s infinite}
.orb.act{animation:orb-act .46s var(--out)}
.orb.evoke{animation:orb-evoke .52s var(--out) forwards}
@keyframes orb-bob{50%{translate:0 -.22rem}}
@keyframes orb-in{from{scale:0;opacity:0}60%{scale:1.25;opacity:1}}
@keyframes orb-act{35%{scale:1.32;filter:brightness(1.25)}}
@keyframes orb-evoke{35%{scale:1.5;filter:brightness(1.4)}to{scale:2.3;opacity:0}}
.unit.down .unit-orbs{opacity:.35}
/* 角色是一張小名片的排版（月圓之夜、牌桌）：排成一排放在名片上緣外面，召喚物往上讓 */
#s-battle:is([data-layout=moon],.tabled) .bt-players .unit-orbs{left:.7rem;top:auto;bottom:calc(100% + .45rem);display:flex;gap:.55rem;width:max-content;height:auto}
#s-battle:is([data-layout=moon],.tabled) .bt-players .orb{position:relative;left:auto;top:auto;margin:0;width:2rem;height:2rem;--od:2rem}
#s-battle:is([data-layout=moon],.tabled) .bt-players .unit.has-orbs{margin-top:2.9rem}
/* 別人正在挑牌 */
.unit-picking{position:absolute;left:50%;top:-1.9rem;z-index:7;display:inline-flex;align-items:center;gap:.35rem;max-width:15rem;padding:.3rem .75rem .3rem .55rem;border-radius:99rem;background:#2b3350;color:#fff;font-size:max(.8rem,11px);transform:translateX(-50%);white-space:nowrap;box-shadow:0 0 0 .14rem #fff,0 .4rem .8rem #2b335040;animation:pop .35s var(--spring) backwards;pointer-events:none}
.unit-picking .cri{flex:none;width:1.1rem;height:1.1rem}.unit-picking b{overflow:hidden;text-overflow:ellipsis}
/* 睡著、逃走、分裂：逃走往外滑出去、分裂散開，都不是倒下的淡化 */
.unit.asleep .unit-figure{animation-duration:6s;filter:saturate(.72) brightness(.97)}
.unit.dead.left{filter:none;transform:translateX(38vw);transition:transform .75s cubic-bezier(.5,0,.8,.4),opacity .3s .45s}
.unit.dead.left.split{transform:scale(1.35);transition:transform .4s var(--out),opacity .35s}
/* 手牌被改了（升級、附魔、免費…）：閃一圈光 */
.hcard.tuned .crc-body{animation:tuned .7s var(--out)}
@keyframes tuned{30%{box-shadow:0 0 0 .3em #ffc53d,0 0 2.6em #ffb938;filter:brightness(1.12)}}
/* 挑牌視窗：點一下選、再點取消；收起來時整層讓開，只留一顆回來的按鈕 */
.pick-panel{width:min(70rem,100%)}
.pick-panel .deck-tools{align-items:flex-start;flex-wrap:nowrap}.pick-panel .deck-tools .btn{flex:none}
.pick-panel .room-title{margin:0 0 .5rem;min-width:0}.pick-panel .room-title h2{font-size:1.5rem;line-height:1.3;letter-spacing:.02em}.pick-panel .room-title .cri{flex:none}
.pick-panel>.note{margin:0 0 .3rem;font-size:max(1rem,12px);text-align:left}
.pick-panel .deck-grid{padding-top:1.5rem;grid-template-columns:repeat(auto-fit,minmax(10.5rem,13rem));justify-content:center}
/* 只有幾張：牌放大一點、視窗窄一點，不要空一大片 */
.pick-panel[data-few]{width:min(56rem,100%)}
.pick-panel[data-few] .deck-grid{grid-template-columns:repeat(auto-fit,minmax(14em,max-content));gap:1.6rem 1.8rem;font-size:clamp(11px,1.05rem,16px)}
.pickable{border-radius:1rem;touch-action:pan-y;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.pickable .crc-body{transition:box-shadow .2s}
.pickable.on .crc-body{box-shadow:0 0 0 .32em #fff,0 0 0 .62em #2a66d6,0 .6em 1.2em .3em #2a66d659}
.pickable:focus-visible{outline:.2rem solid #2b3350;outline-offset:.5rem}
.pick-mark{position:absolute;left:50%;bottom:-.95em;z-index:9;display:flex;align-items:center;gap:.25em;min-width:2.5em;justify-content:center;padding:.18em .6em;border-radius:99em;background:#2a66d6;color:#fff;font-size:1.05em;line-height:1.4;font-weight:900;box-shadow:0 0 0 .18em #fff;transform:translateX(-50%) scale(0);transition:transform .3s var(--spring);pointer-events:none}
.pickable.on .pick-mark{transform:translateX(-50%) scale(1)}
.pick-mark .cri{width:1.15em;height:1.15em}.pick-mark b:empty{display:none}
.pick-panel .btn:disabled{opacity:1;background:#e9edf4;color:#5f6886;box-shadow:inset 0 0 0 .12rem #d2d9e6;cursor:not-allowed;animation:none}
.pick-panel .btn.nudge,.improv-eye.nudge{animation:shake .35s}
.pick-back{position:absolute;left:50%;top:38%;transform:translateX(-50%);box-shadow:0 .28rem 0 var(--b3),0 0 0 .22rem #fff,0 .8rem 1.6rem #2b335040}
.pick-back[hidden],.pick-panel[hidden]{display:none}
.overlay.folded{background:none;-webkit-backdrop-filter:none;backdrop-filter:none;pointer-events:none;animation:none}
.overlay.folded .pick-back{pointer-events:auto}
/* 在對手的回合反擊：左邊是對手的牌（召喚物），右邊是接得住的牌；上面一條倒數 */
.ctr-turn{background:#2b3350;color:#fff;max-width:min(40rem,92vw);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}
.ctr-clock{display:flex;align-items:center;gap:.8rem;margin:0 0 .5rem}
.ctr-clock i{flex:1;height:.65rem;border-radius:99rem;background:#e3e8f1;overflow:hidden}
.ctr-clock i::after{content:'';display:block;width:var(--left,100%);height:100%;border-radius:inherit;background:#2a66d6;transition:width .25s linear}
.ctr-clock.low i::after{background:#c2281d}
.ctr-clock b{min-width:3.2em;text-align:right;font-size:max(1.05rem,13px);font-weight:900;font-variant-numeric:tabular-nums}.ctr-clock.low b{color:#b3231a}
.ctr-left{margin-left:auto;font-variant-numeric:tabular-nums}
.ctr-panel[data-few]{width:min(74rem,100%)}
.ctr-panel>.ctr-body{flex:0 1 auto}
.ctr-panel.sum-panel{width:min(54rem,100%)}
.pick-panel.sum-panel .room-foot{margin-inline:0}.pick-panel.sum-panel .room-foot .btn{flex:0 1 auto;min-height:36px;max-width:100%}
.ctr-body{display:flex;align-items:stretch;gap:1rem;min-height:0}
.ctr-foe{flex:none;display:grid;align-content:center;justify-items:center;gap:.7rem;padding:1.3rem;border-radius:1rem;background:#fbe9e7;color:#2b3350;font-size:clamp(10px,.95rem,15px)}
.ctr-foe small{font-size:max(.85rem,12px);font-weight:800}
.ctr-beast{display:grid;justify-items:center;gap:.5rem;width:9em;text-align:center}
.ctr-beast .summon-pic{position:static;width:6.4em;height:6.4em}.ctr-beast b{font-size:1.15em;font-weight:900;overflow-wrap:anywhere}
.ctr-panel .ctr-body .deck-grid{flex:1 1 auto;min-width:0;min-height:0;align-content:safe center;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;padding:1.9rem 1.2rem 2.4em}
.ctr-use{position:absolute;left:50%;bottom:-1.35em;z-index:9;padding:.3em .95em;border-radius:99em;background:#2a66d6;color:#fff;font-size:max(1em,12px);line-height:1.35;font-weight:900;white-space:nowrap;box-shadow:0 0 0 .18em #fff,0 .3em .7em #2b335040;transform:translateX(-50%);pointer-events:none}
.pickable:is(:hover,:focus-visible) .ctr-use{background:#1d4fae}
/* 選一隻召喚物、選誰來擋：一格一隻，寫攻擊、生命、格擋 */
.sum-grid{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-wrap:wrap;justify-content:center;align-content:safe center;gap:.9rem;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;padding:.6rem .5rem}
.summon-pick{flex:none;box-sizing:border-box;width:11rem;position:relative;display:grid;justify-items:center;align-content:start;gap:.45rem;padding:.9rem .6rem;border:0;border-radius:1rem;background:#fff;color:#2b3350;font:inherit;text-align:center;cursor:pointer;box-shadow:inset 0 0 0 .14rem #8a94ad;transition:box-shadow .15s,translate .15s}
.summon-pick:hover,.summon-pick:focus-visible{box-shadow:inset 0 0 0 .2rem #2a66d6,0 .5rem 1.2rem #2b335026;translate:0 -.15rem;outline:none}
.summon-pick:active{translate:0 0;background:#eef3fd}
.summon-pick.self{background:#fff8e6}
.summon-pick .summon-pic{width:4.6rem;height:4.6rem}
.summon-pick.self .summon-pic img{object-fit:cover;object-position:50% 12%}
.summon-pick b{max-width:100%;font-size:max(1rem,13px);font-weight:900;line-height:1.25;overflow-wrap:anywhere}
.summon-pick small{padding:.15em .7em;border-radius:99em;background:#2b3350;color:#fff;font-size:max(.72rem,11px);font-weight:800;line-height:1.4}
.sp-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:.3rem}
.sp-stats span{display:inline-flex;align-items:center;gap:.2em;padding:.12em .6em;border-radius:99em;color:#fff;font-size:max(.82rem,12px);font-weight:900;line-height:1.4;font-variant-numeric:tabular-nums}
.sp-stats .cri{width:1em;height:1em}
.sp-atk{background:#c2281d}.sp-hp{background:#17834a}.sp-blk{background:#2a66d6}
.ctr-panel .room-foot [data-same]{min-height:36px}.ctr-panel .room-foot [data-same] .cri{opacity:.25}.ctr-panel .room-foot [data-same].on{background:#2a66d6;color:#fff}.ctr-panel .room-foot [data-same].on .cri{opacity:1}
.ctr-panel .room-foot .note{align-self:center;margin:0;font-weight:800}
.ctr-panel [data-fold]{min-height:36px}
/* 永恆的牌、營火選項的作者圖示、選項很多時 */
.pick.eternal{cursor:not-allowed}.pick.eternal>.crc{opacity:.35}.pick.eternal .lock-cover{height:62%}
.choice-big>.cr-pic{width:3rem;height:3rem}.choice-big>.cr-emoji{height:3rem;font-size:2.4rem}
.rest-choices[data-many]{gap:1rem}.rest-choices[data-many] .choice-big{width:12rem;padding:1rem .8rem}
@media (max-height:500px) and (min-aspect-ratio:801/1000){
  .bt-ress{left:calc(.9rem + var(--safe-l) + 4.5rem);bottom:calc(var(--safe-b) + .1rem);gap:.75rem .9rem;height:10.2rem;z-index:320}.bt-res{width:2.9rem;height:2.9rem;border-radius:.9rem}
  #s-battle[data-res=many] .bt-ress{bottom:calc(var(--safe-b) + 1.2rem);gap:.95rem .9rem;height:9.1rem}#s-battle[data-res=many] .bt-res{width:2.38rem;height:2.38rem}#s-battle[data-res=many] .bt-res b{font-size:1.15rem}
  #s-battle[data-res=many] .bt-hand{left:calc(6.2rem + var(--safe-l) + (var(--res-cols,1) - 1) * 3.4rem)}
  .bt-res>:is(.cri,.cr-pic,.cr-emoji){right:-.6rem;top:-.6rem;width:1.5rem;height:1.5rem}.bt-res b{font-size:1.35rem}.bt-res small{bottom:-.8rem;font-size:max(.66rem,9px)}
  .pick-panel .room-title h2{font-size:1.2rem}.pick-over{padding-top:1rem}.pick-over .list-panel{max-height:calc(100dvh - 2rem)}
  .pick-panel .btn{min-height:36px}.pick-panel .room-foot{margin-top:.4rem}.pick-panel .room-foot .btn{min-width:7.5rem}
  .ctr-panel .room-title{margin-bottom:.2rem}.ctr-clock{margin-bottom:.2rem}.ctr-foe{padding:.7rem;font-size:8.5px}
  .ctr-panel[data-few] .deck-grid{font-size:9px;gap:1rem;padding-top:.5rem}
}
@media (max-aspect-ratio:4/5){
  /* 手機直向：排在抽牌堆右邊，同一排 */
  .bt-ress{left:calc(2% + 9.2rem);bottom:auto;top:.75rem;flex-flow:row nowrap;gap:.95rem;height:auto;z-index:320}.bt-res{width:3.1rem;height:3.1rem;border-radius:.95rem}
  /* 三種以上：自己一排放在能量那排上面，戰場往上讓出位置；一排最多八塊 */
  #s-battle[data-res=many] .bt-ress{left:2%;right:1%;top:auto;bottom:100%;flex-wrap:wrap;gap:1.2rem .95rem;padding:.6rem 0 1.3rem}
  #s-battle[data-res=many][data-layout] .bt-stage{bottom:calc(var(--hand-h) + var(--ctl-h) + var(--safe-b) + .7rem + var(--res-rows,1) * 4.3rem)}
  .bt-res>:is(.cri,.cr-pic,.cr-emoji){right:-.6rem;top:-.6rem;width:1.6rem;height:1.6rem}.bt-res b{font-size:1.5rem}.bt-res small{bottom:-.85rem;max-width:5.4rem;font-size:max(.68rem,9px)}
  .pick-over{padding:4.2rem .6rem .8rem}
  .pick-panel{padding:1.1rem .9rem}
  .pick-panel .deck-tools{gap:.5rem}
  .pick-panel .room-title h2{font-size:max(1.4rem,15px)}
  .pick-panel[data-few] .deck-grid{font-size:clamp(9px,3.05vw,13px);gap:1.4rem .8rem;grid-template-columns:repeat(auto-fit,minmax(12.6em,max-content))}
  .pick-panel .room-foot{margin-top:.8rem;flex-wrap:nowrap}.pick-panel .room-foot .btn{flex:1 1 0;min-height:3.4rem}
  /* 直向：對手的牌縮小放上面，自己的牌在下面 */
  .ctr-body{flex-direction:column;gap:.6rem}.ctr-foe{grid-auto-flow:column;align-items:center;justify-content:center;padding:.8rem;gap:1rem;font-size:clamp(7.5px,2.3vw,10px)}
  .ctr-panel .room-foot{flex-wrap:wrap}
  .sum-grid{gap:.7rem;padding:.4rem .2rem}.summon-pick{width:calc((100% - 1.4rem)/3);padding:.8rem .3rem}
  .rest-choices[data-many] .choice-big{width:calc(50% - .6rem)}
}
/* 玩家自己組的卡組（run.deckBuild）：大廳與選角的「我的卡組」那一排、組牌畫面；只有玩家對戰時標題與房間的玩法方塊。 */
.btn-two{display:grid;gap:.05rem;text-align:left;line-height:1.15}
.btn-two small{font-size:.72em;font-weight:800;opacity:.9}
.title-note{margin:0;padding:.6rem .8rem;border-radius:.9rem;background:var(--panel2);color:var(--ink)}
/* 對戰方式、公開房間、隨機配對（fb-fd06e5fb）：跟玩法方塊、出牌方式同一套（方角的分段選擇、圓角的卡片與按鈕）。 */
.lobby-turns>small.fmt-off{flex-basis:100%}
.choice-big .turns-seg{margin:.1rem 0 .3rem}
.choice-big .turns-chip{white-space:nowrap}
.match-card{display:grid;gap:.65rem;margin:1rem 0 0;padding:.85rem .95rem;border-radius:1.2rem;background:var(--panel2);color:var(--ink)}
.match-head{display:flex;align-items:flex-start;gap:.65rem;text-align:left}
.match-head>.cri{flex:none;width:1.6rem;height:1.6rem;padding:.3rem;border-radius:.7rem;background:var(--red);color:#fff}
.match-head span{display:grid;gap:.15rem;min-width:0}
.match-head b{font-size:.98rem;font-weight:900}
.match-head small{color:var(--muted);font-size:.78rem;font-weight:700;line-height:1.45}
.match-row{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem}
.match-row .tag{background:#fff;color:var(--ink)}
.match-row .btn{margin-left:auto;white-space:nowrap}
.match-card .note{margin:0;font-size:.85rem;line-height:1.4;text-align:left}
.pub-list h3 span{flex:1}
.pub-list .pal-empty{margin:0}
.pub-list .pub-refresh{width:2.1rem;height:2.1rem;border-radius:.75rem;box-shadow:0 .16rem 0 var(--line2)}
.pub-list .pub-refresh .cri{width:1.1rem;height:1.1rem;color:var(--ink)}
.pub-list .pub-refresh:focus-visible,.seat-swap:focus-visible{outline:.15rem solid var(--blue);outline-offset:.1rem}
.match-wait{display:grid;justify-items:center;gap:.35rem;margin:.2rem 0 1rem;text-align:center}
.match-wait h3{margin:0;font:900 1.35rem/1.2 var(--font);color:var(--ink)}
.match-wait .note{margin:0;font-size:.9rem}
/* ---- 多人：打到一半存著的那一局、斷線提示、等隊友連回來 ---- */
.coop-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.8rem;margin:0 0 1rem;padding:.75rem .9rem;border-radius:1.2rem;background:#e9f8ef;color:var(--ink);box-shadow:inset 0 0 0 .14rem #17834a;text-align:left}
.coop-faces{display:flex}
.coop-faces i{width:2.7rem;height:2.7rem;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 .16rem var(--c),0 .15rem .3rem #2b335040}
.coop-faces i+i{margin-left:-.8rem}
.coop-faces img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.coop-faces .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.coop-text{display:grid;gap:.1rem;min-width:0}
.coop-text b{font-size:1.05rem;font-weight:900}
.coop-text small{color:#40506b;font-weight:700;font-size:.85rem;overflow-wrap:anywhere}
.coop-go{display:flex;gap:.45rem}
.hub-coop{position:absolute;left:50%;top:.8rem;z-index:6;display:flex;align-items:center;gap:.5rem;width:max-content;max-width:min(44rem,calc(100% - 1.6rem));padding:.5rem;border-radius:1.5rem;background:#fff;box-shadow:var(--shadow);translate:-50% 0;animation:pop .45s var(--spring)}
.hub-coop .coop-card{margin:0;flex:1}
.coop-ask .coop-card{margin:.6rem 0 0}
#link{display:contents}
.link-bar{position:absolute;left:50%;top:calc(var(--hud-h,4.3rem) + .5rem);z-index:140;display:flex;align-items:center;gap:.9rem;width:max-content;max-width:min(46rem,calc(100% - 1.6rem));padding:.65rem .8rem .65rem 1.1rem;border-radius:1.2rem;background:#fff;color:var(--ink);box-shadow:0 0 0 .14rem #ffc53d,var(--shadow);translate:-50% 0;animation:link-in .4s var(--out)}
.link-bar.lost{box-shadow:0 0 0 .14rem #d93a3a,var(--shadow)}
.link-bar>span:not(.match-dots){display:grid;gap:.1rem;min-width:0}
.link-bar b{font-weight:900}
.link-bar small{color:#40506b;font-weight:700;font-size:.85rem}
.link-bar .btn{flex:none}
.link-bar .match-dots{flex:none}
#link.still .link-bar,#link.still .link-wait{animation:none}
@keyframes link-in{from{opacity:0;transform:translateY(-.8rem)}}
.has-link .toast{top:calc(var(--hud-h,4.3rem) + 5.4rem)}
.link-scrim{position:absolute;inset:0;z-index:138;background:#2b335066;-webkit-backdrop-filter:blur(.35rem);backdrop-filter:blur(.35rem)}
.panel.link-wait{position:absolute;left:0;right:0;top:0;bottom:0;z-index:139;width:min(36rem,calc(100% - 2rem));height:max-content;max-height:calc(100% - 2rem);margin:auto;overflow-y:auto;overscroll-behavior:contain}
.link-seats{display:flex;flex-wrap:wrap;justify-content:center;gap:1.4rem;margin:1.2rem 0}
.link-seat{display:grid;justify-items:center;gap:.25rem;width:7rem;text-align:center}
.link-seat>i{width:5rem;height:5rem;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 .22rem var(--c),0 .3rem .6rem #2b335033;transition:filter .3s,opacity .3s}
.link-seat>i img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.link-seat>i .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.link-seat[data-here=false]>i{filter:grayscale(1);opacity:.55;animation:link-wait 1.8s ease-in-out infinite}
@keyframes link-wait{50%{opacity:.85}}
.link-seat b{max-width:100%;overflow:hidden;color:var(--ink);text-overflow:ellipsis;white-space:nowrap}
.link-seat small{display:inline-flex;align-items:center;gap:.25rem;color:#5b657c;font-weight:800;font-size:.85rem}
.link-seat[data-here=true] small{color:#126b3c}
.link-seat small .cri{width:1rem;height:1rem}
.link-code{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.7rem;margin-bottom:1.1rem;color:#5b657c;font-weight:800;font-size:.9rem}
.link-code b{color:var(--blue);font:900 1.3rem/1 ui-monospace,Menlo,monospace;letter-spacing:.16em}
@media (max-width:700px){
.coop-card{grid-template-columns:auto minmax(0,1fr)}
.coop-go{grid-column:1/-1}.coop-go .btn{flex:1}
.hub-coop{width:calc(100% - 1.6rem)}
.link-bar{width:calc(100% - 1.6rem);flex-wrap:wrap;gap:.5rem .7rem;padding:.7rem .8rem}
.link-bar>span:not(.match-dots){flex:1}
.link-bar .btn{flex:1 1 100%}
.link-bar .btn,.link-wait .btn,.coop-go .btn{min-height:max(2.6rem,42px);font-size:max(.95rem,14px)}
.link-bar b{font-size:max(1rem,15px)}
.link-bar small,.link-seat small,.link-code,.coop-text small{font-size:max(.85rem,12.5px)}
.link-seat b,.coop-text b,.link-wait .note{font-size:max(1rem,14px)}
.has-link .toast{top:calc(var(--hud-h,4.3rem) + 8.6rem)}
.link-wait .room-foot{flex-direction:column-reverse;align-items:stretch}
.lobby-code{flex-wrap:wrap}
}
@media (max-height:500px){.link-seats{margin:.6rem 0}.link-seat>i{width:3.4rem;height:3.4rem}.panel.link-wait{padding:1rem 1.2rem}}
.match-dots{display:flex;gap:.35rem}
.match-dots i{width:.6rem;height:.6rem;border-radius:50%;background:var(--red);animation:match-dot 1.2s ease-in-out infinite}
.match-dots i:nth-child(2){animation-delay:.2s}.match-dots i:nth-child(3){animation-delay:.4s}
@keyframes match-dot{0%,80%,100%{opacity:.3;transform:scale(.75)}40%{opacity:1;transform:scale(1)}}
.seat.team-a{box-shadow:inset 0 .28rem 0 var(--blue)}
.seat.team-b{box-shadow:inset 0 .28rem 0 var(--red)}
.seat-team{position:absolute;top:.5rem;left:.5rem;padding:.05rem .45rem;border-radius:99rem;font-size:.7rem;font-weight:900}
.team-a .seat-team{background:#e8f0ff;color:#1c4a9e}
.team-b .seat-team{background:#ffe9e9;color:#a32323}
.seat-swap{padding:.2rem .65rem;border:.12rem solid var(--line2);border-radius:.7rem;background:#fff;color:var(--ink);font:inherit;font-size:.75rem;font-weight:800;cursor:pointer;white-space:nowrap}
.seat-swap:hover{border-color:var(--blue);color:var(--blue)}
.seat-swap:active{transform:scale(.95)}
.lobby-modes.single{grid-template-columns:1fr}
.lobby-modes.single .mode-chip{cursor:default}
.lobby-modes.single .mode-chip:hover{transform:none}
.deck-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.4rem .7rem;margin:.8rem 0 0}
.hs-info .deck-bar{justify-content:flex-start;margin:.6rem 0 0}
.deck-state{display:inline-flex;align-items:center;gap:.3rem;color:var(--muted);font-size:.85rem;font-weight:800;line-height:1.35}
.deck-state .cri{flex:none;width:1rem;height:1rem}
.deck-state.ok{color:var(--green)}
.deck-state.bad{color:#c62f34}
.note.deck-block{margin:.5rem 0 0;color:#c62f34;font-size:.85rem;line-height:1.4}
.deckb{display:flex;flex-direction:column;gap:.7rem;max-height:calc(100vh - 2rem);max-height:calc(100dvh - 2rem)}
.deckb-rule{padding:.3rem .8rem;border-radius:99rem;background:var(--panel2);color:var(--ink);font-size:.85rem;font-weight:800}
.deckb-decks{display:flex;flex-wrap:wrap;gap:.4rem}
.deckb-decks .chip{display:inline-flex;align-items:center;gap:.4rem}
.deckb-decks .chip small{min-width:1.4rem;padding:0 .35rem;border-radius:99rem;background:#ffffffcc;color:var(--ink);font-size:.75rem}
.deckb-decks .chip .cri{width:1rem;height:1rem}
.deckb-head{display:flex;flex-wrap:wrap;align-items:flex-end;gap:.6rem 1rem}
.deckb-head .field input{font-size:1rem;letter-spacing:0;padding:.5rem .8rem}
.deckb-heroes{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem}
.deckb-heroes>span{color:var(--muted);font-size:.85rem;font-weight:800}
.deckb-heroes .hero-pill{font-size:.9rem}
/* 卡組選的子職業（fb-49be362b）：角色下面自己一行，跟角色同一套圓角按鈕。 */
.deckb-subs{flex:1 1 100%}
.deckb-subs[hidden]{display:none}
.deckb-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(15rem,19rem);gap:1rem;min-height:0;flex:1}
.deckb-pool{display:flex;flex-direction:column;gap:.5rem;min-height:0}
.deckb-search{padding:.55rem .9rem;border:.14rem solid var(--line2);border-radius:.9rem;background:#fff;color:var(--ink);font:800 .95rem/1.2 var(--font);outline:none;-webkit-user-select:text;user-select:text}
.deckb-search:focus{border-color:var(--blue);box-shadow:0 0 0 .25rem #2a66d626}
.deckb-grid{max-height:min(50vh,34rem);flex:1;min-height:12rem;padding:.6rem .4rem 1rem;grid-template-columns:repeat(auto-fill,minmax(8.6rem,1fr));gap:1rem .7rem;font-size:clamp(8px,.72rem,11px);border-radius:1rem;background:var(--panel2)}
.deckb-card.full{opacity:.45}
.deckb-n{position:absolute;right:-.2rem;top:-.4rem;z-index:3;padding:.1rem .5rem;border-radius:99rem;background:var(--blue);color:#fff;font:900 1.1em/1.3 var(--font);box-shadow:0 .15rem 0 #1c4a9e}
.deckb-list{display:flex;flex-direction:column;gap:.4rem;min-height:0}
.deckb-count{display:grid;gap:.2rem;padding:.6rem .8rem;border-radius:1rem;background:var(--panel2);color:var(--ink)}
.deckb-list ul{list-style:none;margin:0;padding:0;display:grid;gap:.3rem;overflow:auto;flex:1;min-height:6rem;align-content:start}
.deckb-row{display:flex;align-items:center;gap:.5rem;width:100%;padding:.4rem .6rem;border:0;border-radius:.8rem;background:#fff;color:var(--ink);font:inherit;text-align:left;cursor:pointer;box-shadow:inset 0 0 0 .1rem var(--line)}
.deckb-row:hover{box-shadow:inset 0 0 0 .14rem var(--red)}
.deckb-row.bad{box-shadow:inset 0 0 0 .14rem #c62f34;background:#fff1f1}
.deckb-row b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.9rem}
.deckb-row .cri{flex:none;width:.9rem;height:.9rem;color:var(--muted)}
.deckb-cost{flex:none;display:grid;place-items:center;width:1.5rem;height:1.5rem;border-radius:50%;background:var(--blue);color:#fff;font-size:.78rem;font-weight:900}
.deckb-x{color:var(--muted);font-weight:900;font-size:.85rem}
.deckb-foot{flex-wrap:wrap;justify-content:flex-start;gap:.5rem;margin-top:0}
.deckb-gap{flex:1}
@media (max-width:900px),(max-height:500px){
  .deckb{padding:1rem}
  .deckb-body{grid-template-columns:1fr}
  .deckb-grid{max-height:34vh;max-height:34dvh;min-height:9rem;grid-template-columns:repeat(auto-fill,minmax(6.6rem,1fr));font-size:clamp(7px,.6rem,10px)}
  .deckb-list ul{max-height:6.5rem;min-height:3rem}
  .deckb-head .field{flex:1 1 100%}
  .deckb-gap{display:none}
}
/* ---- 局外養成（run.meta，fb-fd06e5fb）：裝備與扭蛋 ---- */
[data-rar=N]{--rar:#8b93a3;--rar-bg:#f1f3f7}[data-rar=R]{--rar:#3f8fd8;--rar-bg:#eaf3fc}[data-rar=SR]{--rar:#9a5ae0;--rar-bg:#f3ecfc}[data-rar=SSR]{--rar:#d68a12;--rar-bg:#fff5df}[data-rar=UR]{--rar:#e0457f;--rar-bg:#ffeaf2}
.meta{position:relative;display:flex;flex-direction:column;gap:.8rem;max-height:calc(100vh - 5.5rem);max-height:calc(100dvh - 5.5rem)}
.overlay>.meta-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;pointer-events:none;opacity:0;transition:opacity .4s ease}
.overlay.gacha-art>.meta-bg{opacity:1}
.meta-bg.tall{display:none}
@media (orientation:portrait){.meta-bg.wide{display:none}.meta-bg.tall{display:block}}
@media (prefers-reduced-motion:reduce){.overlay>.meta-bg{transition:none}}
.meta-wallet{display:flex;flex-wrap:wrap;gap:.4rem}
.meta-coin{display:inline-flex;align-items:center;gap:.3rem;padding:.2rem .7rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-weight:900;font-size:.9rem;white-space:nowrap}
.meta-coin i{font-style:normal}
.meta-coin i img{display:block;width:1.35em;height:1.35em;object-fit:contain}
.meta-coin .cri{width:1rem;height:1rem;color:#b35c00}
.btn .meta-coin{padding:.05rem .5rem;font-size:.8rem;background:#ffffffb3}
/* 兌換碼（fb-ec7f44af）：錢包旁邊的按鈕、分頁下面的一條輸入列；框線 3:1 以上，字 4.5:1 以上，成功／失敗／要登入各一種底色。 */
.meta-has-redeem>.meta-wallet{margin-left:auto}
.meta-redeem-toggle .cri{width:1.05rem;height:1.05rem}
.meta-redeem-toggle[aria-expanded=true]{--b1:#eef3ff;--b2:#eef3ff;--b3:#b9c6ea;--bt:#1f3f8f}
.meta-redeem{flex:none;padding:.75rem .9rem;border-radius:1rem;background:var(--panel2);color:var(--ink);box-shadow:inset 0 0 0 .1rem var(--line);animation:pop .35s var(--spring)}
.meta-redeem[hidden]{display:none}
.meta-redeem-form{display:grid;gap:.45rem}
.meta-redeem-form label{color:var(--ink);font-size:.9rem;font-weight:900}
.meta-redeem-row{display:flex;align-items:center;gap:.5rem}
.meta-redeem-row input{flex:1;min-width:0;height:2.5rem;padding:0 .9rem;border:.13rem solid #7a839e;border-radius:.8rem;background:#fff;color:var(--ink);font:900 1.05rem/1 var(--font);letter-spacing:.12em;text-transform:uppercase;outline:none;-webkit-user-select:text;user-select:text}
.meta-redeem-row input::placeholder{color:#6b7391;opacity:1;letter-spacing:.08em}
.meta-redeem-row input:focus-visible{border-color:var(--blue);box-shadow:0 0 0 .22rem #2a66d633}
.meta-redeem-row input:disabled{background:#eef1f6;color:#4d5571}
.meta-redeem-row .btn{flex:none}
.meta-redeem-row .btn .cri{width:1rem;height:1rem}
.meta-redeem-status{min-height:1.5rem}
.meta-redeem-hint{margin:0;color:var(--muted);font-size:.82rem;font-weight:700}
.meta-redeem-note{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .55rem;margin:0;padding:.4rem .65rem;border-radius:.7rem;font-size:.86rem;font-weight:800}
.meta-redeem-note .cri{flex:none;width:1rem;height:1rem}
.meta-redeem-note span{flex:1 1 12rem}
.meta-redeem-note[data-tone=ok]{background:#e3f6ea;color:#0f5c33}
.meta-redeem-note[data-tone=bad]{background:#fde8e8;color:#9b1c1c}
.meta-redeem-note[data-tone=signin]{background:#eef3ff;color:#1f3f8f}
@media (max-width:520px){.meta-redeem-row{flex-wrap:wrap}.meta-redeem-row input{flex-basis:100%}.meta-redeem-row .btn{flex:1 1 auto}}
@media (prefers-reduced-motion:reduce){.meta-redeem{animation:none}}
.meta-tabs .chip{display:inline-flex;align-items:center;gap:.35rem;border-radius:0}
.meta-tabs .chip .cri{width:1rem;height:1rem}
.meta-body{display:flex;flex-direction:column;gap:.8rem;flex:1 1 auto;min-height:6rem;overflow:auto;overscroll-behavior:contain;padding:.2rem}
.meta>.deck-tools,.meta>.meta-tabs,.meta>.room-foot{flex:none}
.meta-heroes .chip{display:inline-flex;align-items:center;gap:.4rem;padding:.25rem .8rem .25rem .3rem}
.meta-heroes .hud-face{width:1.7rem;height:1.7rem;border-width:.12rem}
.meta-bonus{display:flex;flex-wrap:wrap;gap:.35rem}
.meta-bonus .tag{color:var(--ink);font-size:.82rem}
.meta-bonus .tag em{font-style:normal;color:#157a44}
.meta-bonus .cri{width:.95rem;height:.95rem}
.meta-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7rem}
.meta-slot{display:flex;flex-direction:column;gap:.45rem;padding:.6rem;border-radius:1.1rem;background:var(--panel2);box-shadow:inset 0 0 0 .1rem var(--line)}
.meta-slot.on{box-shadow:inset 0 0 0 .16rem var(--blue)}
.meta-slot-name{display:inline-flex;align-items:center;gap:.35rem;color:var(--muted);font-weight:900;font-size:.85rem}
.meta-slot-name .cri{width:1rem;height:1rem}
.meta-empty{display:grid;place-items:center;gap:.3rem;min-height:7.5rem;border:.13rem dashed var(--line2);border-radius:1rem;background:var(--panel);color:var(--muted);font:inherit;font-size:.92rem;font-weight:900;cursor:pointer}
.meta-empty:hover,.meta-empty:focus-visible{border-color:var(--blue);color:var(--blue)}
.meta-empty .cri{width:1.4rem;height:1.4rem}
.meta-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(17rem,1fr));gap:.7rem}
.meta-item{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.4rem .7rem;padding:.7rem;border-radius:1rem;background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 .14rem var(--rar),0 .2rem .6rem #2b335014}
.meta-pic{position:relative;display:grid;place-items:center;width:3.4rem;height:3.4rem;border-radius:.9rem;background:var(--rar-bg,var(--panel2));color:var(--rar,var(--muted));overflow:hidden;flex:none}
.meta-pic img{width:100%;height:100%;object-fit:contain}
.meta-pic img.meta-card-art{object-fit:cover}
/* 扭蛋池的切換（卡牌池、裝備池、角色池…）：分類控制項是方角，選到的實心。 */
.meta-pools{margin-bottom:.6rem}
.meta-pools .chip{border-radius:0}
/* 背包的一鍵分解與扭蛋自動分解（fb-fd06e5fb）：稀有度是分類控制項，方角，選到的實心；第二下才分解，那一下是紅的。 */
.meta-bulk{display:flex;flex-direction:column;gap:.55rem;padding:.7rem .8rem;border-radius:1rem;background:var(--panel2);box-shadow:inset 0 0 0 .1rem var(--line)}
.meta-bulk-row{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .7rem}
.meta-bulk-row>b{min-width:6.6rem;color:var(--ink);font-size:.9rem}
.meta-rar-pick{gap:0}
.meta-rar-pick .chip{border-radius:0;background:var(--panel)}
.meta-rar-pick .chip+.chip{margin-left:-.1rem}
.meta-rar-pick .chip[aria-pressed=true]{position:relative;background:var(--blue);color:#fff}
.meta-rar-pick .chip:focus-visible{position:relative;z-index:1;outline:.16rem solid var(--blue);outline-offset:.12rem}
.meta-bulk .btn.danger{--b1:#ffe3e4;--b2:#ffe3e4;--b3:#e5484d;--bt:#9b1c21}
.meta-bulk .note{margin:0;font-size:.82rem;text-align:left}
@media (max-width:560px){.meta-bulk-row>b{min-width:0;flex:1 0 100%}}
/* 兌換（fb-fd06e5fb 12/03）：一條規則一張卡——左邊「100 💎 → 1 🎟」與手上有幾個，中間換幾次（分類控制，方角），右邊這次會換多少與兌換鈕；
   兌換鈕第一下變紅寫「確定兌換」，換好那一列彈一下。手機上排成一欄。 */
.meta-trade-lead{margin:0;font-size:.86rem;text-align:left}
.meta-trade{display:flex;flex-direction:column;gap:.65rem;margin:0;padding:0;list-style:none}
.meta-trade-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:'rate qty go' 'have qty go';align-items:center;gap:.3rem 1rem;padding:.75rem .9rem;border-radius:1.1rem;background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 .12rem var(--line),0 .2rem 0 var(--line)}
.meta-trade-row.just{animation:pop .45s var(--spring)}
.meta-trade-rate{grid-area:rate;display:flex;flex-wrap:wrap;align-items:center;gap:.35rem}
.meta-trade-rate .meta-coin{font-size:1rem}
.meta-trade-arrow{width:1.1rem;height:1.1rem;flex:none;color:#8a4600}
.meta-trade-have{grid-area:have;color:var(--muted);font-weight:800;font-size:.8rem}
.meta-trade-qty{grid-area:qty;justify-self:start}
.meta-trade-qty .chip:disabled{opacity:.45;cursor:not-allowed}
.meta-trade-go{grid-area:go;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:.5rem}
.meta-trade-sum{display:inline-flex;align-items:center;gap:.2rem}
.meta-trade-sum .meta-coin{padding:.1rem .5rem;font-size:.8rem}
.meta-trade-sum .meta-trade-arrow{width:.9rem;height:.9rem}
.meta-trade-short{color:#9b1c21;font-weight:900;font-size:.8rem}
.meta-trade .btn.danger{--b1:#ffe3e4;--b2:#ffe3e4;--b3:#e5484d;--bt:#9b1c21}
@media (max-width:640px){.meta-trade-row{grid-template-columns:minmax(0,1fr);grid-template-areas:'rate' 'have' 'qty' 'go'}.meta-trade-go{justify-content:space-between}}
@media (prefers-reduced-motion:reduce){.meta-trade-row.just{animation:none}}
.meta-pic .cri{width:1.8rem;height:1.8rem}
.meta-glyph{font-size:1.9rem;line-height:1}
.meta-item-main{display:flex;flex-direction:column;gap:.15rem;min-width:0}
.meta-item-main b{font-size:1rem;overflow-wrap:anywhere}
.meta-item-main b em{font-style:normal;color:var(--green)}
.meta-item-main small{color:color-mix(in srgb,var(--rar) 60%,var(--ink));font-weight:900;font-size:.78rem}
.meta-stats{display:flex;flex-wrap:wrap;gap:.2rem .5rem;margin:.15rem 0 0;padding:0;list-style:none;font-size:.82rem;font-weight:800;color:var(--ink)}
.meta-stats .affix{color:#7a3fc4}
.meta-stats .relic-line{display:inline-flex;align-items:center;gap:.2rem;color:#a14f00}
.meta-stats .cri{width:.9rem;height:.9rem}
.meta-text{margin:.1rem 0 0;color:var(--muted);font-size:.8rem;font-weight:700}
.meta-note{align-self:flex-start;margin-top:.15rem;padding:.05rem .55rem;border-radius:99rem;background:#e7f0ff;color:#1c4a9e;font-size:.75rem;font-weight:900}
.meta-acts{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.4rem}
/* 圖鑑收藏 → 裝備（fb-cfaa72a2）：跟「裝備與扭蛋」同一張裝備卡，像其他分頁一樣在框裡捲。還沒有的：圖變灰、上鎖、外框換成一般的線（字不變淡，照樣看得清楚）；
   取得方式一行（寶箱圖示＋粗體小標）。 */
.coll-gear{max-height:62vh;overflow:auto;margin-top:.8rem;padding:.3rem}
.meta-item.unseen{box-shadow:inset 0 0 0 .14rem var(--line2),0 .2rem .6rem #2b335014}
.meta-item.unseen .meta-pic{background:var(--panel2)}
.meta-item.unseen .meta-pic>:not(.lock-badge){filter:grayscale(1);opacity:.45}
.meta-item.unseen .meta-note{background:var(--panel2);color:var(--muted)}
.coll-gear-how{display:flex;align-items:flex-start;gap:.3rem;margin:.2rem 0 0;color:var(--ink);font-size:.8rem;font-weight:700}
.coll-gear-how .cri{flex:none;width:.95rem;height:.95rem;margin-top:.05rem;color:#8a4600}
.coll-gear-how b{margin-right:.4rem;font-size:inherit;font-weight:900}
/* ---- 角色碎片（run.meta.shards，fb-fd06e5fb）：紫色的碎片膠囊（跟金色的貨幣分開）、星星、碎片進度條、「角色」分頁一位角色一張卡 ---- */
.meta-shard{display:inline-flex;align-items:center;gap:.25rem;padding:.2rem .7rem;border-radius:99rem;background:#f1e9ff;color:#4b2386;font-weight:900;font-size:.9rem;white-space:nowrap}
.meta-shard .cri{width:1rem;height:1rem;color:#7a3fc4}
.btn .meta-shard{padding:.05rem .5rem;font-size:.8rem;background:#ffffffb3}
.meta-stars{display:inline-flex;align-items:center;gap:.08rem}
.meta-star{width:1.15rem;height:1.15rem;color:#5f6886}
.meta-star.on{color:#b35c00}
.meta-star.on path{fill:currentColor;opacity:1}
/* 升到了、這次選了不帶的星：金邊空心。 */
.meta-star.idle{color:#b35c00}
/* 剛升上去的那顆星：從小小一顆轉著彈出來、亮一下。 */
.meta-star.pop{animation:meta-star-pop .7s var(--spring) both}
@keyframes meta-star-pop{0%{transform:scale(.2) rotate(-40deg);filter:drop-shadow(0 0 0 #ffb93800)}55%{transform:scale(1.5) rotate(10deg);filter:drop-shadow(0 0 .4rem #ffb938)}100%{transform:none;filter:drop-shadow(0 0 0 #ffb93800)}}
.meta-star-tag{padding:.15em .6em}
.meta-star-tag .meta-star{width:.95rem;height:.95rem}
.meta-bonus .meta-star-tag em,.meta-star-tag em{margin-left:.35rem;font-style:normal;font-weight:900;color:#8a4600}
/* 出戰星數（fb-fd06e5fb 12/04）：角色卡整列，方角的星數選擇跟一鍵分解同一種。 */
.meta-play{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .6rem}
.meta-play>b{color:var(--ink);font-size:.86rem}
.meta-play .note{flex:1 1 100%;margin:0;font-size:.8rem;text-align:left}
.meta-shard-lead{margin:0;text-align:left;font-size:.88rem;line-height:1.5}
.meta-wait{display:flex;align-items:flex-start;gap:.3rem}
.meta-wait .cri{flex:none;width:.9rem;height:.9rem;margin-top:.1rem}
.meta-shard-line{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.15rem .6rem;margin-top:.2rem;color:var(--ink);font-size:.82rem;font-weight:800}
.meta-shard-line>span{display:inline-flex;align-items:center;gap:.25rem}
.meta-shard-line .cri{width:.95rem;height:.95rem;color:#7a3fc4}
.meta-shard-line b{font-size:.95rem}
.meta-shard-line em{font-style:normal;color:var(--muted);font-size:.78rem}
.meta-shard-bar{height:.45rem;border-radius:99rem;background:#e9e1f7;overflow:hidden}
.meta-shard-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#9a5ae0,#7a3fc4);transition:width .45s var(--out)}
.meta-shard-bar[data-ready] i{background:linear-gradient(90deg,#12b886,#17834a)}
.meta-hero .meta-pic{width:4.2rem;height:4.2rem}
.meta-hero .meta-pic img{object-fit:cover;object-position:50% 12%}
.meta-hero[data-locked] .meta-pic img,.meta-hero[data-locked] .meta-pic .unit-emblem{filter:grayscale(1) brightness(.92);opacity:.6}
.meta-pic .lock-badge{right:.15rem;bottom:.15rem;width:1.35rem;height:1.35rem}
.meta-pic .lock-badge .cri{width:.85rem;height:.85rem}
.meta-hero .meta-stars{margin-top:.1rem}
/* 剛合成的角色：卡片彈一下、外面亮一圈綠光。 */
.meta-hero.just{animation:meta-hero-join .8s var(--spring) both}
@keyframes meta-hero-join{0%{transform:scale(.92)}40%{transform:scale(1.03);box-shadow:inset 0 0 0 .14rem var(--rar),0 0 0 .45rem #12b88640}100%{transform:none}}
.meta-shard-badge{position:absolute;right:.12rem;bottom:.12rem;display:grid;place-items:center;width:1.4rem;height:1.4rem;border-radius:50%;background:#7a3fc4;color:#fff;box-shadow:0 0 0 .12rem #fff}
.meta-pic .meta-shard-badge .cri{width:.9rem;height:.9rem}
.meta-got-one.shard .meta-pic img{object-fit:cover;object-position:50% 12%}
/* 扭蛋造型：造型立繪＋右下角粉紅色的造型徽章。 */
.meta-skin-badge{position:absolute;right:.12rem;bottom:.12rem;display:grid;place-items:center;width:1.4rem;height:1.4rem;border-radius:50%;background:#d6407e;color:#fff;box-shadow:0 0 0 .12rem #fff}
.meta-pic .meta-skin-badge .cri{width:.9rem;height:.9rem}
.meta-got-one.skin .meta-pic img{object-fit:cover;object-position:50% 12%}
/* 造型商店（fb-55b8d0bb）：跟角色分頁同一張卡、同樣大的立繪；剛買到的那張彈一下；還買不起的那一行用兌換的紅字。 */
.meta-shop-item .meta-pic{width:4.2rem;height:4.2rem}
.meta-shop-item .meta-pic img{object-fit:cover;object-position:50% 12%}
.meta-shop-item .meta-acts{align-self:end}
.meta-shop-item.just{animation:meta-hero-join .8s var(--spring) both}
.meta-shop-item .meta-trade-short{margin-top:.15rem}
.meta-shop-item:focus{outline:none}
.meta-shop-item:focus-visible{outline:.18rem solid var(--blue);outline-offset:.12rem}
@media (prefers-reduced-motion:reduce){.meta-shop-item.just{animation:none}}
.meta-dev{display:flex;justify-content:flex-end;padding-bottom:.4rem}
/* 選角畫面：還沒抽到的扭蛋角色，碎片集了多少。 */
.hs-shards{flex:1 1 100%}
.hs-shards>div{flex:1;display:flex;flex-direction:column;gap:.35rem;min-width:0}
/* ---- 升星獎勵（CrHero.starRewards，fb-fd06e5fb）：「角色」分頁每一星一行（到了的金色實心星、下一星白底金邊、更後面的淡一點），
   選角畫面的遺物與起始牌組角上一顆金色小星寫幾星解鎖的 ---- */
.meta-star-track{grid-column:1/-1;display:flex;flex-direction:column;gap:.25rem;margin:0;padding:0;list-style:none;font-size:.8rem;font-weight:800}
.meta-star-track li{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem .4rem;padding:.3rem .55rem;border-radius:.75rem;background:var(--panel2);color:var(--muted);min-width:0}
.meta-star-track li[data-state=got]{background:#fff5df;color:var(--ink)}
.meta-star-track li[data-state=next]{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 .12rem #b35c00}
.msr-star{display:inline-flex;align-items:center;gap:.1rem;font-weight:900;color:inherit}
.msr-star .meta-star{width:.95rem;height:.95rem}
.msr-verb{color:inherit}
li[data-state=got] .msr-verb{color:#8a4600}
.meta-star-track li[data-state=held]{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 .08rem var(--line2)}
li[data-state=held] .msr-verb{color:var(--muted)}
.msr-item{display:inline-flex;align-items:center;gap:.2rem;max-width:100%;padding:.05rem .5rem;border-radius:99rem;background:#fff;color:inherit;overflow-wrap:anywhere;box-shadow:inset 0 0 0 .08rem var(--line2)}
.msr-item .cri{width:.9rem;height:.9rem;color:var(--blue)}
.msr-item.msr-relic .cri{color:#b35c00}
/* 有升星獎勵的卡片比較高：同一排的卡片一樣高時，獎勵貼著上面、按鈕貼著底部（按鈕不被拉高）。 */
.meta-hero .meta-star-track{align-self:start}
.meta-hero .meta-acts{align-self:end}
li[data-state=later] .msr-item .cri{color:var(--muted)}
.meta-star-track li[data-just]{animation:msr-just .8s var(--spring) both}
@keyframes msr-just{0%{transform:scale(.94);box-shadow:0 0 0 0 #ffb93800}45%{transform:scale(1.03);box-shadow:0 0 0 .35rem #ffb93866}100%{transform:none}}
.hs-star-relic{position:relative}
.hs-star-from{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:.1rem;padding:.1rem .5rem;border-radius:99rem;background:#fff5df;color:#8a4600;font-size:.78rem;font-weight:900}
.hs-star-from .meta-star{width:.9rem;height:.9rem}
/* 升星遺物（fb-57ac8f88）：名字旁邊標現在是幾星的效果（提示框、選角、子職業）；星數表上「強化」的那一格。 */
.relic-star{display:inline-flex;align-items:center;gap:.1rem;margin-left:.3rem;padding:0 .45rem;border-radius:99rem;background:#fff5df;color:#8a4600;font-size:.74rem;font-style:normal;font-weight:900;line-height:1.5;vertical-align:.08em;white-space:nowrap}
.relic-star .meta-star{width:.85rem;height:.85rem}
.msr-item.msr-relic-up{background:#fff5df;color:#8a4600}
li[data-state=later] .msr-item.msr-relic-up{background:#fff;color:inherit}
.hs-deck .deckb-star{position:absolute;left:-.25rem;bottom:-.45rem;z-index:3;display:inline-flex;align-items:center;gap:.05rem;padding:.1rem .45rem;border-radius:99rem;background:#fff5df;color:#8a4600;font:900 max(11px,.78rem)/1.3 var(--font);box-shadow:0 .15rem 0 #e09a12}
.hs-deck .deckb-star .meta-star{width:1em;height:1em}
@media(prefers-reduced-motion:reduce){.meta-star.pop,.meta-hero.just,.meta-star-track li[data-just]{animation:none}.meta-shard-bar i{transition:none}}
.meta-acts .btn{flex:1 1 auto}
.meta-acts .btn.danger{--b1:#ffe3e4;--b2:#ffe3e4;--b3:#e5484d;--bt:#9b1c21}
.meta-picker{display:flex;flex-direction:column;gap:.5rem;padding:.7rem;border-radius:1.1rem;background:var(--panel2)}
.meta-banner{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;padding:1rem 1.1rem;border-radius:1.3rem;background:linear-gradient(135deg,#fff7e2,#f1e9ff);box-shadow:inset 0 0 0 .1rem var(--line)}
.meta-banner-text{flex:1 1 16rem;display:flex;flex-direction:column;gap:.35rem;min-width:0}
.meta-banner h3{display:inline-flex;align-items:center;gap:.4rem;margin:0;font-size:1.25rem}
.meta-banner h3 .cri{width:1.3rem;height:1.3rem;color:#b35c00}
.meta-banner small{color:var(--muted);font-weight:800}
.meta-pool-desc{margin:0;white-space:pre-line;overflow-wrap:anywhere;line-height:1.5}
.meta-odds{display:flex;flex-wrap:wrap;gap:.3rem;margin:0}
.meta-odds span{padding:.1rem .55rem;border-radius:99rem;background:var(--rar-bg);color:var(--rar);font-size:.78rem;font-weight:900;box-shadow:inset 0 0 0 .08rem var(--rar)}
.meta-pulls{display:flex;flex-wrap:wrap;gap:.5rem}
.meta-chest-pic{position:relative;display:grid;place-items:center;width:4.4rem;height:4.4rem;border-radius:1.1rem;background:#fff;color:#b35c00;box-shadow:inset 0 0 0 .12rem #ffd37a}
.meta-chest-pic .cri{width:2.4rem;height:2.4rem}
.meta-chest-pic b{position:absolute;right:-.4rem;bottom:-.4rem;padding:.05rem .45rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.8rem}
.meta-got{display:grid;grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr));gap:.6rem;perspective:70rem}
.meta-got-one{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:.25rem;padding:.7rem .5rem;border-radius:1rem;background:var(--rar-bg);color:var(--ink);text-align:center;box-shadow:inset 0 0 0 .14rem var(--rar);animation:meta-flip .66s both;animation-delay:calc(var(--i,0) * 80ms)}
/* 翻面前的背面：稀有度顏色的軟糖面，轉到側面（一半）時消失，正面接著轉過來。 */
.meta-got-one::after{content:"";position:absolute;inset:0;z-index:2;border-radius:inherit;background:radial-gradient(circle at 30% 24%,#ffffff99 0 .7rem,#fff0 2.4rem),linear-gradient(150deg,color-mix(in srgb,var(--rar) 52%,#fff),var(--rar));box-shadow:inset 0 0 0 .16rem #ffffff80,inset 0 -.5rem 1rem #0000001f;pointer-events:none;animation:meta-back .66s both;animation-delay:calc(var(--i,0) * 80ms)}
/* 傳說、神話翻好之後，一道光掃過去。 */
.meta-got-one[data-rar=SSR]::before,.meta-got-one[data-rar=UR]::before{content:"";position:absolute;top:-25%;bottom:-25%;left:0;z-index:1;width:42%;background:linear-gradient(100deg,#fff0,#ffffffc2 50%,#fff0);transform:translateX(-170%) skewX(-18deg);pointer-events:none;animation:meta-shine .95s cubic-bezier(.45,0,.25,1) both;animation-delay:calc(var(--i,0) * 80ms + .55s)}
.meta-got[data-wait] .meta-got-one{animation:none;opacity:0}
.meta-got[data-wait] .meta-got-one::before,.meta-got[data-wait] .meta-got-one::after{animation:none}
.meta-got-one b{font-size:.92rem;overflow-wrap:anywhere}
.meta-got-one small{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.25rem;color:color-mix(in srgb,var(--rar) 60%,var(--ink));font-size:.75rem;font-weight:900}
.meta-got-one small.affix{color:#7a3fc4}
.meta-got-one[data-rar=SSR],.meta-got-one[data-rar=UR]{box-shadow:inset 0 0 0 .16rem var(--rar),0 0 1.1rem color-mix(in srgb,var(--rar) 45%,transparent)}
.meta-got-one .hud-face{width:3.4rem;height:3.4rem}
@keyframes meta-flip{0%{opacity:0;transform:translateY(1.4rem) rotateY(180deg) scale(.82);animation-timing-function:cubic-bezier(.35,0,.65,1)}14%{opacity:1}50%{transform:translateY(-.3rem) rotateY(90deg) scale(.97);animation-timing-function:cubic-bezier(.2,1.45,.4,1)}100%{opacity:1;transform:none}}
@keyframes meta-back{0%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes meta-shine{to{transform:translateX(340%) skewX(-18deg)}}
@layer larch-gacha{
/* 扭蛋演出（放在 larch-gacha 圖層裡：作者的扭蛋演出 Skills 寫在圖層外，同樣的選擇器一定蓋得過）。整個視窗蓋一層暗幕，中間一顆扭蛋球（--ball 跟著畫面大小，手機也夠大）。 */
.gacha-show{--ball:clamp(7.5rem,34vmin,15rem);--gs-land:.48s;--gs-pop:1.3s;--gs-end:1.8s;position:absolute;inset:0;z-index:6;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 50%,#26305acc 0,#121729eb 72%);cursor:pointer;touch-action:none;animation:fade .22s both}
.gacha-show.out{pointer-events:none;animation:gs-out .3s ease both}
.gs-ball{position:relative;width:var(--ball);height:var(--ball)}
.gs-shadow{position:absolute;left:16%;right:16%;bottom:calc(var(--ball) * -.07);height:calc(var(--ball) * .13);border-radius:50%;background:#000a;filter:blur(calc(var(--ball) * .03));animation:gs-shadow .78s both,gs-gone .25s var(--gs-pop) both}
.gs-drop{position:absolute;inset:0;transform-origin:50% 100%;will-change:transform;animation:gs-drop .78s both}
.gs-body{position:absolute;inset:0;transform-origin:50% 88%;will-change:transform;animation:gs-wobble .52s .78s both}
.gs-top,.gs-bottom{position:absolute;left:0;right:0;height:50%;will-change:transform,opacity}
.gs-top{top:0;border-radius:var(--ball) var(--ball) 0 0;background:radial-gradient(circle at 30% 34%,#ffffffc4 0 calc(var(--ball) * .06),#fff0 calc(var(--ball) * .16)),linear-gradient(var(--rar),var(--rar));box-shadow:inset calc(var(--ball) * -.05) calc(var(--ball) * .04) calc(var(--ball) * .1) #0000002e,inset 0 calc(var(--ball) * -.05) 0 #00000024;animation:gs-top .62s var(--gs-pop) both}
.gs-bottom{bottom:0;border-radius:0 0 var(--ball) var(--ball);background:linear-gradient(180deg,#fffaf0,#f3e6d0);box-shadow:inset calc(var(--ball) * -.05) calc(var(--ball) * -.05) calc(var(--ball) * .1) #8a6a3a33,inset 0 calc(var(--ball) * .035) 0 #ffffff;animation:gs-bottom .5s var(--gs-pop) both}
/* 史詩以上：先用一般的藍色，晃到一半才閃一下換成這次的顏色。 */
.gacha-show[data-tease] .gs-top{background:radial-gradient(circle at 30% 34%,#ffffffc4 0 calc(var(--ball) * .06),#fff0 calc(var(--ball) * .16)),linear-gradient(#3f8fd8,#3f8fd8)}
.gacha-show[data-tease] .gs-top::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle at 30% 34%,#ffffffc4 0 calc(var(--ball) * .06),#fff0 calc(var(--ball) * .16)),linear-gradient(var(--rar),var(--rar));box-shadow:inherit;opacity:0;animation:gs-in .18s calc(var(--gs-pop) - .4s) both}
.gacha-show[data-rar=UR] .gs-top::after{background:radial-gradient(circle at 30% 34%,#ffffffc4 0 calc(var(--ball) * .06),#fff0 calc(var(--ball) * .16)),conic-gradient(from 200deg at 50% 100%,#ff7aa8,#ffcf5c,#7ee0a1,#6fb3ff,#b48cff,#ff7aa8)}
.gacha-show[data-tease] .gs-ball::after{content:"";position:absolute;inset:-12%;border-radius:50%;background:radial-gradient(circle,#ffffffe6 0,#fff0 68%);opacity:0;pointer-events:none;animation:gs-blink .4s calc(var(--gs-pop) - .44s) both}
.gs-glow,.gs-burst,.gs-rays,.gs-sparks{position:absolute;left:50%;top:50%;pointer-events:none}
/* 給扭蛋演出 Skills 用的空特效層與獎品（預設看不到）。 */
.gs-fx{position:absolute;inset:0;pointer-events:none}
.gs-prize{position:absolute;left:50%;top:50%;display:none;place-items:center;transform:translate(-50%,-50%);pointer-events:none}
.gs-glow{width:calc(var(--ball) * 2.6);height:calc(var(--ball) * 2.6);margin:calc(var(--ball) * -1.3) 0 0 calc(var(--ball) * -1.3);border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--rar) 70%,#fff) 0,color-mix(in srgb,var(--rar) 32%,transparent) 34%,transparent 68%);opacity:0;animation:gs-glow .95s calc(var(--gs-pop) - .3s) both}
.gs-burst{width:var(--ball);height:var(--ball);margin:calc(var(--ball) * -.5) 0 0 calc(var(--ball) * -.5);border-radius:50%;background:radial-gradient(circle,#fff 0,#fff 24%,color-mix(in srgb,var(--rar) 55%,#fff) 42%,transparent 70%);opacity:0;animation:gs-burst .62s var(--gs-pop) both}
.gs-rays{width:calc(var(--ball) * 4.4);height:calc(var(--ball) * 4.4);margin:calc(var(--ball) * -2.2) 0 0 calc(var(--ball) * -2.2);border-radius:50%;background:repeating-conic-gradient(color-mix(in srgb,var(--rar) 60%,#fff) 0 6deg,#fff0 6deg 20deg);-webkit-mask:radial-gradient(circle,#000 0,#000 20%,#0000 66%);mask:radial-gradient(circle,#000 0,#000 20%,#0000 66%);opacity:0;animation:gs-rays .5s var(--gs-pop) both,gs-turn 10s linear infinite}
.gs-sparks{width:0;height:0}
.gs-sparks i{--c:color-mix(in srgb,var(--rar) 50%,#fff);position:absolute;left:calc(var(--ball) * -.045);top:calc(var(--ball) * -.045);width:calc(var(--ball) * .09);height:calc(var(--ball) * .09);border-radius:50%;background:var(--c);box-shadow:0 0 calc(var(--ball) * .06) var(--rar);opacity:0;animation:gs-spark .8s cubic-bezier(.1,.75,.3,1) calc(var(--gs-pop) + .02s) both}
.gacha-show[data-rar=UR] .gs-sparks i:nth-child(5n+1){--c:#ffcf5c}.gacha-show[data-rar=UR] .gs-sparks i:nth-child(5n+2){--c:#7ee0a1}.gacha-show[data-rar=UR] .gs-sparks i:nth-child(5n+3){--c:#6fb3ff}.gacha-show[data-rar=UR] .gs-sparks i:nth-child(5n+4){--c:#b48cff}
/* 史詩以上：打開後中間跳出稀有度的名字。 */
.gs-rar{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font-size:calc(var(--ball) * .32);font-weight:900;letter-spacing:.08em;line-height:1;white-space:nowrap;text-shadow:0 .2rem 0 color-mix(in srgb,var(--rar) 80%,#000),0 0 calc(var(--ball) * .12) var(--rar),0 0 calc(var(--ball) * .3) color-mix(in srgb,var(--rar) 70%,transparent);pointer-events:none;opacity:0;animation:gs-rar .6s calc(var(--gs-pop) + .12s) both}
.gacha-show[data-rar=UR] .gs-rar{text-shadow:0 .2rem 0 #8a2350,0 0 calc(var(--ball) * .12) #ff7aa8,0 0 calc(var(--ball) * .3) #b48cffb3}
@keyframes gs-rar{0%{opacity:0;transform:translate(-50%,-50%) scale(.3);animation-timing-function:cubic-bezier(.2,1.6,.4,1)}35%{opacity:1}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
.gs-skip{position:absolute;left:0;right:0;bottom:max(1.2rem,5%);margin:0;text-align:center;color:#fff;font-size:.95rem;font-weight:800;letter-spacing:.05em;opacity:0;animation:gs-in .4s .6s both}
@keyframes gs-out{to{opacity:0}}
@keyframes gs-in{to{opacity:1}}
@keyframes gs-gone{to{opacity:0}}
@keyframes gs-drop{0%{transform:translateY(-75vh) scale(.92,1.08);animation-timing-function:cubic-bezier(.5,0,.9,.45)}62%{transform:translateY(0) scale(.94,1.06);animation-timing-function:cubic-bezier(.2,.8,.3,1)}74%{transform:translateY(0) scale(1.17,.83);animation-timing-function:cubic-bezier(.3,0,.3,1)}88%{transform:translateY(calc(var(--ball) * -.04)) scale(.96,1.04)}100%{transform:none}}
@keyframes gs-shadow{0%{opacity:0;transform:scale(.3)}62%{opacity:1;transform:scale(1)}74%{transform:scale(1.18,1)}100%{opacity:1;transform:none}}
@keyframes gs-wobble{0%,100%{transform:none}18%{transform:rotate(-10deg)}42%{transform:rotate(9deg)}64%{transform:rotate(-6deg)}84%{transform:rotate(2.5deg)}}
@keyframes gs-blink{40%{opacity:1}100%{opacity:0}}
@keyframes gs-top{0%{transform:none;animation-timing-function:cubic-bezier(.15,.7,.3,1)}55%{opacity:1}100%{transform:translate(calc(var(--ball) * -.14),calc(var(--ball) * -.85)) rotate(-34deg);opacity:0}}
@keyframes gs-bottom{0%{transform:none;animation-timing-function:cubic-bezier(.4,0,.8,.5)}50%{opacity:1}100%{transform:translate(calc(var(--ball) * .08),calc(var(--ball) * .4)) rotate(12deg);opacity:0}}
@keyframes gs-glow{0%{opacity:0;transform:scale(.5)}32%{opacity:1;transform:scale(1.22)}100%{opacity:.75;transform:scale(1.08)}}
@keyframes gs-burst{0%{opacity:0;transform:scale(.2)}18%{opacity:1}100%{opacity:0;transform:scale(3.4)}}
@keyframes gs-rays{from{opacity:0;scale:.4}to{opacity:.85;scale:1}}
@keyframes gs-turn{to{rotate:360deg}}
@keyframes gs-spark{0%{opacity:0;transform:rotate(var(--a)) translateY(calc(var(--ball) * -.2)) scale(var(--s))}6%{opacity:1}70%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(calc(var(--ball) * -1 * var(--d) - var(--ball) * .2)) scale(.25)}}
.gacha-show:is([data-rar=SSR],[data-rar=UR]){--gs-end:2.15s}
}
/* 獎品的圖要比通用的 .meta-pic（圖層外）具體，所以寫在圖層外。 */
.gs-prize .meta-pic{width:calc(var(--ball) * .7);height:calc(var(--ball) * .7);border-radius:calc(var(--ball) * .14)}
.gs-prize .meta-glyph{font-size:calc(var(--ball) * .36)}
.gs-prize .meta-pic .cri{width:calc(var(--ball) * .34);height:calc(var(--ball) * .34)}
.gs-prize .meta-pic .meta-shard-badge{width:calc(var(--ball) * .2);height:calc(var(--ball) * .2)}
.gs-prize .meta-pic .meta-shard-badge .cri{width:60%;height:60%}
/* 減少動態：結果直接擺好，不翻面、不掃光、不錯開。 */
@media(prefers-reduced-motion:reduce){.meta-got-one{animation:none}.meta-got-one::before,.meta-got-one::after{animation:none;display:none}}
.meta-pool{padding:.6rem .8rem;border-radius:1rem;background:var(--panel2);font-size:.85rem}
.meta-pool summary{cursor:pointer;font-weight:900;color:var(--ink)}
.meta-pool-row{display:flex;gap:.6rem;margin-top:.4rem}
.meta-pool-row b{flex:none;min-width:3.4rem;color:var(--rar)}
.meta-pool-row span{color:var(--ink);font-weight:700}
.hs-gear{display:flex;flex-direction:column;gap:.45rem;padding:.6rem .8rem;border-radius:1.1rem;background:var(--panel2)}
.hs-gear-head{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}
.hs-gear-head strong{display:inline-flex;align-items:center;gap:.3rem}
.hs-gear-head strong .cri{width:1rem;height:1rem}
.hs-gear-row{display:flex;gap:.3rem;flex:1}
.hs-gear-slot{display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:.6rem;background:var(--rar-bg,var(--panel));color:var(--rar,var(--muted));box-shadow:inset 0 0 0 .1rem var(--rar,var(--line2));overflow:hidden}
.hs-gear-slot.empty{opacity:.55}
.hs-gear-slot img{width:100%;height:100%;object-fit:contain}
.hs-gear-slot .cri{width:1.2rem;height:1.2rem}
.hs-gear-slot .meta-glyph{font-size:1.2rem}
/* 換造型的那一排（選角畫面、局外養成的角色分頁、多人房間）：方形縮圖，選到的描角色色框，沒解鎖的灰掉＋鎖頭、寫幾星。 */
.skin-row{display:flex;flex-direction:column;gap:.45rem}
.skin-row .hs-deck-title{margin:.9rem 0 0}
.meta-hero .skin-row{grid-column:1/-1}
.meta-hero .skin-row .hs-deck-title,.lobby-skins .skin-row .hs-deck-title{margin:0}
.skin-list{display:flex;flex-wrap:wrap;gap:.45rem}
.skin-pick{display:flex;flex-direction:column;align-items:center;gap:.2rem;width:4.4rem;padding:.25rem;border:0;border-radius:.9rem;background:#fff;color:var(--ink);font:inherit;cursor:pointer;box-shadow:0 .16rem 0 #d2d9e6,inset 0 0 0 .12rem #e3e8f1;transition:transform .35s var(--spring)}
.skin-pick:hover{transform:translateY(-.15rem)}
.skin-pick:focus-visible{outline:.18rem solid var(--blue);outline-offset:.12rem}
.skin-pick[aria-pressed=true]{background:color-mix(in srgb,var(--c) 14%,#fff);box-shadow:0 .16rem 0 color-mix(in srgb,var(--c) 60%,#2b3350),inset 0 0 0 .18rem var(--c)}
.skin-pic{position:relative;display:block;width:100%;aspect-ratio:1;border-radius:.65rem;overflow:hidden;background:var(--panel2)}
.skin-pic img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.skin-pic .unit-emblem{width:100%;height:100%;margin:0;border-radius:0;box-shadow:none}
.skin-pic .lock-badge{right:.15rem;bottom:.15rem;width:1.3rem;height:1.3rem}
.skin-pic .lock-badge .cri{width:.8rem;height:.8rem}
.skin-pick small{display:inline-flex;align-items:center;gap:.1rem;max-width:100%;font-size:.75rem;font-weight:800;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.skin-pick small .meta-star{width:.85rem;height:.85rem}
.skin-pick small .skin-cur{font-style:normal}
.skin-pick.locked[data-buy]{cursor:pointer}
.skin-pick.locked{cursor:not-allowed}
.skin-pick.locked:hover{transform:none}
.skin-pick.locked .skin-pic img,.skin-pick.locked .skin-pic .unit-emblem{filter:grayscale(1) brightness(.92);opacity:.6}
.lobby-skins{display:flex;justify-content:center;margin-top:.6rem}
.lobby-skins .skin-row{align-items:center;padding:.5rem .8rem;border-radius:1.1rem;background:#fff;box-shadow:0 .18rem 0 #d2d9e6}
.end-meta .meta-coin{background:#fff}
.end-meta .btn{margin-left:auto}
@media (max-width:900px),(max-height:500px){
  .meta{padding:1rem}
  .meta-slots{grid-template-columns:1fr}
  .meta-empty{min-height:4rem}
  .meta-grid{grid-template-columns:1fr}
  .meta-got{grid-template-columns:repeat(auto-fill,minmax(6.8rem,1fr))}
}
/* ---- 選子職業（fb-2db55fd7）：跟戰利品同一套白色卡片；每個子職業一張，圖、名字、說明、會拿到什麼，最下面一顆選這個 ---- */
.sub-lead{margin:0 0 1rem;text-align:left}
.sub-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(15rem,100%),1fr));gap:1rem}
.sub-opt{display:flex;flex-direction:column;gap:.55rem;min-width:0;padding:1rem;border-radius:1.4rem;background:#fff;color:var(--ink);box-shadow:0 .3rem 0 #d2d9e6,inset 0 0 0 .14rem #e3e8f1;animation:pop .5s var(--spring) backwards;transition:transform .4s var(--spring),box-shadow .2s}
.sub-opt:nth-child(2){animation-delay:.08s}.sub-opt:nth-child(3){animation-delay:.16s}.sub-opt:nth-child(4){animation-delay:.24s}
.sub-opt:hover,.sub-opt:focus-within{transform:translateY(-.3rem);box-shadow:0 .3rem 0 #d2d9e6,inset 0 0 0 .16rem #2a66d6}
.sub-opt.chosen{box-shadow:0 .3rem 0 #d2d9e6,inset 0 0 0 .22rem #e09a12}
.still #s-room .sub-opt{animation:none}
.sub-pic{display:grid;place-items:end center;height:10rem;border-radius:1rem;overflow:hidden;background:radial-gradient(80% 90% at 50% 100%,color-mix(in srgb,var(--hero,#5f6886) 32%,#fff) 0%,var(--panel2) 72%)}
.sub-pic img{max-width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.sub-pic img.base{opacity:.6;filter:grayscale(.35)}
.sub-pic .unit-emblem{width:5.5rem;height:5.5rem;margin-bottom:2rem}
.sub-name{font-size:1.3rem;font-weight:900;line-height:1.2;overflow-wrap:anywhere}
.sub-text{margin:0;color:var(--muted);font-size:.88rem;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.sub-gains{display:grid;gap:.45rem}
.sub-relic{padding:.45rem .6rem;cursor:help}
.sub-relic strong{display:block;font-size:.92rem;line-height:1.25}
.sub-relic small{font-size:.76rem;line-height:1.35}
.sub-row{display:grid;gap:.25rem}
.sub-row>small{color:var(--muted);font-size:.75rem;font-weight:800}
.sub-cards{display:flex;flex-wrap:wrap;gap:.35rem}
.sub-card{display:inline-flex;align-items:center;gap:.3rem;max-width:100%;min-height:2rem;padding:.2rem .7rem .2rem .5rem;border:0;border-radius:99rem;background:var(--panel2);color:var(--ink);font-size:.82rem;font-weight:800;line-height:1.2;cursor:pointer;transition:transform .3s var(--spring)}
.sub-card span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sub-card .cri{width:1rem;height:1rem;flex:none}
.sub-card.add .cri{color:var(--green)}
.sub-card.remove{background:#fdecec;color:#7a1d1f}
.sub-card.remove .cri{color:#b42323}
.sub-card.hp{cursor:default}
.sub-card.hp .cri{color:#c92a2f}
.sub-card.en .cri{color:#b07a00}
button.sub-card:hover{transform:translateY(-.1rem)}
.sub-go{margin-top:auto;width:100%}
.sub-go .cri{width:1.15rem;height:1.15rem}
.sub-skip-note{margin:.5rem 0 0;font-size:.85rem}
@media (max-width:900px),(max-height:500px){
  .sub-room{padding:1.1rem}
  .sub-pic{height:7.5rem}
  .sub-opt{padding:.8rem}
}
/* 手機直向：一個子職業一整排，字放大一點，不擠成兩欄的小字。 */
@media (max-aspect-ratio:4/5){
  .sub-list{grid-template-columns:1fr}
  .sub-lead{font-size:1.3rem}
  .sub-name{font-size:1.6rem}
  .sub-text{font-size:1.15rem}
  .sub-relic strong{font-size:1.15rem}
  .sub-relic small{font-size:1rem}
  .sub-row>small{font-size:1rem}
  .sub-card{min-height:2.5rem;font-size:1.1rem}
  .sub-card .cri{width:1.2rem;height:1.2rem}
  .sub-skip-note{font-size:1.1rem}
}
/* ---- 主線推關（run.stages，fb-fd06e5fb）：關卡列表＝左邊「下一關」的大卡片、右邊照順序的一條路（通關的金色打勾、可以挑戰的藍色、
   還沒解鎖的灰色上鎖），選角畫面最上面的關卡條、結算的首次通關獎勵。手機一欄，整列都按得到。 ---- */
.stages{display:flex;flex-direction:column;gap:.9rem;max-height:calc(100vh - 5.5rem);max-height:calc(100dvh - 5.5rem)}
.stages>.deck-tools,.stages>.room-foot{flex:none}
.stages>.room-foot{margin-top:0}
.stg-head .room-title{margin:0}
.stg-progress{display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;min-width:12rem}
.stg-count{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .9rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-weight:900}
.stg-count .cri{width:1.1rem;height:1.1rem;color:#b35c00}
.stg-bar{width:100%;height:.5rem;border-radius:99rem;background:var(--panel2);box-shadow:inset 0 0 0 .08rem var(--line2);overflow:hidden}
.stg-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#ffc53d,#e09a12);transition:width .6s var(--out)}
.stg-body{display:grid;grid-template-columns:minmax(15rem,19rem) minmax(0,1fr);gap:1rem;flex:1 1 auto;min-height:0}
.stg-next{position:relative;align-self:start;display:flex;flex-direction:column;border-radius:1.4rem;overflow:hidden;background:linear-gradient(165deg,#fff7e2,#eef4fd);color:var(--ink);box-shadow:inset 0 0 0 .14rem #ffd37a,0 .3rem 0 #ffe8a8;animation:pop .55s var(--spring)}
.stg-next-art{display:block;width:100%;height:8.5rem;object-fit:cover;-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent);pointer-events:none}
.stg-next-in{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;padding:1.1rem}
.stg-next.has-art .stg-next-in{margin-top:-1.6rem;padding-top:0}
.stg-kicker{color:#8a4600;font-weight:900;font-size:.85rem;letter-spacing:.08em}
.stg-next-name{font:900 3.2rem/1 var(--font);letter-spacing:.04em;color:var(--ink);text-shadow:0 .22rem 0 #ffe8a8;overflow-wrap:anywhere}
.stg-next .btn{width:100%;margin-top:.5rem}
.stg-actions{display:grid;gap:.6rem}
.stages .btn[data-stage-coop]{--b1:#2a66d6;--b2:#2057ba}
.stg-next:has([data-stage-coop]){max-height:100%;overflow-y:auto}
.stg-next.all-clear .stg-next-in{align-items:center;text-align:center;padding:1.6rem 1.1rem}
.stg-crown{display:grid;place-items:center;width:4rem;height:4rem;border-radius:50%;background:#fff;color:#b35c00;box-shadow:0 .25rem 0 #ffd37a;animation:stg-crown 1s var(--spring) both}
.stg-crown .cri{width:2.2rem;height:2.2rem}
@keyframes stg-crown{0%{transform:scale(.3) rotate(-25deg)}100%{transform:none}}
.stg-path{display:flex;flex-direction:column;gap:.6rem;min-height:0;margin:0;padding:.25rem .35rem .5rem .25rem;list-style:none;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.stg-row{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.8rem;padding:.65rem .8rem;border-radius:1.1rem;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 .12rem var(--line),0 .2rem 0 var(--line);animation:pop .45s var(--spring) backwards;animation-delay:calc(var(--i,0) * 35ms)}
/* 一條路：每一關的節點往上連到前一關（前一關通關過的那一段是金色）。 */
.stg-row+.stg-row::before{content:'';position:absolute;left:calc(.8rem + 1.05rem);top:-.75rem;width:.3rem;height:.9rem;border-radius:99rem;background:var(--line2)}
.stg-row[data-state=cleared]+.stg-row::before{background:#e09a12}
.stg-node{display:grid;place-items:center;width:2.4rem;height:2.4rem;border-radius:50%;background:var(--panel2);color:var(--muted);font-weight:900;box-shadow:inset 0 0 0 .12rem var(--line2)}
.stg-node .cri{width:1.2rem;height:1.2rem}
.stg-row[data-state=cleared] .stg-node{background:#ffc53d;color:#3d2a00;box-shadow:0 .15rem 0 #e09a12}
.stg-row[data-state=open] .stg-node{background:var(--blue);color:#fff;box-shadow:0 .15rem 0 #1c4a9e}
.stg-row[data-focus]{box-shadow:inset 0 0 0 .16rem var(--blue),0 .25rem 0 #c9d8f5}
.stg-row[data-focus] .stg-node{animation:stg-beat 1.8s ease-in-out infinite}
@keyframes stg-beat{50%{transform:scale(1.08);box-shadow:0 .15rem 0 #1c4a9e,0 0 0 .45rem #2a66d633}}
.stg-row[data-state=locked]{background:var(--panel2);box-shadow:inset 0 0 0 .1rem var(--line)}
.stg-row[data-state=locked] .stg-name{color:var(--muted)}
.stg-main{display:flex;flex-direction:column;gap:.3rem;min-width:0}
.stg-line{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem}
.stg-name{font-size:1.25rem;font-weight:900;line-height:1.1;overflow-wrap:anywhere}
.stg-badge{padding:.08rem .55rem;border-radius:99rem;font-size:.75rem;font-weight:900}
.stg-badge.done{background:#fff5df;color:#8a4600}
.stg-badge.live{background:#e7f0ff;color:#1c4a9e}
.stg-tags{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem}
.stg-tag{display:inline-flex;align-items:center;gap:.25rem;padding:.12rem .6rem;border-radius:99rem;background:var(--panel2);color:var(--ink);font-size:.78rem;font-weight:800;box-shadow:inset 0 0 0 .08rem var(--line2)}
.stg-tag .cri{width:.9rem;height:.9rem;color:var(--muted)}
.stg-tag small{font-size:1em;font-weight:800;color:inherit;opacity:.85}
.stg-lv[data-lv=easy]{background:#e6f6ee;color:#0f5c33}.stg-lv[data-lv=easy] .cri{color:#17834a}
.stg-lv[data-lv=normal]{background:#e7f0ff;color:#1c4a9e}.stg-lv[data-lv=normal] .cri{color:#2a66d6}
.stg-lv[data-lv=hard]{background:#fff1e0;color:#8a4600}.stg-lv[data-lv=hard] .cri{color:#b35c00}
.stg-lv[data-lv=hell]{background:#fdecec;color:#8c1d22}.stg-lv[data-lv=hell] .cri{color:#c4262b}
.stg-lv[data-lv=custom]{background:#f1e9ff;color:#4b2386}.stg-lv[data-lv=custom] .cri{color:#7a3fc4}
.stg-reward{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.3rem}
.stg-reward em{display:inline-flex;align-items:center;gap:.2rem;font-style:normal;font-size:.75rem;font-weight:900;color:#8a4600}
.stg-reward .cri{width:.9rem;height:.9rem}
.stg-reward .meta-coin{padding:.08rem .55rem;font-size:.8rem}
.stg-chest{display:inline-flex;align-items:center;gap:.2rem;padding:.08rem .55rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-size:.8rem;font-weight:900}
.stg-chest .cri{width:.95rem;height:.95rem;color:#b35c00}
.stg-reward.got em{color:var(--muted)}
.stg-reward.got :is(.meta-coin,.stg-chest){background:var(--panel2);color:var(--muted);text-decoration:line-through}
.stg-reward.got .cri{color:var(--muted)}
.stg-lock{display:inline-flex;align-items:center;gap:.3rem;max-width:11rem;color:var(--muted);font-size:.8rem;font-weight:800;text-align:right}
.stg-lock .cri{width:1rem;height:1rem;flex:none}
/* 副本列表（fb-fd06e5fb 12/03）：每個副本一張卡片——上面封面圖、下面名字、說明、通關幾關與進度條；點了打開那個副本的關卡。
   滑過整張浮起來、封面慢慢放大，跟關卡列表同一套圓角與金色。桌機兩、三欄，手機一欄。 */
.dungeons{display:flex;flex-direction:column;gap:.9rem;max-height:calc(100vh - 5.5rem);max-height:calc(100dvh - 5.5rem)}
.dungeons>.deck-tools,.dungeons>.room-foot{flex:none}
.dg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(16.5rem,1fr));gap:.9rem;min-height:0;margin:0;padding:.3rem;list-style:none;overflow:auto;overscroll-behavior:contain}
.dg-grid>li{display:flex;animation:pop .45s var(--spring) backwards;animation-delay:calc(var(--i,0) * 45ms)}
.dg-card{display:flex;flex-direction:column;width:100%;padding:0;border:0;border-radius:1.3rem;background:var(--panel);color:var(--ink);text-align:left;font:inherit;cursor:pointer;overflow:hidden;box-shadow:inset 0 0 0 .12rem var(--line),0 .25rem 0 var(--line);transition:transform .35s var(--spring),box-shadow .2s}
.dg-card:hover{transform:translateY(-.25rem);box-shadow:inset 0 0 0 .16rem #ffd37a,0 .45rem 0 #ffe8a8}
.dg-card:active{transform:translateY(0) scale(.98)}
.dg-card:focus-visible{outline:.18rem solid var(--blue);outline-offset:.18rem}
.dg-art{position:relative;display:grid;place-items:center;height:8rem;background:linear-gradient(160deg,#ffe8a8,#d9e6ff);color:#8a4600;overflow:hidden}
.dg-art img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--out)}
.dg-card:hover .dg-art img{transform:scale(1.06)}
.dg-art.empty .cri{width:3rem;height:3rem}
.dg-in{display:flex;flex-direction:column;gap:.35rem;padding:.8rem .95rem 1rem}
.dg-name{font-size:1.25rem;font-weight:900;line-height:1.15;overflow-wrap:anywhere}
.dg-text{color:var(--muted);font-size:.85rem;font-weight:700;line-height:1.4}
.dg-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem}
.dg-count{display:inline-flex;align-items:center;gap:.25rem;padding:.1rem .6rem;border-radius:99rem;background:#fff4d6;color:#5a3b00;font-size:.8rem;font-weight:900}
.dg-count .cri{width:.9rem;height:.9rem;color:#b35c00}
.dg-next{color:#1c4a9e;font-size:.8rem;font-weight:900}
.dg-meta .stg-badge{display:inline-flex;align-items:center;gap:.2rem}
.dg-meta .stg-badge .cri{width:.85rem;height:.85rem}
.dg-bar{display:block;height:.4rem;margin-top:.15rem;border-radius:99rem;background:var(--panel2);box-shadow:inset 0 0 0 .08rem var(--line2);overflow:hidden}
.dg-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#ffc53d,#e09a12)}
@media (max-width:640px){.dg-grid{grid-template-columns:minmax(0,1fr)}.dg-art{height:6.5rem}}
@media (prefers-reduced-motion:reduce){.dg-grid>li{animation:none}.dg-card,.dg-art img{transition:none}}
/* 關卡的掉落（每次通關）與指定的敵人：小標籤接在難度後面。 */
.stg-drop{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.3rem}
.stg-drop em{font-style:normal;font-size:.75rem;font-weight:900;color:#17603a}
.stg-drop .meta-coin{padding:.08rem .55rem;font-size:.8rem}
.stg-foes{display:inline-flex;align-items:center;gap:.25rem;color:var(--muted);font-size:.78rem;font-weight:800}
.stg-foes .cri{width:.9rem;height:.9rem}
.stg-lead{margin:-.3rem 0 0;text-align:left;font-size:.88rem}
/* 通關要求（fb-fd06e5fb 12/03）：一個要求一顆小膠囊——還沒達成的紫色加旗子，達成過的綠色加勾；後面可以接第一次達成的獎勵。 */
.stg-goals{display:flex;flex-wrap:wrap;gap:.3rem;margin:0;padding:0;list-style:none}
.stg-goals li{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.25rem;padding:.12rem .6rem;border-radius:99rem;background:#f1e9ff;color:#4b2386;font-size:.78rem;font-weight:800;box-shadow:inset 0 0 0 .08rem #d9c8f5}
.stg-goals li .cri{width:.85rem;height:.85rem;flex:none;color:#7a3fc4}
.stg-goals li[data-met]{background:#e6f6ee;color:#0f5c33;box-shadow:inset 0 0 0 .08rem #b8e3c9}
.stg-goals li[data-met] .cri{color:#17834a}
.stg-goal-reward{display:inline-flex;flex-wrap:wrap;gap:.2rem}
.stg-goal-reward :is(.meta-coin,.stg-chest){padding:.02rem .45rem;font-size:.72rem;background:#fff}
.stg-next .stg-goals{margin-top:.1rem}
.hs-stg .stg-goals{flex:1 0 100%}
.hs-stg .stg-goals li{background:#fff}
.hs-stg .stg-goals li[data-met]{background:#e6f6ee}
.cr-vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
/* 結算：每個要求一列——新達成的綠底寫獎勵（彈一下），之前就達成的淡綠，沒達成的灰色叉叉。 */
.end-goals{display:flex;flex-direction:column;gap:.4rem;margin:0 0 1rem;padding:.7rem .9rem;border-radius:1.1rem;background:#f1e9ff;color:#2e1660}
.end-goals>b{display:inline-flex;align-items:center;gap:.35rem;font-size:.95rem}
.end-goals>b .cri{width:1.1rem;height:1.1rem;color:#7a3fc4}
.end-goals ul{display:flex;flex-direction:column;gap:.3rem;margin:0;padding:0;list-style:none}
.end-goals li{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;padding:.3rem .6rem;border-radius:.8rem;background:#fff;font-size:.85rem;font-weight:800}
.end-goals li .cri{width:1rem;height:1rem;flex:none}
.end-goals li[data-state=new]{background:#e6f6ee;color:#0f5c33;animation:pop .45s var(--spring) backwards}
.end-goals li[data-state=new] .cri{color:#17834a}
.end-goals li[data-state=met]{color:#0f5c33}
.end-goals li[data-state=met] .cri{color:#17834a}
.end-goals li[data-state=miss]{color:#4a5068}
.end-goals li[data-state=miss] .cri{color:#6b7189}
.end-goals li em{font-style:normal;padding:.05rem .5rem;border-radius:99rem;background:#17834a;color:#fff;font-size:.72rem}
.end-goals li small{margin-left:auto;font-size:.75rem;font-weight:800}
.end-goals li .meta-coin{padding:.05rem .5rem;font-size:.78rem}
.end-goals li>span~span{display:inline-flex;align-items:center;gap:.2rem;white-space:nowrap}
.end-goals li>span~span>.cri{width:.95rem;height:.95rem;color:#b35c00}
@media (prefers-reduced-motion:reduce){.end-goals li[data-state=new]{animation:none}}
.stg-row .btn{min-width:6.6rem}
.stg-row .btn:focus-visible,.stg-next .btn:focus-visible{outline:.18rem solid var(--blue);outline-offset:.18rem}
/* 選角畫面：這次要挑戰哪一關。 */
.hs-stg{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .6rem;margin:0 0 .8rem;padding:.55rem .8rem;border-radius:1rem;background:#e7f0ff;color:var(--ink);box-shadow:inset 0 0 0 .12rem #c9d8f5}
.hs-stg>.cri{width:1.4rem;height:1.4rem;color:var(--blue)}
.hs-stg-name{display:flex;flex-direction:column;line-height:1.1}
.hs-stg-name small{color:#1c4a9e;font-weight:900;font-size:.72rem;letter-spacing:.08em}
.hs-stg-name b{font-size:1.3rem;font-weight:900}
.hs-stg .stg-tag{background:#fff}
/* 結算：通關 1-2！、首次通關獎勵、關卡進度還在。 */
.end-stage-tag{margin:0 0 .4rem;background:#e7f0ff;color:#1c4a9e}
.end-stage-tag .cri{width:1em;height:1em}
.end-stage-note{display:flex;align-items:center;gap:.35rem;margin:0 0 1rem}
.end-stage-note .cri{width:1.1rem;height:1.1rem;flex:none;color:var(--green)}
.end-stage .meta-coin{background:#fff}
.end-stage>span{display:inline-flex;align-items:center;gap:.25rem;white-space:nowrap}
@media (max-width:900px),(max-height:500px){
  .stages{padding:1rem}
  .stg-progress{flex:1 1 100%;align-items:stretch;min-width:0}
  .stg-count{align-self:flex-start}
  /* 一欄：下一關在上面，整個內容一起捲（不是兩個小捲軸）。 */
  .stg-body{grid-template-columns:1fr;overflow:auto;overscroll-behavior:contain;gap:.8rem}
  .stg-path{overflow:visible;padding:0 .1rem .3rem}
  .stg-next-art{height:6rem}
  .stg-next-in{padding:.9rem}
  .stg-next-name{font-size:2.6rem}
  /* 整列都是按鈕的範圍（手指好按）；右邊只留一個小小的「挑戰」。 */
  .stg-row{gap:.65rem;padding:.6rem .7rem}
  .stg-row .btn{min-width:0;min-height:2.6rem;padding:.3em .85em;position:static}
  .stg-row>.btn::after{content:'';position:absolute;inset:0;border-radius:1.1rem}
  /* 按下去時按鈕自己不能變形：transform 會讓它變成 ::after 的定位框，範圍縮回按鈕那一小塊，手指放開時就不算按到。改成整列縮一下。 */
  .stg-row .btn:is(:hover,:active){transform:none}
  .stg-row:has(.btn:active){transform:scale(.98);transition:transform .12s}
  /* 還沒解鎖的：要先通關哪一關寫在關卡名下面（右邊太窄會斷成好幾行）。 */
  .stg-row[data-state=locked] .stg-node{grid-row:1/span 2;align-self:center}
  .stg-row[data-state=locked] .stg-lock{grid-column:2/-1;grid-row:2;justify-self:start;max-width:none;text-align:left}
}
/* 手機直向：根字級比較小（2.6vw），字與點擊範圍放大，不是桌機縮小。 */
@media (max-aspect-ratio:4/5){
  .stg-count{font-size:1.3rem}
  .stg-name{font-size:1.75rem}
  .stg-node{width:3.4rem;height:3.4rem;font-size:1.35rem}
  .stg-node .cri{width:1.6rem;height:1.6rem}
  .stg-row+.stg-row::before{left:calc(.7rem + 1.55rem)}
  .stg-tag{font-size:1.2rem;padding:.15rem .7rem}
  .stg-tag .cri{width:1.15rem;height:1.15rem}
  .stg-badge{font-size:1.15rem}
  .stg-reward em{font-size:1.15rem}
  .stg-reward .meta-coin,.stg-chest{font-size:1.2rem}
  .stg-lock{font-size:1.2rem}
  .stg-row .btn{font-size:1.25rem;min-height:3.6rem}
  .stg-kicker{font-size:1.25rem}
  .stg-next-name{font-size:3.6rem}
  .hs-stg-name small{font-size:1.1rem}
  .hs-stg-name b{font-size:1.6rem}
}
/* ---- 每日登入獎勵與副本今天的次數 ---- */
.dg-today{display:inline-flex;align-items:center;padding:.12rem .55rem;border-radius:99rem;background:#e6f6ee;color:#0f5c33;font-size:.78rem;font-weight:800;white-space:nowrap}
.dg-today.out{background:#fde8e8;color:#8f1d1d}
.dly-days{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.2rem,1fr));gap:.6rem;max-height:calc(100dvh - 17rem);margin:.8rem 0 1rem;padding:.3rem;overflow:auto;list-style:none}
.dly-day{display:flex;flex-direction:column;align-items:center;gap:.4rem;min-height:6.4rem;padding:.6rem .4rem;border-radius:1rem;background:var(--panel2);color:var(--ink);box-shadow:inset 0 0 0 .1rem var(--line);text-align:center}
.dly-day small{font-size:.82rem;font-weight:800;color:var(--ink)}
.dly-items{display:flex;flex-wrap:wrap;justify-content:center;gap:.25rem;flex:1;align-content:center}
.dly-day em{display:inline-flex;align-items:center;gap:.2rem;font-style:normal;font-size:.8rem;font-weight:800;color:#0f5c33}
.dly-day em .cri{width:.9rem;height:.9rem}
.dly-day[data-state=got]{background:#eef6f0}
.dly-day[data-state=now]{background:#fff7e2;box-shadow:inset 0 0 0 .18rem #e09a12,0 .25rem 0 #ffe8a8}
.dly-day[data-state=now] em{color:#8a4600}
@media (max-aspect-ratio:4/5){.dg-today{font-size:.92rem}.dly-day small,.dly-day em{font-size:1.2rem}.dly-days{grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr))}}
@media(prefers-reduced-motion:reduce){.stg-row[data-focus] .stg-node,.stg-crown{animation:none}.stg-bar i{transition:none}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
/* ---- 絕招（game.ults，fb-6b52e078）：手牌以外的按鈕。圓框＝充能進度；桌機站在角色旁邊，直的手機自己一排在能量那排上面，都不碰手牌 ---- */
@property --up{syntax:'<percentage>';inherits:true;initial-value:0%}
.bt-ults{--us:4.4rem;position:absolute;left:.7rem;bottom:calc(2.5% + 14.4rem);display:flex;flex-direction:column;align-items:center;gap:1rem;width:7.4rem;max-height:calc(97.5vh - var(--hud-h,4.3rem) - 15.6rem);padding:.7rem .4rem;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;z-index:1}
.bt-ults::-webkit-scrollbar{display:none}
.bt-ults:empty{display:none}
.bt-ults>.ult:first-child{margin-top:auto}
#s-battle[data-ults=many] .bt-ults{--us:3.5rem;gap:.7rem}
.ult{--up:0%;position:relative;flex:none;display:flex;flex-direction:column;align-items:center;gap:.7rem;max-width:100%;padding:0;border:0;background:none;color:var(--ink);cursor:pointer;-webkit-touch-callout:none;touch-action:manipulation}
.ult-ring{position:relative;flex:none;width:var(--us);height:var(--us);padding:.34rem;border-radius:50%;background:conic-gradient(var(--c) var(--up),#c3ccdc 0);box-shadow:0 0 0 .2rem #fff,0 .3rem 0 .2rem #d2d9e6,0 .7rem 1.2rem #2b335033;transition:--up .45s var(--out),transform .2s var(--spring),box-shadow .2s}
.ult-face{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#fff;color:var(--ci);transition:filter .25s}
.ult-face .cr-pic{width:100%;height:100%;object-fit:cover}.ult-face .cri{width:58%;height:58%}.ult-face .cr-emoji{font-size:calc(var(--us) * .46);font-style:normal;line-height:1}
.ult-wait{position:absolute;inset:.34rem;display:grid;place-items:center;border-radius:50%;background:#1d2340c7;color:#fff;font-size:calc(var(--us) * .42);font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
.ult-wait:empty,.ult-cost:empty,.ult-left:empty,.ult-text small:empty{display:none}
.ult-cost{position:absolute;left:50%;bottom:-.75rem;display:flex;gap:.15rem;transform:translateX(-50%)}
.ult-ring:has(.ult-cost>*){margin-bottom:.45rem}
.ult-cost>span{display:inline-flex;align-items:center;gap:.12rem;padding:.06rem .4rem .06rem .25rem;border-radius:99rem;background:#fff;color:var(--ink);box-shadow:0 0 0 .1rem #c3ccdc;font-size:max(.8rem,10px);font-weight:900;line-height:1.3;white-space:nowrap}
.ult-cost>span>:is(.cri,.cr-pic,.cr-emoji){width:1em;height:1em;color:var(--rc);font-size:1em;font-style:normal;line-height:1}
.ult-cost>.poor{background:#ffe9e7;color:#b3241a;box-shadow:0 0 0 .1rem #e5837c}
.ult-left{position:absolute;right:-.55rem;top:-.4rem;padding:.05rem .4rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:max(.74rem,10px);font-style:normal;font-weight:900;line-height:1.35;box-shadow:0 0 0 .12rem #fff}
.ult-text{display:grid;justify-items:center;max-width:100%;padding:.12rem .6rem .16rem;border-radius:.8rem;background:#fffffff2;color:var(--ink);box-shadow:0 .1rem .4rem #2b335022;line-height:1.2}
.ult-text b{max-width:6rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:max(.86rem,11px);font-weight:900}
.ult-text small{color:var(--muted);font-size:max(.72rem,10px);font-weight:800;white-space:nowrap;font-variant-numeric:tabular-nums}
.ult:not([data-state=ready]) .ult-face{filter:grayscale(.75) brightness(.94)}.ult[data-state=charge] .ult-face{filter:grayscale(.35)}
.ult[data-state=spent]{opacity:.72}
.ult[data-state=ready] .ult-ring{box-shadow:0 0 0 .2rem #fff,0 .3rem 0 .2rem #d2d9e6,0 0 1.3rem .35rem color-mix(in srgb,var(--c) 60%,transparent);animation:ult-ready 2.2s ease-in-out infinite}
.ult[data-state=ready] .ult-text small{color:var(--green)}
.ult:hover .ult-ring{transform:translateY(-.2rem) scale(1.05)}.ult:active .ult-ring{transform:scale(.95)}
.ult[aria-disabled=true]{cursor:help}.ult[aria-disabled=true]:hover .ult-ring{transform:none}
.ult:focus-visible{outline:0}.ult:focus-visible .ult-ring{outline:.2rem solid var(--blue);outline-offset:.3rem}
.ult.aiming .ult-ring{transform:scale(1.1);box-shadow:0 0 0 .2rem #fff,0 0 0 .5rem var(--ci),0 0 1.6rem .5rem color-mix(in srgb,var(--c) 70%,transparent)}
.ult.aiming .ult-text{background:var(--ink);color:#fff}.ult.aiming .ult-text small{color:#fff}
.ult.gain .ult-ring{animation:ult-gain .42s var(--spring)}.ult.lit .ult-ring{animation:ult-lit .9s var(--out)}.ult.cast .ult-ring{animation:ult-cast .7s var(--out)}.ult.no .ult-ring{animation:ult-no .32s}
@keyframes ult-ready{50%{box-shadow:0 0 0 .2rem #fff,0 .3rem 0 .2rem #d2d9e6,0 0 .7rem .1rem color-mix(in srgb,var(--c) 45%,transparent)}}
@keyframes ult-gain{40%{transform:scale(1.1)}}
@keyframes ult-lit{0%{transform:scale(1)}25%{transform:scale(1.28);filter:brightness(1.35)}100%{transform:scale(1);filter:none}}
@keyframes ult-cast{0%{transform:scale(1.2);filter:brightness(1.8)}100%{transform:scale(1);filter:none}}
@keyframes ult-no{25%{transform:translateX(-.3rem)}75%{transform:translateX(.3rem)}}
.tip .ult-rules{display:block;margin-top:.45rem;padding-top:.45rem;border-top:.1rem solid var(--line2)}.tip .ult-rules>span{display:block}
.tip .ult-now{display:inline-block;margin-top:.45rem;padding:.08rem .6rem;border-radius:99rem;background:#e9edf4;color:var(--ink);font-size:.82rem;font-weight:900}.tip .ult-now.ready{background:#dcf5e6;color:#0f5e34}
/* 地圖、選角、看隊友：會的絕招是一圈顏色的圓圖 */
.relic.hud-ult{border-radius:50%;overflow:hidden;background:#fff;color:var(--ci);box-shadow:inset 0 0 0 .16rem var(--c)}
.relic.hud-ult .cr-pic{width:100%;height:100%;padding:.16rem;border-radius:50%;object-fit:cover}.relic.hud-ult .cr-emoji{font-size:1.2rem;font-style:normal;line-height:1}
.hs-ult strong em{margin-left:.45rem;padding:.05rem .5rem;border-radius:99rem;background:var(--ink);color:#fff;font-size:.68rem;font-style:normal;font-weight:800;vertical-align:.1em}
.gift-item>:is(.cr-pic,.cr-emoji){width:2.4rem;height:2.4rem;border-radius:50%;object-fit:cover;font-size:2rem;font-style:normal;line-height:1.2}
@media (min-height:501px) and (min-aspect-ratio:801/1000){#s-battle:is([data-ults=on],[data-ults=many]):not([data-layout=moon],.tabled) .bt-players{margin-left:2.4rem}}
/* 角色縮在左下的排版（月圓之夜、牌桌）：改站在右邊、結束回合的上面 */
#s-battle:is([data-layout=moon],.tabled) .bt-ults{left:auto;right:1.6rem;bottom:calc(2.5% + 9.4rem);max-height:calc(100vh - var(--hud-h,4.3rem) - 12.4rem)}
/* 特寫：斜的色帶橫過畫面 */
.ult-cut{position:fixed;inset:0;z-index:95;overflow:hidden;pointer-events:none;--deep:color-mix(in srgb,var(--c) 38%,#12172a)}
/* 滑鼠還停在按鈕上：特寫的時候說明先藏起來 */
body:has(.ult-cut) .tip{visibility:hidden}
.ult-cut-dim{position:absolute;inset:0;background:#0f1424;opacity:0;animation:ult-dim var(--t) linear both}
.ult-cut-band{position:absolute;left:-6%;right:-6%;top:27%;height:42%;display:flex;align-items:center;justify-content:center;gap:4%;overflow:hidden;background:linear-gradient(100deg,#12172a 0%,var(--deep) 45%,#12172a 100%);border-block:.35rem solid var(--c);transform:skewY(-4deg);animation:ult-band var(--t) both}
.ult-cut-rays{position:absolute;inset:-20%;background:repeating-linear-gradient(96deg,transparent 0 2.2rem,#ffffff14 2.2rem 2.6rem,transparent 2.6rem 5rem);animation:ult-rays .5s linear infinite}
.ult-cut-art{position:relative;flex:none;display:grid;place-items:center;width:34%;height:100%;transform:skewY(4deg);color:#fff;animation:ult-art var(--t) both}
.ult-cut-art img{width:100%;height:128%;object-fit:cover;object-position:50% 25%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14% 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14% 86%,transparent)}
.ult-cut-art.hero img{height:122%;object-fit:contain;-webkit-mask-image:none;mask-image:none;filter:drop-shadow(0 0 1.4rem var(--c))}
.ult-cut-art .cri{width:9rem;height:9rem}.ult-cut-art .cr-emoji{font-size:9rem;font-style:normal;line-height:1}
.ult-cut-text{position:relative;display:grid;gap:.2rem;max-width:46%;color:#fff;animation:ult-text var(--t) both}
.ult-cut-text small{justify-self:start;padding:.1rem .8rem;border-radius:.2rem;background:#fff;color:#12172a;font-size:max(1rem,12px);font-weight:900}
.ult-cut-text b{font-size:clamp(2rem,5.4vw,5.2rem);font-weight:900;line-height:1.12;letter-spacing:.04em;overflow-wrap:anywhere;text-shadow:.12em .1em 0 var(--deep),0 0 1.2rem #000a}
.ult-cut.foe .ult-cut-band{flex-direction:row-reverse;transform:skewY(4deg)}.ult-cut.foe .ult-cut-art{transform:skewY(-4deg)}
@keyframes ult-dim{0%{opacity:0}12%,72%{opacity:.5}100%{opacity:0}}
@keyframes ult-band{0%{clip-path:inset(50% 0 50% 0)}14%,80%{clip-path:inset(0)}100%{clip-path:inset(50% 0 50% 0)}}
@keyframes ult-art{0%{translate:-60% 0;opacity:0}20%{translate:3% 0;opacity:1}80%{translate:0 0;opacity:1}100%{translate:-8% 0;opacity:0}}
@keyframes ult-text{0%,8%{translate:70% 0;opacity:0}26%{translate:-3% 0;opacity:1}80%{translate:0 0;opacity:1}100%{translate:10% 0;opacity:0}}
@keyframes ult-rays{to{translate:5rem 0}}
.ult-cut.calm *{animation:none!important}.ult-cut.calm .ult-cut-dim{opacity:.5}
/* 橫拿手機：角色左邊一直排小圓；月圓之夜在右邊 */
@media (max-height:500px) and (min-aspect-ratio:801/1000){
  .bt-ults,#s-battle[data-ults=many] .bt-ults{--us:max(3.3rem,40px);left:calc(.3rem + var(--safe-l));bottom:calc(var(--safe-b) + 10.4rem);gap:1rem;width:5.6rem;padding:.8rem .2rem 1rem;max-height:calc(100vh - var(--hud-h,3.4rem) - var(--safe-b) - 10.8rem)}
  .ult{gap:0}.ult-ring:has(.ult-cost>*){margin-bottom:.3rem}.ult-text{position:absolute;left:50%;top:-.7rem;padding:.02rem .4rem;transform:translateX(-50%)}.ult-text b,.ult:not([data-state=charge]):not(.aiming) .ult-text{display:none}.ult-text small{font-size:max(.8rem,10px)}
  #s-battle:is([data-ults=on],[data-ults=many]):not([data-layout=moon],.tabled) .bt-stage{padding-left:calc(5.6rem + var(--safe-l))}
  #s-battle:is([data-layout=moon],.tabled) .bt-ults{left:auto;right:calc(.3rem + var(--safe-r));bottom:calc(var(--safe-b) + 7.6rem);max-height:calc(100vh - var(--hud-h,3.4rem) - var(--safe-b) - 8.4rem)}
  #s-battle:is([data-ults=on],[data-ults=many])[data-layout=moon] .bt-stage{padding-right:calc(5.6rem + var(--safe-r))}
}
/* 直的手機：自己一排，寫得出名字的長按鈕，放不下就左右滑；戰場往上讓 */
@media (max-aspect-ratio:4/5){
  #s-battle{--ult-h:max(5rem,54px)}
  .bt-ults,#s-battle[data-ults=many] .bt-ults,#s-battle:is([data-layout=moon],.tabled) .bt-ults{--us:max(3.3rem,36px);left:0;right:0;bottom:100%;width:auto;height:var(--ult-h);max-height:none;flex-direction:row;align-items:center;gap:.7rem;padding:0 max(2%,var(--safe-l,0px)) .2rem;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}
  .bt-ults>.ult:first-child{margin-top:0}
  .ult{flex-direction:row;gap:.55rem;min-height:44px;padding:.3rem 1rem .3rem .4rem;border-radius:99rem;background:#fffffff2;box-shadow:0 .16rem 0 #d2d9e6,0 .4rem .9rem #2b335022;touch-action:pan-x}
  .ult-ring{box-shadow:0 0 0 .14rem #fff;padding:.28rem}.ult-wait{inset:.28rem}
  .ult-text{justify-items:start;padding:0;background:none;box-shadow:none}.ult-text b{max-width:9rem;font-size:max(1rem,12px)}.ult-text small{font-size:max(.86rem,11px)}
  .ult-ring:has(.ult-cost>*){margin-bottom:0}.ult-ring:has(.ult-cost>*+*){margin-inline:.9rem .7rem}.ult-ring:has(.ult-cost>:nth-child(3)){margin-inline:2rem 1.9rem}.ult-ring:has(.ult-cost>:nth-child(4)){margin-inline:3.1rem 3rem}
  .ult-cost{bottom:-.45rem}.ult-left{right:auto;left:-.5rem;top:-.6rem}
  .ult[data-state=ready] .ult-ring{box-shadow:0 0 .8rem .2rem color-mix(in srgb,var(--c) 60%,transparent)}
  @keyframes ult-ready{50%{box-shadow:0 0 .3rem .05rem color-mix(in srgb,var(--c) 40%,transparent)}}
  .ult.aiming{background:var(--ink)}.ult.aiming .ult-text{background:none}.ult.aiming .ult-ring{transform:none}
  #s-battle:is([data-ults=on],[data-ults=many])[data-layout] .bt-stage{bottom:calc(var(--hand-h) + var(--ctl-h) + var(--safe-b) + var(--ult-h))}
  #s-battle:is([data-ults=on],[data-ults=many])[data-res=many][data-layout] .bt-stage{bottom:calc(var(--hand-h) + var(--ctl-h) + var(--safe-b) + .7rem + var(--res-rows,1) * 4.3rem + var(--ult-h))}
  #s-battle:is([data-ults=on],[data-ults=many])[data-res=many] .bt-ults{bottom:calc(100% + .7rem + var(--res-rows,1) * 4.3rem)}
  #s-battle:is([data-ults=on],[data-ults=many]) .bt-wait{bottom:calc(100% + var(--ult-h) + .3rem)}
  .ult-cut-band{top:30%;height:32%;gap:2%}.ult-cut-art{width:42%}.ult-cut-text{max-width:50%}.ult-cut-text b{font-size:clamp(1.8rem,8.4vw,4rem)}
}
@media (prefers-reduced-motion:reduce){.ult[data-state=ready] .ult-ring{animation:none}.ult-ring{transition:none}}
/* 提示（toast）的動畫最後是透明的：減少動態時不跑動畫，整段時間都看得到（例如從子區域回來的「跳過幾層」）。 */
@media(prefers-reduced-motion:reduce){.toast{animation:none}}
`;export{e as cardRogueRuntimeCss};
