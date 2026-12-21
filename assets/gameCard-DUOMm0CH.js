const M=/^[ \t]{0,3}<{5,9}[ \t]*SEARCH[ \t]*$/,X=/^[ \t]{0,3}={5,9}[ \t]*$/,B=/^[ \t]{0,3}>{5,9}[ \t]*REPLACE[ \t]*$/,K=/^```[ \t]*(edits?|search[-_ ]?replace)[ \t]*$/i;function U(e){const t=String(e||"").replace(/\r\n?/g,`
`).split(`
`),r=[];let o="out",a=[],s=[],n=-1,c=!1,l=!1,d=0;for(let u=0;u<t.length;u++){const m=t[u];if(o==="out"){M.test(m)?(n<0&&(n=u),o="search",a=[],s=[]):n<0&&K.test(m.trim())?(n=u,d++):n>=0&&/^[ \t]{0,3}```/.test(m)?d++:n>=0&&m.trim()&&(l=!0);continue}if(o==="search"){X.test(m)?o="replace":M.test(m)?(c=!0,a=[]):a.push(m);continue}B.test(m)?(r.push({search:a.join(`
`),replace:s.join(`
`)}),o="out"):M.test(m)?(c=!0,o="search",a=[],s=[]):s.push(m)}o!=="out"&&(c=!0);const h=n>=0,i=h?t.slice(0,n).join(`
`):String(e||"");return h&&!c&&(z(i)+d)%2===1&&(c=!0),{found:h,edits:r,unfinished:c,loose:l,head:i}}const z=e=>(e.match(/^[ \t]{0,3}```/gm)||[]).length;class _ extends Error{failures;unfinished;constructor(t,r={}){super(t),this.name="GameEditsError",this.failures=r.failures??[],this.unfinished=r.unfinished===!0}}function W(e,t){if(!e.found)return null;throw e.unfinished?new _("修改沒有寫完（回答可能太長被切斷了）：最後一組少了 ======= 或 >>>>>>> REPLACE，或 ```edits 區塊沒有收尾",{unfinished:!0}):new _("這張卡還沒有程式，不能只回修改：請回整個程式（```javascript）")}const Y=["number","text","toggle","color","choice","model","music","sound","image","dialogue"],q=[{id:"is",label:"等於"},{id:"not",label:"不等於"},{id:">=",label:"大於或等於"},{id:">",label:"大於"},{id:"<=",label:"小於或等於"},{id:"<",label:"小於"},{id:"true",label:"是 true（成立）"},{id:"false",label:"是 false（不成立）"}],Z=20,E=25e4,ge=.8,k=300,L=40,N=60,Q=k+N,S=/^[\w.一-鿿-]{1,60}$/,ee=/^[A-Za-z_][\w]{0,39}$/;function te(){return{v:1,code:"",params:[],values:{},models:[],dialogues:[],reads:[],writes:[],scoreVar:"",online:!1,players:4,prompt:"",pending:[],stories:[]}}const b=e=>!!e&&typeof e=="object"&&!Array.isArray(e),p=(e,t)=>typeof e=="string"?e.slice(0,t):"",v=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,x=e=>Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.length>0&&t.length<=200))].slice(0,N):[],P=e=>Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&S.test(t)))].slice(0,100):[];function V(e,t,r){if(e==="number"){const o=typeof t=="string"&&t.trim()!==""?Number(t):v(t);return o===void 0||!Number.isFinite(o)?void 0:Math.max(r?.min??-1e9,Math.min(r?.max??1e9,o))}return e==="toggle"?typeof t=="boolean"?t:t==="true"?!0:t==="false"?!1:void 0:e==="color"?typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():void 0:e==="choice"?typeof t=="string"&&(!r?.options?.length||r.options.some(o=>o.value===t))?t:void 0:typeof t!="string"?typeof t=="number"?String(t):void 0:e==="music"||e==="sound"||e==="image"?t===""||/^(https:\/\/|\/)[^\s"'<>]{1,1500}$/.test(t)?t:void 0:t.slice(0,e==="text"?2e3:200)}function ae(e){if(!b(e))return null;const t=p(e.key,40).trim();if(!ee.test(t))return null;const r=Y.includes(e.kind)?e.kind:"text",o=Array.isArray(e.options)?e.options.filter(b).map(l=>({value:p(l.value,80),label:p(l.label,60)||p(l.value,60)})).filter(l=>l.value).slice(0,30):void 0,a={key:t,label:p(e.label,40).trim()||t,kind:r,value:""},s=p(e.labelEn,60).trim();s&&(a.labelEn=s);const n=p(e.hint,160).trim();if(n&&(a.hint=n),r==="number"){const l=v(e.min),d=v(e.max),h=v(e.step);l!==void 0&&(a.min=l),d!==void 0&&(a.max=d),h!==void 0&&h>0&&(a.step=h)}r==="choice"&&o?.length&&(a.options=o),r==="text"&&e.multiline===!0&&(a.multiline=!0);const c=r==="number"?a.min??0:r==="toggle"?!1:r==="color"?"#ffffff":r==="choice"?a.options?.[0]?.value??"":"";return a.value=V(r,e.value,a)??c,a}function ye(e){let t=e;if(typeof e=="string")try{t=e.trim()?JSON.parse(e):{}}catch{t={}}return C(t)}function T(e){const t=new Set,r=[],o=[];for(const[a,s]of(Array.isArray(e)?e:[]).entries()){const n=ae(s);if(!n){const c=b(s)&&typeof s.key=="string"?s.key.slice(0,40):"";o.push(`第 ${a+1} 個參數${c?`的 key「${c}」`:""}不能用：要是物件，key 用英文字母或底線開頭、只有英數與底線（最多 40 字）`);continue}t.has(n.key)||(t.add(n.key),r.push(n))}return{params:r,problems:o}}function re(e){return e<=k?null:`參數有 ${e} 個，一張卡最多 ${k} 個：把同類的東西合成更少的參數（例如一位客人的台詞放進同一個多行的 text 參數，一行一句），程式不再用的參數拿掉`}function ne(e,t,r=[]){const o=new Set(r),a=new Map(t.map(l=>[l.key,l])),s=e.filter(l=>!o.has(l.key)).map(l=>a.get(l.key)??l),n=new Set(s.map(l=>l.key));let c=null;for(const[l,d]of t.entries()){if(!n.has(d.key)){let h=c===null?-1:s.findIndex(i=>i.key===c);if(h>=0)h+=1;else{const i=t.slice(l+1).find(u=>n.has(u.key));h=i?s.findIndex(u=>u.key===i.key):s.length}s.splice(h,0,d),n.add(d.key)}c=d.key}return s}const R=400;function se(e,t){if(!e.length)return"";const r={};let o=!1;for(const s of e){if(!Object.prototype.hasOwnProperty.call(t,s.key))continue;const n=t[s.key];typeof n=="string"&&n.length>R?(r[s.key]=`${n.slice(0,R)}…（共 ${n.length} 字，沒有全部列出）`,o=!0):r[s.key]=n}const a=Object.keys(r);return[`目前的參數（${e.length} 個，就是作者在卡片設定區看到的欄位；最多 ${k} 個）：`,"```json",`[
${e.map(s=>JSON.stringify(s)).join(`,
`)}
]`,"```",a.length?`作者填的值（沒列的參數用預設值）${o?"；標了「沒有全部列出」的只列了開頭，這些參數不要合併或換 key":""}：
\`\`\`json
{
${a.map(s=>`${JSON.stringify(s)}: ${JSON.stringify(r[s])}`).join(`,
`)}
}
\`\`\``:"作者還沒改過任何參數的值。"].join(`
`)}function C(e){const t=te();if(!b(e))return t;if(t.code=p(e.code,E),t.params=T(e.params).params.slice(0,k),b(e.values))for(const a of t.params){if(!Object.prototype.hasOwnProperty.call(e.values,a.key))continue;const s=V(a.kind,e.values[a.key],a);s!==void 0&&(t.values[a.key]=s)}t.models=x(e.models),t.dialogues=x(e.dialogues),t.reads=P(e.reads),t.writes=P(e.writes),t.scoreVar=typeof e.scoreVar=="string"&&S.test(e.scoreVar)?e.scoreVar:"",e.scoreAdd===!0&&t.scoreVar&&(t.scoreAdd=!0),t.online=e.online===!0,t.players=Math.round(Math.max(2,Math.min(16,v(e.players)??4))),t.prompt=p(e.prompt,4e3),(e.source==="ai"||e.source==="agent"||e.source==="hand"||e.source==="sample")&&(t.source=e.source);const r=new Set(t.params.filter(a=>a.kind==="model").map(a=>a.key));t.pending=(Array.isArray(e.pending)?e.pending:[]).filter(b).map(a=>({key:p(a.key,40),card:p(a.card,200)})).filter(a=>r.has(a.key)&&a.card).slice(0,L*2);const o=q.map(a=>a.id);return t.stories=(Array.isArray(e.stories)?e.stories:[]).filter(b).map((a,s)=>({id:p(a.id,40)||`s${s+1}`,variable:typeof a.variable=="string"&&S.test(a.variable)?a.variable:"",test:o.includes(a.test)?a.test:"is",value:typeof a.value=="number"||typeof a.value=="boolean"?String(a.value):p(a.value,200),card:p(a.card,200),mode:a.mode==="goto"?"goto":"overlay",once:a.once!==!1})).slice(0,Z),t}function oe(e,t,r=L){const o=new Set(t.filter(n=>n.kind==="model").map(n=>n.key)),a=new Set,s=[];for(const n of Array.isArray(e)?e:[]){if(!b(n))continue;const c=p(n.key,40).trim(),l=p(n.prompt,400).trim();!o.has(c)||l.length<8||a.has(c)||(a.add(c),s.push({key:c,name:p(n.name,20).trim()||c,prompt:l,height:Math.max(.1,Math.min(30,v(n.height)??1.2))}))}return s.slice(0,Math.max(0,Math.min(L,r)))}function ie(e){return`作者勾了「多人連線」：這要是一個可以組隊一起玩的多人遊戲，一個房間最多 ${Math.round(Math.max(2,Math.min(16,Number(e)||4)))} 人（同一部作品的玩家會進同一間；玩家也能用 Larch 的「房間代碼」只跟朋友一間）。
做法：
- 開場先 await larch.online.join()，用 larch.online.players 列出房間裡的人（名字、顏色），on('join')／on('leave') 隨時更新；玩家中途進來或離開都不能讓遊戲壞掉。
- 房主（larch.online.isHost）負責整局的狀態：生敵人、計分、回合與勝負、操作電腦玩家，定時（一秒 5～10 次）用 larch.online.send 把狀態送給大家；其他人只送自己的操作或位置。每則訊息都帶一個 t（種類），收到時照 t 處理。
- 人數不夠開打時，房主用電腦玩家（Bot）補滿；有人離開，他的角色改由電腦接手，遊戲不中斷。
- on('host', (host, isMe) => …)：原本的房主離開時新房主接手，isMe 為 true 就從最近一次收到的狀態繼續跑。
- 每個玩家在畫面上要分得出來（用 larch.online.players 的顏色、頭上的名字）；分隊的遊戲照 players 的順序平均分隊。
- larch.online.available 是 false（作者在卡片裡試玩，或沒有連線）時，同一套程式單人＋電腦玩家也要能玩完。
- 遊戲有自己的大廳或「單人模式」時：離開多人房間回大廳、或選了單人就呼叫 larch.online.leave()（正上方那一排會收起來），要再多人時再 await larch.online.join()。
- 畫面正上方中間留給 Larch 的「線上幾人＋房間代碼」，不要在那裡放自己的介面（larch.ui 放在 top、top-left、top-right 的會自動讓開）；不要自己做房間代碼或大廳的連線功能。`}const be=e=>JSON.stringify(C(e));function le(e){const t={};for(const r of e.params)t[r.key]=Object.prototype.hasOwnProperty.call(e.values,r.key)?e.values[r.key]:r.value;return t}function w(e){return e.replace(/\/\*[\s\S]*?\*\//g," ").replace(/(^|[^:\\])\/\/[^\n]*/g,"$1")}function ce(e){const t=le(e),r=new Set(e.models),o=new Set(e.dialogues),a=new Set,s=new Set,n=new Set;for(const i of e.params){const u=t[i.key];typeof u!="string"||!u||(i.kind==="model"&&r.add(u),i.kind==="dialogue"&&o.add(u),(i.kind==="music"||i.kind==="sound"||i.kind==="image")&&a.add(u),i.kind==="image"&&s.add(u))}const c=w(e.code);for(const i of c.matchAll(/\blarch\.model\(\s*(['"])([^'"\n]{1,200})\1/g))r.add(i[2]);for(const i of c.matchAll(/\blarch\.dialogue\(\s*(['"])([^'"\n]{1,200})\1/g))o.add(i[2]);for(const i of c.matchAll(/\blarch\.goto\(\s*(['"])([^'"\n]{1,200})\1/g))n.add(i[2]);const l=new Set(e.reads),d=new Set(e.writes);for(const i of e.stories)i.variable&&l.add(i.variable),i.card&&(i.mode==="goto"?n:o).add(i.card);for(const i of c.matchAll(/\bvar\(\s*(['"])([\w.一-鿿-]{1,60})\1/g))l.add(i[2]);for(const i of c.matchAll(/\bsetVar\(\s*(['"])([\w.一-鿿-]{1,60})\1/g))d.add(i[2]);if(/\b(?:var|setVar)\(\s*(?![\s'")]|--)/.test(c)){const i=e.params.filter(m=>(m.kind==="text"||m.kind==="choice")&&S.test(String(t[m.key]??"").trim())),u=m=>/var/i.test(m.key)||/變數|variable/i.test(m.label);for(const m of[...i.filter(u),...i.filter(y=>!u(y))]){const y=String(t[m.key]).trim();l.add(y),d.add(y)}}e.scoreVar&&d.add(e.scoreVar),e.scoreVar&&e.scoreAdd&&l.add(e.scoreVar);for(const i of o)n.add(i);const h=i=>[...i].slice(0,Q);return{models:h(r),dialogues:h(o),media:h(a),images:h(s),cards:h(n),reads:h(l),writes:h(d)}}function ke(e){const t=ce(e),r=w(e.code).split(`
`).map(s=>s.trim()),o=[];let a=-1;return r.forEach((s,n)=>{o.length>=6||n<=a||!/\b(?:setVar|complete)\s*\(/.test(s)||(o.push(r.slice(Math.max(a+1,n-2),n+1).filter(Boolean).join(" ").slice(-260)),a=n)}),{reads:t.reads.slice(0,20),writes:t.writes.slice(0,20),...e.scoreVar?{scoreInto:e.scoreVar,scoreAdds:!!e.scoreAdd}:{},lines:o}}function ue(e,t={}){if(!e.trim())return"程式是空的";if(e.length>E)return`程式太長了：${e.length.toLocaleString()} 字，最多 ${E.toLocaleString()} 字`;const r=w(e);return/\b(fetch|XMLHttpRequest|WebSocket|EventSource|importScripts)\s*\(/.test(r)||/\bnew\s+(WebSocket|XMLHttpRequest|EventSource|Worker)\b/.test(r)?"不能自己連網路：模型用 larch.model()、聲音用 larch.sound()／larch.music()、多人用 larch.online":/^\s*(import|export)\s/m.test(r)||/\bimport\s*\(/.test(r)?"不能 import：three.js 已經是 THREE，Larch 的功能在 larch 裡":/\b(window\.open|top\.location|parent\.location|localStorage|sessionStorage|indexedDB|document\.cookie)\b/.test(r)?"不能開新視窗、改網址或用瀏覽器儲存；玩家的進度用 larch.storage（跟著故事的存檔走，fb-97b541f1），劇情要看的值用 larch.setVar()":t.syntax===!1?null:H(e)}function ve(e){return/\blarch\s*(?:\?\.|\.)\s*online\b/.test(e)||/\blarch\s*(?:\?\.)?\s*\[\s*['"`]online['"`]\s*\]/.test(e)||/\{[^{}]*\bonline\b[^{}]*\}\s*=\s*larch\b/.test(e)||/\bonline\s*(?:\?\.|\.)\s*join\s*\(/.test(e)||/\.\s*online\s*(?:\?\.|\.)\s*(?:send|on|available)\b/.test(e)}const he=Object.getPrototypeOf(async function(){}).constructor;function D(e){try{return new he("larch","THREE",`"use strict";
${e}
`),null}catch(t){return t instanceof SyntaxError?t.message:null}}function H(e){const t=D(e);if(!t)return null;if(/end of input/i.test(t))return`程式沒寫完（${t}）：最後少了 }、) 或 ]，或是引號、註解沒有收尾`;const r=e.split(`
`);let o=1,a=r.length;for(;o<a;){const n=o+a>>1;D(r.slice(0,n).join(`
`))===t?a=n:o=n+1}const s=(r[o-1]??"").trim().slice(0,80);return`第 ${o} 行有語法錯誤（${t}）${s?`：${s}`:""}。常見原因是這一行或上面幾行多了或少了 }、)、]，或引號沒有成對`}function Ae(e){const t=String(e||"").replace(/\r\n?/g,`
`),r=[...t.matchAll(/```[^\n`]*\n([\s\S]*?)```/g)].map(a=>a[1]);if(!r.length)return t.trim();const o=a=>(a.match(/\blarch\./g)||[]).length;return r.sort((a,s)=>o(s)-o(a))[0].trim()}const me=`[
  { "key": "speed", "label": "移動速度", "kind": "number", "value": 6, "min": 1, "max": 20, "step": 0.5 },
  { "key": "ship", "label": "玩家飛船", "kind": "model", "value": "" },
  { "key": "bgm", "label": "配樂", "kind": "music", "value": "" },
  { "key": "intro", "label": "開場對話", "kind": "dialogue", "value": "" },
  { "key": "guest1Lines", "label": "客人 1 的台詞（一行一句）", "kind": "text", "multiline": true, "value": "我要草莓口味！\\n謝謝老闆～" },
  { "key": "mode", "label": "難度", "kind": "choice", "value": "normal", "options": [{ "value": "easy", "label": "簡單" }, { "value": "normal", "label": "普通" }] }
]`,de=`// Larch 3D 小遊戲：程式是一個函式的內容，收到兩個參數 larch 與 THREE（完整的 three.js r1xx 命名空間）。
// 程式跑在沙盒 iframe 裡：可以用 document 自己畫 DOM 介面（加進 larch.ui.root），但不能連網路、不能 import。
// 一律用 larch.onUpdate 做每一格的更新；不要自己 requestAnimationFrame，也不要自己 new THREE.WebGLRenderer。

// ── 畫面 ─────────────────────────────────────────
larch.scene / larch.camera（PerspectiveCamera）/ larch.renderer —— Larch 已經建好、已經在算圖，直接把東西加進 larch.scene。
larch.setLook({ hour: 0-24, look: 'storybook'|'anime'|'vivid'|'film'|'natural'|'realistic'|'golden'|'pastel'|'dreamy'|'moody'|'mono'|'miniature', fog: 0-1, bloom: 0-2, exposure: 0.5-2, clouds: 0-1 })  // 光線與調色
larch.setLook({ sunDir: [x, y, z] })  // 光從哪個方向照過來（朝向太陽，y 是上），跟 hour 無關：[-1, 2, 1] 是左上前方、[1, 1.5, 0] 是右上方，影子落在相反那一邊；背景圖的窗戶在哪邊就讓光從那邊來。sunDir: null 回到跟著 hour 走
larch.sky('#0b1026' | 'space' | 'day' | 'sunset' | 'night')  // 天空：顏色或預設（space 是星空）
// 想要更多光：自己 new THREE.PointLight／SpotLight 加進 larch.scene（Larch 的太陽與環境光已經有了）
larch.onUpdate((dt, t) => { ... })  // 每一格；dt 是秒（最多 0.1），t 是開始後的秒數；回傳一個函式可以取消
larch.time  // 開始後的秒數
larch.followCamera(object, { distance: 8, height: 4, lag: 0.12 })  // 鏡頭跟著一個物件（傳 null 取消）
larch.orbitCamera({ target: [0,0,0], distance: 10, minDistance, maxDistance, pitch: 0.6, yaw: 0, minPitch: 0.12, maxPitch: 1.45, drag: true })  // 玩家可以拖曳旋轉、滾輪縮放的鏡頭（棋盤、做陶瓷這類）

// ── 模型 ─────────────────────────────────────────
const ship = await larch.model(larch.params.ship || 'hero:pulut', { height: 1.2 })  // 模型卡 id 或內建模型 id → THREE.Object3D（等比縮到這個高度、腳底在 y=0、置中）
larch.models  // 這張卡可以用的模型清單 [{ id, name }]（模型卡、內建主角）
larch.animate(object, 'idle'|'walk'|'run'|'jump'|'attack'|'dance' 或模型自己的動作名稱)  // 有骨架的模型播動作：同名的、或模型卡「動作」設成走路／攻擊…的那個（沒有的話回傳 false）；有動作的模型載進來就會自己播站著的動作
larch.animate(object, 'hop'|'float'|'spin'|'waddle'|'breathe'|'jelly'|'dance'|'none', { speed: 1, phase })  // 任何 larch.model 載的模型都能用的程序動作；沒給 phase 時每個隨機錯開
larch.clone(object)  // 複製一個已經載好的模型（敵人、子彈、棋子很多個時用，快很多）；有骨架的複本各自播動作，larch.animate 一樣能用
larch.tint(object, '#3a3550')  // 只換這一個的顏色（乘上去：淺色模型＋深色＝深色版本，例如黑棋）

// ── 特效與聲音 ────────────────────────────────────
larch.effect('fire'|'smoke'|'coins'|'ink'|'magic-burst'|'heal'|'sparks'|'slash'|'sparkle'|'portal'|'confetti'|'fireflies'|'frost'|'splash'|'goo'|'petals'|'leaves'|'hearts'|'level-up'|'dust'|'eat'|'fire-breath'|'rain'|'bubbles'|'embers'|'snow' 或這個專案粒子特效卡裡的特效（名字 '奧術飛彈' 或 larch.effects 的 id）, position /* THREE.Vector3 或 [x,y,z] */, { scale: 1, loop: false, follow: 物件 })  // 預設播一輪；loop: true 一直播；回傳 { stop() }；找不到回傳 null
larch.effects  // 可以用的特效清單 [{ id, name }]：這個專案粒子特效卡的特效在前（作者調過顏色、聲音的，優先用這些），內建的在後
larch.sound('pop'|'gulp'|'splash'|'jump'|'land'|'morph'|'chime'|'coin'|'coins'|'click'|'whoosh'|'swoosh'|'break'|'fire'|'flame'|'firejet'|'crackle'|'error'|'talk'|'levelup'|'boing'|'hit'|'impact'|'hurt'|'slash'|'bow'|'pound'|'thunder'|'lightning'|'zap'|'explosion'|'blast'|'roar'|'chomp'|'yum'|'flap'|'pickup'|'drop'|'chest'|'sparkle'|'magic'|'magicburst'|'heal'|'hum'|'ice'|'wind'|'rain'|'poison'|'goo'|'puff'|'bubbles'|'confetti'|'heart'|'thwip'|'shutter'|'breath'|'sputter' 或媒體庫音效網址, volume 0-1)
larch.music(larch.params.bgm, { volume: 0.6, loop: true })  // 背景音樂（網址；空白就不放）；larch.stopMusic(淡出秒數)
larch.shake(0.4, 秒)  // 畫面震動

// ── 對話與立繪（Larch 的對話框）────────────────────
await larch.say('台詞')  或  await larch.say({ speaker: '名字', text: '台詞', image: '立繪網址', place: { x: 27, y: 0, scale: 0.86, flipX: false } })  // place：立繪站的位置（x 是畫面寬的 %，0 左 100 右）
await larch.dialogue(larch.params.intro)  // 播一整張對話卡（說話的人、立繪、配音都照那張卡）；空白就直接跳過
larch.goto(larch.params.next)  // 離開遊戲，故事從白板上那張卡接下去（對話卡 id）
// 劇情觸發不用寫程式：作者在卡片設定「某個變數成立時播哪張對話卡」，程式只要 larch.setVar 改變數就會觸發（播的時候遊戲暫停）
const i = await larch.choose('要再玩一次嗎？', ['好', '不要'])  // 回傳選了第幾個

// ── 介面（Larch 的圓角卡片風格；也可以自己在 larch.ui.root 裡畫）─────────
larch.ui.text('score', '分數 0', { at: 'top-left'|'top'|'top-right'|'left'|'center'|'right'|'bottom-left'|'bottom'|'bottom-right', size: 'small'|'medium'|'big' })  // 同一個 id 再呼叫就是更新
larch.ui.bar('hp', 0.75, { at: 'top', label: '生命', color: '#ff6b6b' })
larch.ui.button('發射', () => {...}, { at: 'bottom-right', color: 'green'|'blue'|'red'|'yellow'|'purple'|'orange'|'white', id: 'fire' })  // 回傳按鈕元素
larch.ui.toast('拿到 +10')  // 一下就消失的提示
await larch.ui.banner('第 1 關', '小心隕石！')  // 置中的大標題，一會兒就消失
larch.ui.remove('score') / larch.ui.clear()
larch.ui.theme('tech')  // 介面換成科幻風（深色面板、青色細邊）；預設 'cute' 是 Larch 的圓角卡片
larch.ui.root  // 介面的 HTMLElement（自己加 DOM 時加在這裡，pointer-events 預設 none，自己的按鈕要設 auto）

// ── 輸入（鍵盤、滑鼠、觸控都會進來）──────────────────
larch.input.down('ArrowLeft'|'KeyA'|'Space'|...)  // 現在是否按著（KeyboardEvent.code）
larch.input.pressed('Space')  // 這一格剛按下
larch.input.axis  // { x, y }：方向鍵／WASD／手機搖桿合起來，-1..1（y 往上是正）
larch.input.useStick(true)  // 手機上顯示虛擬搖桿（電腦上不顯示）
larch.input.pointer  // { x, y（-1..1，畫面座標，往上是正）, down, heldFor（按住幾秒，用來分辨點一下和按住）, clientX, clientY }
larch.input.onTap((p) => {...})  // 點一下或按一下滑鼠（p 同 pointer，另有 hit：點到的物件，見 pick）
larch.input.onDrag((p, delta) => {...})  // 按住拖曳中（delta 是這一格移動的 {x, y}）
larch.input.onKey((code, isDown) => {...})  // 鍵盤按下／放開
larch.pick(x, y, objects?)  // 從鏡頭往畫面上 (x, y) 打一條射線：回傳 { object（打到的 mesh）, root（它在 scene 底下最外層的物件）, point, distance } 或 null（objects 預設是整個 scene）
larch.screenToGround(x, y, groundY = 0)  // 畫面座標打到 y=groundY 平面上的點（THREE.Vector3）或 null

// ── 劇情與結束 ───────────────────────────────────
larch.params  // 參數現在的值（作者在卡片設定區改的），例如 larch.params.speed；多行的 text 參數一行一項：larch.params.guest1Lines.split('\\n').map((s) => s.trim()).filter(Boolean)
larch.var('名字') / larch.setVar('名字', 值)  // 讀寫劇情變數（只能是數字、文字、true/false）
// 別的卡也在用的數字（錢、體力）放劇情變數：開始時先讀 larch.var('coins') 接著算，賺到、花掉再 larch.setVar 寫回去，不要寫回 0
larch.complete({ score: 120, result: 'win'|'lose'|'文字' })  // 遊戲結束：分數會存進作者指定的變數（換成這次的分數，或加到原本的數字上，作者在卡片選），故事接著往下走
larch.paused  // 劇情觸發的對話正在播（這時 onUpdate 不會被叫）
await larch.savePhoto('我的作品')  // 把現在的畫面存成 PNG（玩家下載）
await larch.share({ text: '我做了一個花瓶！', name: '我的作品' })  // 把現在的畫面分享到作品的留言區（玩家確認後才發出；作品還沒公開時改成存圖）
larch.locale / larch.zh（是不是中文）/ larch.phone（是不是手機）/ larch.testPlay（是不是作者在試玩）

// ── 存檔（玩家的進度跟著故事的存檔欄位、自動存檔與「繼續遊戲」一起存讀；不能用 localStorage）─────────
const save = larch.storage.getJSON('save', { level: 1, coins: 0 })  // 沒存過就回傳預設值（每張小遊戲卡各一份，新遊戲從空的開始）
larch.storage.setJSON('save', save)  // 寫入後幾秒內自動存檔；也有 larch.storage.get / set（字串）、remove、clear、keys、all
// 上限：每張卡約 10 萬字（名字加內容，所有小遊戲卡合計約 30 萬字），名字最多 200 字；超過時 set 丟出錯誤。作者在卡片裡試玩時只存在這次打開
// 讀檔或「繼續遊戲」後程式從頭跑一次，larch.storage 已經是存檔那時的內容：一開始就讀，由遊戲決定回自己的大廳還是接著那一關（玩到一半的狀態要接著玩，就在關卡開始、過關時存進去）
larch.saves.save() / larch.saves.load()  // 打開故事自己的「存檔」／「讀取存檔」畫面（遊戲自己的存檔、讀取進度按鈕用這個）；播放器沒開那個按鈕時回傳 false
larch.saves.canSave / larch.saves.canLoad  // 播放器有沒有開那個按鈕（沒有就別畫自己的存檔／讀取按鈕）

// ── 多人連線（作者在卡片打開「多人連線」才有；玩家可以用房間代碼跟朋友組隊）─────────────
larch.online.available  // 這張卡有沒有開多人（作者在卡片裡試玩時是 false：遊戲要能單人玩，人不夠用電腦補）。匯出的單機網頁、EXE、APK 也連得上 Larch 的房間，跟分享連結的玩家同一批；作品要先發布（分享連結或商城），沒發布時 join() 一樣 10 秒內先單人
const me = await larch.online.join()  // 進房間；回傳 { id, name, color }。join 之後畫面正上方中間是 Larch 畫的「線上幾人＋房間代碼」，那裡不要放東西；連不上或這裡不能多人時 10 秒內先讓你單人玩（players 只有自己），之後有人來 join 照常發
larch.online.players  // [{ id, name, color }]（含自己），每個人看到的順序都一樣
larch.online.self  // 自己 { id, name, color }
larch.online.host  // 房主 { id, name, color }（還沒進房是 null）
larch.online.isHost  // 是不是房主：大家公認的同一位（由他決定遊戲狀態、發牌、生敵人、操作電腦玩家）；沒有連線時是 true
larch.online.send({ ... })  // 傳給房間裡其他人（JSON，最多 1500 字，一秒最多 20 次）
larch.online.on('message', (data, from) => {...}) / on('join', (player) => {...}) / on('leave', (player) => {...})
larch.online.on('host', (host, isMe) => {...})  // 房主換人（原本的房主離開、或換到朋友的房間）：isMe 是 true 就由你接手，從最新的狀態繼續
larch.online.leave()  // 離開房間：回遊戲自己的大廳、或改玩單人時呼叫。正上方的「線上幾人＋房間代碼」收起來，別人那邊收到你 leave；players 變空、status 是 'off'。要再多人時再 await larch.online.join()（房間代碼還記著）
// 組隊：玩家按「房間代碼」建立代碼傳給朋友、或輸入朋友的代碼，就只跟彼此進同一間（換房間時舊房間的人 leave、新房間的人 join）

// ── 小工具 ────────────────────────────────────────
larch.random(min, max) / larch.randomInt(min, max) / larch.pickOne(list) / larch.clamp(v, a, b) / larch.lerp(a, b, t)
await larch.tween(object.position, { y: 2 }, 0.5, 'outBack'|'linear'|'inOut'|'out'|'in')  // 補間任何物件的數字屬性
await larch.wait(秒)

// 參數：在程式外面另外宣告（JSON 陣列），作者就能在卡片設定區調。kind 可用 number text toggle color choice model music sound image dialogue。
// text 加 "multiline": true 是多行的輸入框：一份清單（一位客人的好幾句台詞、商品名稱）放同一個參數，一行一項。
// image 參數拿到的網址可以直接給 new THREE.TextureLoader().load(網址) 當貼圖、畫進 canvas 取顏色，或放進 <img>（開始前就先載好了）。
// 例：${me.replace(/\n\s*/g," ")}`,fe=["用 larch 和 THREE 兩個參數就好，不要 import、不要連網路、不要自己建 renderer 或 requestAnimationFrame。","遊戲要能用鍵盤，也要能用手機觸控玩（點畫面、拖曳，或 larch.input.useStick(true) 加虛擬搖桿與 larch.ui.button）。","一開始先用 larch.ui.banner 或 larch.say 講一句怎麼玩；遊戲結束時呼叫 larch.complete({ score })。","要記住玩家的進度（關卡、金幣、解鎖、最高分）用 larch.storage（跟著故事的存檔走），不要用 localStorage；遊戲自己的「存檔」「讀取進度」按鈕呼叫 larch.saves.save()／larch.saves.load()（打開故事的存檔畫面），larch.saves.canSave／canLoad 是 false 時不畫那顆按鈕。",`可以讓作者調的東西（速度、數量、顏色、模型、配樂、對話）都宣告成參數（最多 ${k} 個），程式讀 larch.params。模型參數空白時用 THREE 自己做一個好看的替代形狀。`,`同一類的東西很多個（客人、關卡、敵人、商品）時，每一個用的參數越少越好：例如一位客人＝一個 model 參數＋一個 "multiline": true 的 text 參數（一行一句台詞，程式用 split('\\n') 拆開、略過空行），不要一句台詞一個參數。程式照宣告了幾個來跑（例如 guest1、guest2… 讀到沒有為止），之後再加人只要多宣告參數；原本一句一個參數的遊戲照樣能玩，不必改。`,"畫面要好看：柔和的光、圓潤的形狀、飽和但不刺眼的顏色；物件多的時候用 InstancedMesh 或 larch.clone。","程式要好讀，加上簡短的中文註解；不要為了省字數把程式壓縮、擠成一行或把名稱縮短（作者和之後的修改都會看不懂、改不動，fb-03c8558d）。"],pe=`只回傳兩段，不要其他說明：
第一段 \`\`\`json 區塊：{"title": "遊戲名稱（10 字內）", "params": [參數…], "remove": [不再用的參數 key…]}
第二段 \`\`\`javascript 區塊：整個遊戲的程式。
參數：需求裡附了「目前的參數」時，params 只列新增的和要改的（同一個 key 會換掉原本那一個），沒列到的照舊保留，作者填的值也跟著留著；程式不再用的參數把 key 列進 remove（整個換成另一個遊戲時，舊的全部列進去）。原本的參數不要換 key（作者填的值跟著 key）；要把幾個合成一個（例如五句台詞合成一個多行的 text），把作者填的值搬進新參數的 value，舊的 key 列進 remove。沒有「目前的參數」時 params 列出全部。原本的加上新的、扣掉 remove 的，最多 ${k} 個，超過會被退回重寫。`,G="（上次只改好一部分，這次接著把還沒做的做完）";function Ee(e){const t=e.trim();return t.includes(G)?t:`${t}

${G}`}const Se=1440*6e4,$e="找不到這次寫遊戲的工作：可能是伺服器更新時沒接上，或已經做完超過一天了（沒寫完的松果幣會自動退回）。按「再寫一次」會用同樣的描述重寫";function je(e){return`這次要改的比較多，先改好了 ${e} 處（還沒做完）。再按一次「請 AI 修改」，AI 會接著把剩下的做完`}function Me(e,t=0,r=[],o){const a=String(e||"").replace(/\r\n?/g,`
`).trim(),s=U(a),n=W(s),c=f=>[...f.matchAll(/```([^\n`]*)\n([\s\S]*?)```/g)].map(g=>({lang:g[1].trim().toLowerCase(),body:g[2]})),l=n!==null?c(s.head):[],d=l.length?l:c(a);let h="",i=[],u=n??"",m=[],y=[];const $=d.find(f=>f.lang==="json")??d.find(f=>/^\s*\{[\s\S]*"params"/.test(f.body));if($)try{const f=JSON.parse($.body);h=p(f.title,40).trim(),i=f.params,m=f.generate,y=f.remove,n===null&&typeof f.code=="string"&&(u=f.code)}catch{}if(!u&&n===null){const f=d.filter(A=>A!==$),g=A=>(A.match(/\blarch\./g)||[]).length;u=f.sort((A,J)=>g(J.body)-g(A.body))[0]?.body??""}if(!u&&!d.length&&n===null){const f=a.match(/\{[\s\S]*\}/)?.[0];if(f)try{const g=JSON.parse(f);typeof g.code=="string"&&(u=g.code,h=p(g.title,40).trim(),i=g.params,y=g.remove)}catch{}u||(u=a)}if(u=u.trim(),!/\blarch\./.test(u))throw new Error("AI 沒有回傳可以用的程式");const O=T(i),I=Array.isArray(y)?y.filter(f=>typeof f=="string").map(f=>f.trim()):[],j=ne(r,O.params,I),F=[re(j.length),...O.problems.slice(0,3)].filter(Boolean).join("；")||null;return{title:h,code:u,params:j,generate:t>0?oe(m,j,t):[],paramsProblem:F}}function Le(e){return[ue(e.code),e.paramsProblem].filter(Boolean).join("；")||null}function we(e){const t=a=>a.length?a.map(s=>`- \`${s.id}\`：${s.name}`).join(`
`):"（還沒有）",r=e.doc.code.trim(),o=r?H(r):null;return`---
name: larch-3d-mini-game
description: 替 Larch（larch.ink）寫一張「3D 小遊戲」卡：任何類型的 3D 小遊戲，完整的 three.js 加上 Larch 的模型、配樂、對話框、立繪與多人連線。
---

# Larch 3D 小遊戲 Skill

你要替 Larch 的「3D 小遊戲」卡片寫一整個 3D 小遊戲。程式在 Larch 的沙盒 iframe 裡執行，收到 \`larch\` 和 \`THREE\` 兩個參數。
作者會把你的回答貼回卡片的「貼上程式碼」；如果你有作者的 Larch Agent Key，也可以直接用 \`larch_l3d_minigame\` 工具寫進卡片。

## 規則
${fe.map(a=>`- ${a}`).join(`
`)}
- 程式最多 ${E.toLocaleString()} 個字。

## 可以用的 API
\`\`\`js
${de}
\`\`\`

## 這張卡
- 名稱：${e.title||"（還沒取名）"}
- 這個專案的模型（larch.model 用 id，或宣告成 model 參數讓作者換）：
${t(e.models)}
- 這個專案的對話卡（larch.dialogue 用 id，或宣告成 dialogue 參數）：
${t(e.dialogues)}
- 這個專案粒子特效卡的特效（larch.effect 用名字或 id）：
${t(e.effects||[])}
${e.doc.params.length?`
## 目前的參數
${se(e.doc.params,e.doc.values)}
`:""}
${e.doc.online?`
## 多人連線（這張卡開了）
${ie(e.doc.players)}
`:""}
## 作者想要
${e.wish.trim()||"（作者還沒寫。請先問作者想做什麼遊戲，再寫程式。）"}
${r?`
## 目前的程式（照作者的要求修改，保留能用的部分）
${o?`**目前的程式跑不起來，這次一定要一起修好：${o}**
`:""}\`\`\`javascript
${r}
\`\`\`
`:""}
## 回傳格式
${pe}
`}export{L as G,we as a,Le as b,ve as c,be as d,te as e,ke as f,ce as g,Se as h,ue as i,le as j,E as k,ge as l,je as m,q as n,Z as o,ye as p,Ae as q,Me as r,C as s,$e as t,re as u,Ee as v};
