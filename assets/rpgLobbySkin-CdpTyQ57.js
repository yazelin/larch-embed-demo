const $=".ol-anchor[data-skin][data-skin][data-skin]",v=/^#[0-9a-f]{6}$/i;function L(e){if(!e||typeof e!="object")return;const t=e,o={};for(const n of["accent","panel","text"]){const r=t[n];typeof r=="string"&&v.test(r)&&(o[n]=r.toLowerCase())}return(t.place==="center"||t.place==="left"||t.place==="right"||t.place==="bottom")&&(o.place=t.place),typeof t.radius=="number"&&Number.isFinite(t.radius)&&(o.radius=Math.max(0,Math.min(32,Math.round(t.radius)))),typeof t.dim=="number"&&Number.isFinite(t.dim)&&(o.dim=Math.max(0,Math.min(.9,Math.round(t.dim*100)/100))),typeof t.css=="string"&&t.css.trim()&&(o.css=t.css.slice(0,2e4)),Object.keys(o).length?o:void 0}const S=[[/@import[^;]*;?/gi,"@import"],[/@charset[^;]*;?/gi,"@charset"],[/@namespace[^;]*;?/gi,"@namespace"],[/expression\s*\(/gi,"expression()"],[/javascript\s*:/gi,"javascript:"],[/-moz-binding\s*:|behavior\s*:/gi,"behavior"],[/<\/?\s*style[^>]*>/gi,"<style>"],[/<!--|-->/g,"<!-- -->"]];function y(e){const t=[];let o=e.slice(0,2e4).replace(/\/\*[\s\S]*?(\*\/|$)/g,"");for(const[n,r]of S)o.search(n)>=0&&(t.push(r),o=o.replace(n,""));return o=o.replace(/url\(\s*(['"]?)([^'")]*)\1\s*\)/gi,(n,r,s)=>/^(https:\/\/|data:image\/(png|jpe?g|gif|webp|svg\+xml)[;,])/i.test(s.trim())?n:(t.push("url()"),"none")),{css:o,removed:[...new Set(t)]}}function w(e){const t=[];let o=0,n=0;for(let r=0;r<e.length;r++){const s=e[r];s==="("||s==="["?o++:s===")"||s==="]"?o=Math.max(0,o-1):s===","&&!o&&(t.push(e.slice(n,r).trim()),n=r+1)}return t.push(e.slice(n).trim()),t.filter(Boolean)}function x(e,t=$){let o=0;const n=s=>{let p=0;for(let a=s;a<e.length;a++)if(e[a]==="{")p++;else if(e[a]==="}"&&--p===0)return a+1;return e.length},r=s=>{let p="";for(;o<s;){const a=e.indexOf("{",o),c=e.indexOf(";",o),l=e.indexOf("}",o);if(a<0||a>=s||l>=0&&l<a)break;if(c>=0&&c<a){o=c+1;continue}const m=e.slice(o,a).trim(),i=n(a);if(/^@(media|supports|container|layer)\b/i.test(m)){o=a+1,p+=`${m}{${r(i-1)}}`,o=i;continue}if(m.startsWith("@")){p+=e.slice(o,i).trim(),o=i;continue}const b=w(m).map(u=>u.includes(":scope")?u.replace(/:scope/g,t):/^\.ol-anchor(?![\w-])/.test(u)?t+u.slice(10):`${t} ${u}`).join(",");b&&(p+=b+e.slice(a,i)),o=i}return o=s,p};return r(e.length)}const f=(e,t)=>{const o=parseInt(e.slice(1+t*2,3+t*2),16)/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4},d=e=>.2126*f(e,0)+.7152*f(e,1)+.0722*f(e,2),g=(e,t)=>{const[o,n]=[d(e),d(t)].sort((r,s)=>s-r);return(o+.05)/(n+.05)},h=e=>g(e,"#111111")>=g(e,"#ffffff")?"#111111":"#ffffff";function k(e){const t={};if(!e)return t;e.accent&&Object.assign(t,{"--pm-strong":e.accent,"--pm-on-strong":h(e.accent),"--pm-focus":e.accent});const o=e.text||(e.panel?h(e.panel):void 0);return e.panel&&Object.assign(t,{"--pm-bg":e.panel,"--pm-control":`color-mix(in srgb,${e.panel} 90%,${h(e.panel)})`}),o&&Object.assign(t,{"--pm-fg":o,"--pm-muted":e.panel?`color-mix(in srgb,${o} 82%,${e.panel})`:o,"--pm-border":`color-mix(in srgb,${o} 55%,transparent)`,"--pm-line":`color-mix(in srgb,${o} 28%,transparent)`}),t}function C(e,t=".ol-anchor[data-skin]"){if(!e||!e.panel&&!e.text&&!e.accent)return"";const o=`${t} .rpg-online-lobby`,n=[],r=(l,m,i)=>`color-mix(in srgb,${l} ${m}%,${i})`,s=":is(.ol-preview,.ol-look,.pm-close,.ol-refresh)",p=":is(.ol-channels button,.ol-name input,.pm-footer button)",a=":is(.ol-looks,.ol-channels) button[aria-checked=true]",c=e.text||(e.panel?h(e.panel):void 0);if(c){const l=e.panel,m=l?r(c,80,l):c,i=l?r(c,30,l):r(c,30,"transparent");l&&n.push(`${t} .ol-panel{background:${l};border-color:${i}}`,`${o} .pm-content{background:${r(l,95,c)};border-color:${i};box-shadow:none}`),n.push(`${o},${o} :is(.pm-header,.pm-footer){color:${c};border-color:${i}}`,`${o} :is(h2,h3,legend,strong,b,label>span){color:${c};text-shadow:none}`,`${o} :is(small,p){color:${m};text-shadow:none}`),l&&n.push(`${o} ${s},${o} ${p}{background:${r(l,88,c)};color:${c};border-color:${i};text-shadow:none}`,`${o} ${s}:is(:hover,:active),${o} ${p}:is(:hover,:active){background:${r(l,76,c)}}`,`${o} ${a},${o} ${a}:is(:hover,:active){border-color:${c};box-shadow:inset 0 0 0 2px ${c}}`)}if(e.accent){const l=h(e.accent);n.push(`${o} button.pm-primary,${o} button.pm-primary:is(:hover,:active),${o} ${a},${o} ${a}:is(:hover,:active){background:${e.accent};color:${l};border-color:${e.accent};text-shadow:none}`,`${o} :is(button,input):focus-visible{outline-color:${e.accent}}`)}return n.join(`
`)}const O=e=>[C(e),e?.css?x(y(e.css).css):""].filter(Boolean).join(`
`);function M(e,t){const o=[".ol-anchor            "+(e?"整個畫面的覆蓋層（CSS 裡寫 :scope 就是它）":"the whole-screen overlay (write :scope for it)"),"└ .ol-panel           "+(e?"面板外框":"the panel frame"),"  └ .rpg-online-lobby "+(e?"面板內容；--pm-* 顏色變數在這裡":"the panel content; the --pm-* colour variables live here"),"    ├ .pm-header      "+(e?"標題列：small（小標題）、h2（標題）、.pm-where（頻道人數）、.pm-close（關閉鈕）":"title bar: small (eyebrow), h2 (title), .pm-where (channel), .pm-close"),"    ├ .pm-body > .ol-content > .ol-grid","    │  ├ .ol-preview  "+(e?"左邊的角色預覽：canvas.ol-look-canvas、strong（名字）":"the character preview: canvas.ol-look-canvas, strong (name)"),"    │  └ .ol-form","    │     ├ .ol-looks    "+(e?"角色清單：button.ol-look，選中的有 [aria-checked=true]":"characters: button.ol-look, the picked one has [aria-checked=true]"),"    │     ├ .ol-colors   "+(e?"衣服顏色：button.ol-swatch":"outfit colours: button.ol-swatch"),"    │     ├ .ol-name     "+(e?"名字：span、input、small（提示）":"name: span, input, small (hint)"),"    │     └ .ol-channels "+(e?"頻道：button，選中的有 [aria-checked=true]":"channels: button, the picked one has [aria-checked=true]"),"    └ .pm-footer.ol-footer "+(e?"底部：p（說明）、.ol-actions 裡的 button（單人）與 button.pm-primary（進入）":"footer: p (note), and in .ol-actions a button (solo) and button.pm-primary (enter)")].join(`
`),n="--pm-bg --pm-fg --pm-muted --pm-control --pm-border --pm-line --pm-strong --pm-on-strong --pm-focus";return e?`# Larch RPG · 選角面板外觀 Skills

