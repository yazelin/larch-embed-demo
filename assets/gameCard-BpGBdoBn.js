import{g as d}from"./gameLang-DiZQPQo5.js";const $=/^[ \t]{0,3}<{5,9}[ \t]*SEARCH[ \t]*$/,B=/^[ \t]{0,3}={5,9}[ \t]*$/,K=/^[ \t]{0,3}>{5,9}[ \t]*REPLACE[ \t]*$/,q=/^```[ \t]*(edits?|search[-_ ]?replace)[ \t]*$/i;function U(e){const t=String(e||"").replace(/\r\n?/g,`
`).split(`
`),r=[];let i="out",a=[],n=[],s=-1,h=!1,l=!1,p=0;for(let c=0;c<t.length;c++){const o=t[c];if(i==="out"){$.test(o)?(s<0&&(s=c),i="search",a=[],n=[]):s<0&&q.test(o.trim())?(s=c,p++):s>=0&&/^[ \t]{0,3}```/.test(o)?p++:s>=0&&o.trim()&&(l=!0);continue}if(i==="search"){B.test(o)?i="replace":$.test(o)?(h=!0,a=[]):a.push(o);continue}K.test(o)?(r.push({search:a.join(`
`),replace:n.join(`
`)}),i="out"):$.test(o)?(h=!0,i="search",a=[],n=[]):n.push(o)}i!=="out"&&(h=!0);const u=s>=0,g=u?t.slice(0,s).join(`
`):String(e||"");return u&&!h&&(z(g)+p)%2===1&&(h=!0),{found:u,edits:r,unfinished:h,loose:l,head:g}}const z=e=>(e.match(/^[ \t]{0,3}```/gm)||[]).length;class _ extends Error{failures;unfinished;constructor(t,r={}){super(t),this.name="GameEditsError",this.failures=r.failures??[],this.unfinished=r.unfinished===!0}}function W(e,t){if(!e.found)return null;throw e.unfinished?new _("修改沒有寫完（回答可能太長被切斷了）：最後一組少了 ======= 或 >>>>>>> REPLACE，或 ```edits 區塊沒有收尾",{unfinished:!0}):new _("這張卡還沒有程式，不能只回修改：請回整個程式（```javascript）")}const Y=["number","text","toggle","color","choice","model","music","sound","image","dialogue"],Z=[{id:"is",get label(){return d("等於","equals")}},{id:"not",get label(){return d("不等於","is not")}},{id:">=",get label(){return d("大於或等於","Greater than or equal to")}},{id:">",get label(){return d("大於","is greater than")}},{id:"<=",get label(){return d("小於或等於","Less than or equal to")}},{id:"<",get label(){return d("小於","is less than")}},{id:"true",get label(){return d("是 true（成立）","is true (holds)")}},{id:"false",get label(){return d("是 false（不成立）","is false (doesn’t hold)")}}],Q=20,j=25e4,be=.8,E=300,x=40,N=60,ee=E+N,L=/^[\w.一-鿿-]{1,60}$/,te=/^[A-Za-z_][\w]{0,39}$/;function ae(){return{v:1,code:"",params:[],values:{},models:[],dialogues:[],reads:[],writes:[],scoreVar:"",online:!1,players:4,prompt:"",pending:[],stories:[]}}const v=e=>!!e&&typeof e=="object"&&!Array.isArray(e),f=(e,t)=>typeof e=="string"?e.slice(0,t):"",S=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,P=e=>Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.length>0&&t.length<=200))].slice(0,N):[],R=e=>Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&L.test(t)))].slice(0,100):[];function V(e,t,r){if(e==="number"){const i=typeof t=="string"&&t.trim()!==""?Number(t):S(t);return i===void 0||!Number.isFinite(i)?void 0:Math.max(r?.min??-1e9,Math.min(r?.max??1e9,i))}return e==="toggle"?typeof t=="boolean"?t:t==="true"?!0:t==="false"?!1:void 0:e==="color"?typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():void 0:e==="choice"?typeof t=="string"&&(!r?.options?.length||r.options.some(i=>i.value===t))?t:void 0:typeof t!="string"?typeof t=="number"?String(t):void 0:e==="music"||e==="sound"||e==="image"?t===""||/^(https:\/\/|\/)[^\s"'<>]{1,1500}$/.test(t)?t:void 0:t.slice(0,e==="text"?2e3:200)}function re(e){if(!v(e))return null;const t=f(e.key,40).trim();if(!te.test(t))return null;const r=Y.includes(e.kind)?e.kind:"text",i=Array.isArray(e.options)?e.options.filter(v).map(l=>({value:f(l.value,80),label:f(l.label,60)||f(l.value,60)})).filter(l=>l.value).slice(0,30):void 0,a={key:t,label:f(e.label,40).trim()||t,kind:r,value:""},n=f(e.labelEn,60).trim();n&&(a.labelEn=n);const s=f(e.hint,160).trim();if(s&&(a.hint=s),r==="number"){const l=S(e.min),p=S(e.max),u=S(e.step);l!==void 0&&(a.min=l),p!==void 0&&(a.max=p),u!==void 0&&u>0&&(a.step=u)}r==="choice"&&i?.length&&(a.options=i),r==="text"&&e.multiline===!0&&(a.multiline=!0);const h=r==="number"?a.min??0:r==="toggle"?!1:r==="color"?"#ffffff":r==="choice"?a.options?.[0]?.value??"":"";return a.value=V(r,e.value,a)??h,a}function ke(e){let t=e;if(typeof e=="string")try{t=e.trim()?JSON.parse(e):{}}catch{t={}}return C(t)}function I(e){const t=new Set,r=[],i=[];for(const[a,n]of(Array.isArray(e)?e:[]).entries()){const s=re(n);if(!s){const h=v(n)&&typeof n.key=="string"?n.key.slice(0,40):"";i.push(d("第 {0} 個參數{1}不能用：要是物件，key 用英文字母或底線開頭、只有英數與底線（最多 40 字）","Setting {0}{1} can’t be used: it must be an object whose key starts with a letter or underscore and has only letters, digits and underscores (up to 40 characters)",a+1,h?d("的 key「{0}」",', key "{0}",',h):""));continue}t.has(s.key)||(t.add(s.key),r.push(s))}return{params:r,problems:i}}function se(e){return e<=E?null:d("參數有 {0} 個，一張卡最多 {1} 個：把同類的東西合成更少的參數（例如一位客人的台詞放進同一個多行的 text 參數，一行一句），程式不再用的參數拿掉","There are {0} settings, and one card can have at most {1}: merge similar things into fewer settings (for example, put one customer’s lines in a single multiline text setting, one line each) and remove settings the code no longer uses",e,E)}function ne(e,t,r=[]){const i=new Set(r),a=new Map(t.map(l=>[l.key,l])),n=e.filter(l=>!i.has(l.key)).map(l=>a.get(l.key)??l),s=new Set(n.map(l=>l.key));let h=null;for(const[l,p]of t.entries()){if(!s.has(p.key)){let u=h===null?-1:n.findIndex(g=>g.key===h);if(u>=0)u+=1;else{const g=t.slice(l+1).find(c=>s.has(c.key));u=g?n.findIndex(c=>c.key===g.key):n.length}n.splice(u,0,p),s.add(p.key)}h=p.key}return n}const T=400;function oe(e,t){if(!e.length)return"";const r={};let i=!1;for(const n of e){if(!Object.prototype.hasOwnProperty.call(t,n.key))continue;const s=t[n.key];typeof s=="string"&&s.length>T?(r[n.key]=`${s.slice(0,T)}…（共 ${s.length} 字，沒有全部列出）`,i=!0):r[n.key]=s}const a=Object.keys(r);return[`目前的參數（${e.length} 個，就是作者在卡片設定區看到的欄位；最多 ${E} 個）：`,"```json",`[
${e.map(n=>JSON.stringify(n)).join(`,
`)}
]`,"```",a.length?`作者填的值（沒列的參數用預設值）${i?"；標了「沒有全部列出」的只列了開頭，這些參數不要合併或換 key":""}：
\`\`\`json
{
${a.map(n=>`${JSON.stringify(n)}: ${JSON.stringify(r[n])}`).join(`,
`)}
}
\`\`\``:"作者還沒改過任何參數的值。"].join(`
`)}function C(e){const t=ae();if(!v(e))return t;if(t.code=f(e.code,j),t.params=I(e.params).params.slice(0,E),v(e.values))for(const a of t.params){if(!Object.prototype.hasOwnProperty.call(e.values,a.key))continue;const n=V(a.kind,e.values[a.key],a);n!==void 0&&(t.values[a.key]=n)}t.models=P(e.models),t.dialogues=P(e.dialogues),t.reads=R(e.reads),t.writes=R(e.writes),t.scoreVar=typeof e.scoreVar=="string"&&L.test(e.scoreVar)?e.scoreVar:"",e.scoreAdd===!0&&t.scoreVar&&(t.scoreAdd=!0),t.online=e.online===!0,t.players=Math.round(Math.max(2,Math.min(16,S(e.players)??4))),t.prompt=f(e.prompt,4e3),(e.source==="ai"||e.source==="agent"||e.source==="hand"||e.source==="sample")&&(t.source=e.source);const r=new Set(t.params.filter(a=>a.kind==="model").map(a=>a.key));t.pending=(Array.isArray(e.pending)?e.pending:[]).filter(v).map(a=>({key:f(a.key,40),card:f(a.card,200)})).filter(a=>r.has(a.key)&&a.card).slice(0,x*2);const i=Z.map(a=>a.id);return t.stories=(Array.isArray(e.stories)?e.stories:[]).filter(v).map((a,n)=>({id:f(a.id,40)||`s${n+1}`,variable:typeof a.variable=="string"&&L.test(a.variable)?a.variable:"",test:i.includes(a.test)?a.test:"is",value:typeof a.value=="number"||typeof a.value=="boolean"?String(a.value):f(a.value,200),card:f(a.card,200),mode:a.mode==="goto"?"goto":"overlay",once:a.once!==!1})).slice(0,Q),t}function ie(e,t,r=x){const i=new Set(t.filter(s=>s.kind==="model").map(s=>s.key)),a=new Set,n=[];for(const s of Array.isArray(e)?e:[]){if(!v(s))continue;const h=f(s.key,40).trim(),l=f(s.prompt,400).trim();!i.has(h)||l.length<8||a.has(h)||(a.add(h),n.push({key:h,name:f(s.name,20).trim()||h,prompt:l,height:Math.max(.1,Math.min(30,S(s.height)??1.2))}))}return n.slice(0,Math.max(0,Math.min(x,r)))}function le(e){return`作者勾了「多人連線」：這要是一個可以組隊一起玩的多人遊戲，一個房間最多 ${Math.round(Math.max(2,Math.min(16,Number(e)||4)))} 人（同一部作品的玩家會進同一間；玩家也能用 Larch 的「房間代碼」只跟朋友一間）。
做法：
- 開場先 await larch.online.join()，用 larch.online.players 列出房間裡的人（名字、顏色），on('join')／on('leave')／on('rename') 隨時更新（玩家在房間裡隨時會改名：名字一律用 id 去 players 找最新的，不要存起來）；玩家中途進來或離開都不能讓遊戲壞掉。
- 房主（larch.online.isHost）負責整局的狀態：生敵人、計分、回合與勝負、操作電腦玩家，定時（一秒 5～10 次）用 larch.online.send 把狀態送給大家；其他人只送自己的操作或位置。每則訊息都帶一個 t（種類），收到時照 t 處理。
- 人數不夠開打時，房主用電腦玩家（Bot）補滿；有人離開，他的角色改由電腦接手，遊戲不中斷。
- on('host', (host, isMe) => …)：原本的房主離開時新房主接手，isMe 為 true 就從最近一次收到的狀態繼續跑。
- 每個玩家在畫面上要分得出來（用 larch.online.players 的顏色、頭上的名字）；分隊的遊戲照 players 的順序平均分隊。
- larch.online.available 是 false（作者在卡片裡試玩，或沒有連線）時，同一套程式單人＋電腦玩家也要能玩完。
- 遊戲有自己的大廳或「單人模式」時：離開多人房間回大廳、或選了單人就呼叫 larch.online.leave()（正上方那一排會收起來），要再多人時再 await larch.online.join()。
- 畫面正上方中間留給 Larch 的「線上幾人＋房間代碼」，不要在那裡放自己的介面（larch.ui 放在 top、top-left、top-right 的會自動讓開）；不要自己做房間代碼或大廳的連線功能。`}const ve=e=>JSON.stringify(C(e));function ce(e){const t={};for(const r of e.params)t[r.key]=Object.prototype.hasOwnProperty.call(e.values,r.key)?e.values[r.key]:r.value;return t}function O(e){return e.replace(/\/\*[\s\S]*?\*\//g," ").replace(/(^|[^:\\])\/\/[^\n]*/g,"$1")}function he(e){const t=ce(e),r=new Set(e.models),i=new Set(e.dialogues),a=new Set,n=new Set,s=new Set,h=new Set;for(const o of e.params){const y=t[o.key];typeof y!="string"||!y||(o.kind==="model"&&r.add(y),o.kind==="dialogue"&&i.add(y),(o.kind==="music"||o.kind==="sound"||o.kind==="image")&&a.add(y),o.kind==="image"&&n.add(y),o.kind==="sound"&&s.add(y))}const l=O(e.code);for(const o of l.matchAll(/\bsound\(\s*(['"`])((?:https:\/\/|\/)[^\s'"`<>]{1,1500})\1/g))s.add(o[2]);const p=new Set([...l.matchAll(/\bmusic\(\s*(?:[\w$]{1,60}\.){0,6}([\w$]{1,60})/g)].map(o=>o[1]));for(const o of l.matchAll(/(\bmusic\(\s*|([\w$]{1,60})['"]?\s{0,8}[:=]\s{0,8})?(['"`])((?:https:\/\/|\/packs\/)[^\s'"`<>]{1,1500}?\.(?:mp3|m4a|aac|ogg|oga|opus|wav|flac|webm)(?:[?#][^\s'"`<>]{0,500})?)\3/gi))(o[2]?!p.has(o[2]):!o[1])&&s.add(o[4]);for(const o of l.matchAll(/\blarch\.model\(\s*(['"])([^'"\n]{1,200})\1/g))r.add(o[2]);for(const o of l.matchAll(/\blarch\.dialogue\(\s*(['"])([^'"\n]{1,200})\1/g))i.add(o[2]);for(const o of l.matchAll(/\blarch\.goto\(\s*(['"])([^'"\n]{1,200})\1/g))h.add(o[2]);const u=new Set(e.reads),g=new Set(e.writes);for(const o of e.stories)o.variable&&u.add(o.variable),o.card&&(o.mode==="goto"?h:i).add(o.card);for(const o of l.matchAll(/\bvar\(\s*(['"])([\w.一-鿿-]{1,60})\1/g))u.add(o[2]);for(const o of l.matchAll(/\bsetVar\(\s*(['"])([\w.一-鿿-]{1,60})\1/g))g.add(o[2]);if(/\b(?:var|setVar)\(\s*(?![\s'")]|--)/.test(l)){const o=e.params.filter(b=>(b.kind==="text"||b.kind==="choice")&&L.test(String(t[b.key]??"").trim())),y=b=>/var/i.test(b.key)||/變數|変数|variable/i.test(b.label);for(const b of[...o.filter(y),...o.filter(A=>!y(A))]){const A=String(t[b.key]).trim();u.add(A),g.add(A)}}e.scoreVar&&g.add(e.scoreVar),e.scoreVar&&e.scoreAdd&&u.add(e.scoreVar);for(const o of i)h.add(o);const c=o=>[...o].slice(0,ee);return{models:c(r),dialogues:c(i),media:c(a),images:c(n),sounds:c(s),cards:c(h),reads:c(u),writes:c(g)}}function Ae(e){const t=he(e),r=O(e.code).split(`
`).map(n=>n.trim()),i=[];let a=-1;return r.forEach((n,s)=>{i.length>=6||s<=a||!/\b(?:setVar|complete)\s*\(/.test(n)||(i.push(r.slice(Math.max(a+1,s-2),s+1).filter(Boolean).join(" ").slice(-260)),a=s)}),{reads:t.reads.slice(0,20),writes:t.writes.slice(0,20),...e.scoreVar?{scoreInto:e.scoreVar,scoreAdds:!!e.scoreAdd}:{},lines:i}}function ue(e,t={}){if(!e.trim())return d("程式是空的","The code is empty");if(e.length>j)return d("程式太長了：{0} 字，最多 {1} 字","The code is too long: {0} characters, {1} at most",e.length.toLocaleString(),j.toLocaleString());const r=O(e);return/\b(fetch|XMLHttpRequest|WebSocket|EventSource|importScripts)\s*\(/.test(r)||/\bnew\s+(WebSocket|XMLHttpRequest|EventSource|Worker)\b/.test(r)?d("不能自己連網路：模型用 larch.model()、聲音用 larch.sound()／larch.music()、多人用 larch.online","The code can’t connect to the network itself: use larch.model() for models, larch.sound() / larch.music() for audio and larch.online for multiplayer"):/^\s*(import|export)\s/m.test(r)||/\bimport\s*\(/.test(r)?d("不能 import：three.js 已經是 THREE，Larch 的功能在 larch 裡","import isn’t allowed: three.js is already there as THREE, and Larch’s features are in larch"):/\b(window\.open|top\.location|parent\.location|localStorage|sessionStorage|indexedDB|document\.cookie)\b/.test(r)?d("不能開新視窗、改網址或用瀏覽器儲存；玩家的進度用 larch.storage（跟著故事的存檔走，fb-97b541f1），劇情要看的值用 larch.setVar()","The code can’t open windows, change the address or use browser storage; keep the player’s progress in larch.storage (it goes with the story’s save), and use larch.setVar() for values the story reads"):t.syntax===!1?null:H(e)}function Ee(e){return/\blarch\s*(?:\?\.|\.)\s*online\b/.test(e)||/\blarch\s*(?:\?\.)?\s*\[\s*['"`]online['"`]\s*\]/.test(e)||/\{[^{}]*\bonline\b[^{}]*\}\s*=\s*larch\b/.test(e)||/\bonline\s*(?:\?\.|\.)\s*join\s*\(/.test(e)||/\.\s*online\s*(?:\?\.|\.)\s*(?:send|on|available)\b/.test(e)}const me=Object.getPrototypeOf(async function(){}).constructor;function G(e){try{return new me("larch","THREE",`"use strict";
${e}
`),null}catch(t){return t instanceof SyntaxError?t.message:null}}function H(e){const t=G(e);if(!t)return null;if(/end of input/i.test(t))return d("程式沒寫完（{0}）：最後少了 }、) 或 ]，或是引號、註解沒有收尾","The code is unfinished ({0}): a }, ) or ] is missing at the end, or a quote or comment is never closed",t);const r=e.split(`
`);let i=1,a=r.length;for(;i<a;){const s=i+a>>1;G(r.slice(0,s).join(`
`))===t?a=s:i=s+1}const n=(r[i-1]??"").trim().slice(0,80);return d("第 {0} 行有語法錯誤（{1}）{2}。常見原因是這一行或上面幾行多了或少了 }、)、]，或引號沒有成對","Line {0} has a syntax error ({1}){2}. Usually this line or the ones just above have an extra or missing }, ) or ], or an unmatched quote",i,t,n?`：${n}`:"")}function Se(e){const t=String(e||"").replace(/\r\n?/g,`
`),r=[...t.matchAll(/```[^\n`]*\n([\s\S]*?)```/g)].map(a=>a[1]);if(!r.length)return t.trim();const i=a=>(a.match(/\blarch\./g)||[]).length;return r.sort((a,n)=>i(n)-i(a))[0].trim()}const de=`[
  { "key": "speed", "label": "移動速度", "kind": "number", "value": 6, "min": 1, "max": 20, "step": 0.5 },
  { "key": "ship", "label": "玩家飛船", "kind": "model", "value": "" },
  { "key": "bgm", "label": "配樂", "kind": "music", "value": "" },
  { "key": "intro", "label": "開場對話", "kind": "dialogue", "value": "" },
  { "key": "guest1Lines", "label": "客人 1 的台詞（一行一句）", "kind": "text", "multiline": true, "value": "我要草莓口味！\\n謝謝老闆～" },
  { "key": "mode", "label": "難度", "kind": "choice", "value": "normal", "options": [{ "value": "easy", "label": "簡單" }, { "value": "normal", "label": "普通" }] }
]`,fe=`// Larch 3D 小遊戲：程式是一個函式的內容，收到兩個參數 larch 與 THREE（完整的 three.js r1xx 命名空間）。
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
larch.online.on('rename', (player, before) => {...})  // 有人（也可能是自己）按「線上幾人」改了名字：player.name 是新的、before 是舊的，畫面上的名字跟著換。Larch 自己有改名的介面，登入的人預設是帳號暱稱、訪客是「旅人」加號碼，遊戲不用再做輸入名字的畫面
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
// 例：${de.replace(/\n\s*/g," ")}`,pe=["用 larch 和 THREE 兩個參數就好，不要 import、不要連網路、不要自己建 renderer 或 requestAnimationFrame。","遊戲要能用鍵盤，也要能用手機觸控玩（點畫面、拖曳，或 larch.input.useStick(true) 加虛擬搖桿與 larch.ui.button）。","一開始先用 larch.ui.banner 或 larch.say 講一句怎麼玩；遊戲結束時呼叫 larch.complete({ score })。","要記住玩家的進度（關卡、金幣、解鎖、最高分）用 larch.storage（跟著故事的存檔走），不要用 localStorage；遊戲自己的「存檔」「讀取進度」按鈕呼叫 larch.saves.save()／larch.saves.load()（打開故事的存檔畫面），larch.saves.canSave／canLoad 是 false 時不畫那顆按鈕。",`可以讓作者調的東西（速度、數量、顏色、模型、配樂、對話）都宣告成參數（最多 ${E} 個），程式讀 larch.params。模型參數空白時用 THREE 自己做一個好看的替代形狀。`,`同一類的東西很多個（客人、關卡、敵人、商品）時，每一個用的參數越少越好：例如一位客人＝一個 model 參數＋一個 "multiline": true 的 text 參數（一行一句台詞，程式用 split('\\n') 拆開、略過空行），不要一句台詞一個參數。程式照宣告了幾個來跑（例如 guest1、guest2… 讀到沒有為止），之後再加人只要多宣告參數；原本一句一個參數的遊戲照樣能玩，不必改。`,"畫面要好看：柔和的光、圓潤的形狀、飽和但不刺眼的顏色；物件多的時候用 InstancedMesh 或 larch.clone。","程式要好讀，加上簡短的中文註解；不要為了省字數把程式壓縮、擠成一行或把名稱縮短（作者和之後的修改都會看不懂、改不動，fb-03c8558d）。"],ge=`只回傳兩段，不要其他說明：
第一段 \`\`\`json 區塊：{"title": "遊戲名稱（10 字內）", "params": [參數…], "remove": [不再用的參數 key…]}
第二段 \`\`\`javascript 區塊：整個遊戲的程式。
參數：需求裡附了「目前的參數」時，params 只列新增的和要改的（同一個 key 會換掉原本那一個），沒列到的照舊保留，作者填的值也跟著留著；程式不再用的參數把 key 列進 remove（整個換成另一個遊戲時，舊的全部列進去）。原本的參數不要換 key（作者填的值跟著 key）；要把幾個合成一個（例如五句台詞合成一個多行的 text），把作者填的值搬進新參數的 value，舊的 key 列進 remove。沒有「目前的參數」時 params 列出全部。原本的加上新的、扣掉 remove 的，最多 ${E} 個，超過會被退回重寫。`,D="（上次只改好一部分，這次接著把還沒做的做完）";function we(e){const t=e.trim();return t.includes(D)?t:`${t}

${D}`}const je=1440*6e4,Le="找不到這次寫遊戲的工作：可能是伺服器更新時沒接上，或已經做完超過一天了（沒寫完的松果幣會自動退回）。按「再寫一次」會用同樣的描述重寫";function Me(e){return d("這次要改的比較多，先改好了 {0} 處（還沒做完）。再按一次「請 AI 修改」，AI 會接著把剩下的做完",'There was a lot to change this time, so {0} places are done so far (not finished yet). Press "Ask the AI to change it" again and the AI will finish the rest',e)}function $e(e,t=0,r=[],i){const a=String(e||"").replace(/\r\n?/g,`
`).trim(),n=U(a),s=W(n),h=m=>[...m.matchAll(/```([^\n`]*)\n([\s\S]*?)```/g)].map(k=>({lang:k[1].trim().toLowerCase(),body:k[2]})),l=s!==null?h(n.head):[],p=l.length?l:h(a);let u="",g=[],c=s??"",o=[],y=[];const b=p.find(m=>m.lang==="json")??p.find(m=>/^\s*\{[\s\S]*"params"/.test(m.body));if(b)try{const m=JSON.parse(b.body);u=f(m.title,40).trim(),g=m.params,o=m.generate,y=m.remove,s===null&&typeof m.code=="string"&&(c=m.code)}catch{}if(!c&&s===null){const m=p.filter(w=>w!==b),k=w=>(w.match(/\blarch\./g)||[]).length;c=m.sort((w,X)=>k(X.body)-k(w.body))[0]?.body??""}if(!c&&!p.length&&s===null){const m=a.match(/\{[\s\S]*\}/)?.[0];if(m)try{const k=JSON.parse(m);typeof k.code=="string"&&(c=k.code,u=f(k.title,40).trim(),g=k.params,y=k.remove)}catch{}c||(c=a)}if(c=c.trim(),!/\blarch\./.test(c))throw new Error(d("AI 沒有回傳可以用的程式","The AI didn’t return any usable code"));const A=I(g),F=Array.isArray(y)?y.filter(m=>typeof m=="string").map(m=>m.trim()):[],M=ne(r,A.params,F),J=[se(M.length),...A.problems.slice(0,3)].filter(Boolean).join("；")||null;return{title:u,code:c,params:M,generate:t>0?ie(o,M,t):[],paramsProblem:J}}function xe(e){return[ue(e.code),e.paramsProblem].filter(Boolean).join("；")||null}function Oe(e){const t=a=>a.length?a.map(n=>`- \`${n.id}\`：${n.name}`).join(`
`):"（還沒有）",r=e.doc.code.trim(),i=r?H(r):null;return`---
name: larch-3d-mini-game
description: 替 Larch（larch.ink）寫一張「3D 小遊戲」卡：任何類型的 3D 小遊戲，完整的 three.js 加上 Larch 的模型、配樂、對話框、立繪與多人連線。
---

# Larch 3D 小遊戲 Skill

你要替 Larch 的「3D 小遊戲」卡片寫一整個 3D 小遊戲。程式在 Larch 的沙盒 iframe 裡執行，收到 \`larch\` 和 \`THREE\` 兩個參數。
作者會把你的回答貼回卡片的「貼上程式碼」；如果你有作者的 Larch Agent Key，也可以直接用 \`larch_l3d_minigame\` 工具寫進卡片。

## 規則
${pe.map(a=>`- ${a}`).join(`
`)}
- 程式最多 ${j.toLocaleString()} 個字。

## 可以用的 API
\`\`\`js
${fe}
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
${oe(e.doc.params,e.doc.values)}
`:""}
${e.doc.online?`
## 多人連線（這張卡開了）
${le(e.doc.players)}
`:""}
## 作者想要
${e.wish.trim()||"（作者還沒寫。請先問作者想做什麼遊戲，再寫程式。）"}
${r?`
## 目前的程式（照作者的要求修改，保留能用的部分）
${i?`**目前的程式跑不起來，這次一定要一起修好：${i}**
`:""}\`\`\`javascript
${r}
\`\`\`
`:""}
## 回傳格式
${ge}
`}export{x as G,Oe as a,xe as b,Ee as c,ve as d,ae as e,Ae as f,he as g,je as h,ue as i,ce as j,j as k,be as l,Me as m,Z as n,Q as o,ke as p,Se as q,$e as r,C as s,Le as t,se as u,we as v};
