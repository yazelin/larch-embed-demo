import{a as E,j as D}from"./react-core-jWDLO6FB.js";const M="/events/creator-challenge-5/next",U=`attribute vec2 aPos; varying vec2 vWorld;
void main() { vWorld = vec2(aPos.x * .5 + .5, .5 - aPos.y * .5) * vec2(1920., 1080.); gl_Position = vec4(aPos, 0., 1.); }`,N=`precision highp float;
varying vec2 vWorld;
uniform sampler2D uSky, uDune, uHero; uniform float uTime; uniform vec2 uCam;
const vec2 SUN = vec2(1177., 236.); const float HORIZON = 735.;
const vec4 HERO = vec4(239.3, 400., 572.7, 600.); // x、y、寬、高

float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
vec3 skyAt(vec2 p) { return texture2D(uSky, (p + vec2(96., 54.)) / vec2(2112., 1188.)).rgb; }

// 披風、帽尾、頭上的小芽、燈籠各自怎麼動：回傳要去原圖哪裡取色；fold 是布料起伏的明暗
vec2 heroWarp(vec2 uv, float gust, out float fold) {
  float t = uTime, along = .64 - uv.x;
  float cape = smoothstep(.60, .02, uv.x) * smoothstep(.45, .55, uv.y) * (1. - smoothstep(.91, .945, uv.y));
  float hood = .55 * smoothstep(.47, .22, uv.x) * smoothstep(.30, .37, uv.y) * (1. - smoothstep(.455, .50, uv.y));
  float k = cape + hood;
  float a = along * 9. - t * 2.9 + uv.y * 3.2, b = along * 19. - t * 4.7 + uv.y * 8.;
  vec2 q = uv;
  q.y += (sin(a) * .052 + sin(b) * .013) * k * gust + .016 * k * (gust - 1.);
  q.x += (sin(a * .8 + 1.3) * .014 - .030 * (gust - 1.)) * k;
  fold = cos(a) * k * gust;
  // 下襬輕輕擺，腳不動
  float hem = smoothstep(.66, .88, uv.y) * (1. - smoothstep(.915, .94, uv.y)) * smoothstep(.785, .70, uv.x) * (1. - cape);
  q.x += sin(t * 1.5 + uv.y * 7.) * .006 * hem;
  // 小芽：根部不動，越高彎越多
  float up = clamp((.222 - uv.y) / .2, 0., 1.);
  q.x += (sin(t * 1.35) * .018 + sin(t * 2.7 + uv.x * 6.) * .006 + .020 * (gust - .8)) * up * sqrt(up);
  q.y += sin(t * 1.35 + 1.) * .010 * up * (uv.x - .58) * 4.;
  return q;
}
float lanternAngle() { return sin(uTime * 1.55) * .075 + sin(uTime * 2.6 + 1.) * .025; }
const vec2 HOOK = vec2(.930, .322);
vec4 heroAt(vec2 uv, float gust) {
  // 取色一律在分支外面（縮圖層級要看相鄰像素），超出範圍的用 on 蓋掉
  float fold, on = 1.; vec2 q = heroWarp(uv, gust, fold);
  if (uv.x > .862 && uv.y > .322 && uv.y < .52) { // 燈籠繞著掛鉤晃
    float an = lanternAngle(), c = cos(an), s = sin(an); vec2 d = (uv - HOOK) * vec2(HERO.z, HERO.w);
    q = HOOK + vec2(c * d.x + s * d.y, -s * d.x + c * d.y) / vec2(HERO.z, HERO.w);
    on = step(.862, q.x);
  }
  on *= step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.);
  vec4 c = texture2D(uHero, q) * on; c.rgb *= 1. + fold * .30; return c;
}

void main() {
  vec2 P = vWorld; float t = uTime;
  float gust = .92 + .22 * sin(t * .61) + .12 * sin(t * 1.37 + 2.);

  // ── 天空與遠方沙漠：天空幾乎不動，地面越近移得越多
  float ground = smoothstep(HORIZON - 12., 1080., P.y);
  vec2 S = P + uCam * mix(8., 34., ground);
  vec2 toSun = S - SUN; float far = length(toSun);
  float above = 1. - smoothstep(560., 690., S.y);
  float drift = above * (1. - exp(-far * far / 42000.));
  vec2 wind = vec2(64., -9.) + (vec2(noise(S / 260.), noise(S / 260. + 9.)) - .5) * 46.;
  float pa = fract(t * .05), pb = fract(t * .05 + .5);
  vec3 col = mix(skyAt(S + wind * drift * (pa - .5)), skyAt(S + wind * drift * (pb - .5)), abs(pa * 2. - 1.)) * .92;

  // ── 光：從太陽往下掃的光束慢慢轉，亮暗交替
  float ang = atan(toSun.x, max(toSun.y, 1.)); // 0＝正下方，左負右正
  float shafts = noise(vec2(ang * 5. + t * .17, t * .08)) * .7 + noise(vec2(ang * 12. - t * .20, 4. + t * .10)) * .3;
  shafts = smoothstep(.26, .84, shafts);
  float sector = smoothstep(70., 330., toSun.y) * smoothstep(1.45, 1.0, abs(ang + .12)) * exp(-far / 760.) * (1. - .75 * ground);
  col *= 1. + (shafts - .45) * .62 * sector;
  col += vec3(1., .70, .30) * shafts * sector * .19;
  col += vec3(1., .72, .30) * exp(-far * far / 217800.) * (.22 + .035 * sin(t * .8));
  // 雲影：地面上一塊一塊的光慢慢移過去
  float patches = noise(vec2(S.x / 420. + t * .10, (S.y - HORIZON) / 70. + 3.));
  col *= 1. + (patches - .5) * .34 * smoothstep(HORIZON, HORIZON + 50., S.y);
  // 貼著地面被風吹走的沙
  float low = smoothstep(HORIZON - 20., HORIZON + 40., S.y) * (1. - .55 * ground);
  float sand = noise(vec2(S.x / 210. + t * .55, S.y / 26.)) * noise(vec2(S.x / 90. + t * .95, S.y / 15. + 7.));
  col += vec3(.95, .64, .28) * smoothstep(.26, .72, sand) * low * .26;

  // ── 前景沙丘與旅人：同一個深度，一起動，腳才不會滑
  vec2 F = P + uCam * 62.;
  vec2 d = (F - vec2(-96., 900.)) / vec2(1280., 256.);
  vec4 dune = texture2D(uDune, d) * step(0., d.x) * step(d.x, 1.) * step(0., d.y) * step(d.y, 1.); col = col * (1. - dune.a) + dune.rgb;
  vec2 uv = (F - HERO.xy) / HERO.zw;
  vec4 hero = heroAt(uv, gust); col = col * (1. - hero.a) + hero.rgb;
  // 燈光：跟著燈籠晃，火光輕輕閃
  float an = lanternAngle(); vec2 lamp = HERO.xy + HOOK * HERO.zw + vec2(-sin(an), cos(an)) * 58.;
  float flame = 1. + .10 * sin(t * 7.3) * sin(t * 3.1) + .06 * sin(t * 12.7); vec2 L = F - lamp; float l2 = dot(L, L);
  col += vec3(1., .66, .26) * (exp(-l2 / 1020.) * .45 + exp(-l2 / 37500.) * .34) * flame;

  // 幾粒飄過的沙塵，比旅人更靠近鏡頭
  for (int i = 0; i < 2; i++) {
    float f = float(i); vec2 g = (P + uCam * (70. + 40. * f)) / (230. + 90. * f); g += vec2(t * (.26 + .10 * f), -t * .035 + f * 3.);
    vec2 cell = floor(g); float r = hash(cell + f * 17.);
    vec2 at = vec2(.2 + .6 * r, .2 + .6 * hash(cell + 5.)) + .08 * vec2(sin(t + r * 20.), cos(t * 1.3 + r * 30.));
    float dotSize = .010 + .010 * r;
    col += vec3(1., .82, .46) * smoothstep(dotSize, dotSize * .2, length(fract(g) - at)) * step(.55, r) * .5;
  }
  vec2 v = (P - vec2(960., 540.)) / vec2(1190.4, 777.6);
  col *= 1. - .32 * clamp(length(v) - .55, 0., 1.);
  gl_FragColor = vec4(col, 1.);
}`;function q(a){return new Promise((d,l)=>{const r=new Image;r.decoding="async",r.onload=()=>d(r),r.onerror=()=>l(new Error(`load ${a}`)),r.src=a})}async function F(a){const d=await Promise.all(["sky","dune","hero"].map(n=>q(`${M}/${n}.webp`))),l={alpha:!1,antialias:!1,powerPreference:"low-power"},r=a.getContext("webgl2",l),e=r||a.getContext("webgl",l);if(!e)return null;const o=(n,s)=>{const i=e.createShader(n);if(e.shaderSource(i,s),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(i)||"shader");return i},t=e.createProgram();if(e.attachShader(t,o(e.VERTEX_SHADER,U)),e.attachShader(t,o(e.FRAGMENT_SHADER,N)),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw new Error("link");e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const m=e.getAttribLocation(t,"aPos");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),d.forEach((n,s)=>{e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),r&&e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(t,["uSky","uDune","uHero"][s]),s)});const p=e.getUniformLocation(t,"uTime"),u=e.getUniformLocation(t,"uCam");return{draw(n,s,i,h,g){(a.width!==n||a.height!==s)&&(a.width=n,a.height=s),e.viewport(0,0,n,s),e.uniform1f(p,i),e.uniform2f(u,h,g),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}}const R=a=>Math.max(-1,Math.min(1,a));function k(){const a=E.useRef(null),[d,l]=E.useState(!1),[r,e]=E.useState(()=>typeof window<"u"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);return E.useEffect(()=>{const o=window.matchMedia?.("(prefers-reduced-motion: reduce)");if(!o)return;const t=()=>e(o.matches);return o.addEventListener?.("change",t),()=>o.removeEventListener?.("change",t)},[]),E.useEffect(()=>{const o=a.current;if(r||!o)return;let t=null,m=!1,p=!1,u=!1,n=0,s=0,i=0,h=0,g=0,y=!1,f=null;const T=c=>{if(n=0,p||!t||!u||document.hidden)return;const O=Math.min(.1,i?(c-i)/1e3:0);i=c,s+=O;const v=o.getBoundingClientRect(),H=f?R((f.x-v.left-v.width/2)/(window.innerWidth*.5)):Math.sin(s*.32)*.55,I=f?R((f.y-v.top-v.height/2)/(window.innerHeight*.5)):R((window.innerHeight/2-v.top-v.height/2)/window.innerHeight)*.7,_=1-Math.exp(-O*4.5);h+=(H-h)*_,g+=(I-g)*_;const L=Math.min(window.devicePixelRatio||1,2);t.draw(Math.max(1,Math.round(o.clientWidth*L)),Math.max(1,Math.round(o.clientHeight*L)),s,h,g*.55),y||(y=!0,l(!0)),n=requestAnimationFrame(T)},x=()=>{!n&&t&&u&&!document.hidden&&(i=0,n=requestAnimationFrame(T))},b=()=>{m||(m=!0,F(o).then(c=>{p||(t=c,x())}).catch(()=>{}))},w=c=>{c.pointerType==="mouse"&&(f={x:c.clientX,y:c.clientY})},S=()=>{f=null},A=c=>{c.preventDefault(),t=null,y=!1,l(!1)},P=new IntersectionObserver(([c])=>{u=!!c?.isIntersecting,u&&(b(),x())},{rootMargin:"160px 0px"});return P.observe(o),o.addEventListener("webglcontextlost",A),document.addEventListener("visibilitychange",x),document.documentElement.addEventListener("pointerleave",S),window.addEventListener("pointermove",w,{passive:!0}),()=>{p=!0,cancelAnimationFrame(n),P.disconnect(),o.removeEventListener("webglcontextlost",A),document.removeEventListener("visibilitychange",x),document.documentElement.removeEventListener("pointerleave",S),window.removeEventListener("pointermove",w),l(!1)}},[r]),r?null:D.jsx("canvas",{ref:a,className:`cc5-next-live${d?" is-ready":""}`,"aria-hidden":"true"})}export{k as default};
