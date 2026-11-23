const p=260,l={slots:{},total:0};function h(e,n,a,t){const r={};let i=0;for(const s of e){if(s.reveal!=="typewriter"||n.has(s.id))continue;const o=a(s);if(o<=0)continue;const c=Math.max(12,Math.min(400,Number(s.revealSpeed||t)||t)),u=i+Math.max(0,Number(s.revealDelay||0));r[s.id]={start:u,perChar:c,length:o},i=u+o*c+90}return{slots:r,total:Object.keys(r).length?Math.max(0,i-90):0}}function g(e,n,a){return n===null?0:Math.max(0,Math.min(e.length,Math.floor((a-n-e.start)/e.perChar)))}function y(e,n,a){let t=0;for(const r in e.slots)t+=g(e.slots[r],n,a);return t}function f(e){const n=[];for(const a of e){if(a.marks?.some(t=>t.type==="ruby"||t.type==="tip"||t.type==="link")){n.push(a);continue}for(const t of Array.from(a.text))n.push({...a,text:t})}return n}const m=`
.stage-text-inner.is-typing-wait .stage-char{opacity:0}
.stage-text-inner.is-typing .stage-char{animation:larch-stage-char 260ms cubic-bezier(.2,.7,.3,1) both}
@keyframes larch-stage-char{from{opacity:0;filter:blur(3px)}to{opacity:1;filter:blur(0)}}
@media (prefers-reduced-motion:reduce){.stage-text-inner.is-typing .stage-char{animation-duration:1ms}}
`;export{p as S,y as a,m as b,l as e,h as s,f as t};