你要幫一款 Larch RPG 遊戲寫「選角面板」的 CSS。玩家進入多人世界前，會在這個面板選角色、衣服顏色、名字和頻道。

## 回覆格式
- 只回覆 CSS（可以放在 \`\`\`css 區塊裡），不要 HTML、不要 JavaScript。
- 最多 20000 個字元。
- 每條規則都會自動限制在面板裡；想選整個覆蓋層就寫 \`:scope\`。
- 不能用 @import、javascript:、expression()；圖片只能用 https:// 或 data:image 網址。
- 可以用 @media、@keyframes、漸層、陰影、動畫與 CSS 變數。

## 面板結構
\`\`\`
${o}
\`\`\`

## 顏色變數
改 \`.rpg-online-lobby\` 上的這些變數，就能一次換掉整個面板的配色：${n}

## 注意
- 文字和背景的對比至少 4.5:1，按鈕外框至少 3:1，玩家才看得清楚。
- 面板要在手機（寬 360 px）也排得下；不要把按鈕藏起來或移出畫面。
- 保留鍵盤焦點的外框（:focus-visible）。
- 作者在「外觀」選的顏色會先套用；你的 CSS 排在後面，同樣的選擇器會蓋過它。

## 現在的 CSS
\`\`\`css
${t?.css||"/* 還沒有 */"}
\`\`\`

## 我想要的樣子
（在這裡寫下你想要的風格，例如「羊皮紙質感、金色邊框、角色清單改成大卡片、面板靠右」）
`:`# Larch RPG · Character select look Skills

Write CSS for the character select panel of a Larch RPG game: where players pick a character, an outfit colour, a name and a channel before entering the multiplayer world.

## Reply format
- Reply with CSS only (a \`\`\`css block is fine): no HTML, no JavaScript.
- At most 20000 characters.
- Every rule is kept inside the panel automatically; write \`:scope\` for the whole overlay.
- No @import, javascript: or expression(); pictures only from https:// or data:image URLs.
- @media, @keyframes, gradients, shadows, animation and CSS variables all work.

## The panel
\`\`\`
${o}
\`\`\`

## Colour variables
Set these on \`.rpg-online-lobby\` to recolour the whole panel at once: ${n}

## Mind
- Text needs at least 4.5:1 contrast with its background, and button edges 3:1.
- The panel must still fit a 360 px wide phone; never hide the buttons or move them off screen.
- Keep the keyboard focus ring (:focus-visible).
- The colours chosen under Look come first; your CSS follows them, so the same selector wins.

## The CSS in use now
\`\`\`css
${t?.css||"/* none yet */"}
\`\`\`

## The look I want
(Describe the style here, e.g. "parchment, a gold frame, big character cards, the panel on the right")
`}function j(e){const t=e.match(/```(?:css)?\s*\n([\s\S]*?)```/i);return(t?t[1]:e).trim()}export{k as a,L as b,g as c,y as d,M as e,j as f,h as i,O as l};
