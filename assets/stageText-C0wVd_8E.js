import{g as s}from"./textCodes-Dl5CLNo2.js";const o=["theme","sans","serif","rounded","iansui"],i=["none","shadow","outline","glow","neon","emboss","gradient"],r=(e,t)=>({theme:t?"同對話框":"Match UI",sans:t?"黑體":"Sans",serif:t?"明體":"Serif",rounded:t?"圓體":"Rounded",iansui:t?"芫荽":"Iansui"})[e],f=(e,t)=>({none:t?"無":"None",shadow:t?"陰影":"Shadow",outline:t?"描邊":"Outline",glow:t?"發光":"Glow",neon:t?"霓虹":"Neon",emboss:t?"浮雕":"Emboss",gradient:t?"漸層":"Gradient"})[e],g=(e,t)=>({none:t?"純色。壓在亮背景上可能會看不見":"Flat colour — can vanish on a bright background",shadow:t?"斜下方一道影子，任何背景上都讀得到":"A soft drop shadow; readable over anything",outline:t?"整圈描邊，招式名與傷害數字常用":"A full stroke — skill names, damage numbers",glow:t?"往外散開的光暈，適合魔法與夢境":"Light bleeding outward — magic, dreams",neon:t?"細描邊加強光暈，像招牌燈管":"Thin stroke plus heavy bloom, like a sign",emboss:t?"上亮下暗，像刻在畫面上":"Lit from above, as if carved in",gradient:t?"由文字色漸變到特效色":"Fades from the text colour to the effect colour"})[e],x=(e,t)=>{const n=(e.text||s(e.runs)).replace(/\s+/g," ").trim();return n?n.length>14?`${n.slice(0,14)}…`:n:t?"空白文字":"Empty text"},l=e=>`stage-text fx-${e.effect||"none"} font-${e.font||"theme"} align-${e.align||"center"} ${e.depth==="behind"?"behind":"front"}`,c=e=>({"--stext-size":e.size??6,"--stext-width":e.width??70,"--stext-weight":e.weight??800,"--stext-color":e.color||"#ffffff","--stext-ink":e.effectColor||"#000000","--stext-rotate":`${e.rotation||0}deg`,"--stext-opacity":e.opacity??1}),d=`
.stage-text{position:absolute;z-index:10;pointer-events:none;transform-origin:0 0}
/* 整段字讓點擊穿過去（點畫面照樣往下演），只有作者加的超連結接得到。 */
.stage-text .rt-link{pointer-events:auto;cursor:pointer}
.stage-text.behind{z-index:1}
.stage-text .stage-loop{height:auto;transform-origin:0 0}
.stage-text-inner{display:block;width:calc(var(--stext-width,70) * var(--vn-stage-w,1920px) / 100);margin:0;font-family:var(--vn-ui-font,var(--ui-font,"Inter","Noto Sans TC","Microsoft JhengHei",sans-serif));font-size:calc(var(--stext-size,6) * var(--vn-stage-h,1080px) / 100);font-weight:var(--stext-weight,800);line-height:1.24;letter-spacing:.012em;color:var(--stext-color,#fff);opacity:var(--stext-opacity,1);white-space:pre-wrap;overflow-wrap:break-word;transform:translate(-50%,-50%) rotate(var(--stext-rotate,0deg));transform-origin:center}
/* 打字效果還沒輪到的字：照樣排版、只是看不見，置中的字才不會一個字一個字往兩邊挪。 */
.stage-text-pending{visibility:hidden}
.stage-text.align-left .stage-text-inner{text-align:left}
.stage-text.align-center .stage-text-inner{text-align:center}
.stage-text.align-right .stage-text-inner{text-align:right}
.stage-text.font-sans .stage-text-inner{font-family:"Inter","Noto Sans TC","Microsoft JhengHei",sans-serif}
.stage-text.font-serif .stage-text-inner{font-family:"Noto Serif TC","Songti TC","PMingLiU",serif}
.stage-text.font-rounded .stage-text-inner{font-family:"M PLUS Rounded 1c","Microsoft JhengHei",sans-serif}
.stage-text.font-iansui .stage-text-inner{font-family:"Iansui","Noto Sans TC","Microsoft JhengHei",sans-serif}
.stage-text.fx-shadow .stage-text-inner{text-shadow:.03em .045em .06em var(--stext-ink,#000)}
.stage-text.fx-outline .stage-text-inner{-webkit-text-stroke:.055em var(--stext-ink,#000);paint-order:stroke fill}
.stage-text.fx-glow .stage-text-inner{text-shadow:0 0 .16em var(--stext-ink,#fff),0 0 .42em var(--stext-ink,#fff)}
.stage-text.fx-neon .stage-text-inner{-webkit-text-stroke:.018em var(--stext-ink,#fff);paint-order:stroke fill;text-shadow:0 0 .1em var(--stext-ink,#fff),0 0 .28em var(--stext-ink,#fff),0 0 .62em var(--stext-ink,#fff)}
.stage-text.fx-emboss .stage-text-inner{text-shadow:0 .028em 0 var(--stext-ink,#000),0 -.02em .02em rgba(255,255,255,.42)}
/* 只寫 color:transparent，不寫 -webkit-text-fill-color：後者會傳給子元素，讓
   段落裡自己上了顏色的那幾個字整段消失。 */
.stage-text.fx-gradient .stage-text-inner{background-image:linear-gradient(180deg,var(--stext-color,#fff),var(--stext-ink,#000));-webkit-background-clip:text;background-clip:text;color:transparent}
`;export{r as a,i as b,f as c,g as d,x as e,d as f,c as g,l as h,o as s};
