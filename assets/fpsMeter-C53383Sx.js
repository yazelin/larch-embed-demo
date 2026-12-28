import{d as h,x as w}from"./localWorkspaceRoute-D5isN7fO.js";import{g as c}from"./gameLang-DiZQPQo5.js";const p="larch-l3d-show-fps";function S(){return h(p)==="1"}function F(s){w(p,s?"1":"0")}const x=`
.l3d-fps{position:absolute;right:max(8px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));z-index:3;padding:2px 7px;border-radius:6px;background:rgba(10,14,26,.5);color:rgba(255,255,255,.9);font:600 10.5px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;letter-spacing:.04em;pointer-events:none;user-select:none}
.l3d-fps[hidden]{display:none}
.l3d-ui.is-touch .l3d-fps{left:max(8px,env(safe-area-inset-left));right:auto}
.l3d-fps.is-low{color:#ffd4d8}
.l3d-settings .l3d-settings-switch{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer}
.l3d-settings .l3d-settings-switch input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.l3d-settings .l3d-settings-switch i{position:relative;flex:none;width:36px;height:20px;border-radius:999px;border:1.5px solid rgba(255,255,255,.62);background:rgba(255,255,255,.14);transition:background .18s,border-color .18s}
.l3d-settings .l3d-settings-switch i::after{content:"";position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#fff;transition:transform .22s cubic-bezier(.3,1.5,.5,1)}
.l3d-settings .l3d-settings-switch input:checked+i{background:#18b273;border-color:#7ff0c2}
.l3d-settings .l3d-settings-switch input:checked+i::after{transform:translateX(16px)}
.l3d-settings .l3d-settings-switch input:focus-visible+i{outline:2px solid #fff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.l3d-settings .l3d-settings-switch i,.l3d-settings .l3d-settings-switch i::after{transition:none}}
`,v=()=>`<label class="l3d-settings-row l3d-settings-switch"><span>${c("顯示 FPS","Show FPS")}</span><input type="checkbox" role="switch" data-fps aria-label="${c("在角落顯示 FPS","Show FPS in the corner")}"/><i aria-hidden="true"></i></label>`;function k(s,f){const n=s.ownerDocument;if(!n.getElementById("l3d-fps-css")){const e=n.createElement("style");e.id="l3d-fps-css",e.textContent=x,n.head.append(e)}const t=n.createElement("div");t.className="l3d-fps",t.setAttribute("aria-hidden","true"),t.dataset.l3dUi="",t.hidden=!0,s.append(t);let i=0,r=0,a=0,o=null;const l=()=>{o?.(),o=null,window.clearInterval(a),a=0},u=()=>{if(!t.isConnected){l();return}const e=performance.now(),d=i*1e3/Math.max(1,e-r);i=0,r=e,t.textContent=`${Math.round(d)} FPS`,t.classList.toggle("is-low",d<30)},g=()=>{o||(i=0,r=performance.now(),t.textContent="-- FPS",o=f.onFrame(()=>{i++}),a=window.setInterval(u,500))};return{set(e){t.hidden=!e,e?g():l()}}}export{v as f,k as m,S as r,F as w};
