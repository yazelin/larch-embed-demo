import{e as Mt}from"./storyFlow-Dd_s89jg.js";import{l as At}from"./uiSkills-DefVwsQp.js";import{f as qt,l as Et}from"./larch-math-DJle6MD3.js";import{d as et,r as It,a as Ot,c as $t,k as Pt}from"./dialogueThemes-CZ2X9kUL.js";import{b as _t}from"./mediaProxy-L28bSEXy.js";import{findPluginCard as Nt}from"./pluginManifest-CEm2vYS4.js";const E="scene",N="other",x=t=>`character:${t}`,nt="custom:",at=t=>`${nt}${t}`,Rt=/^(scene|other|character:.{1,160}|custom:[A-Za-z0-9_-]{1,40})$/,Gt=12,Ft=24,Bt=/^[A-Za-z0-9_-]{1,40}$/;function zt(t){return Array.from(String(t??"").replace(/\s+/g," ").trim()).slice(0,Ft).join("").trim()}function rt(t){if(!Array.isArray(t))return[];const e=new Set,n=[];for(const a of t){if(n.length>=Gt)break;if(!a||typeof a!="object")continue;const{id:o,name:r,hidden:i}=a,s=typeof o=="string"?o.trim():"",u=zt(r);!Bt.test(s)||e.has(s)||!u||(e.add(s),n.push({id:s,name:u,...i===!0?{hidden:!0}:{}}))}return n}const Ve=t=>t?.cgGalleryTheme==="romance"?"romance":"default",Kt=200,R=2e3,Dt=120,Ut=new Set(["__proto__","constructor","prototype"]),V=()=>({values:{}}),ot=t=>!!t?.some(e=>e.persistent),H=t=>typeof t=="number"&&Number.isFinite(t)&&t>0?Math.floor(t):void 0;function Vt(t,e){const n=t&&typeof t=="object"&&!Array.isArray(t)?t:{},a=u=>u,o={},r=n.values&&typeof n.values=="object"&&!Array.isArray(n.values)?Object.entries(n.values):[];let i=0;for(const[u,c]of r){if(i>=Kt)break;if(!u||u.length>Dt||Ut.has(u)||!c||typeof c!="object")continue;const{value:l,at:d}=c,m=H(d);m!==void 0&&((typeof l=="number"?!Number.isFinite(l):typeof l=="string"?l.length>R:typeof l!="boolean")||(o[u]={value:l,at:a(m)},i+=1))}const s=H(n.resetAt);return it({values:o,...s!==void 0?{resetAt:a(s)}:{}})}function it(t){return t.resetAt?{values:Object.fromEntries(Object.entries(t.values).filter(([,n])=>n.at>t.resetAt)),resetAt:t.resetAt}:t}function He(t,e){const n=Math.max(t.resetAt||0,e.resetAt||0)||void 0,a={...t.values};for(const[o,r]of Object.entries(e.values)){const i=a[o];(!i||r.at>=i.at)&&(a[o]=r)}return it({values:a,...n?{resetAt:n}:{}})}function Xe(t,e){if((t.resetAt||0)!==(e.resetAt||0))return!1;const n=Object.keys(t.values);return n.length!==Object.keys(e.values).length?!1:n.every(a=>e.values[a]&&e.values[a].value===t.values[a].value&&e.values[a].at===t.values[a].at)}function C(t,e){const n=t.values[e.id];if(!n)return e.defaultValue;if(e.type==="number"){const a=typeof n.value=="number"?n.value:Number(n.value);return Number.isFinite(a)?a:e.defaultValue}return e.type==="boolean"?typeof n.value=="boolean"?n.value:n.value==="true"||n.value===1:String(n.value)}function Je(t,e){const n=t||[];return n.some(a=>a.persistent)?n.map(a=>a.persistent?{...a,defaultValue:C(e,a)}:a):n}function Ye(t,e,n){const a=(e||[]).filter(r=>r.persistent&&r.name);if(!a.length)return t;const o={...t};for(const r of a)o[r.name]=C(n,r);return o}function We(t,e,n,a){let o=null;for(const r of e||[]){if(!r.persistent||!r.name)continue;const i=C(a,r);i===C(n,r)||t[r.name]===i||(o=o||{...t},o[r.name]=i)}return o||t}function Qe(t,e,n,a,o){let r=t;for(const i of e){if(!i.persistent||!i.name)continue;const s=a[i.name];if(s===void 0||s===n[i.name]||typeof s!="string"&&typeof s!="number"&&typeof s!="boolean"||typeof s=="number"&&!Number.isFinite(s)||s===C(r,i))continue;const u=typeof s=="string"&&s.length>R?s.slice(0,R):s;r={...r,values:{...r.values,[i.id]:{value:u,at:Math.max(o,(r.resetAt||0)+1)}}}}return r}const Ze=t=>({values:{},resetAt:t});function je(t,e){const n=Object.fromEntries(Object.entries(e.values).filter(([o,r])=>{const i=t.values[o];return!i||i.at!==r.at||i.value!==r.value})),a=(e.resetAt||0)>(t.resetAt||0)?e.resetAt:void 0;return{values:n,...a?{resetAt:a}:{}}}const tn=t=>!t.resetAt&&!Object.keys(t.values).length,st=t=>`larch-keep-${t}`;function en(t){try{const e=JSON.parse(globalThis.localStorage?.getItem(st(t))||"null");return e?{record:Vt(e),...typeof e.owner=="string"&&e.owner?{owner:e.owner}:{}}:{record:V()}}catch{return{record:V()}}}function nn(t,e){try{globalThis.localStorage?.setItem(st(t),JSON.stringify({...e.record,...e.owner?{owner:e.owner}:{}}))}catch{}}const Ht=[{id:"none",name:"不加外框",nameEn:"None"},{id:"line",name:"細線",nameEn:"Hairline"},{id:"gold",name:"燙金",nameEn:"Gilded"},{id:"polaroid",name:"拍立得",nameEn:"Polaroid"},{id:"glow",name:"光暈",nameEn:"Glow"},{id:"vignette",name:"暗角",nameEn:"Vignette"},{id:"film",name:"膠捲",nameEn:"Film"}],Xt=(t,e)=>{const n=Ht.find(a=>a.id===(t||"none"));return e?n?.name||"不加外框":n?.nameEn||"None"},ct=["start","continue","load","chapters","gallery"],B=["online","collection","meta","dungeons","daily"];function lt(t){const e=t.run?.dungeons;return!e||e.on===!1||t.run?.pvpOnly===!0||!Array.isArray(e.list)?[]:e.list.flatMap((n,a)=>n&&typeof n.id=="string"&&Array.isArray(n.stages)&&n.stages.length?[{id:n.id,name:String(n.name||"").trim()||`副本 ${a+1}`}]:[])}const A=new Map,z=t=>t.data?.type==="plugin"&&t.data.pluginId==="larch-card-roguelike"&&(t.data.pluginCardId==="map"||t.data.pluginCardId==="run"||!t.data.pluginCardId);function K(t,e){const n=t.activeBoardId||"",a=(t.nodes||[]).find(e);if(a)return{boardId:n,nodeId:a.id};for(const o of t.boards||[]){if(o.id===n||o.kind==="system")continue;const r=(o.nodes||[]).find(e);if(r)return{boardId:o.id,nodeId:r.id}}return null}const Jt=t=>K(t,z),an=(t,e="")=>e&&K(t,n=>n.id===e&&z(n))||Jt(t);function D(t){const e=t.settings.plugins?.["larch-card-roguelike"],n={online:!1,collection:!1,meta:!1,dungeons:!1,daily:!1};if(!e?.enabled||![...t.nodes||[],...(t.boards||[]).flatMap(d=>d.nodes||[])].some(z))return n;const o=String(e.settings?.game||""),r=A.get(o);if(r)return r;let i=!0,s=!1,u=!1,c=!1;try{const d=o?JSON.parse(o):{};i=d.run?.multiplayer?.enabled!==!1,s=d.run?.meta?.on===!0,u=lt(d).length>0,c=!!(s&&d.run?.meta?.daily&&d.run.meta.daily.on!==!1)}catch{}const l={online:i,collection:!0,meta:s,dungeons:u,daily:c};return A.size>20&&A.clear(),A.set(o,l),l}function rn(t){if(!D(t).daily)return!1;try{return JSON.parse(String(t.settings.plugins?.["larch-card-roguelike"]?.settings?.game)).run?.meta?.daily?.popup!==!1}catch{return!1}}function on(t){const e=t.settings.plugins?.["larch-card-roguelike"];try{return e?.enabled?lt(JSON.parse(String(e.settings?.game||"{}"))):[]}catch{return[]}}const X="scene-replay";function ut(t){return t.settings.plugins?.[X]?.enabled?K(t,e=>e.data?.type==="plugin"&&e.data.pluginId===X&&(e.data.pluginCardId||"menu")==="menu"):null}const Yt=t=>t.settings.titleReplay!==!1&&!!ut(t),sn=t=>{const e=D(t);return[...ct,...B.filter(n=>e[n]),...ut(t)?["replay"]:[],...ot(t.variables)?["resetKept"]:[],"account","quit"]},Wt=t=>t.settings.titleQuit!==!1,cn=t=>t.settings.titleKeptReset===!0&&ot(t.variables),ln=t=>t.titleKeptResetScope==="keptAndCg"?"keptAndCg":"kept";function un(t,e){return{title:e?"要重置週目嗎？":"Reset your playthroughs?",body:t==="keptAndCg"?e?"跨週目保留的變數（通關次數、看過的結局這類）會回到預設值，CG 收藏也會全部鎖回去。存檔不會刪除。重置後無法復原。":"Variables kept across playthroughs (clear counts, endings seen) go back to their defaults, and the CG gallery is locked again. Saves are kept. This cannot be undone.":e?"跨週目保留的變數（通關次數、看過的結局這類）會回到預設值。CG 收藏與存檔不受影響。重置後無法復原。":"Variables kept across playthroughs (clear counts, endings seen) go back to their defaults. The CG gallery and saves are not affected. This cannot be undone.",confirm:e?"確認重置":"Reset",cancel:e?"取消":"Cancel",done:e?"週目紀錄已重置":"Playthrough record reset"}}const G=(t,e)=>({start:e?"開始遊戲":"New story",continue:e?"繼續遊戲":"Continue",load:e?"讀取存檔":"Load game",chapters:e?"選擇章節":"Choose chapter",gallery:e?"CG 收藏":"CG collection",online:e?"多人連線":"Multiplayer",collection:e?"圖鑑收藏":"Collection",meta:e?"裝備與扭蛋":"Gear & gacha",dungeons:e?"副本":"Dungeons",daily:e?"每日獎勵":"Daily rewards",replay:e?"片段回放":"Scene replay",resetKept:e?"重置週目":"Reset playthroughs",quit:e?"結束遊戲":"Quit game",account:e?"登入／註冊":"Sign in / Sign up"})[t],Qt=t=>({start:"NEW STORY",continue:"CONTINUE",load:"LOAD",chapters:"CHAPTERS",gallery:"GALLERY",online:"MULTIPLAYER",collection:"COLLECTION",meta:"GEAR",dungeons:"DUNGEONS",daily:"DAILY",replay:"REPLAY",resetKept:"RESET",quit:"QUIT",account:"ACCOUNT"})[t],dt=/\{\{\s*(暱稱|nickname)\s*\}\}/g,ft=(t,e)=>t==="暱稱"||!e||!Object.prototype.hasOwnProperty.call(e,t),Zt=t=>Object.fromEntries((t.variables||[]).map(e=>[e.name,!0]));function mt(t,e){if(!t||!t.includes("{{"))return!1;for(const n of t.matchAll(dt))if(ft(n[1],e))return!0;return!1}function gt(t,e,n="",a){if(!t.includes("{{"))return t;const o=e?.trim()||n;return t.replace(dt,(r,i)=>ft(i,a)?o:r)}function dn(t,e,n="",a){return!e?.trim()&&!n.trim()&&mt(t,a)?"":gt(t,e,n,a)}const pt=t=>t?"已登入：{{暱稱}}":"Signed in: {{暱稱}}",fn=t=>t?"已登入：{{暱稱}}":"Signed in: {{nickname}}";function jt(t,e,n,a){return a?t.signedInText?.trim()?t.signedInText:pt(n):b(t,e,n)}function mn(t){return t.some(e=>!e.hidden&&(e.kind==="button"&&e.action==="account"||[e.text,e.sublabel,e.signedInText].some(n=>mt(n))))}const te=[{id:"equip",name:"裝備",nameEn:"Gear"},{id:"bag",name:"背包",nameEn:"Bag"},{id:"heroes",name:"角色",nameEn:"Heroes"},{id:"gacha",name:"扭蛋",nameEn:"Gacha"},{id:"chest",name:"寶箱",nameEn:"Chests"}],gn=t=>te.some(e=>e.id===t)?t:"equip";function ee(){return[{id:"name",kind:"text",role:"title",x:8,y:33,size:7.4,width:44,align:"left"},{id:"action-start",kind:"button",action:"start",x:8,y:49.5,width:19,size:1.25,icon:!0},{id:"action-continue",kind:"button",action:"continue",x:8,y:56,width:19,size:1.25,icon:!0},{id:"action-gallery",kind:"button",action:"gallery",x:8,y:62.5,width:19,size:1.25,icon:!0}]}function $(t){const e=t.filter(r=>r.kind==="button"&&!r.hidden).sort((r,i)=>r.y-i.y),n=e[e.length-1];if(!n)return{x:8,y:52,align:"left",step:6.5};const a=e.slice(1).map((r,i)=>r.y-e[i].y).filter(r=>r>2),o=a.length?Math.min(...a):6.5;return{x:n.x,y:Math.min(92,Math.round((n.y+o)*10)/10),align:n.align||"left",width:n.width,size:n.size,step:o}}const T=t=>(t.size??1.25)*(t.skin?.height??4.3);function ht(t){const e=t.filter(r=>r.kind==="button"&&!r.hidden&&r.action!=="account").sort((r,i)=>r.y-i.y),n=e.find(r=>r.action==="start")||e[0];if(!n)return[];const[a,o]=y(n);return e.filter(r=>{const[i,s]=y(r);return s>a&&i<o})}const I=t=>Math.round(t*10)/10;function ne(t){const e=ht(t),n=e[0];if(!n)return null;const a=e.slice(1).map((o,r)=>o.y-e[r].y-T(e[r]));return{x:n.x,top:n.y,gap:I(a.length?Math.min(...a):1.1),buttonHeight:I(T(n)),size:n.size??1.25,width:n.width??19,align:n.align||"left",buttons:e.map(o=>o.action||"start")}}function pn(t,e){const n=ht(t);if(!n.length)return[];const a=ne(t),o=e.top!==void 0||e.gap!==void 0||e.buttonHeight!==void 0||e.size!==void 0,r=e.gap??a.gap;let i=e.top??a.top;const s=n.map(l=>{const d=e.size??l.size??1.25,m={...e.x!==void 0?{x:e.x}:{},...e.width!==void 0?{width:e.width}:{},...e.align!==void 0?{align:e.align}:{},...e.size!==void 0?{size:d}:{},...e.buttonHeight!==void 0?{skin:{...l.skin,height:Math.round(Math.min(16,Math.max(1.2,e.buttonHeight/d))*100)/100}}:{}};return o&&(m.y=I(Math.min(98,Math.max(0,i))),i+=T({size:d,skin:m.skin??l.skin})+r),{id:l.id,patch:m}}),u=n[n.length-1],c=t.find(l=>l.kind==="language"&&!l.hidden);if(o&&c&&c.y>u.y){const[l,d]=y(n[0]),[m,g]=y(c);g>l&&m<d&&s.push({id:c.id,patch:{y:I(Math.min(96,i+1)),...e.x!==void 0?{x:e.x}:{},...e.align!==void 0?{align:e.align}:{}}})}return s}function bt(t,e){if(t.kind!=="button"||v(t)==="image")return null;const[n,a]=y(t),o=T(t);let r=3,i=3;return e.forEach(s=>{if(s.id===t.id||s.hidden||s.kind!=="button"&&s.kind!=="language")return;const[u,c]=y(s);if(c<=n||u>=a)return;if(s.kind==="button"&&v(s)==="image"){s.y<=t.y?r=0:i=0;return}const l=s.kind==="button"?T(s):(s.size??1.2)*2.6;s.y<=t.y?r=Math.min(r,Math.max(0,(t.y-(s.y+l))/2)):i=Math.min(i,Math.max(0,(s.y-(t.y+o))/2))}),{up:Math.round(r*100)/100,down:Math.round(i*100)/100}}const ae=t=>{const e=$(t);return{id:"languages",kind:"language",x:e.x,y:Math.min(92,e.y+2),align:e.align,size:1.2}},J=t=>O(t,"quit");function O(t,e){const n=$(t),a=t.filter(i=>i.kind==="button"&&!i.hidden).sort((i,s)=>i.y-s.y),o=a[a.length-1];return{icon:!0,...o?{...o.color?{color:o.color}:{},...o.weight?{weight:o.weight}:{},...o.font?{font:o.font}:{},...o.textEffects?{textEffects:o.textEffects}:{},...o.opacity!==void 0?{opacity:o.opacity}:{},...o.icon===!1?{icon:!1}:{},...o.skin&&!o.skin.hideLabel?{skin:o.skin}:{}}:{},id:`action-${e}`,kind:"button",action:e,x:n.x,y:n.y,align:n.align,width:n.width??19,size:n.size??1.25}}const re=t=>{const e=$(t);return{id:"action-resetKept",kind:"button",action:"resetKept",x:e.x,y:e.y,align:e.align,width:e.width??19,size:e.size??1.25,icon:!0}};function oe(t,e){return t.kind==="language"?!e:t.kind==="text"&&(t.role==="eyebrow"||t.role==="description")&&t.text===void 0}const Y=[{key:"landscape16x9",width:1600,height:900,shortLabel:"16:9",labelZh:"橫式",labelEn:"Landscape"},{key:"landscape4x3",width:1024,height:768,shortLabel:"4:3",labelZh:"橫式",labelEn:"Landscape"},{key:"portrait9x16",width:360,height:640,shortLabel:"9:16",labelZh:"直式",labelEn:"Portrait"},{key:"portrait3x4",width:600,height:800,shortLabel:"3:4",labelZh:"直式",labelEn:"Portrait"}],hn=t=>Y.find(e=>e.key===t)||Y[0],ie=t=>t.startsWith("portrait");function bn(t){return t<1?t<=2/3?"portrait9x16":"portrait3x4":t<=3/2?"landscape4x3":"landscape16x9"}const se=["x","y","size","width","rotation","opacity","align","z"];function k(t){const e={id:t.id,x:t.x,y:t.y};return se.forEach(n=>{if(n==="x"||n==="y")return;const a=t[n];a!==void 0&&(e[n]=a)}),e}const ce=(t,e)=>e==="landscape16x9"||!!t.layouts?.[e]?.layers?.length;function vt(t,e){if(e==="landscape16x9")return t.layers;const n=t.layouts?.[e]?.layers;if(!n?.length)return t.layers;const a=new Map(n.map(o=>[o.id,o]));return t.layers.map(o=>({...o,...a.get(o.id),id:o.id}))}function vn(t,e){if(!ie(e))return t.map(k);const n=[...t].sort((r,i)=>r.y-i.y);let a=e==="portrait9x16"?42:34;const o=new Map;return n.forEach(r=>{const i=r.kind==="text"&&r.role==="title",s=r.kind==="image",u=Math.min(r.size??(r.kind==="button"?1.25:1.4),i?5.2:r.kind==="button"?1.55:2.4),c=r.kind==="language"?void 0:s?Math.min(r.width??42,70):r.kind==="button"?82:86;o.set(r.id,{...k(r),x:r.align==="center"?50:r.align==="right"?92:8,y:Math.min(a,91),size:u,...c!==void 0?{width:c}:{}});const l=s?18:r.kind==="button"?7:r.kind==="language"?9:i?10:6;a+=l}),t.map(r=>o.get(r.id)||k(r))}const le="/sfx/menu-hover-soft.mp3",ue="/sfx/menu-select-soft.mp3",de=.7,yn=(t,e)=>t?.pressSound??e.clickSound;function fe(t,e){const n=D(e),a=B.filter(i=>i!=="dungeons"&&i!=="daily"&&n[i]);if(!a.length)return t;const o=[];let r=0;for(const i of t)o.push(r&&i.kind==="button"?{...i,y:i.y+r}:i),i.kind==="button"&&i.action==="continue"&&(a.forEach((s,u)=>o.push({id:`action-${s}`,kind:"button",action:s,x:i.x,y:i.y+6.5*(u+1),width:i.width,size:i.size,icon:!0})),r=6.5*a.length);return o}function W(t,e,n){return Object.fromEntries(Object.entries(t).map(([a,o])=>{if(!o?.layers?.length)return[a,o];const r=vt({layers:e,layouts:t},a).filter(i=>i.kind!=="language");return[a,{...o,layers:[...o.layers,k({...O(r,n.action||"start"),id:n.id})]}]}))}function U(t,e={}){const n=t.settings.titleScreen,a=t.settings.titleLanguagePicker===!0,o=n?.layers?.length?n.layers.filter(f=>!oe(f,a)):fe(ee(),t),i=t.settings.titleChapterPicker===!0&&!o.some(f=>f.kind==="button"&&f.action==="chapters")?O(o.filter(f=>f.kind!=="language"),"chapters"):null,s=i?[...o,i]:o,c=Yt(t)&&!s.some(f=>f.kind==="button"&&f.action==="replay")?O(s.filter(f=>f.kind!=="language"),"replay"):null,l=c?[...s,c]:s,d=t.settings.titleKeptReset===!0&&!l.some(f=>f.kind==="button"&&f.action==="resetKept")?[...l,re(l.filter(f=>f.kind!=="language"))]:l,m=a&&!d.some(f=>f.kind==="language")?[...d,ae(d)]:d,p=e.desktopQuit===!0&&Wt(t)&&!m.some(f=>f.kind==="button"&&f.action==="quit")?J(m.filter(f=>f.kind!=="language")):null,L=p?[...m,p]:m;let h=n?.layouts||{};i&&(h=W(h,o,i)),c&&(h=W(h,s,c)),p&&(h=Object.fromEntries(Object.entries(h).map(([f,M])=>{if(!M?.layers?.length)return[f,M];const Tt=vt({layers:m,layouts:h},f).filter(Lt=>Lt.kind!=="language");return[f,{...M,layers:[...M.layers,k({...J(Tt),id:p.id})]}]})));const _=At(t.settings.customInterfaces).title;return{layers:L,layouts:h,bgm:_?.bgm||n?.bgm,bgmVolume:n?.bgmVolume??.7,hoverSound:_?.hover||(n?.hoverSound??le),clickSound:_?.press||(n?.clickSound??(t.settings.clickSound?.trim()||ue)),soundVolume:n?.soundVolume??de,frame:n?.frame||"none",frameColor:n?.frameColor||"#f2e2b8",nicknameFallback:n?.nicknameFallback||""}}function yt(t){const e=t.nodes.find(n=>n.data.start)||t.nodes[0];return t.settings.titleCoverImage||e?.data.background||t.media.find(n=>n.type==="image"&&n.category==="scene")?.url||t.media.find(n=>n.type==="image")?.url}function wn(t,e=""){return t.settings.titleCoverImage||t.settings.projectThumbnail||e||yt(t)}const me=(t,e)=>({eyebrow:"",title:e.name,description:e.description,custom:""})[t||"custom"];function b(t,e,n){return t.text!==void 0?t.text:t.kind==="button"&&t.action?G(t.action,n):me(t.role,e)}function xn(t,e){return!t.condition||Mt(t.condition,e)!==!1}function kn(t,e,n,a){const o=U(t),r=o.layers,i=n||Zt(t),s=g=>{const p=ge(g,n);return a?gt(p,a.name,o.nicknameFallback,i):p},u=g=>r.find(p=>p.kind==="text"&&p.role===g),c=u("title"),l=u("description"),d=!!(a?.signedIn??a?.name?.trim()),m=Object.fromEntries([...ct,...B,"replay","resetKept","quit","account"].map(g=>{const p=r.find(L=>L.kind==="button"&&(L.action||"start")===g);return g==="account"?[g,s(p?jt(p,t,e,d):d?pt(e):G(g,e))]:[g,s(p?b(p,t,e):G(g,e))]}));return{title:s(c?b(c,t,e):t.name),description:s(l?b(l,t,e):t.description||""),labels:m}}function Sn(t,e,n){const a=U(t).layers.map(s=>({...s})),o=s=>e==="title"||e==="description"?s.kind==="text"&&s.role===e:s.kind==="button"&&(s.action||"start")===e,r=a.find(o);if(r)return r.text=n,a;if(e==="title"||e==="description")return[...a,{id:`skin-${e}`,kind:"text",role:e,x:8,y:e==="title"?33:44,size:e==="title"?7.4:1.6,width:44,align:"left",hidden:!0,text:n}];const i=$(a);return[...a,{id:`action-${e}`,kind:"button",action:e,x:i.x,y:i.y,align:i.align,width:i.width,size:i.size,icon:!0,text:n}]}function ge(t,e){return!e||!t.includes("{")?t:qt(t,Et(e)).replace(/\{\{\s*([\w.-]+)\s*\}\}/g,(a,o)=>Object.prototype.hasOwnProperty.call(e,o)?String(e[o]):a)}function Cn(t,e){if(t.sublabel!==void 0)return t.sublabel;if(!t.action||v(t)==="default")return"";const n=Qt(t.action);return t.action==="gallery"?`${n} · ${e}`:n}function Tn(t,e,n){if(t.kind==="language")return n?"語言選單":"Language picker";if(t.kind==="image")return n?"圖片":"Image";const a=String(b(t,e,n)??"").replace(/\s+/g," ").trim();return a?a.length>16?`${a.slice(0,16)}…`:a:n?"空白文字":"Empty text"}const F=["normal","hover","press","disabled"],Ln=(t,e)=>({normal:e?"正常":"Normal",hover:e?"滑過":"Hover",press:e?"按下":"Pressed",disabled:e?"停用":"Disabled"})[t],Mn=(t,e)=>({normal:e?"玩家還沒碰到它的樣子":"Before the player touches it",hover:e?"滑鼠移上去、或手指停在上面":"Pointer over it, or a finger resting on it",press:e?"按下去的那一瞬間":"The moment it is pressed",disabled:e?"按不得的時候（例如還沒有存檔的「繼續遊戲」）":"When it cannot be used — “Continue” with no save, for example"})[t],Q=(t,e)=>({normal:e?"正常狀態：輪廓清楚、對比穩定，是整組按鈕的基準。":"Normal state: a clear silhouette and steady contrast; this is the baseline for the whole set.",hover:e?"滑過狀態：維持相同輪廓、材質與構圖，只用較亮的描邊、光澤或微光表達可互動。":"Hover state: preserve the exact silhouette, material, and composition; use only a brighter edge, sheen, or subtle glow to show interactivity.",press:e?"按下狀態：維持相同輪廓、材質與構圖，讓表面略暗、內縮或產生被壓下的高光變化。":"Pressed state: preserve the exact silhouette, material, and composition; make the surface slightly darker, inset, or visibly depressed through its highlights.",disabled:e?"停用狀態：維持相同輪廓、材質與構圖，降低彩度與對比，但邊界仍清楚可辨。":"Disabled state: preserve the exact silhouette, material, and composition; reduce saturation and contrast while keeping its boundary legible."})[t];function An(t,e,n,a){const o=n!=="normal"&&!!P(e.skin,"normal").image;return`${pe(t,e,a)}
${he(n,o,a)}`}function pe(t,e,n){const a=U(t),o=a.layers.find(d=>d.kind==="text"&&d.role==="title"),r=a.layers.find(d=>d.kind==="text"&&d.role==="description"),i=String((o?b(o,t,n):t.name)??"").replace(/\s+/g," ").trim().slice(0,120),s=String((r?b(r,t,n):t.description)??"").replace(/\s+/g," ").trim().slice(0,240),u=String(b(e,t,n)??"").replace(/\s+/g," ").trim().slice(0,80),c=Xt(a.frame,n),l=!!yt(t);return n?[`為視覺小說《${i||t.name}》設計「${u||"標題選單"}」的單顆按鈕底圖。`,s?`作品氣氛：${s}。`:"",`標題畫面外框風格：${c}。`,l?"自動附上的標題封面是主要風格參考；延續它的畫風、配色、材質、光線與時代感。":"依作品標題與氣氛建立一致的畫風、配色、材質與時代感。"].filter(Boolean).join(`
`):[`Design one button plate for “${u||"title menu"}” in the visual novel “${i||t.name}”.`,s?`Story mood: ${s}.`:"",`Title-screen frame style: ${c}.`,l?"The automatically attached title cover is the primary style reference. Match its art direction, palette, material, lighting, and period.":"Build a coherent art direction, palette, material, and period from the title and story mood."].filter(Boolean).join(`
`)}function he(t,e,n){return n?[e?"另一張自動附上的正常狀態按鈕是造型基準；輪廓、比例、裝飾位置與材質必須保持一致。":"",Q(t,!0),"只輸出一顆完整按鈕底板，不是設計稿、選項集或狀態表。成品約 5:1 的橫長方形，按鈕本體要貼近畫布四邊，只留一圈很小的透明安全邊界；即使輸出畫布是方形，也必須把同一顆按鈕向左右延伸填滿寬度，不能在上下留下大片透明空白。透明背景，不要文字、字母、圖示、游標、場景、展示模型或第二顆按鈕。"].filter(Boolean).join(`
`):[e?"The other automatically attached image is the normal-state button. Preserve its exact silhouette, proportions, ornament placement, and material.":"",Q(t,!1),"Return exactly one complete button plate, never a concept sheet, option set, or state grid. The finished button is a roughly 5:1 rounded rectangle and the button itself must reach almost all four canvas edges with only a small transparent safety margin. Even on a square native canvas, extend that same single plate horizontally instead of leaving large empty bands above and below. Transparent background; no text, letters, icons, pointer, scene, mockup, second button, or multi-state sheet."].filter(Boolean).join(`
`)}const Z={background:"#ffffff",text:"#111111"},be={normal:{background:"#17171b",border:"#3a3a42",text:"#ffffff"},hover:{background:"#050506",border:"#ffffff",text:"#ffffff"},press:{background:"#2a2a2d",border:"#d6d6d1",text:"#ffffff"},disabled:{background:"#141416",border:"#2a2a30",text:"#77757f"}},ve={enabled:!0,hoverScale:1.04,hoverShift:.5,pressScale:.96,bounce:.45,duration:340},wt=t=>({...ve,...t}),ye=t=>`url('${t.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')`;function we(t,e=20){const n=1-Math.min(1,Math.max(0,t))*.68,a=9,o=a*Math.sqrt(Math.max(0,1-n*n)),r=[];for(let i=0;i<=e;i+=1){const s=i/e,u=Math.exp(-n*a*s),c=o>1e-4?Math.cos(o*s)+n*a/o*Math.sin(o*s):1+a*s,l=i===e?1:1-u*c;r.push(Number(l.toFixed(4)).toString())}return`linear(${r.join(",")})`}function P(t,e){const n=t?.faces?.normal||{},a=t?.faces?.[e]||{};return e==="normal"?n:{image:a.image||n.image,background:a.background||n.background,border:a.border||n.border,text:a.text||n.text}}function v(t){if(t.kind!=="button")return"default";const e=t.skin?.mode;return e==="color"?"color":e==="text"?"text":e==="image"&&P(t.skin,"normal").image?"image":"default"}const qn='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.4C12.85 8.35 15.65 11.15 21.6 12C15.65 12.85 12.85 15.65 12 21.6C11.15 15.65 8.35 12.85 2.4 12C8.35 11.15 11.15 8.35 12 2.4Z"/></svg>',En="#ecd3a0",xe=t=>v(t)!=="default";function In(t){const e=t.flatMap(n=>v(n)==="image"?F.map(a=>P(n.skin,a).image):[]);return Array.from(new Set(e.filter(n=>!!n)))}function ke(t){if(t.kind!=="button")return{};const e=t.skin,n={},a=wt(e?.spring);e?.height&&(n["--tb-h"]=e.height),n["--tb-label-x"]=e?.labelOffsetX??0,n["--tb-label-y"]=e?.labelOffsetY??0,a.enabled&&(n["--tb-ms"]=`${Math.round(a.duration)}ms`,n["--tb-ease"]=we(a.bounce),n["--tb-hover-scale"]=a.hoverScale,n["--tb-hover-dx"]=`calc(var(--tl-em) * ${a.hoverShift})`,n["--tb-press-scale"]=a.pressScale);const o=v(t);if(o==="default")return e?.accent&&(n["--tb-accent"]=e.accent),n;const r={normal:"n",hover:"h",press:"a",disabled:"d"};if(o==="text"){const i=t.color||"#ffffff";for(const s of F)n[`--tb-bg-${r[s]}`]="transparent",n[`--tb-bd-${r[s]}`]="transparent",n[`--tb-fg-${r[s]}`]=i;return n["--tb-hl"]=e?.highlight||Z.background,n["--tb-hl-fg"]=e?.highlightText||Z.text,n}for(const i of F){const s=P(e,i),u=be[i],c=r[i];o==="image"?(n[`--tb-bg-${c}`]=s.image?`${ye(s.image)} center / 100% 100% no-repeat, transparent`:"transparent",n[`--tb-bd-${c}`]="transparent",n[`--tb-fg-${c}`]=t.color||"#ffffff"):(n[`--tb-bg-${c}`]=s.background||u.background,n[`--tb-bd-${c}`]=s.border||u.border,n[`--tb-fg-${c}`]=s.text||u.text)}return n}const xt={left:"0",center:"-50%",right:"-100%"};function y(t){const e=t.width??(t.kind==="button"?19:t.kind==="image"?18:26);return t.align==="center"?[t.x-e/2,t.x+e/2]:t.align==="right"?[t.x-e,t.x]:[t.x,t.x+e]}function On(t,e){const[n,a]=y(t),o=e.filter(r=>r.id!==t.id&&!r.hidden&&r.y>t.y).filter(r=>{const[i,s]=y(r);return s>n&&i<a}).map(r=>r.y);return Math.max(4,(o.length?Math.min(...o):96)-t.y)}const $n=t=>`tscreen-layer tscreen-${t.kind} align-${t.align||"left"}${t.kind==="image"?` tframe-${t.frame||"none"}`:""}${xe(t)?` tb-skin tb-${v(t)}`:t.kind==="button"?" tb-menu":""}${t.kind==="button"&&wt(t.skin?.spring).enabled?" tb-spring":""}${v(t)==="image"&&t.skin?.hideLabel?" tb-bare":""}`,kt={landscape4x3:"l43",portrait9x16:"p916",portrait3x4:"p34"},Pn=t=>Object.entries(kt).filter(([e])=>ce(t,e)).map(([,e])=>`has-layout-${e}`).join(" ");function _n(t,e,n){const a=kt[e];if(!a)return{};const o=n?bt(t,n):null;return{...o?{[`--tb-up-${a}`]:o.up,[`--tb-down-${a}`]:o.down}:{},[`--tl-left-${a}`]:`${t.x}%`,[`--tl-top-${a}`]:`${t.y}%`,[`--tl-shift-${a}`]:xt[t.align||"left"],[`--tl-align-${a}`]:t.align||"left",[`--tl-size-${a}`]:t.size??(t.kind==="button"?1.25:1.4),[`--tl-width-${a}`]:t.width??(t.kind==="button"?19:t.kind==="image"?18:26),[`--tl-rotate-${a}`]:`${t.rotation||0}deg`,[`--tl-opacity-${a}`]:t.opacity??1,[`--tl-z-${a}`]:t.z??(t.kind==="image"?2:4)}}function Se(t,e,n){if(!(!t.font||t.kind!=="text"&&t.kind!=="button")&&!(t.font==="custom"&&!e?.customFontUrl))return et(t.font,e,n)}function Nn(t){return[...new Set((t||[]).filter(e=>!e.hidden&&(e.kind==="text"||e.kind==="button")&&e.font).map(e=>e.font))]}const Ce={on:!0,color:"#000000",x:.04,y:.08,blur:.18},Te={on:!0,color:"#ffe9b8",blur:.4},j=(t,e)=>t&&/^#[0-9a-f]{3,8}$/i.test(t)?t:e,w=(t,e,n)=>`calc(var(--tl-em) * ${Number(Math.min(n,Math.max(e,Number(t)||0)).toFixed(3))})`;function Le(t){if(t.kind!=="text"&&t.kind!=="button")return;const{shadow:e,glow:n}=t.textEffects||{},a=[];if(e?.on&&a.push(`${w(e.x,-1,1)} ${w(e.y,-1,1)} ${w(e.blur,0,2)} ${j(e.color,Ce.color)}`),n?.on){const o=j(n.color,Te.color),r=Math.min(2,Math.max(0,Number(n.blur)||0));a.push(`0 0 ${w(r/3,0,2)} ${o}`,`0 0 ${w(r,0,2)} ${o}`)}return a.length?a.join(","):void 0}const Rn=(t,e,n,a)=>({"--tl-left":`${t.x}%`,"--tl-top":`${t.y}%`,"--tl-shift":xt[t.align||"left"],"--tl-align":t.align||"left","--tl-size":t.size??(t.kind==="button"?1.25:1.4),"--tl-width":t.width??(t.kind==="button"?19:t.kind==="image"?18:26),"--tl-weight":t.weight??(t.role==="title"?850:500),"--tl-font":Se(t,e,n),"--tl-shadow":Le(t),"--tl-color":t.color||(t.role==="eyebrow"?"#dedcd6":t.role==="description"?"#d6d5d0":"#ffffff"),"--tl-rotate":`${t.rotation||0}deg`,"--tl-opacity":t.opacity??1,"--tl-order":Math.round((t.y||0)*10),"--tl-z":t.z??(t.kind==="image"?2:4),...ke(t),...Me(t,a)});function Me(t,e){const n=e?bt(t,e):null;return n?{"--tb-up":n.up,"--tb-down":n.down}:{}}function Gn(t,e,n,a={width:16,height:9}){const o=e.size??1.4;if(!t)return o;const r=e.role==="title"?.98:1.5,i=(e.width??26)*(a.width/a.height),s=Math.max(1,i/o),u=[...t].reduce((d,m)=>d+(/[　-鿿＀-￯]/.test(m)?1:.52),0),l=Math.max(1,Math.ceil(u/s),t.split(`
`).length)*o*r;return l<=n?o:Math.max(o*.55,o*(n/l))}function Fn(t){if(t.settings.cgGallerySource==="picked")return(t.settings.cgGalleryItems||[]).filter(r=>r.url);const e=(t.boards||[]).flatMap(r=>(r.id===t.activeBoardId?t.nodes:r.nodes).map(i=>({url:i.data.background,title:i.data.title}))),n=t.boards?.length?e:t.nodes.map(r=>({url:r.data.background,title:r.data.title})),a=t.media.filter(r=>r.type==="image"&&r.category!=="ui"&&r.category!=="character").map(r=>({url:r.url,title:r.name})),o=[...n,...a];return Array.from(new Map(o.filter(r=>!!r.url).map(r=>[r.url,r])).values())}function Bn(t,e){const a=(t.boards?.length?t.boards.map(r=>({name:r.name,nodes:r.id===t.activeBoardId?t.nodes:r.nodes})):[{name:"",nodes:t.nodes}]).flatMap(r=>r.nodes.filter(i=>i.data.background).map(i=>({url:i.data.background,title:i.data.title||(e?"未命名卡片":"Untitled card"),source:r.name||(e?"故事卡片":"Story cards")}))),o=t.media.filter(r=>r.type==="image"&&r.category!=="ui").map(r=>({url:r.url,title:r.name,source:e?"媒體庫":"Media library"}));return Array.from(new Map([...a,...o].map(r=>[r.url,r])).values())}function Ae(t,e,n=rt(t.settings?.cgGalleryCategories)){const a=t.characters||[];if(e.group&&Rt.test(e.group)){if(e.group.startsWith(nt)){if(n.some(c=>at(c.id)===e.group))return e.group}else if(!e.group.startsWith("character:")||a.some(c=>x(c.id)===e.group))return e.group}const o=t.media.find(c=>c.url===e.url),r=o?.character?.trim();if(r){const c=a.find(l=>l.name.trim()===r);return c?x(c.id):`character-name:${r}`}const i=[e.title,o?.name].filter(c=>!!c?.trim()),s=a.filter(c=>c.name.trim().length>=2&&i.some(l=>l.includes(c.name.trim()))).sort((c,l)=>l.name.trim().length-c.name.trim().length)[0];return s?x(s.id):o?.category==="scene"||o?.category==="background"||(t.boards?.length?t.boards.flatMap(c=>c.id===t.activeBoardId?t.nodes:c.nodes):t.nodes).some(c=>c.data.background===e.url)?E:N}function zn(t,e,n){const a=rt(t.settings?.cgGalleryCategories),o=e.map(s=>Ae(t,s,a)),r=new Set(o),i=(t.characters||[]).filter(s=>r.has(x(s.id))).map(s=>({key:x(s.id),label:s.name.trim()||(n?"未命名角色":"Unnamed character")}));o.filter((s,u)=>s.startsWith("character-name:")&&o.indexOf(s)===u).forEach(s=>i.push({key:s,label:s.slice(15)})),r.has(E)&&i.push({key:E,label:n?"場景":"Scenes"});for(const s of a){const u=at(s.id);r.has(u)&&i.push({key:u,label:s.name,...s.hidden?{hidden:!0}:{}})}return r.has(N)&&i.push({key:N,label:n?"其他":"Other"}),{groups:i,groupOf:o}}function Kn(t,e,n){const a=new Set((t?.groups||[]).filter(c=>c.hidden).map(c=>c.key)),o=new Set;t&&a.size&&t.groupOf.forEach((c,l)=>{a.has(c)&&!o.has(c)&&n(l)&&o.add(c)});const r=new Set,i=[];let s=0;for(let c=0;c<e;c++){const l=t?.groupOf[c];if(l&&a.has(l)&&!o.has(l)){r.add(c),i.push(0);continue}i.push(++s)}const u=(t?.groups||[]).filter(c=>!c.hidden||o.has(c.key));return{concealed:r,number:i,tabs:u,total:s}}const Dn=`
.tscreen{position:relative;width:100%;height:100%;overflow:hidden;container-type:size;background-position:var(--tscreen-focus,50% 50%);background-size:cover;color:#fff}
.tscreen-preload{position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none}
.tscreen-shade{position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#07070ae8 0%,#0a0911c9 36%,#09080a38 68%,#09090b66),linear-gradient(0deg,#08080bc4,transparent 45%);opacity:var(--tscreen-shade,.58)}
.tscreen-layer{position:absolute;left:var(--tl-left,0);top:var(--tl-top,0);z-index:var(--tl-z,4);transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg));transform-origin:top center;opacity:var(--tl-opacity,1)}
.tscreen-text{--tl-em:calc(var(--tl-size,1.4) * 1cqh);--tl-col:calc(var(--tl-width,26) * 1cqw);width:var(--tl-col);margin:0;font-family:var(--tl-font,var(--vn-ui-font,var(--ui-font,"Inter","Noto Sans TC","Microsoft JhengHei",sans-serif)));font-size:var(--tl-em);font-weight:var(--tl-weight,500);line-height:1.5;color:var(--tl-color,#fff);text-align:var(--tl-align,left);white-space:pre-wrap;overflow-wrap:break-word}
/* 作者開了陰影或光暈才有 --tl-shadow；沒有的時候這條無效、照舊繼承，跟以前一模一樣。 */
.tscreen-text,.tscreen-button{text-shadow:var(--tl-shadow)}
.tscreen-text.role-eyebrow{letter-spacing:.18em;font-weight:850}
/* 標題換行時兩行排得一樣長（手機上「牧羊少年的奇幻之」＋孤零零一個「旅」很難看）。 */
.tscreen-text.role-title{line-height:.98;letter-spacing:-.05em;text-shadow:var(--tl-shadow,0 .12em .45em #0008);text-wrap:balance}
.tscreen-image{--tl-col:calc(var(--tl-width,18) * 1cqw);width:var(--tl-col)}
.tscreen-image img{display:block;width:100%;height:auto}
/* 圖片圖層指到 model3.json 時裡面是一塊畫布：它自己帶著長寬比，所以這裡只給寬度。 */
.tscreen-image .live2d-art{width:100%;height:auto}
.tscreen-image .live2d-art>canvas{width:100%;height:100%}
.tscreen-image .live2d-art-loading,.tscreen-image .live2d-art-booting{width:100%;height:auto;aspect-ratio:2 / 3}
.tscreen-button{--tl-em:calc(var(--tl-size,1.25) * 1cqh);--tl-col:calc(var(--tl-width,19) * 1cqw);width:var(--tl-col);min-height:calc(var(--tl-em) * var(--tb-h,4.3));display:grid;grid-template-columns:calc(var(--tl-em) * 1.6) 1fr calc(var(--tl-em) * .9);gap:calc(var(--tl-em) * .7);align-items:center;padding:calc(var(--tl-em) * .6) calc(var(--tl-em) * .75);border:0;border-radius:calc(var(--tl-em) * .65);background:none;color:var(--tl-color,#fff);font-family:var(--tl-font,var(--vn-ui-font,var(--ui-font,"Inter","Noto Sans TC","Microsoft JhengHei",sans-serif)));text-align:left;transition:.2s}
.tscreen-button.no-icon{grid-template-columns:1fr calc(var(--tl-em) * .9)}
.tscreen-button>i,.tscreen-button>em{display:grid;place-items:center;color:#f4f4f1;font-style:normal;font-size:calc(var(--tl-em) * 1.1)}
.tscreen-button>em{color:#9d9d98}
.tscreen-button svg{width:calc(var(--tl-em) * 1.35);height:auto}
.tscreen-button>span{min-width:0;display:grid;gap:.15em;transform:translate(calc(var(--tl-em) * var(--tb-label-x,0)),calc(var(--tl-em) * var(--tb-label-y,0)))}
.tscreen-button b{font-size:var(--tl-em);font-weight:800}
.tscreen-button small{color:#a6a6a1;font-size:calc(var(--tl-em) * .55);letter-spacing:.12em}
/*
 * 內建樣式：一列沒有底、也沒有框的選單。文字前面一顆小星芒，平常只有描邊；滑過、鍵盤
 * 移到（或在編輯器裡定住「滑過」）時星芒填滿、轉一圈，字換成點綴色，整列跟著彈簧往右
 * 滑一點。字色是這一層的「顏色」，點綴色是 --tb-accent，兩個都在標題介面裡改。
 * 封面可能很亮，所以字底下墊的是一層柔和的陰影，不是一塊底板。
 */
.tscreen-button.tb-menu{display:flex;justify-content:flex-start;gap:calc(var(--tl-em) * 1.05);padding:0 calc(var(--tl-em) * .3);border-radius:calc(var(--tl-em) * .4);text-shadow:var(--tl-shadow,0 1px 2px #000000c7,0 0 calc(var(--tl-em) * .5) #00000099,0 0 calc(var(--tl-em) * 1.6) #00000080)}
.tscreen-button.tb-menu.align-center{justify-content:center}
.tscreen-button.tb-menu.align-right{justify-content:flex-end}
.tscreen-button.tb-menu>em{display:none}
.tscreen-button.tb-menu>i{flex:none;width:calc(var(--tl-em) * 1.4);height:calc(var(--tl-em) * 1.4);color:var(--tb-accent,#ecd3a0);opacity:.82;filter:drop-shadow(0 1px 1.5px #000000b3);transition:transform .55s cubic-bezier(.2,.9,.25,1),opacity .2s,filter .2s}
.tscreen-button.tb-menu>i svg{width:100%;height:100%;overflow:visible}
.tscreen-button.tb-menu>i path{fill:transparent;fill:color-mix(in srgb,currentColor 22%,transparent);stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;transition:fill .2s}
.tscreen-button.tb-menu>span{gap:.35em}
.tscreen-button.tb-menu b{font-size:calc(var(--tl-em) * 1.72);font-weight:500;letter-spacing:.2em;line-height:1.3}
.tscreen-button.tb-menu small{color:inherit;opacity:.6;font-size:calc(var(--tl-em) * .62);font-weight:600;letter-spacing:.24em}
.tscreen-button.tb-menu:hover:not(:disabled),.tscreen-button.tb-menu:focus-visible,.tscreen-button.tb-menu.tb-show-hover{color:var(--tb-accent,#ecd3a0);outline:none}
.tscreen-button.tb-menu:hover:not(:disabled)>i,.tscreen-button.tb-menu:focus-visible>i,.tscreen-button.tb-menu.tb-show-hover>i{opacity:1;transform:rotate(90deg) scale(1.16);filter:drop-shadow(0 1px 1.5px #000000b3) drop-shadow(0 0 calc(var(--tl-em) * .5) color-mix(in srgb,var(--tb-accent,#ecd3a0) 70%,transparent))}
.tscreen-button.tb-menu:active:not(:disabled),.tscreen-button.tb-menu.tb-show-press{color:var(--tb-accent,#ecd3a0);color:color-mix(in srgb,var(--tb-accent,#ecd3a0) 80%,#000)}
.tscreen-button.tb-menu:active:not(:disabled)>i,.tscreen-button.tb-menu.tb-show-press>i{opacity:1;transform:rotate(90deg) scale(.92);transition-duration:.12s}
.tscreen-button.tb-menu:is(:hover,:focus-visible,:active):not(:disabled)>i path,.tscreen-button.tb-menu:is(.tb-show-hover,.tb-show-press)>i path{fill:currentColor}
/* 全站那條 :hover { scale } 會跟彈簧疊成兩段縮放，匯出的網頁也沒有那一條 —— 這裡只留彈簧。 */
.tscreen-button.tb-menu:is(:hover,:active){scale:1}
/*
 * 作者自訂的按鈕外觀。四種狀態的值在 titleScreen.ts 就算好了（沒填的沿用「正常」
 * 那一組），所以這裡每個狀態只是換一次變數。tb-show-* 是編輯器用來「把某個狀態
 * 定住看清楚」的，跟真的 :hover / :active / :disabled 走同一條規則。
 *
 * 停用寫在最後：一顆按不得的按鈕仍然吃得到 :hover，順序反過來的話滑過去就會亮起來。
 */
.tscreen-button.tb-skin{border:1px solid var(--tb-bd-n);background:var(--tb-bg-n);color:var(--tb-fg-n);backdrop-filter:none}
.tscreen-button.tb-skin>i,.tscreen-button.tb-skin>em,.tscreen-button.tb-skin small{color:inherit}
.tscreen-button.tb-skin small{opacity:.72}
.tscreen-button.tb-skin>em{opacity:.66}
.tscreen-button.tb-skin:hover,.tscreen-button.tb-skin.tb-show-hover{border-color:var(--tb-bd-h);background:var(--tb-bg-h);color:var(--tb-fg-h)}
.tscreen-button.tb-skin:active,.tscreen-button.tb-skin.tb-show-press{border-color:var(--tb-bd-a);background:var(--tb-bg-a);color:var(--tb-fg-a)}
.tscreen-button.tb-skin:disabled,.tscreen-button.tb-skin.tb-show-disabled{border-color:var(--tb-bd-d);background:var(--tb-bg-d);color:var(--tb-fg-d)}
/* 內建樣式沒有「停用」可言，就淡掉它 —— 至少看得出來這顆現在按不得。 */
.tscreen-button:disabled:not(.tb-skin),.tscreen-button.tb-show-disabled:not(.tb-skin){filter:grayscale(.55);opacity:calc(var(--tl-opacity,1) * .46)}
.tscreen-button:disabled,.tscreen-button.tb-show-disabled{--tb-hover-scale:1;--tb-hover-dx:0px;--tb-press-scale:1;cursor:not-allowed}
/* 底圖自己畫了文字時只留那張圖，不然標籤會壓在圖上的字上面。 */
.tscreen-button.tb-bare{grid-template-columns:1fr;padding:0}
.tscreen-button.tb-bare>i,.tscreen-button.tb-bare>span,.tscreen-button.tb-bare>em{display:none}
/*
 * 純文字：平常只有字，沒有底也沒有框；滑過、鍵盤移到、按下的時候文字反白（像選取文字
 * 那樣，底色只貼著字）。右邊那個箭頭拿掉 —— 沒有框的時候它會孤零零地飄在空中。
 * 按下時反白再暗一點；認不得 color-mix() 的瀏覽器就維持同一個顏色。
 */
.tscreen-button.tb-text{grid-template-columns:calc(var(--tl-em) * 1.6) minmax(0,1fr)}
.tscreen-button.tb-text.no-icon{grid-template-columns:minmax(0,1fr)}
.tscreen-button.tb-text>em{display:none}
.tscreen-button.tb-text>span{justify-self:start;margin-left:-.45em;padding:.18em .45em;border-radius:.2em;transition:background-color .16s,color .16s}
.tscreen-button.tb-text:focus-visible{outline:none}
.tscreen-button.tb-text:hover>span,.tscreen-button.tb-text:focus-visible>span,.tscreen-button.tb-text.tb-show-hover>span{background:var(--tb-hl,#fff);color:var(--tb-hl-fg,#111)}
.tscreen-button.tb-text:active>span,.tscreen-button.tb-text.tb-show-press>span{background:var(--tb-hl,#fff);background:color-mix(in srgb,var(--tb-hl,#fff) 80%,#000);color:var(--tb-hl-fg,#111)}
.tscreen-button.tb-text:disabled>span,.tscreen-button.tb-text.tb-show-disabled>span{background:transparent;color:inherit;opacity:.42}
/*
 * 圖片按鈕的高度跟著寬度走，維持底圖自己的長寬比（--tb-ratio，量不到時用建議的 5:1）。
 * 以前高度吃字級、寬度吃版面，直立版把按鈕拉到八成寬時整張圖被壓成一條細線。
 * 選擇器比各版面的 min-height 規則都重，才蓋得過直立、自訂版面那幾組。
 */
.tscreen .tscreen-button.tb-skin.tb-image{box-sizing:border-box;height:auto;min-height:0;aspect-ratio:var(--tb-ratio,5)}
/*
 * 彈簧手感。位移與縮放接在圖層本來的 transform 後面（同一條 transform 只能寫一次），
 * 曲線是 titleScreen.ts 採樣出來的 linear() —— 認不得它的瀏覽器退回 ease，動作還在。
 * 按下去要快、彈回來才慢，所以 :active 自己換一組短的時間與曲線。
 */
.tscreen-button.tb-spring{transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg)) translateX(var(--tb-dx,0px)) scale(var(--tb-s,1));transition:transform var(--tb-ms,340ms) var(--tb-ease,ease-out),background-color .18s,border-color .18s,color .18s}
.tscreen-button.tb-spring:hover,.tscreen-button.tb-spring.tb-show-hover,.tscreen-button.tb-spring.tb-menu:focus-visible{--tb-dx:var(--tb-hover-dx,0px);--tb-s:var(--tb-hover-scale,1)}
.tscreen-button.tb-spring:active,.tscreen-button.tb-spring.tb-show-press{--tb-dx:0px;--tb-s:var(--tb-press-scale,.96);transition-duration:110ms;transition-timing-function:cubic-bezier(.3,0,.2,1)}
/*
 * 「登入／註冊」剛登入回來、換成暱稱的那一下（fb-9d9f092a）：整顆照滑過的放大彈一次，內建選單的星芒順便轉半圈
 * （四角星轉 180° 跟原本一模一樣，播完不會跳）。不想看動畫的人（減少動態效果）就只換字。
 */
@media (prefers-reduced-motion:no-preference){
.tscreen-button.tb-greet{animation:tb-greet .9s cubic-bezier(.2,.9,.25,1)}
.tscreen-button.tb-menu.tb-greet>i{animation:tb-greet-mark .9s cubic-bezier(.2,.9,.25,1)}
}
@keyframes tb-greet{0%,100%{scale:1}35%{scale:var(--tb-hover-scale,1.06)}}
@keyframes tb-greet-mark{0%{transform:none}45%{transform:rotate(90deg) scale(1.25)}100%{transform:rotate(180deg)}}
.tscreen-language{--tl-em:calc(var(--tl-size,1.2) * 1cqh);display:flex;flex-wrap:wrap;gap:var(--tl-em)}
.tscreen-language label{display:grid;gap:.4em}
.tscreen-language span{color:#ffffff9e;font-size:calc(var(--tl-em) * .62);font-weight:750;letter-spacing:.14em;text-transform:uppercase}
.tscreen-language select{min-width:calc(var(--tl-em) * 9);height:calc(var(--tl-em) * 2.6);padding:0 .7em;border:1px solid #ffffff47;border-radius:.6em;background:#0c0c0ea8;color:#fff;font-size:calc(var(--tl-em) * .95)}
/*
 * 直立的畫面（手機、直放的平板）。橫式構圖在這種形狀上必定疊在一起：標題那一欄只
 * 剩三分之一的寬度，字級卻照樣是畫面高度的百分比 —— 於是標題蓋住簡介、簡介蓋住
 * 按鈕，正是作者在手機上看到的那一團。
 *
 * 所以位置讓步、內容不讓步：圖層照作者排的高低順序（--tl-order）排成一欄貼著畫面
 * 下緣，字級換一組手機讀得下去的，按鈕與下拉都給得起一根手指。三個算圖面吃的是同
 * 一段，手機上看到的仍然是同一份標題畫面。
 */
@media (max-aspect-ratio: 1 / 1){
.tscreen:not(.has-custom-layout){display:flex;flex-direction:column;gap:3.2cqw;padding:calc(env(safe-area-inset-top) + 64px) max(6cqw,env(safe-area-inset-right)) calc(max(7cqw,env(safe-area-inset-bottom)) + 18px) max(6cqw,env(safe-area-inset-left));overflow-y:auto;scrollbar-width:none}
.tscreen:not(.has-custom-layout)::-webkit-scrollbar{display:none}
/* 這一格長大就把整欄頂到下緣，內容太多時又縮回去 —— 貼底，而且不會被切掉。 */
.tscreen:not(.has-custom-layout)::before{content:"";flex:1 1 8cqh;order:-1}
.tscreen:not(.has-custom-layout) .tscreen-layer{position:static;order:var(--tl-order,0);flex:0 0 auto;max-width:100%;transform:rotate(var(--tl-rotate,0deg));transform-origin:center}
.tscreen:not(.has-custom-layout) .tscreen-text{--tl-em:clamp(13px,calc(var(--tl-size,1.4) * 1cqh),max(44px,9cqw));width:100%}
.tscreen:not(.has-custom-layout) .tscreen-button{--tl-em:clamp(13px,calc(var(--tl-size,1.25) * 1cqh),max(15px,2.2cqw));width:100%;min-height:max(52px,calc(var(--tl-em) * var(--tb-h,4.3)))}
/* 直立畫面上圖層改成靜態排版，橫向的 --tl-shift 不再適用 —— 彈簧那條 transform 得
   跟著把它拿掉，不然手機上的按鈕會整顆往左跑半個身。 */
.tscreen:not(.has-custom-layout) .tscreen-button.tb-spring{transform:rotate(var(--tl-rotate,0deg)) translateX(var(--tb-dx,0px)) scale(var(--tb-s,1))}
.tscreen:not(.has-custom-layout) .tscreen-language{--tl-em:clamp(12.5px,calc(var(--tl-size,1.2) * 1cqh),max(15px,2.2cqw));gap:14px;width:100%}
.tscreen:not(.has-custom-layout) .tscreen-language label{flex:1 1 46%}
/* 16px 是 iOS 的紅線：比這個小，點下去整頁會被放大，而且不會自己縮回來。 */
.tscreen:not(.has-custom-layout) .tscreen-language select{width:100%;height:max(44px,calc(var(--tl-em) * 2.6));font-size:16px}
.tscreen:not(.has-custom-layout) .tscreen-image{width:min(calc(var(--tl-width,18) * 2.4cqw),76%);align-self:flex-start}
.tscreen:not(.has-custom-layout) .tscreen-image.align-center{align-self:center}
.tscreen:not(.has-custom-layout) .tscreen-image.align-right{align-self:flex-end}
.tscreen:not(.has-custom-layout) .tscreen-image img{width:auto;max-width:100%;max-height:34cqh}
.tscreen:not(.has-custom-layout) .tscreen-image .live2d-art{max-height:34cqh}
}
/* 編輯器可以在橫式電腦上強制預覽手機的自動單欄，因此不能只靠視窗 media query。 */
.tscreen.tscreen-portrait-auto{display:flex;flex-direction:column;gap:3.2cqw;padding:calc(env(safe-area-inset-top) + 64px) max(6cqw,env(safe-area-inset-right)) calc(max(7cqw,env(safe-area-inset-bottom)) + 18px) max(6cqw,env(safe-area-inset-left));overflow-y:auto;scrollbar-width:none}
.tscreen.tscreen-portrait-auto::-webkit-scrollbar{display:none}
.tscreen.tscreen-portrait-auto::before{content:"";flex:1 1 8cqh;order:-1}
.tscreen.tscreen-portrait-auto .tscreen-layer{position:static;order:var(--tl-order,0);flex:0 0 auto;max-width:100%;transform:rotate(var(--tl-rotate,0deg));transform-origin:center}
.tscreen.tscreen-portrait-auto .tscreen-text{--tl-em:clamp(13px,calc(var(--tl-size,1.4) * 1cqh),max(44px,9cqw));width:100%}
.tscreen.tscreen-portrait-auto .tscreen-button{--tl-em:clamp(13px,calc(var(--tl-size,1.25) * 1cqh),max(15px,2.2cqw));width:100%;min-height:max(52px,calc(var(--tl-em) * var(--tb-h,4.3)))}
.tscreen.tscreen-portrait-auto .tscreen-button.tb-spring{transform:rotate(var(--tl-rotate,0deg)) translateX(var(--tb-dx,0px)) scale(var(--tb-s,1))}
.tscreen.tscreen-portrait-auto .tscreen-language{--tl-em:clamp(12.5px,calc(var(--tl-size,1.2) * 1cqh),max(15px,2.2cqw));gap:14px;width:100%}
.tscreen.tscreen-portrait-auto .tscreen-language label{flex:1 1 46%}
.tscreen.tscreen-portrait-auto .tscreen-language select{width:100%;height:max(44px,calc(var(--tl-em) * 2.6));font-size:16px}
.tscreen.tscreen-portrait-auto .tscreen-image{width:min(calc(var(--tl-width,18) * 2.4cqw),76%);align-self:flex-start}
.tscreen.tscreen-portrait-auto .tscreen-image.align-center{align-self:center}
.tscreen.tscreen-portrait-auto .tscreen-image.align-right{align-self:flex-end}
.tscreen.tscreen-portrait-auto .tscreen-image img{width:auto;max-width:100%;max-height:34cqh}
.tscreen.tscreen-portrait-auto .tscreen-image .live2d-art{max-height:34cqh}
/* 匯出的單檔網頁沒有 React 幫忙合併圖層，以下依實際視窗比例換到各自的變數。 */
@media (min-aspect-ratio:1 / 1) and (max-aspect-ratio:3 / 2){
.tscreen.has-layout-l43 .tscreen-layer{left:var(--tl-left-l43,var(--tl-left));top:var(--tl-top-l43,var(--tl-top));z-index:var(--tl-z-l43,var(--tl-z));--tl-shift:var(--tl-shift-l43);--tl-align:var(--tl-align-l43);--tl-size:var(--tl-size-l43);--tl-width:var(--tl-width-l43);--tl-rotate:var(--tl-rotate-l43);--tl-opacity:var(--tl-opacity-l43);--tb-up:var(--tb-up-l43,0);--tb-down:var(--tb-down-l43,0)}
}
@media (min-aspect-ratio:2 / 3) and (max-aspect-ratio:1 / 1){
.tscreen.has-layout-p34{display:block;padding:0;overflow:hidden}
.tscreen.has-layout-p34::before{content:none}
.tscreen.has-layout-p34 .tscreen-layer{position:absolute;max-width:none;left:var(--tl-left-p34,var(--tl-left));top:var(--tl-top-p34,var(--tl-top));z-index:var(--tl-z-p34,var(--tl-z));--tl-shift:var(--tl-shift-p34);--tl-align:var(--tl-align-p34);--tl-size:var(--tl-size-p34);--tl-width:var(--tl-width-p34);--tl-rotate:var(--tl-rotate-p34);--tl-opacity:var(--tl-opacity-p34);--tb-up:var(--tb-up-p34,0);--tb-down:var(--tb-down-p34,0);transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg));transform-origin:top center}
.tscreen.has-layout-p34 .tscreen-text{width:var(--tl-col)}
.tscreen.has-layout-p34 .tscreen-button{width:var(--tl-col);min-height:calc(var(--tl-em) * var(--tb-h,4.3))}
.tscreen.has-layout-p34 .tscreen-button.tb-spring{transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg)) translateX(var(--tb-dx,0px)) scale(var(--tb-s,1))}
.tscreen.has-layout-p34 .tscreen-image{width:var(--tl-col);align-self:auto}
}
@media (max-aspect-ratio:2 / 3){
.tscreen.has-layout-p916{display:block;padding:0;overflow:hidden}
.tscreen.has-layout-p916::before{content:none}
.tscreen.has-layout-p916 .tscreen-layer{position:absolute;max-width:none;left:var(--tl-left-p916,var(--tl-left));top:var(--tl-top-p916,var(--tl-top));z-index:var(--tl-z-p916,var(--tl-z));--tl-shift:var(--tl-shift-p916);--tl-align:var(--tl-align-p916);--tl-size:var(--tl-size-p916);--tl-width:var(--tl-width-p916);--tl-rotate:var(--tl-rotate-p916);--tl-opacity:var(--tl-opacity-p916);--tb-up:var(--tb-up-p916,0);--tb-down:var(--tb-down-p916,0);transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg));transform-origin:top center}
.tscreen.has-layout-p916 .tscreen-text{width:var(--tl-col)}
.tscreen.has-layout-p916 .tscreen-button{width:var(--tl-col);min-height:calc(var(--tl-em) * var(--tb-h,4.3))}
.tscreen.has-layout-p916 .tscreen-button.tb-spring{transform:translateX(var(--tl-shift,0)) rotate(var(--tl-rotate,0deg)) translateX(var(--tb-dx,0px)) scale(var(--tb-s,1))}
.tscreen.has-layout-p916 .tscreen-image{width:var(--tl-col);align-self:auto}
}
.tscreen-frame{position:absolute;inset:0;z-index:6;pointer-events:none}
.tframe-line.tscreen-frame{border:1px solid var(--tscreen-frame-color,#f2e2b8);margin:2.2cqh 2.2cqh}
.tframe-gold.tscreen-frame{border:.55cqh double var(--tscreen-frame-color,#f2e2b8);margin:1.8cqh;box-shadow:inset 0 0 0 .18cqh #00000055,inset 0 0 4cqh #0006}
.tframe-glow.tscreen-frame{box-shadow:inset 0 0 9cqh var(--tscreen-frame-color,#f2e2b8)}
.tframe-vignette.tscreen-frame{background:radial-gradient(120% 85% at 50% 50%,transparent 42%,#000000d1)}
.tframe-film.tscreen-frame{border-block:3.2cqh solid #0d0d0f;background:repeating-linear-gradient(90deg,#f7f4ec 0 1.1cqh,transparent 1.1cqh 3.4cqh) top/100% 3.2cqh no-repeat,repeating-linear-gradient(90deg,#f7f4ec 0 1.1cqh,transparent 1.1cqh 3.4cqh) bottom/100% 3.2cqh no-repeat}
.tframe-polaroid.tscreen-frame{border:2.4cqh solid #f7f4ec;border-bottom-width:7cqh;box-shadow:0 2cqh 5cqh #0006}
.tscreen-image.tframe-line img{border:1px solid var(--tl-color,#fff)}
.tscreen-image.tframe-gold{padding:.5cqh;border:.35cqh double #f2e2b8;background:#1a160e88}
.tscreen-image.tframe-polaroid{padding:.9cqh .9cqh 3.4cqh;background:#f7f4ec;box-shadow:0 1.6cqh 3.6cqh #0007}
.tscreen-image.tframe-glow img{filter:drop-shadow(0 0 1.6cqh var(--tl-color,#fff))}
.tscreen-image.tframe-vignette img{-webkit-mask-image:radial-gradient(70% 70% at 50% 50%,#000 55%,transparent);mask-image:radial-gradient(70% 70% at 50% 50%,#000 55%,transparent)}
.tscreen-image.tframe-film{padding:1cqh 0;border-block:1.4cqh solid #0d0d0f;background:repeating-linear-gradient(90deg,#f7f4ec 0 .5cqh,#0d0d0f .5cqh 1.4cqh) top/100% 1.4cqh no-repeat,repeating-linear-gradient(90deg,#f7f4ec 0 .5cqh,#0d0d0f .5cqh 1.4cqh) bottom/100% 1.4cqh no-repeat}
/*
 * 手機（粗指標）：按鈕上下點得到的範圍延伸到跟上一顆、下一顆之間空隙的一半（--tb-up／--tb-down，畫面高度 %，
 * 見 titleTouchReach）。內建選單一行字的按鈕在橫拿的手機上只有二十來 px 高，字跟字之間那一條空白以前點了沒反應。
 * 兩顆的範圍剛好在空隙中間接起來，不會疊到隔壁那顆。直立自動排成一欄時按鈕本來就至少 52px、也不是絕對定位，不延伸。
 */
@media (pointer:coarse){
.tscreen-button::after{content:"";position:absolute;left:0;right:0;top:calc(var(--tb-up,0) * -1cqh);bottom:calc(var(--tb-down,0) * -1cqh)}
.tscreen.tscreen-portrait-auto .tscreen-button::after,.tscreen.is-editing .tscreen-button::after{content:none}
}
@media (pointer:coarse) and (max-aspect-ratio:1 / 1){
.tscreen:not(.has-custom-layout) .tscreen-button::after{content:none}
}
@media (pointer:coarse) and (min-aspect-ratio:2 / 3) and (max-aspect-ratio:1 / 1){
.tscreen.has-layout-p34 .tscreen-button::after{content:""}
}
@media (pointer:coarse) and (max-aspect-ratio:2 / 3){
.tscreen.has-layout-p916 .tscreen-button::after{content:""}
}
`,Un=600,Vn=2e4,Hn=250,Xn=220;function Jn(t){if(!t||typeof t!="object"||t.type!=="larch:progress")return null;const e=Number(t.value);return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}const Yn=t=>t.loaded&&(t.said===null||t.said>=1);function Wn(t,e=a=>a,n){const a=It(t.settings?.dialogueUi),o=et(a.fontFamily,a,n),r=o.split(",")[0].replace(/^"|"$/g,""),i=a.fontFamily==="custom"&&a.customFontUrl?e(_t(a.customFontUrl)):"",s=Ot(a.fontFamily);return{family:o,name:r,kind:a.fontFamily==="custom"&&!a.customFontUrl?"sans":a.fontFamily,...s?{stylesheet:s}:{},...i?{url:i,format:Pt(a.customFontUrl)||void 0,name:$t(a)}:{}}}function Qn(t,e){if(!t||!e||!e.family||t.indexOf("data-larch-project-font")>=0)return t||"";const[n,a,o]=[e.name,e.url,e.format].map(g=>JSON.stringify(String(g||"")).replace(/</g,"\\3c "));let r="";e.url&&(r+="@font-face{font-family:"+n+";src:url("+a+")"+(e.format?" format("+o+")":"")+";font-display:swap}"),r+=":where(html){font-family:"+String(e.family).replace(/[<>{};]/g,"")+"}:where(button,input,select,textarea){font-family:inherit}";const i=JSON.stringify({family:e.family,name:e.name,kind:e.kind,stylesheet:e.stylesheet,url:e.url,format:e.format}).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029"),s=e.stylesheet&&e.stylesheet.indexOf("https://")===0?'<link rel="stylesheet" data-larch-project-font href="'+e.stylesheet.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'">':"",u='<script data-larch-project-font>(function(f){try{var l=window.larch;if(!l||typeof l!=="object"){l={};window.larch=l}if(typeof l.getProjectFont!=="function")l.getProjectFont=function(){return JSON.parse(JSON.stringify(f))}}catch(e){}})('+i+");<\/script>",c=s+"<style data-larch-project-font>"+r+"</style>"+u,l=/<head(?:\s[^>]*)?>/i.exec(t);if(l)return t.slice(0,l.index+l[0].length)+c+t.slice(l.index+l[0].length);const d=/<html(?:\s[^>]*)?>/i.exec(t);if(d)return t.slice(0,d.index+d[0].length)+c+t.slice(d.index+d[0].length);const m=/<!doctype[^>]*>/i.exec(t);return m?t.slice(0,m.index+m[0].length)+c+t.slice(m.index+m[0].length):c+t}const Zn="allow-scripts allow-pointer-lock",qe=1300,Ee=String.raw`(function(){
  'use strict';
  if(window.__larchPointerBridge)return;
  window.__larchPointerBridge=true;
  var held=false,told=false,byCard=false,freedAt=0,touchedAt=0,asked=null;
  function holder(){return document.pointerLockElement||null;}
  var leave=document.exitPointerLock;
  function letGo(){if(!holder()||!leave)return;byCard=true;try{leave.call(document);}catch(_error){}}
  if(leave)document.exitPointerLock=function(){if(holder())byCard=true;return leave.apply(document,arguments);};
  document.addEventListener('pointerlockchange',function(){
    var on=Boolean(holder());
    if(on&&held)letGo();
    if(!on){freedAt=byCard?0:Date.now();byCard=false;}
    if(on===told)return;
    told=on;
    parent.postMessage({type:'larch:pointer-lock',locked:on},'*');
  },true);
  window.addEventListener('pointerdown',function(){touchedAt=Date.now();},true);
  window.addEventListener('keydown',function(event){
    if(event.key!=='Escape'){if(!event.repeat)touchedAt=Date.now();return;}
    asked=null;
    if(!holder())return;
    event.preventDefault();event.stopImmediatePropagation();
    letGo();
  },true);
  var uiKeys=[];
  window.addEventListener('message',function(event){
    if(event.source===parent&&event.data&&event.data.type==='larch:ui-keys')uiKeys=Array.isArray(event.data.keys)?event.data.keys:[];
  });
  window.addEventListener('keydown',function(event){
    var at=event.composedPath?event.composedPath()[0]:event.target,key=String(event.key||'').toLowerCase();
    if(uiKeys.indexOf(key)<0||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||(at&&at.closest&&at.closest('input,textarea,select,[contenteditable]')))return;
    event.preventDefault();event.stopImmediatePropagation();
    if(!event.repeat)parent.postMessage({type:'larch:ui-key',key:key},'*');
  },true);
  parent.postMessage({type:'larch:ui-hello'},'*');
  var ask=window.Element&&Element.prototype.requestPointerLock;
  function early(){return freedAt&&touchedAt>=freedAt?Math.max(0,${qe}-(Date.now()-freedAt)):0;}
  function settle(){
    if(!asked||held)return;
    var wait=early(),one=asked;
    if(wait){setTimeout(settle,wait);return;}
    asked=null;
    try{Promise.resolve(ask.apply(one.element,one.given)).then(one.done,one.failed);}catch(error){one.failed(error);}
  }
  window.addEventListener('message',function(event){
    if(event.source!==parent||!event.data||event.data.type!=='larch:pointer-hold')return;
    held=event.data.on===true;
    if(held)letGo();else settle();
  });
  if(typeof ask!=='function')return;
  Element.prototype.requestPointerLock=function(){
    if(!held&&!early())return ask.apply(this,arguments);
    if(asked){asked.element=this;asked.given=arguments;return asked.answer;}
    var one=asked={element:this,given:arguments};
    one.answer=new Promise(function(done,failed){one.done=done;one.failed=failed;});
    one.answer.catch(function(){});
    settle();
    return one.answer;
  };
})();`,Ie=`<script data-larch-pointer-bridge>${Ee}<\/script>`;function St(t,e){if(!t||t.indexOf(e)>=0)return t||"";const n=/^\s*<!doctype[^>]*>/i.exec(t),a=n?n[0].length:0;return t.slice(0,a)+e+t.slice(a)}const jn=t=>St(t,Ie),ta=t=>{const e=t;return e&&typeof e=="object"&&e.type==="larch:pointer-lock"?e.locked===!0:null},ea=(t,e)=>{t?.postMessage({type:"larch:pointer-hold",on:e},"*")},tt=120,Oe=200,q={record:"larch.recorder.record",gameCards:"larch.gameCards.list",gameCardVoice:"larch.gameCards.setVoice"},Ct={record:"audio:record",gameCards:"cards:read",gameCardVoice:"cards:write"},$e=t=>t==="gameCards"?[]:t==="gameCardVoice"?!1:null;function na(t,e){switch(e){case"permission":return`${q[t]} needs the "${Ct[t]}" permission in the manifest`;case"surface":return`${q[t]} does not work here; call it from a card, a panel or a settings page`;case"panel":return`${q[t]} only works while the panel is open`;case"busy":return"Another Larch window for this kind of request is already open";case"gesture":return`${q[t]} must be called from a click or key press`;default:return null}}const Pe=(t,e)=>typeof t=="string"?t.replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028-\u202e\u2066-\u2069]+/g," ").trim().slice(0,e):"";function _e(t){if(!t||typeof t!="object"||Array.isArray(t))return null;const e=t,n=e.requestId;if(e.type!=="larch:tool"||typeof n!="string"||!/^[\w:.-]{1,80}$/.test(n))return null;switch(e.tool){case"record":{const a=typeof e.maxSeconds=="number"&&Number.isFinite(e.maxSeconds)?Math.round(e.maxSeconds):tt;return{tool:"record",requestId:n,prompt:Pe(e.prompt,Oe),maxSeconds:Math.max(1,Math.min(tt,a))}}case"gameCards":return{tool:"gameCards",requestId:n};case"gameCardVoice":return{tool:"gameCardVoice",requestId:n,cardId:typeof e.cardId=="string"?e.cardId.slice(0,200):"",url:typeof e.url=="string"&&e.url.length<=4e3?e.url.trim():""};default:return null}}function aa({plugin:t,caller:e,request:n,busy:a,userActive:o,visiblePanel:r,currentProjectId:i,writable:s}){if(!t||t.id!==e.pluginId)return"plugin";if(e.projectId!==i)return"project";if(e.kind==="card"){const u=Nt([t],t.id,e.viewId);if(!u?.card.html||e.block?.pluginHtml!==u.card.html)return"version"}else if(e.kind!=="worker"){const u=(t.panels||[]).find(c=>c.id===e.viewId);if(!u||e.kind==="settings"!=(u.placement==="settings"))return"surface"}else if(n.tool==="record")return"surface";if(!t.permissions.includes(Ct[n.tool]))return"permission";if(n.tool==="record"){if(e.kind==="panel"&&(r?.pluginId!==t.id||r.panelId!==e.viewId))return"panel";if(a)return"busy";if(o===!1)return"gesture"}return n.tool!=="gameCards"&&!s?"readonly":null}let S=null;function ra(t){return S=t,()=>{S===t&&(S=null)}}function oa(t,e,{block:n,projectId:a,editing:o}){if(t.data?.type!=="larch:tool")return!1;const r=t.origin==="null"?_e(t.data):null,i=e.contentWindow;if(!r||!i)return!0;const s=u=>{e.contentWindow===i&&i.postMessage(u,"*")};return!o||!S||!n.pluginId?(s({type:"larch:tool:result",requestId:r.requestId,value:$e(r.tool)}),!0):(S({kind:"card",pluginId:n.pluginId,projectId:a,viewId:n.pluginCardId,block:n,frame:e,reply:s},r),!0)}const Ne=`(function(){
  var waiting = Object.create(null), count = 0;
  var nothing = function(tool){ return tool === 'gameCards' ? [] : tool === 'gameCardVoice' ? false : null; };
  var ask = function(tool, fields){
    return new Promise(function(resolve, reject){
      var id = tool + '-' + (++count) + '-' + Math.random().toString(36).slice(2, 10);
      var message = { type: 'larch:tool', tool: tool, requestId: id };
      Object.keys(fields || {}).forEach(function(key){ message[key] = fields[key]; });
      waiting[id] = { tool: tool, resolve: resolve, reject: reject, timer: setTimeout(function(){ delete waiting[id]; resolve(nothing(tool)); }, 4000) };
      try { parent.postMessage(message, '*'); } catch (error) {}
    });
  };
  return {
    api: {
      recorder: {
        // 打開 Larch 的錄音視窗；作者按「用這段」回 { id, url, name, duration }，沒錄成回 null。
        record: function(options){
          options = options && typeof options === 'object' ? options : {};
          var activation = typeof navigator === 'object' && navigator ? navigator.userActivation : null;
          if (activation && !activation.isActive) return Promise.reject(new Error('larch.recorder.record must be called from a click or key press'));
          return ask('record', { prompt: typeof options.prompt === 'string' ? options.prompt : undefined, maxSeconds: Number(options.maxSeconds) || undefined });
        }
      },
      gameCards: {
        list: function(){ return ask('gameCards'); },
        setVoice: function(cardId, url){ return ask('gameCardVoice', { cardId: String(cardId), url: String(url) }); }
      }
    },
    receive: function(message){
      if (!message || (message.type !== 'larch:tool:wait' && message.type !== 'larch:tool:result')) return false;
      var request = waiting[message.requestId];
      if (!request) return true;
      clearTimeout(request.timer);
      if (message.type === 'larch:tool:wait') return true;
      delete waiting[message.requestId];
      if (typeof message.error === 'string') request.reject(new Error(message.error));
      else request.resolve(message.value === undefined ? nothing(request.tool) : message.value);
      return true;
    }
  };
})()`,Re=t=>/\blarch\b/.test(t)&&/\b(?:recorder|gameCards)\b/.test(t),Ge=`<script data-larch-studio-tools>(function(tools){var l=window.larch;if(!l||typeof l!=='object'){l={};window.larch=l}if(!l.recorder)l.recorder=tools.api.recorder;if(!l.gameCards)l.gameCards=tools.api.gameCards;window.addEventListener('message',function(event){if(event.source===parent)tools.receive(event.data)})})(${Ne});<\/script>`,ia=t=>t&&Re(t)?St(t,Ge):t||"";export{dn as $,Ye as A,V as B,je as C,He as D,tn as E,ut as F,Xe as G,We as H,an as I,Ze as J,Jt as K,Yt as L,Wt as M,ce as N,vt as O,Zn as P,Nn as Q,In as R,xn as S,kn as T,ie as U,Dn as V,gn as W,yn as X,bn as Y,ge as Z,b as _,Fn as a,Gt as a$,Gn as a0,On as a1,jt as a2,Cn as a3,v as a4,P as a5,qn as a6,gt as a7,Rn as a8,$n as a9,Tn as aA,sn as aB,Ce as aC,Te as aD,fn as aE,te as aF,on as aG,Mn as aH,be as aI,Z as aJ,En as aK,ht as aL,ne as aM,pn as aN,re as aO,$ as aP,J as aQ,ee as aR,Bn as aS,rt as aT,E as aU,N as aV,x as aW,at as aX,Ae as aY,zt as aZ,Ft as a_,Vn as aa,Un as ab,Jn as ac,Xn as ad,Yn as ae,Hn as af,aa as ag,$e as ah,ra as ai,na as aj,_e as ak,Ne as al,Sn as am,he as an,Ln as ao,hn as ap,wt as aq,F as ar,An as as,Y as at,G as au,pe as av,vn as aw,k as ax,Le as ay,Ht as az,Qe as b,Ct as b0,Re as b1,Pn as b2,Ie as b3,St as b4,ye as b5,Zt as b6,_n as b7,nn as c,un as d,ln as e,rn as f,ia as g,ot as h,Qn as i,jn as j,U as k,ea as l,yt as m,zn as n,Kn as o,Wn as p,Ve as q,en as r,Vt as s,D as t,mn as u,cn as v,Je as w,oa as x,ta as y,wn as z};
