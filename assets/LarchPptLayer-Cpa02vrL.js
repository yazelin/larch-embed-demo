import{a as w,j as S,b as Ts}from"./react-core-jWDLO6FB.js";import{L as Ps,a0 as Cs}from"./stageGroups-DpHuZxuj.js";import{PPT_W as at,PPT_H as ht,pptRandomTransition as Fs,PPT_RANDOM_TRANSITIONS as je,pptDeckOfProject as Es,pptTheme as Rs,pptDeckOrder as Ls,pptSteps as Oe,pptColor as Se,pptTransitionFor as Gs,pptNotesOf as Ns,pptSlideTitle as Me,pptSlideOf as Ds}from"./model-BEWuFuiE.js";import{h as C}from"./localWorkspaceRoute-D5isN7fO.js";import{P as Ie}from"./PptStage-BvqwIU9a.js";import{l as qs,k as Ae,b as A,y as Ue,J as He,aG as _s,P as Pe,I as se,aH as Vs,W as Bs,w as js,a8 as ie,S as et,C as b,e as ze,M as rt,B as lt,c as G,d as yt,aI as kt,a5 as Ce,az as Dt,a as Os,A as Ke,f as ne,O as re,E as Is,Q as Pt,a6 as qt,a7 as oe,G as Vt,ai as Us,aJ as Hs,aK as Ks,aL as Ws,aM as Ys,a0 as rs,v as Qs,F as Xs,a3 as Zs}from"./three-engine-DlklYyQ-.js";import{a as $s,b as Js,P as ti,X as ei,n as si}from"./icons-landing-BqMW6mY9.js";import{gd as ii,cx as oi,cz as ai,bp as ni,cl as ri}from"./icons-DXqDDYxY.js";import"./inventoryLibrary-JIgAOZtn.js";import"./storyFlow-Dd_s89jg.js";import"./larch-math-DJle6MD3.js";import"./stage-D0VT5eBG.js";import"./rpg-core-Ds8S2f30.js";import"./live2d-Bt1WlY5L.js";import"./preload-helper-BXl3LOEh.js";import"./mediaProxy-L28bSEXy.js";import"./meshAvatarUrl-kr3S-5dS.js";import"./builtInPlugins-BQIp6NF8.js";import"./assetLicenses-0Qd4noRF.js";import"./akarionMedia-VuQ8yJcu.js";import"./pluginManifest-CEm2vYS4.js";import"./pluginCategories-B1BecukS.js";import"./plugin-D4kSgnXx.js";import"./gameLang-DiZQPQo5.js";import"./rpgLibrary-BWGbw72f.js";import"./pixelFxInfo-BsD11Ef1.js";import"./rpgSheet-Boa3wbMM.js";import"./rpg-skill-gates-DpFWxWZK.js";/* empty css                        */const St=40,q=Math.PI/180,li=.45,ci=30,$t=4e5,ct=at/2,st=ht/2,hi=.74,We=["fly","orbit","dive","zoom","rise"],ui={none:-1,dust:0,fireflies:1,snow:2,petals:3,confetti:4,stars:5,bubbles:6,rain:7},Ye=240,ls=70,di=77.96*q,fi=.82,cs=6,_t=3600,pi=5600,mi=2100,vi=16*q,Mt=ht/2+40,T=(f,t,e)=>Math.max(t,Math.min(e,f)),V=(f,t,e)=>{const s=T((e-f)/(t-f),0,1);return s*s*(3-2*s)},j=(f,t,e)=>f+(t-f)*e;function ce(f,t,e,s){const a=(o,r,n)=>((1-3*r+3*o)*n+(3*r-6*o))*n*n+3*o*n,i=(o,r,n)=>3*(1-3*r+3*o)*n*n+2*(3*r-6*o)*n+3*o;return o=>{if(o<=0)return 0;if(o>=1)return 1;let r=o;for(let n=0;n<6;n+=1){const h=i(f,e,r);if(Math.abs(h)<1e-5)break;r=T(r-(a(f,e,r)-o)/h,0,1)}return a(t,s,r)}}const Te=ce(.46,0,.22,1),Qe=ce(.4,0,.12,1),nt=ce(.45,0,.55,1),yi=f=>1-(1-f)**3,Xe=(f,t=1.25)=>1+(t+1)*(f-1)**3+t*(f-1)**2;function U(f,t){let e=Math.imul(f+1,2654435761)^Math.imul(t+7,2246822507);return e^=e>>>15,e=Math.imul(e,739982445),e^=e>>>12,e=Math.imul(e,695872825),e^=e>>>15,(e>>>0)/4294967296}const it=(f,t)=>{const e=/^#[0-9a-f]{8}$/i.test(f)?f.slice(0,7):f;return/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(e)?e:t};function hs(f,t,e){const s=t>1?fi*(1-2*(f+.5)/t):0,a=Math.sqrt(1-s*s),i=f*di;return e.set(Math.sin(i)*a,s,Math.cos(i)*a)}function le(f,t){return t.set(0,1,0).addScaledVector(f,-f.y),t.lengthSq()>1e-6?t.normalize():t.set(0,0,-1)}const Ze=new Map;function ae(f){const t=Ze.get(f);if(t)return t;const e=Array.from({length:f},(r,n)=>hs(n,f,new A)),s=e.map(r=>le(r,new A)),a=e.map((r,n)=>new A().crossVectors(s[n],r)),i=new A;let o=Math.max(3e3,700*Math.sqrt(f));for(let r=0;r<60;r+=1){let n=!1;for(let h=0;h<f&&!n;h+=1)for(let l=h+1;l<f;l+=1)if(!(e[h].dot(e[l])<.2)&&(i.copy(e[l]).sub(e[h]).multiplyScalar(o+ls),Math.abs(i.dot(a[h]))<at+230&&Math.abs(i.dot(s[h]))<ht+220||Math.abs(i.dot(a[l]))<at+230&&Math.abs(i.dot(s[l]))<ht+220)){n=!0;break}if(!n)break;o*=1.045}return o=Math.round(o),Ze.set(f,o),o}const us=f=>Math.max(4200,Math.max(f,cs)*(at+560)/(Math.PI*2)),gi=f=>Math.PI*2/Math.max(f,cs),wi=f=>Math.sin(f*.55)*1300;function xi(f,t){const e=[],s=(f-1)/2,a=[];if(t==="globe"){const i=ae(f)+ls,o=new A,r=new A,n=new A,h=new re;for(let l=0;l<f;l+=1)hs(l,f,o),le(o,r),n.crossVectors(r,o),e.push({position:o.clone().multiplyScalar(i),quaternion:new Pt().setFromRotationMatrix(h.makeBasis(n,r,o))});return e}for(let i=0;i<f;i+=1){const o=new A;let r=0,n=0,h=0;if(t==="ring"){const l=us(f),d=i*gi(f);o.set(l*Math.sin(d),0,-l*Math.cos(d)),r=-d}else if(t==="tunnel")o.set(0,0,-i*_t);else if(t==="voyage"){const l=i%2?-1:1;o.set(wi(i)+l*mi,0,-i*pi),r=-l*vi}else if(t==="line")o.set(i*3100,Math.sin(i*1.3)*120,i%2?-300:0),r=(i%2?-5:5)*q;else if(t==="arc"){const d=(i-s)*15*q;o.set(11e3*Math.sin(d),(i-s)*230,11e3-11e3*Math.cos(d)),r=-d}else if(t==="spiral"){const d=i*36*q;o.set(4700*Math.sin(d),(i-s)*640,4700*Math.cos(d)-4700),r=d}else if(t==="stairs")o.set(i*2600,i*1300,-i*420),r=-7*q;else if(t==="zigzag"){const l=i%2?1:-1;o.set(l*2e3,i*160,-i*2600),r=-l*16*q}else{if(i>0){const l=a[i-1];for(let d=0;d<14;d+=1){const u=U(i,d*3)*Math.PI*2,p=3e3+U(i,d*3+1)*1300+d*260;if(o.set(l.x+Math.cos(u)*p,l.y+Math.sin(u)*p*.72,0),a.every(m=>Math.abs(m.x-o.x)>2350||Math.abs(m.y-o.y)>1420))break}}a.push(o.clone()),o.z=(U(i,91)-.5)*1400,r=(U(i,92)-.5)*20*q,n=(U(i,93)-.5)*10*q,h=(U(i,94)-.5)*6*q}e.push({position:o,quaternion:new Pt().setFromEuler(new Zs(n,r,h,"YXZ"))})}return e}const Y=(f,t,e,s,a,i,o,r,n,h)=>({zenith:new b(f),horizon:new b(t),ground:new b(e),sun:new b(s),cloudLit:new b(a),cloudShade:new b(i),lift:o,turn:r,stars:n,cloud:h}),Jt=[Y("#191642","#6a4a93","#2b2350","#c9a4ff","#9a84d2","#2d2658",.05,-.9,.7,.75),Y("#3a5a9f","#ffb680","#6d5a78","#ffd9a0","#ffdcc0","#8f7397",.09,-.5,.05,.9),Y("#2e7ed6","#c4e6f8","#86aecb","#fff6dc","#ffffff","#aec7de",.52,.1,0,1),Y("#3c4192","#f39070","#5e4c74","#ffba8c","#ffc8ac","#6e547f",.07,.75,.08,.9),Y("#050817","#1b2954","#0a0e22","#b9c9ff","#3c4c80","#0d1230",.36,1.25,1,.6),Y("#8f6436","#ffe2a6","#99703f","#fff0c4","#fff2d6","#bd9160",.16,1.7,0,.85)],te=[Y("#5aa6e4","#e4f3f6","#2a86a8","#fff3d6","#ffffff","#bcd6e6",.3,-.75,0,.5),Y("#2c86da","#cdeef8","#1672a0","#fffbe8","#ffffff","#b4d0e4",.58,.05,0,.45),Y("#5f86c8","#ffdcae","#2f7190","#ffd392","#fff1da","#c9a08e",.17,.85,0,.55)],$e=Y("#050a1c","#172a4d","#071426","#dfe8ff","#34476f","#0c1630",.2,.35,.9,.22),bi=Y("#b7a8ff","#fff3df","#ffdcea","#fff7e8","#ffffff","#ffc0dc",.42,.5,0,.9),ki=Y("#221a52","#f29ac0","#3a2460","#ffd9ec","#ffd6ea","#8a4a9c",.3,.5,.55,.75),Je=Y("#05060e","#16204a","#020207","#a9bcff","#3c4c80","#0d1230",0,0,.5,0);function gt(f,t,e,s){f.zenith.copy(t.zenith).lerp(e.zenith,s),f.horizon.copy(t.horizon).lerp(e.horizon,s),f.ground.copy(t.ground).lerp(e.ground,s),f.sun.copy(t.sun).lerp(e.sun,s),f.cloudLit.copy(t.cloudLit).lerp(e.cloudLit,s),f.cloudShade.copy(t.cloudShade).lerp(e.cloudShade,s),f.lift=j(t.lift,e.lift,s),f.turn=j(t.turn,e.turn,s),f.stars=j(t.stars,e.stars,s),f.cloud=j(t.cloud,e.cloud,s)}const ds=`
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash21(i), hash21(i + vec2(1., 0.)), f.x), mix(hash21(i + vec2(0., 1.)), hash21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= .5; } return s; }
`,Si=`
varying vec3 vDir;
void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
`,Mi=`
uniform float uKind, uTime, uCloud, uIsles;
uniform vec3 uZenith, uHorizon, uGround, uSun, uCloudLit, uCloudShade, uSunDir, uTintA, uTintB;
varying vec3 vDir;
${ds}
// 軟糖世界的雲：幾顆圓疊成一朵。q.x 是方位（一圈 8 格）、q.y 是高度；回傳 0…1 的厚度，shade 是由下往上的明暗。
float candyPuff(vec2 q, out float shade) {
  float best = 0.; shade = 0.;
  vec2 cell = floor(q);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 id = vec2(mod(c.x, 8.), c.y);
      if (hash21(id + 3.1) > uCloud * .6) continue;
      vec2 o = c + vec2(.3 + .4 * hash21(id + 7.7), .3 + .4 * hash21(id + 1.3));
      float s = .24 + .17 * hash21(id + 5.9);
      vec2 p = (q - o) * vec2(2.36, 1.);
      float d = max(max(1. - length(p) / s, 1. - length(p - vec2(-.82 * s, -.3 * s)) / (s * .66)), max(1. - length(p - vec2(.86 * s, -.28 * s)) / (s * .72), 1. - length(p - vec2(.22 * s, .44 * s)) / (s * .6)));
      d = min(d, (p.y + s * .66) / s * 2.6);
      if (d > best) { best = d; shade = clamp(p.y / s * .7 + .55, 0., 1.); }
    }
  }
  return best;
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col;
  if (uKind < .5) {
    col = mix(uHorizon, uZenith, pow(smoothstep(0., 1., max(h, 0.)), .55));
    col = mix(col, uGround, smoothstep(0., -.4, h));
    col = mix(col, uHorizon, exp(-abs(h) * 9.) * .55);
    float sd = max(dot(d, uSunDir), 0.);
    col += uSun * (pow(sd, 900.) * 1.1 + pow(sd, 70.) * .16 + pow(sd, 7.) * .09);
    if (h > -.06 && uCloud > .01) {
      vec2 uv = d.xz / (h + .16) * .5 + vec2(uTime * .0055, uTime * .0018);
      float base = fbm(uv * 1.35);
      float detail = fbm(uv * 3.1 + base);
      float cover = smoothstep(.5, .84, base * .78 + detail * .34);
      float lit = clamp(.56 + 1.5 * (base - fbm(uv * 1.35 + uSunDir.xz * .16)), 0., 1.);
      vec3 cloud = mix(uCloudShade, uCloudLit, lit) + uSun * pow(sd, 8.) * .22;
      col = mix(col, cloud, cover * smoothstep(-.02, .24, h) * uCloud * .92);
    }
    if (uIsles > .5 && h > -.006 && h < .06) {
      // 海平線上幾座很遠的島：只有剪影，被海上的霧吃掉一半。
      float az = atan(d.z, d.x);
      float isle = 0.;
      for (int i = 0; i < 6; i++) {
        float fi = float(i);
        float at = (hash21(vec2(fi, 3.7)) * 2. - 1.) * 3.14159;
        float wide = .05 + hash21(vec2(fi, 9.1)) * .1;
        float off = abs(atan(sin(az - at), cos(az - at))) / wide;
        float ridge = (.011 + hash21(vec2(fi, 5.3)) * .02) * exp(-off * off) * (.62 + .5 * vnoise(vec2(az * 46. + fi * 9., fi)));
        isle = max(isle, smoothstep(0., .0022, ridge - max(h, 0.)) * step(off, 1.7));
      }
      col = mix(col, mix(uHorizon, uGround * .55 + uZenith * .2, .42), isle * .82);
    }
  } else if (uKind < 1.5) {
    col = mix(uGround, uZenith, smoothstep(-1., 1., h));
    float n1 = fbm(d.xz * 1.5 + d.y * 1.9 + uTime * .004);
    float n2 = fbm(d.xy * 1.8 - d.z * 1.6 + 7.3 - uTime * .003);
    col += uTintA * smoothstep(.42, .92, n1) * .15;
    col += uTintB * smoothstep(.48, .95, n2) * .09;
    col += uHorizon * exp(-pow(dot(d, normalize(vec3(.35, .8, -.48))), 2.) * 14.) * .42;
  } else if (uKind < 2.5) {
    col = h > 0. ? mix(uHorizon, uZenith, pow(h, .6)) : mix(uHorizon, uGround, pow(-h, .45));
    col = mix(col, uHorizon, exp(-abs(h) * 14.) * .4);
  } else if (uKind < 3.5) {
    col = mix(uGround, uZenith, smoothstep(-.9, .9, h));
  } else if (uKind < 4.5) {
    // 軟糖：奶油色的地平線 → 粉紅 → 薰衣草紫；太陽只是一團柔光。
    col = mix(uHorizon, uCloudShade, smoothstep(-.06, .46, h) * .9);
    col = mix(col, uZenith, smoothstep(.26, 1., h));
    col = mix(col, uGround, smoothstep(-.04, -.75, h));
    float sd = max(dot(d, uSunDir), 0.);
    col += uSun * (pow(sd, 44.) * .1 + pow(sd, 6.) * .06);
    if (uCloud > .01) {
      float shade;
      float puff = candyPuff(vec2(atan(d.z, d.x) / 6.28318 * 8. + uTime * .0035, (h - .03) * 3.), shade);
      float cover = smoothstep(0., .13, puff) * smoothstep(-.62, -.36, h) * smoothstep(.9, .62, h);
      col = mix(col, mix(mix(uCloudShade, uZenith, .3), uCloudLit, smoothstep(.1, .78, shade)), cover * .94);
    }
  } else {
    // 光速：幾乎全黑，只有前方（uSunDir）遠遠一點光。
    col = mix(uGround, uZenith, smoothstep(-1., 1., h));
    float n1 = fbm(d.xz * 1.3 + d.y * 1.7 + uTime * .003);
    col += uTintA * smoothstep(.5, .95, n1) * .05;
    float ahead = max(dot(d, uSunDir), 0.);
    col += uHorizon * (pow(ahead, 10.) * .13 + pow(ahead, 70.) * .26) + uTintB * pow(ahead, 24.) * .04;
  }
  col += (hash21(gl_FragCoord.xy) - .5) / 255.;
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}
`,ts=`
varying vec3 vWorld;
void main() { vec4 world = modelMatrix * vec4(position, 1.); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }
`,Ai=`
uniform float uKind, uTime;
uniform vec3 uHorizon, uZenith, uGround, uSun, uSunDir, uLine;
varying vec3 vWorld;
${ds}
float grid(vec2 p, float cell) { vec2 g = abs(fract(p / cell - .5) - .5) / fwidth(p / cell); return 1. - min(min(g.x, g.y), 1.); }
void main() {
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 V = toEye / dist;
  float haze = 1. - exp(-pow(dist * .000038, 2.));
  vec3 col; float alpha = 1.;
  if (uKind < .5) {
    float lines = max(grid(vWorld.xz, 800.) * .5, grid(vWorld.xz, 4000.));
    alpha = lines * .16 * (1. - haze) * smoothstep(.0, .06, V.y);
    col = uLine;
  } else if (uKind < 1.5) {
    vec2 p = vWorld.xz * .00042;
    float t = uTime * .22;
    float e = .9;
    float w0 = fbm(p * 3. + vec2(t, t * .6));
    float wx = fbm((p + vec2(e * .01, 0.)) * 3. + vec2(t, t * .6));
    float wz = fbm((p + vec2(0., e * .01)) * 3. + vec2(t, t * .6));
    vec3 N = normalize(vec3((w0 - wx) * 5., 1., (w0 - wz) * 5.));
    float fres = pow(1. - max(dot(V, N), 0.), 3.);
    col = mix(uGround, uHorizon, clamp(fres * 1.1 + .08, 0., 1.));
    vec3 R = reflect(-V, N);
    float glint = pow(max(dot(R, uSunDir), 0.), 90.);
    col += uSun * glint * .6;
    col += (w0 - .5) * .035;
    col = mix(col, uHorizon, haze);
  } else {
    vec2 p = vWorld.xz;
    float t = uTime;
    // 遠處的浪壓平一點：不然地平線附近會閃。
    float calm = 1. / (1. + dist * .00016);
    vec2 d1 = vec2(.8, .6), d2 = vec2(-.5, .866), d3 = vec2(.196, -.98);
    vec2 g = d1 * cos(dot(d1, p) * .0034 + t * .5) * .1 + d2 * cos(dot(d2, p) * .0061 + t * .68) * .075 + d3 * cos(dot(d3, p) * .011 + t * .9) * .05;
    vec2 q = p * .0031 + vec2(t * .05, t * .034);
    float n0 = fbm(q), nx = fbm(q + vec2(.05, 0.)), nz = fbm(q + vec2(0., .05));
    g += vec2(n0 - nx, n0 - nz) * 2.6;
    vec3 N = normalize(vec3(g.x * calm, 1., g.y * calm));
    float fres = pow(1. - max(dot(V, N), 0.), 4.);
    vec3 R = reflect(-V, N); R.y = abs(R.y);
    vec3 mirror = mix(uHorizon, uZenith, pow(clamp(R.y, 0., 1.), .5));
    col = mix(uGround, mirror, clamp(.08 + fres * .86, 0., 1.));
    // 太陽（夜裡是月亮）在水面上拉出來的那一道碎光。
    float spec = pow(max(dot(R, uSunDir), 0.), 150.);
    float sparkle = smoothstep(.3, .85, vnoise(p * .016 + vec2(t * .7, -t * .5)));
    col += uSun * spec * (.3 + sparkle) * .8;
    col += (n0 - .5) * .05 * calm;
    col = mix(col, uHorizon, haze);
  }
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`,zi=`
attribute vec4 aSeed;
uniform float uTime, uScale, uDpr;
uniform vec3 uEye;
varying float vAlpha;
void main() {
  vec3 box = vec3(15000., 9000., 15000.);
  vec3 p = aSeed.xyz * box + vec3(sin(uTime * .05 + aSeed.w * 40.) * 240., uTime * (5. + aSeed.w * 9.), cos(uTime * .04 + aSeed.x * 30.) * 240.);
  p = mod(p - uEye + box * .5, box) - box * .5;
  float edge = smoothstep(.5, .36, max(max(abs(p.x) / box.x, abs(p.y) / box.y), abs(p.z) / box.z));
  vec4 mv = viewMatrix * vec4(p + uEye, 1.);
  float depth = -mv.z;
  vAlpha = edge * smoothstep(500., 1800., depth) * (.35 + .65 * aSeed.w);
  gl_PointSize = clamp((14. + aSeed.w * 26.) * uScale / max(depth, 1.), 1.2 * uDpr, 14. * uDpr);
  gl_Position = projectionMatrix * mv;
}
`,Ti=`
uniform vec3 uColor; uniform float uOpacity;
varying float vAlpha;
void main() {
  float a = smoothstep(.5, .08, length(gl_PointCoord - .5)) * vAlpha * uOpacity;
  if (a < .003) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}
`,Pi=`
attribute vec4 aSeed;
uniform float uTime, uDpr;
varying float vAlpha; varying float vHue;
void main() {
  float twinkle = .62 + .38 * sin(uTime * (.6 + aSeed.w * 1.7) + aSeed.x * 80.);
  vAlpha = twinkle * (.35 + .65 * aSeed.w * aSeed.w);
  vHue = aSeed.y;
  gl_PointSize = (1.1 + aSeed.w * aSeed.w * 2.6) * uDpr;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Ci=`
uniform float uOpacity;
varying float vAlpha; varying float vHue;
void main() {
  float a = smoothstep(.5, .0, length(gl_PointCoord - .5)) * vAlpha * uOpacity;
  if (a < .003) discard;
  gl_FragColor = vec4(mix(vec3(.74, .82, 1.), vec3(1., .93, .82), vHue), a);
  #include <colorspace_fragment>
}
`,es=`
attribute float aSize; attribute float aAlpha; attribute float aGlow;
uniform float uScale, uDpr;
varying float vAlpha; varying float vGlow;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  float depth = max(-mv.z, 1.);
  vAlpha = aAlpha * smoothstep(120., 500., depth); vGlow = aGlow;
  gl_PointSize = clamp(aSize * uScale / depth, (aGlow > .5 ? 9. : 2.4) * uDpr, 160. * uDpr);
  gl_Position = projectionMatrix * mv;
}
`,ss=`
uniform vec3 uColor, uHot;
varying float vAlpha; varying float vGlow;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  float a; vec3 col = uColor;
  if (vGlow > .5) {
    // 中心白熱、外圈是重點色，再往外一圈淡淡的光暈。
    float core = smoothstep(.36, .2, r);
    a = max(core, pow(max(0., 1. - r), 2.2) * .7);
    col = mix(uColor, uHot, smoothstep(.3, .04, r) * .92);
  } else {
    // 一般的點是實心的；vGlow 在中間（載具尾巴的水花、煙）是整顆柔邊的。
    a = smoothstep(1., vGlow > .1 ? 0. : .72, r);
  }
  a *= vAlpha;
  if (a < .003) discard;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`,Fi=`
attribute vec4 aSeed;
uniform float uTime, uMode, uFade, uBurst, uScale, uCalm, uDpr;
uniform vec3 uTintA, uTintB, uTintC, uTintD;
varying vec4 vColor; varying float vSpin;
void main() {
  // 盒子比這一頁大一圈、往鏡頭這邊多一點：大部分的粒子都落在看得到的地方。
  vec3 box = vec3(3000., 1800., 1500.);
  vec3 s = aSeed.xyz; float r = aSeed.w; float t = uTime;
  vec3 p = (s - .5) * box;
  float size = 8., a = 1., spin = 0., keep = 1.;
  vec3 tint = uTintA;
  bool burst = false;
  if (uMode < .5) {
    keep = step(r, .6);
    p += vec3(sin(t * .13 + r * 40.) * 140., t * (4. + r * 10.), cos(t * .11 + s.x * 31.) * 140.);
    size = 8. + r * 16.; a = .42 + .24 * sin(t * .5 + s.y * 50.); tint = mix(uTintA, uTintC, .5);
  } else if (uMode < 1.5) {
    keep = step(r, .3);
    p += vec3(sin(t * .31 + r * 90.) * 260. + sin(t * .83 + s.y * 20.) * 70., cos(t * .27 + s.x * 70.) * 200. + sin(t * .71 + r * 33.) * 60., sin(t * .23 + s.z * 50.) * 240.);
    float blink = smoothstep(.1, .8, sin(t * (.9 + r * 4.4) + s.x * 60.) * .5 + .5);
    size = 60. + r * 150.; a = .2 + .8 * blink; tint = mix(uTintA, vec3(1., .9, .45), .55);
  } else if (uMode < 2.5) {
    keep = step(r, .8);
    p.y -= t * (90. + r * 90.); p.x += sin(t * .5 + r * 50.) * 110. + t * 18.; p.z += cos(t * .4 + s.x * 40.) * 80.;
    size = 12. + r * r * 26.; a = .7 + .3 * r; tint = mix(vec3(1.), uTintA, .08);
  } else if (uMode < 3.5) {
    keep = step(r, .34);
    p.y -= t * (70. + r * 160.); p.x += sin(t * .7 + r * 60.) * 220. + t * 34.; p.z += cos(t * .6 + s.y * 40.) * 160.;
    size = 40. + r * 90.; a = .94; spin = t * (.6 + r * 4.) + r * 40.; tint = mix(uTintA, vec3(1.), .2 + .4 * s.z);
  } else if (uMode < 4.5) {
    burst = true;
    float tau = max(uBurst - r * .22, 0.);
    float side = step(.5, s.x) * 2. - 1.;
    vec3 dir = normalize(vec3(-side * (.2 + s.y * .8), 1.15 + s.z * .7, (fract(r * 13.7) - .5) * 1.1));
    float speed = 2700. + 2300. * fract(r * 7.3);
    float k = 1.5;
    float glide = (1. - exp(-k * tau)) / k;
    p = vec3(side * 1150., -640., 220.) + dir * speed * glide - vec3(0., 880. * (tau - glide), 0.);
    p += vec3(sin(tau * 4. + r * 30.), 0., cos(tau * 3.3 + r * 20.)) * 70. * min(tau, 1.);
    size = 26. + 20. * fract(r * 3.7); spin = tau * (4. + 8. * fract(r * 5.1)) + r * 30.;
    a = step(.001, tau) * (1. - smoothstep(3., 4.6, tau));
    float pick = fract(r * 9.7) * 4.;
    tint = pick < 1. ? uTintA : pick < 2. ? uTintB : pick < 3. ? uTintC : uTintD;
  } else if (uMode < 5.5) {
    keep = step(r, .34);
    p += vec3(sin(t * .07 + r * 20.), cos(t * .06 + s.x * 20.), 0.) * 40.;
    float twinkle = pow(sin(t * (.7 + r * 3.) + s.y * 60.) * .5 + .5, 2.);
    size = 60. + r * 260.; a = .15 + .85 * twinkle; tint = mix(uTintA, vec3(1.), .6);
  } else if (uMode < 6.5) {
    keep = step(r, .3);
    p.y += t * (80. + r * 260.); p.x += sin(t * .9 + r * 40.) * 60.;
    size = 40. + r * r * 900.; a = .85; tint = mix(uTintA, vec3(1.), .5);
  } else {
    p.y -= t * (2300. + r * 900.); p.x -= t * 280.;
    size = 110. + r * 80.; a = .4 + .3 * r; tint = mix(vec3(.82, .88, 1.), uTintA, .25);
  }
  if (!burst) {
    p = mod(p + box * .5, box) - box * .5;
    a *= smoothstep(.5, .42, max(max(abs(p.x) / box.x, abs(p.y) / box.y), abs(p.z) / box.z));
    p.z += 250.;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / max(clip.w, .001);
  // 飄到紙前面、又剛好蓋在頁面上的那幾顆淡下去：字永遠讀得清楚。
  float over = step(abs(ndc.x), .94) * step(abs(ndc.y), .94) * step(0., p.z);
  a *= mix(1., uCalm, over * (burst ? .0 : 1.));
  float depth = -mv.z;
  a *= smoothstep(180., 620., depth);
  vColor = vec4(tint, a * uFade * keep);
  vSpin = spin;
  gl_PointSize = keep * clamp(size * uScale / max(depth, 1.), 0., 110. * uDpr);
  gl_Position = clip;
}
`,Ei=`
uniform float uMode;
varying vec4 vColor; varying float vSpin;
void main() {
  if (vColor.a < .004) discard;
  vec2 q = gl_PointCoord - .5;
  float c = cos(vSpin), s = sin(vSpin);
  vec2 rq = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  vec3 col = vColor.rgb; float a;
  if (uMode < .5) { a = smoothstep(.5, .05, length(q)); }
  else if (uMode < 1.5) { float r = length(q) * 2.; a = min(1., pow(max(0., 1. - r), 2.6) * .9 + smoothstep(.16, .06, r)); col = mix(col, vec3(1., 1., .86), smoothstep(.3, 0., r)); }
  else if (uMode < 2.5) { a = smoothstep(.5, .16, length(q)); }
  else if (uMode < 3.5) { vec2 e = rq / vec2(.46, .12 + .16 * abs(sin(vSpin * 1.7))); a = smoothstep(1., .84, length(e)); col *= .84 + .16 * smoothstep(-.3, .3, rq.x); }
  else if (uMode < 4.5) { float flip = abs(sin(vSpin * 1.3)); vec2 e = abs(rq) / vec2(.42, .08 + .2 * flip); a = step(max(e.x, e.y), 1.); col *= .78 + .22 * flip; }
  else if (uMode < 5.5) { vec2 e = abs(q) * 2.; a = min(1., pow(max(0., 1. - (e.x * e.y * 42. + (e.x + e.y) * .9)), 1.5) + smoothstep(.14, 0., length(q)) * .9); }
  else if (uMode < 6.5) { float r = length(q) * 2.; a = smoothstep(1., .94, r) * (smoothstep(.74, .93, r) * .8 + .1) + smoothstep(.17, .05, length(q - vec2(-.16, -.17))) * .7; }
  else { a = smoothstep(.03, 0., abs(q.x + q.y * .12)) * smoothstep(.5, .1, abs(q.y)); }
  a *= vColor.a;
  if (a < .004) discard;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`,Ri=`
varying vec3 vObj, vNormalW, vWorld;
void main() {
  vObj = position;
  vec4 world = modelMatrix * vec4(position, 1.);
  vWorld = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Li=`
uniform vec3 uBase, uLine, uRim;
uniform float uAlpha, uHalo, uGlow;
varying vec3 vObj, vNormalW, vWorld;
float gridLine(float v, float fw) { return 1. - min(abs(fract(v - .5) - .5) / max(fw, 1e-5), 1.); }
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float facing = abs(dot(V, normalize(vNormalW)));
  if (uHalo > .5) {
    // 外面那層：只在球的輪廓附近亮，往外、往裡都淡掉。
    float a = smoothstep(0., .34, facing) * (1. - smoothstep(.34, .8, facing)) * uAlpha;
    gl_FragColor = vec4(uRim, a);
  } else {
    vec3 n = normalize(vObj);
    const float STEP = .261799;
    float lat = asin(clamp(n.y, -1., 1.)) / STEP;
    float lonA = atan(n.z, n.x), lonB = atan(-n.z, -n.x);
    float lines = max(gridLine(lat, fwidth(lat)), gridLine(lonA / STEP, min(fwidth(lonA), fwidth(lonB)) / STEP) * smoothstep(.985, .9, abs(n.y)));
    // 貼著輪廓的格線擠在一起：淡掉。
    lines *= smoothstep(.03, .28, facing);
    float fres = pow(1. - facing, 2.6);
    vec3 col = uBase + uLine * lines * .5 + uRim * fres * uGlow;
    gl_FragColor = vec4(col, uAlpha * (.55 + .45 * fres) + lines * .2);
  }
  #include <colorspace_fragment>
}
`,Gi=`
uniform vec3 uBase, uLine, uAccent;
uniform float uRadius, uAlpha;
varying vec3 vWorld;
float ringLine(float r, float at, float wide) { float fw = max(fwidth(r), 1e-4); return 1. - smoothstep(wide, wide + fw * 1.5, abs(r - at)); }
void main() {
  float r = length(vWorld.xz);
  float edge = 1. - smoothstep(uRadius + 700., uRadius + 1900., r);
  float rings = 0.;
  for (int i = 1; i <= 3; i++) rings = max(rings, ringLine(r, uRadius * float(i) / 4., 3.));
  float stand = ringLine(r, uRadius, 9.);
  float lip = ringLine(r, uRadius + 1150., 4.);
  vec3 col = mix(uBase, uLine, clamp(rings * .34 + lip * .5, 0., 1.));
  col = mix(col, uAccent, stand * .9);
  float alpha = (uAlpha + rings * .12 + lip * .2 + stand * .5) * edge;
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`,Ni=`
attribute vec4 aSeed; attribute vec2 aCorner;
uniform float uTime, uAmount, uLength, uDpr;
uniform vec3 uEye, uDir;
uniform vec2 uRes;
varying float vAlpha; varying float vAcross; varying float vHue;
void main() {
  vec3 box = vec3(10000., 6400., 11000.);
  vec3 p = aSeed.xyz * box - uDir * uTime * (18. + aSeed.w * 34.);
  p = mod(p - uEye + box * .5, box) - box * .5;
  float edge = smoothstep(.5, .34, max(max(abs(p.x) / box.x, abs(p.y) / box.y), abs(p.z) / box.z));
  float len = 12. + aSeed.w * 26. + uLength * (.45 + aSeed.w);
  vec4 ca = projectionMatrix * viewMatrix * vec4(p + uEye - uDir * len, 1.);
  vec4 cb = projectionMatrix * viewMatrix * vec4(p + uEye + uDir * len, 1.);
  float depth = min(ca.w, cb.w);
  vec2 along = (cb.xy / max(cb.w, 1.) - ca.xy / max(ca.w, 1.)) * uRes;
  float l = length(along);
  along = l > .001 ? along / l : vec2(1., 0.);
  vec4 c = mix(ca, cb, aCorner.x);
  c.xy += vec2(-along.y, along.x) * aCorner.y * (.9 + aSeed.w * .9) * uDpr / uRes * 2. * c.w;
  vAlpha = edge * smoothstep(260., 1300., depth) * (.2 + .8 * uAmount) * (.3 + .7 * aSeed.w);
  vAcross = aCorner.y; vHue = fract(aSeed.w * 7.3);
  gl_Position = depth > 40. ? c : vec4(2., 2., 2., 1.);
}
`,Di=`
uniform vec3 uColor, uColor2;
varying float vAlpha; varying float vAcross; varying float vHue;
void main() {
  float a = (1. - abs(vAcross)) * vAlpha;
  if (a < .003) discard;
  gl_FragColor = vec4(mix(uColor, uColor2, step(.7, vHue)), a);
  #include <colorspace_fragment>
}
`,qi=`
attribute vec4 aSeed;
uniform float uTime, uScale, uDpr;
uniform vec3 uEye;
varying float vAlpha; varying float vKind; varying float vSpin; varying float vTint;
void main() {
  vec3 box = vec3(13000., 5600., 13000.);
  vec3 p = aSeed.xyz * box + vec3(sin(uTime * .07 + aSeed.w * 30.) * 320., uTime * (12. + aSeed.w * 16.), cos(uTime * .06 + aSeed.x * 20.) * 320.);
  p = mod(p - uEye + box * .5, box) - box * .5;
  float edge = smoothstep(.5, .36, max(max(abs(p.x) / box.x, abs(p.y) / box.y), abs(p.z) / box.z));
  vec4 mv = viewMatrix * vec4(p + uEye, 1.);
  float depth = -mv.z;
  vAlpha = edge * smoothstep(1300., 2800., depth);
  vKind = floor(fract(aSeed.w * 5.7) * 2.999);
  vSpin = sin(uTime * (.3 + aSeed.x * .5) + aSeed.y * 20.) * .32;
  vTint = aSeed.z;
  gl_PointSize = clamp((170. + aSeed.w * 200.) * uScale / max(depth, 1.), 6. * uDpr, 70. * uDpr);
  gl_Position = projectionMatrix * mv;
}
`,_i=`
uniform vec3 uPink, uViolet, uButter;
uniform float uOpacity;
varying float vAlpha; varying float vKind; varying float vSpin; varying float vTint;
float dot2(vec2 v) { return dot(v, v); }
float sdHeart(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.) return sqrt(dot2(p - vec2(.25, .75))) - .3535534;
  return sqrt(min(dot2(p - vec2(0., 1.)), dot2(p - .5 * max(p.x + p.y, 0.)))) * sign(p.x - p.y);
}
float sdStar(vec2 p, float r, float rf) {
  const vec2 k1 = vec2(.809016994, -.587785252);
  const vec2 k2 = vec2(-.809016994, -.587785252);
  p.x = abs(p.x);
  p -= 2. * max(dot(k1, p), 0.) * k1;
  p -= 2. * max(dot(k2, p), 0.) * k2;
  p.x = abs(p.x);
  p.y -= r;
  vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0., 1.);
  float h = clamp(dot(p, ba) / dot(ba, ba), 0., r);
  return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}
void main() {
  vec2 q = (gl_PointCoord - .5) * vec2(2., -2.);
  float c = cos(vSpin), s = sin(vSpin);
  q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  float sd; vec3 col;
  if (vKind < .5) { sd = sdHeart(q * .68 + vec2(0., .56)) / .68; col = mix(uPink, uViolet, step(.72, vTint)); }
  else if (vKind < 1.5) { sd = sdStar(q, .62, .52) - .16; col = mix(uButter, uPink, step(.8, vTint)); }
  else { vec2 e = abs(q); sd = (e.x * e.y * 9. + (e.x + e.y) * .5) - .46; col = mix(vec3(1.), uButter, .35); }
  float a = smoothstep(.05, -.03, sd) * vAlpha * uOpacity;
  if (a < .004) discard;
  // 裡面亮一點點，像軟糖的反光。
  col = mix(col, vec3(1.), smoothstep(-.1, -.5, sd) * .22);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;function Vi(f,t){const e=new Vt,s=new Vt;e.add(s);const a=[],i=()=>{const u=new rs().setFromObject(s),p=u.getSize(new A),m=1/Math.max(p.x,p.y,p.z,.001);s.scale.setScalar(m),s.position.copy(u.getCenter(new A)).multiplyScalar(-m)},o=(u,p=!1)=>{const m=p?new se({color:u,side:ne}):new Dt({color:u,flatShading:!0,side:ne});return a.push(m),m},r=(u,p,m=0,v=0,x=0,y=s)=>{a.push(u);const k=new rt(u,p);return k.position.set(m,v,x),y.add(k),k},n=(u,p)=>{const m=new lt;return m.setAttribute("position",new G(new Float32Array(u),3)),m.setIndex(p),m},h=new b(t.accent);let l=null,d=null;if(f==="ship"){const u=s,p=o("#8f5a38"),m=o("#6a4029"),v=o("#fff6e2"),x=o("#f4e4c4"),y=[-.5,-.32,.08,.36,.54],k=[.11,.155,.165,.1,.004],M=[.2,.12,.1,.13,.21],P=[.05,.08,.09,.035,.002],z=[.03,-.07,-.1,-.06,.1],B=[];y.forEach((_,R)=>B.push(_,M[R],k[R],_,M[R],-k[R],_,z[R],P[R],_,z[R],-P[R]));const H=[],K=(_,R,L,Q)=>H.push(_,R,L,_,L,Q);for(let _=0;_<y.length-1;_+=1){const R=_*4,L=R+4;K(R,R+2,L+2,L),K(R+1,L+1,L+3,R+3),K(R+2,R+3,L+3,L+2),K(R,L,L+1,R+1)}K(0,1,3,2),r(n(B,H),p,0,0,0,u),r(new Ce(.2,.1,.25),m,-.38,.21,0,u),r(new qt(.013,.017,.86,6),m,.06,.53,0,u),r(new qt(.009,.012,.3,5),m,.63,.26,0,u).rotation.z=-(Math.PI/2-.28);const N=(_,R,L,Q)=>{const Ct=new Pe(_,R,4,2);Ct.rotateY(Math.PI/2);const wt=Ct.getAttribute("position");for(let ft=0;ft<wt.count;ft+=1)wt.setX(ft,Q*(1-(wt.getZ(ft)/(_/2))**2)*(.55+.45*(1-(wt.getY(ft)/(R/2))**2)));const Ft=r(Ct,v,.075,L,0,u);return Ft.rotation.y=.62,Ft};N(.5,.36,.5,.09),N(.34,.2,.83,.06),r(n([.09,.9,0,.66,.3,0,.11,.3,.03],[0,1,2]),x,0,0,0,u),d=r(n([0,.045,0,-.2,0,0,0,-.045,0],[0,1,2]),o(h),.06,1,0,u),i()}else if(f==="plane"){const u=[.55,0,0];r(n([...u,-.45,.08,.05,-.45,.08,.44,...u,-.45,.08,-.44,-.45,.08,-.05],[0,1,2,3,4,5]),o("#ffffff")),r(n([...u,-.45,-.19,0,-.45,.08,.05,-.45,.08,-.05],[0,1,2,0,3,1]),o(h.clone().lerp(Tt,.18))),i()}else if(f==="rocket"){const u=o("#f5f6f8"),p=o(h);r(new qt(.15,.17,.5,10),u).rotation.z=-Math.PI/2,r(new oe(.15,.3,10),p,.4,0,0).rotation.z=-Math.PI/2,r(new qt(.11,.14,.08,10),o("#3a3d4a"),-.29,0,0).rotation.z=-Math.PI/2,r(new ie(.066,10,8),o(new b("#7fd0ff").lerp(new b(t.accent2),.25)),.08,0,.125);const m=n([-.08,.15,0,-.38,.36,0,-.3,.15,0],[0,1,2]);for(let x=0;x<3;x+=1)r(x?m.clone():m,p).rotation.x=x*Math.PI*2/3+Math.PI/2;i();const v=new Vt;v.position.x=-.33,s.add(v),r(new oe(.1,.4,8),o("#ff9d3c",!0),-.2,0,0,v).rotation.z=Math.PI/2,r(new oe(.055,.24,8),o("#fff1a8",!0),-.12,0,0,v).rotation.z=Math.PI/2,l=v}return{body:e,flame:l,flag:d,trash:a}}const dt=40,ee=(f,t)=>{const e=new Float32Array(f*4);for(let s=0;s<f*4;s+=1)e[s]=U(s,t);return e},F=new A,ot=new A,W=new A,At=new A,is=new A,D=new Pt,os=new Pt,Bi=new re,zt=new b,as=new A(1,0,0),Z=new A(0,1,0),Tt=new b(16777215),ji=ce(.3,.06,.24,1);class Oi{webgl;root;events;reduced;camera=new qs(St,1,ci,$t);cssScene=new Ae;css;veil;back=null;front=null;bg=new Ae;fg=new Ae;disposables=[];width=1;height=1;dpr=1;backRatio=1;focal=1;inset={top:0,right:0,bottom:0,left:0};frame={k:.5,sx:0,sy:0};frameGoal={k:.5,sx:0,sy:0};frameMoving=!1;stations=[];byId=new Map;path="arc";fullIds=new Set;solid=!1;current=null;flight=null;started=!1;target=new A;upNow=new A(0,1,0);basePos=new A;progress=0;floorY=-2600;center=new A;radius=4e3;look={world:"sky",dark:!1,surface:"#f3f2ee",text:"#172027",accent:"#ff4b2b",accent2:"#e9a13b",trail:!0,parallax:!0,ride:"none",sky:null};atmos=Y("#2e7ed6","#c4e6f8","#86aecb","#fff6dc","#ffffff","#aec7de",.5,0,0,1);atmosGoal=Y("#2e7ed6","#c4e6f8","#86aecb","#fff6dc","#ffffff","#aec7de",.5,0,0,1);atmosReady=!1;backdropKey="";sunDir=new A(0,.5,-1).normalize();dome=null;floor=null;steles=null;dust=null;stars=null;hemi=new Ue(16777215,8952234,1.5);sunLight=new He(16777215,1.4);fog=new _s(12904184,36e-6);occluderGeometry=new Pe(at,ht);occluderMaterial=new se({colorWrite:!1});curve=null;trail=null;nodes=null;spark=null;sparkU=0;sparkFrom=0;sparkSpeed=0;sparkDir=1;fx=null;fxKind="none";fxColor="#ff4b2b";fxFade=0;fxGoal=0;fxBurst=99;fxNext=null;scenery=[];sceneryFront=[];sceneryTrash=[];globe=null;stage=null;gates=null;islets=null;stops=[];trailSpan=1;streaks=null;charms=null;eyeBefore=new A;eyeSpeed=new A;eyeKnown=!1;streakDir=new A(0,0,-1);ride=null;rideKey="";rideU=0;rideFrom=0;lastRandom=null;rideOffset=new A;rideLight=new He(16777215,1.5);puffs=null;puffAge=new Float32Array(dt).fill(99);puffDrift=new Float32Array(dt*3);puffNext=0;pointer={x:0,y:0,on:!1};sway={x:0,y:0};veilNow=1;veilGoal=1;raf=0;last=0;time=0;tick=0;slow=0;watch;disposed=!1;constructor(t,e,s={}){this.root=t,this.events=e,this.reduced=!!s.reducedMotion,this.dpr=Math.min(window.devicePixelRatio||1,2),this.backRatio=this.dpr,this.back=this.makeRenderer("lpl-sky",!1),this.webgl=!!this.back,this.css=new Vs,this.css.domElement.className="lpl-cards",t.appendChild(this.css.domElement),this.front=this.webgl?this.makeRenderer("lpl-air",!0):null,this.veil=document.createElement("div"),this.veil.className="lpl-veil",this.veil.setAttribute("aria-hidden","true"),t.appendChild(this.veil),t.dataset.webgl=this.webgl?"on":"off",this.back&&this.buildBackdrop(),this.front&&this.buildAir(),this.watch=new ResizeObserver(()=>this.resize()),this.watch.observe(t),this.resize(),t.addEventListener("pointermove",this.onPointer),t.addEventListener("pointerleave",this.onPointerLeave),document.addEventListener("visibilitychange",this.onVisibility),this.applyLook(),this.start()}makeRenderer(t,e){try{const s=new Bs({antialias:!0,alpha:e,powerPreference:"high-performance",stencil:!1});return s.setPixelRatio(this.dpr),s.outputColorSpace=js,s.setClearColor(0,e?0:1),s.domElement.className=t,s.domElement.setAttribute("aria-hidden","true"),s.domElement.addEventListener("webglcontextlost",this.onContextLost),this.root.appendChild(s.domElement),s}catch{return null}}keep(t){return this.disposables.push(t),t}buildBackdrop(){const t=this.keep(new ie(1,48,28)),e=this.keep(new et({vertexShader:Si,fragmentShader:Mi,side:ze,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uKind:{value:0},uTime:{value:0},uCloud:{value:1},uIsles:{value:0},uZenith:{value:new b},uHorizon:{value:new b},uGround:{value:new b},uSun:{value:new b},uCloudLit:{value:new b},uCloudShade:{value:new b},uSunDir:{value:new A(0,1,0)},uTintA:{value:new b},uTintB:{value:new b}}}));this.dome=new rt(t,e),this.dome.scale.setScalar($t*.4),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.bg.add(this.dome);const s=this.keep(new lt),a=1100,i=new Float32Array(a*3);for(let y=0;y<a;y+=1){const k=U(y,11)*2-1,M=U(y,12)*Math.PI*2,P=Math.sqrt(1-k*k);i.set([Math.cos(M)*P,k,Math.sin(M)*P],y*3)}s.setAttribute("position",new G(i,3)),s.setAttribute("aSeed",new G(ee(a,13),4)),this.stars=new yt(s,this.keep(new et({vertexShader:Pi,fragmentShader:Ci,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uDpr:{value:1},uOpacity:{value:0}}}))),this.stars.scale.setScalar($t*.35),this.stars.renderOrder=-95,this.stars.frustumCulled=!1,this.bg.add(this.stars);const o=this.keep(new Pe(1,1));o.rotateX(-Math.PI/2),this.floor=new rt(o,this.keep(new et({vertexShader:ts,fragmentShader:Ai,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uKind:{value:0},uTime:{value:0},uHorizon:{value:new b},uZenith:{value:new b},uGround:{value:new b},uSun:{value:new b},uSunDir:{value:new A(0,1,0)},uLine:{value:new b}}}))),this.floor.scale.setScalar($t*.7),this.floor.renderOrder=-90,this.floor.frustumCulled=!1,this.bg.add(this.floor);const r=30;this.steles=new kt(this.keep(new Ce(1,1,1)),this.keep(new Dt({color:16777215})),r),this.steles.frustumCulled=!1,this.bg.add(this.steles),this.bg.add(this.hemi,this.sunLight),this.bg.fog=this.fog;const n=220,h=this.keep(new lt);h.setAttribute("position",new G(new Float32Array(n*3),3)),h.setAttribute("aSeed",new G(ee(n,21),4)),this.dust=new yt(h,this.keep(new et({vertexShader:zi,fragmentShader:Ti,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uScale:{value:1},uDpr:{value:1},uEye:{value:new A},uColor:{value:new b(16777215)},uOpacity:{value:.5}}}))),this.dust.frustumCulled=!1,this.bg.add(this.dust);const l=420,d=new Float32Array(l*16),u=new Float32Array(l*8),p=new Uint16Array(l*6);for(let y=0;y<l;y+=1){for(let k=0;k<4;k+=1){for(let M=0;M<4;M+=1)d[y*16+k*4+M]=U(y*4+M,51);u[y*8+k*2]=k>>1,u[y*8+k*2+1]=k%2?1:-1}p.set([y*4,y*4+1,y*4+2,y*4+2,y*4+1,y*4+3],y*6)}const m=this.keep(new lt);m.setAttribute("position",new G(new Float32Array(l*12),3)),m.setAttribute("aSeed",new G(d,4)),m.setAttribute("aCorner",new G(u,2)),m.setIndex(new G(p,1)),this.streaks=new rt(m,this.keep(new et({vertexShader:Ni,fragmentShader:Di,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,side:ne,blending:Ke,uniforms:{uTime:{value:0},uAmount:{value:0},uLength:{value:0},uDpr:{value:1},uEye:{value:new A},uDir:{value:new A(0,0,-1)},uRes:{value:new Os(1,1)},uColor:{value:new b(14673663)},uColor2:{value:new b(16777215)}}}))),this.streaks.frustumCulled=!1,this.streaks.renderOrder=-85,this.streaks.visible=!1,this.bg.add(this.streaks);const v=40,x=this.keep(new lt);x.setAttribute("position",new G(new Float32Array(v*3),3)),x.setAttribute("aSeed",new G(ee(v,61),4)),this.charms=new yt(x,this.keep(new et({vertexShader:qi,fragmentShader:_i,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uScale:{value:1},uDpr:{value:1},uOpacity:{value:.9},uEye:{value:new A},uPink:{value:new b("#ff8fc0")},uViolet:{value:new b("#b79cff")},uButter:{value:new b("#ffe08a")}}}))),this.charms.frustumCulled=!1,this.charms.visible=!1,this.bg.add(this.charms)}clearScenery(){for(const t of this.scenery)this.bg.remove(t);for(const t of this.sceneryFront)this.fg.remove(t);for(const t of this.sceneryTrash)t.dispose();this.scenery=[],this.sceneryFront=[],this.sceneryTrash=[],this.globe=null,this.stage=null,this.gates=null,this.islets=null}buildScenery(){this.clearScenery();const t=this.stations.length;if(!this.back||!t)return;const e=n=>(this.sceneryTrash.push(n),n),s=(n,h)=>(n.renderOrder=h,n.frustumCulled=!1,this.bg.add(n),this.scenery.push(n),n),a=new re,i=new A,o=new A,r=new Pt;if(this.path==="globe"){const n=ae(t),h=e(new ie(1,72,40)),l=(m,v)=>e(new et({vertexShader:Ri,fragmentShader:Li,side:m,transparent:!0,depthWrite:!1,fog:!1,blending:v?Ke:Qs,uniforms:{uBase:{value:new b},uLine:{value:new b},uRim:{value:new b},uAlpha:{value:.3},uGlow:{value:.8},uHalo:{value:v?1:0}}})),d=l(ze,!0),u=l(ze,!1),p=l(Xs,!1);if(s(new rt(h,d),-56).scale.setScalar(n*1.075),s(new rt(h,u),-55).scale.setScalar(n),s(new rt(h,p),-54).scale.setScalar(n),this.globe={shell:[u,p],halo:d},this.front){const m=new rt(h,this.occluderMaterial);m.scale.setScalar(n*.994),m.renderOrder=-10,this.fg.add(m),this.sceneryFront.push(m)}}else if(this.path==="ring"){const n=us(t),h=e(new Is(n+2e3,96));h.rotateX(-Math.PI/2),this.stage=e(new et({vertexShader:ts,fragmentShader:Gi,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uBase:{value:new b},uLine:{value:new b},uAccent:{value:new b},uRadius:{value:n},uAlpha:{value:.5}}})),s(new rt(h,this.stage),-80).position.y=-584}else if(this.path==="tunnel"){this.gates=e(new se({color:16777215,transparent:!0,opacity:.3,depthWrite:!1}));const n=new kt(e(new Ce(1,1,1)),this.gates,t*8),h=at+560,l=ht+440,d=9;let u=0;for(let p=0;p<t*2;p+=1){const m=-(p/2)*_t-30;for(let v=0;v<4;v+=1){const x=v<2;i.set(x?0:(v===2?-1:1)*(h/2),x?(v===0?-1:1)*(l/2):0,m),o.set(x?h+d:d,x?d:l+d,d),n.setMatrixAt(u,a.compose(i,r.identity(),o)),u+=1}}n.instanceMatrix.needsUpdate=!0,s(n,-70)}else if(this.path==="voyage"){const n=e(new Dt({color:15916724,flatShading:!0})),h=e(new Dt({color:9071178,flatShading:!0})),l=e(new se({color:16777215,side:ne})),d=e(new Dt({color:9273464,flatShading:!0})),u=new kt(e(new ie(1,14,4,0,Math.PI*2,0,Math.PI/2)),n,t),p=new kt(e(new qt(1,1,1,6)),h,t),m=new lt;m.setAttribute("position",new G(new Float32Array([0,40,0,0,-40,0,170,0,0]),3));const v=new kt(e(m),l,t),x=e(new oe(1,1,7));x.rotateX(Math.PI);const y=new kt(x,d,t),k=st+200;this.stations.forEach((M,P)=>{const z=(B,H,K)=>i.set(B,H,K).applyQuaternion(M.quaternion).add(M.position);u.setMatrixAt(P,a.compose(z(0,-Mt,-70),M.quaternion,o.set(780+U(P,71)*120,36,400+U(P,72)*80))),p.setMatrixAt(P,a.compose(z(0,(k-Mt)/2,-48),M.quaternion,o.set(11,k+Mt,11))),v.setMatrixAt(P,a.compose(z(0,k-44,-48),M.quaternion,o.set(1,1,1))),y.setMatrixAt(P,a.compose(z(0,-Mt-250,-70),M.quaternion,o.set(700,500,370)))});for(const M of[u,p,v,y])M.instanceMatrix.needsUpdate=!0,s(M,0);this.sceneryTrash.push(u,p,v,y),this.islets={sand:n,mast:h,flag:l,rock:y}}this.applySceneryLook()}applySceneryLook(){const t=this.look,e=t.dark||t.world==="space"||t.world==="warp";if(this.globe){for(const s of[...this.globe.shell,this.globe.halo])s.uniforms.uRim.value.set(t.accent),s.uniforms.uLine.value.set(t.accent).lerp(Tt,.62),s.uniforms.uGlow.value=e?.8:.4;this.globe.shell[0].uniforms.uAlpha.value=.16,this.globe.shell[1].uniforms.uAlpha.value=e?.42:.34,this.globe.halo.uniforms.uAlpha.value=e?.3:.14}if(this.stage){const s=this.stage.uniforms;s.uBase.value.set(t.surface).lerp(zt.set(e?"#0c0d12":t.text),e?.55:.07),s.uLine.value.set(e?"#ffffff":t.text),s.uAccent.value.set(t.accent),s.uAlpha.value=e?.42:.5}this.gates&&(this.gates.color.set(t.accent).lerp(Tt,.35),this.gates.opacity=e?.34:.4),this.islets&&(this.islets.sand.color.set(t.dark?"#7c7a8c":"#f2deb4"),this.islets.mast.color.set(t.dark?"#4a4152":"#8a6a4a"),this.islets.flag.color.set(t.accent),this.islets.rock.visible=!this.floor?.visible)}placeSteles(){const t=this.steles;if(!t)return;const e=this.look.world==="ocean"||this.look.world==="studio",s=new re,a=new A,i=new A,o=new Pt;for(let n=0;n<t.count;n+=1){const h=n/t.count*Math.PI*2+U(n,31)*.5,l=this.radius+7e3+U(n,32)*26e3,d=2200+U(n,33)**2*9e3,u=420+U(n,34)*1300,p=e?this.floorY+d/2-40:this.center.y+(U(n,35)-.5)*(this.radius*.8+6e3);a.set(this.center.x+Math.cos(h)*l,p,this.center.z+Math.sin(h)*l),i.set(u,d,70+U(n,36)*90),o.setFromAxisAngle(Z,U(n,37)*Math.PI),t.setMatrixAt(n,s.compose(a,o,i))}t.instanceMatrix.needsUpdate=!0;const r=this.look.world;t.visible=(r==="sky"||r==="space"||r==="studio"||r==="ocean")&&this.path!=="globe"}buildAir(){const t=()=>this.keep(new et({vertexShader:es,fragmentShader:ss,transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uDpr:{value:1},uColor:{value:new b},uHot:{value:new b(16777215)}}})),s=this.keep(new lt);s.setAttribute("position",new G(new Float32Array(132),3)),s.setAttribute("aSize",new G(new Float32Array(44),1)),s.setAttribute("aAlpha",new G(new Float32Array(44),1));const a=new Float32Array(44);a[0]=1,s.setAttribute("aGlow",new G(a,1)),this.spark=new yt(s,t()),this.spark.frustumCulled=!1,this.spark.renderOrder=4,this.spark.visible=!1,this.fg.add(this.spark);const i=this.keep(new lt);i.setAttribute("position",new G(new Float32Array(Ye*3),3)),i.setAttribute("aSeed",new G(ee(Ye,41),4)),this.fx=new yt(i,this.keep(new et({vertexShader:Fi,fragmentShader:Ei,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uMode:{value:0},uFade:{value:0},uBurst:{value:99},uScale:{value:1},uCalm:{value:.55},uDpr:{value:1},uTintA:{value:new b},uTintB:{value:new b},uTintC:{value:new b(16777215)},uTintD:{value:new b}}}))),this.fx.frustumCulled=!1,this.fx.renderOrder=3,this.fx.visible=!1,this.fg.add(this.fx),this.fg.add(new Ue(16777215,9212072,2.1),this.rideLight);const o=this.keep(new lt);o.setAttribute("position",new G(new Float32Array(dt*3),3)),o.setAttribute("aSize",new G(new Float32Array(dt),1)),o.setAttribute("aAlpha",new G(new Float32Array(dt),1)),o.setAttribute("aGlow",new G(new Float32Array(dt).fill(.3),1)),this.puffs=new yt(o,t()),this.puffs.frustumCulled=!1,this.puffs.renderOrder=4,this.puffs.visible=!1,this.fg.add(this.puffs)}buildRide(){const t=this.look,e=this.front?`${t.ride}|${t.accent}|${t.accent2}|${t.surface}`:"none";if(e===this.rideKey)return;if(this.rideKey=e,this.ride){this.fg.remove(this.ride.root);for(const i of this.ride.trash)i.dispose();this.ride=null}if(this.puffAge.fill(99),this.puffs&&(this.puffs.visible=!1),!this.front||t.ride==="none")return;const s=Vi(t.ride,t),a=new Vt;a.add(s.body),a.visible=!1,this.fg.add(a),this.ride={...s,kind:t.ride,root:a,heading:new A(1,0,0),last:new A,ready:!1,bank:0,parked:1,puffAt:0},this.puffs&&(this.puffs.visible=t.ride!=="plane",this.puffs.material.uniforms.uColor.value.set(t.ride==="rocket"?"#ffb45e":"#ffffff"))}clearTrail(){for(const t of[this.trail,this.nodes])t&&(this.fg.remove(t),t.geometry.dispose(),t.material.dispose());this.trail=null,this.nodes=null,this.curve=null}buildTrail(){if(this.clearTrail(),this.stops=[],this.trailSpan=1,!this.front||!this.stations.length)return;const t=[],e=[],s=(u,p,m,v)=>new A(p,m,v).applyQuaternion(u.quaternion).add(u.position);if(this.stations.forEach((u,p)=>{if(this.stops.push(t.length),this.path==="voyage"){const y=s(u,this.perchSide(u)*(ct+150),-Mt+6,320);t.push(y),e.push(y);return}const m=s(u,-ct+34,-st-46,0);if(t.push(m),e.push(m),this.path==="tunnel"){t.push(s(u,0,-st-190,-_t*.5));return}const v=s(u,ct-34,-st-46,0);t.push(v),e.push(v);const x=this.stations[p+1];if(this.path==="globe"&&x){const y=s(x,-ct+34,-st-46,0),k=Math.floor(v.angleTo(y)/(14*q)),M=v.clone().normalize(),P=y.clone().normalize();D.setFromUnitVectors(M,P);for(let z=1;z<=k;z+=1){const B=z/(k+1);t.push(M.clone().applyQuaternion(os.identity().slerp(D,B)).multiplyScalar(j(v.length(),y.length(),B)+Math.sin(Math.PI*B)*150))}}}),this.trailSpan=Math.max(1,t.length-1),t.length<2)return;this.curve=new Us(t,!1,"centripetal");const a=this.curve.getPoints((t.length-1)*18),i=new Float32Array(a.length*3);a.forEach((u,p)=>u.toArray(i,p*3));const o=new b(this.look.accent),r=new Hs;r.setPositions(i),this.trail=new Ks(r,new Ws({color:o.getHex(),linewidth:1.8,depthWrite:!1,dashSize:64,gapSize:52})),this.trail.computeLineDistances(),this.trail.frustumCulled=!1,this.trail.renderOrder=2,this.fg.add(this.trail);const n=new lt,h=new Float32Array(e.length*3),l=new Float32Array(e.length).fill(this.path==="voyage"?26:15),d=new Float32Array(e.length).fill(1);e.forEach((u,p)=>u.toArray(h,p*3)),n.setAttribute("position",new G(h,3)),n.setAttribute("aSize",new G(l,1)),n.setAttribute("aAlpha",new G(d,1)),n.setAttribute("aGlow",new G(new Float32Array(e.length),1)),this.nodes=new yt(n,new et({vertexShader:es,fragmentShader:ss,transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uDpr:{value:1},uColor:{value:o.clone()},uHot:{value:new b(16777215)}}})),this.nodes.frustumCulled=!1,this.nodes.renderOrder=2,this.fg.add(this.nodes),this.applyTrailLook()}perchSide(t){return this.path==="voyage"&&t.index%2?1:-1}applyTrailLook(){const t=this.look.trail&&this.stations.length>0,e=new b(this.look.accent);if(this.trail){const s=this.trail.material;this.trail.visible=t&&this.stations.length>1,s.color.copy(e);const a=this.path==="voyage",i=a||this.look.ride!=="none";s.dashed!==i&&(s.dashed=i),s.dashSize=a?150:64,s.gapSize=a?110:52,s.linewidth=a?2.6:i?2.2:1.8}this.nodes&&(this.nodes.visible=t&&this.stations.length>1,this.nodes.material.uniforms.uColor.value.copy(e)),this.spark&&(this.spark.visible=t&&this.look.ride==="none",this.spark.material.uniforms.uColor.value.copy(e),this.spark.material.uniforms.uHot.value.copy(e).lerp(new b(16777215),.85))}setStations(t,e){if(this.disposed)return;const s=this.flight?.to.id||this.current?.id||"";for(const r of this.stations)r.pivot.remove(r.object),this.cssScene.remove(r.pivot),r.occluder&&this.fg.remove(r.occluder);this.path=e;const a=xi(t.length,e);this.stations=t.map((r,n)=>{const h=new Ys(r.host);r.host.style.pointerEvents="";const l=new Vt;l.position.copy(a[n].position),l.quaternion.copy(a[n].quaternion),l.add(h),this.cssScene.add(l);let d=null;return this.front&&(d=new rt(this.occluderGeometry,this.occluderMaterial),d.matrixAutoUpdate=!1,d.renderOrder=-10,this.fg.add(d)),{id:r.id,index:n,host:r.host,object:h,pivot:l,occluder:d,position:a[n].position,quaternion:a[n].quaternion,zoom:0,full:!1,shown:!0,away:!1,opacity:1,swing:0}}),this.byId=new Map(this.stations.map(r=>[r.id,r]));const i=new rs;for(const r of this.stations)i.expandByPoint(r.position);this.stations.length&&(i.getCenter(this.center),this.radius=Math.max(3e3,i.getSize(F).length()/2+1500),this.floorY=e==="ring"?-594:e==="voyage"?-Mt:i.min.y-1900),this.placeSteles(),this.buildScenery(),this.buildTrail(),this.applyZoom(),this.ride&&(this.ride.ready=!1);const o=this.byId.get(s)||null;this.flight=null,this.current=null,o&&this.started&&(this.current=o,this.rideU=this.stationU(o.index),this.beginFlight(o,"fly",1300,o.index))}setLook(t){if(this.disposed)return;const e=t.world!==this.look.world||t.dark!==this.look.dark,s=t.sky;this.look={...t,surface:it(t.surface,"#f3f2ee"),text:it(t.text,"#172027"),accent:it(t.accent,"#ff4b2b"),accent2:it(t.accent2,"#e9a13b"),ride:t.ride==="ship"||t.ride==="plane"||t.ride==="rocket"?t.ride:"none",sky:s?{zenith:it(s.zenith,"#2e7ed6"),horizon:it(s.horizon,"#c4e6f8"),ground:it(s.ground,it(s.horizon,"#86aecb")),sun:it(s.sun,"#ffffff"),stars:T(Number(s.stars)||0,0,1),clouds:T(Number(s.clouds)||0,0,1)}:null},e&&(this.atmosReady=!1),this.applyLook()}setDetail(t){this.fullIds=new Set(t),this.applyZoom()}setInset(t){this.inset={top:t.top||0,right:t.right||0,bottom:t.bottom||0,left:t.left||0},this.frameGoal=this.computeFrame(),this.frameMoving=!0,this.reduced&&(this.frame={...this.frameGoal},this.frameMoving=!1,this.applyZoom())}setFx(t,e){const s={fx:t,color:it(e,this.look.accent)},a=this.fxNext||{fx:this.fxKind,color:this.fxColor};a.fx===s.fx&&a.color===s.color||(this.fxNext=s)}goTo(t,e){const s=this.byId.get(t);if(!s||this.disposed)return;if((this.flight?.to||this.current)===s&&this.started){this.setFx(e.fx,e.fxColor);return}if(this.fxNext={fx:e.fx,color:it(e.fxColor,this.look.accent)},!this.started){if(this.started=!0,this.current=s,this.progress=this.stations.length>1?s.index/(this.stations.length-1):.4,this.sparkU=this.stationU(s.index),this.sparkFrom=this.sparkU,this.rideU=this.sparkU,this.reduced||e.transition==="none"){this.rest(s),this.swapFx(),this.veilGoal=0,this.events.onLand(s.id),this.events.onArrive(s.id);return}const r=this.restPose(s),n=F.set(0,0,1).applyQuaternion(s.quaternion),h=ot.set(1,0,0).applyQuaternion(s.quaternion);if(this.veilNow=1,this.veilGoal=0,this.upNow.copy(r.up),this.path==="globe"){const l=W.copy(r.position).normalize().applyQuaternion(D.setFromAxisAngle(r.up,-44*q));this.basePos.copy(l).multiplyScalar(this.globeFar()),this.target.set(0,0,0),le(l,this.upNow),this.beginFlight(s,"globe",2600,s.index)}else this.path==="ring"?(D.setFromAxisAngle(Z,.8),this.basePos.copy(r.position).applyQuaternion(D).multiplyScalar(.5).setY(r.position.y+460),this.target.copy(r.target).applyQuaternion(D),this.upNow.set(0,1,0),this.beginFlight(s,"carousel",2200,s.index)):this.path==="tunnel"?(this.basePos.copy(r.position).addScaledVector(n,_t*.42).addScaledVector(r.up,70),this.target.copy(r.target),this.beginFlight(s,"push",1800,s.index)):(this.basePos.copy(r.position).addScaledVector(n,r.distance*1.5+2200).addScaledVector(r.up,r.distance*.42+500).addScaledVector(h,r.distance*.5+500),this.target.copy(r.target).addScaledVector(h,-260),this.beginFlight(s,"establish",1900,s.index));return}const a=this.flight?this.flight.to.index:this.current?this.current.index:s.index;let i=e.transition==="none"?"cut":e.transition==="auto"?this.autoKind(s.index):e.transition==="random"?this.randomKind():e.transition,o=T(e.duration||1600,300,8e3);this.reduced&&i!=="cut"&&(i="fade",o=420),this.beginFlight(s,i,o,a)}setSolid(t){this.solid=t,this.tick=0}hurry(){this.flight&&(this.flight.rush=!0)}get flying(){return!!this.flight}dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.raf),this.watch.disconnect(),this.root.removeEventListener("pointermove",this.onPointer),this.root.removeEventListener("pointerleave",this.onPointerLeave),document.removeEventListener("visibilitychange",this.onVisibility);for(const t of this.stations)t.pivot.remove(t.object),t.host.style.removeProperty("--lpl-zoom"),t.host.style.removeProperty("--lpl-unzoom"),t.host.style.removeProperty("opacity"),t.host.style.removeProperty("transform"),t.host.style.removeProperty("display"),t.host.removeAttribute("data-away"),t.host.remove();if(this.stations=[],this.byId.clear(),this.clearTrail(),this.clearScenery(),this.ride){this.fg.remove(this.ride.root);for(const t of this.ride.trash)t.dispose();this.ride=null}this.occluderGeometry.dispose(),this.occluderMaterial.dispose();for(const t of this.disposables)t.dispose();this.disposables=[],this.steles?.dispose();for(const t of[this.back,this.front])t&&(t.domElement.removeEventListener("webglcontextlost",this.onContextLost),t.dispose(),t.forceContextLoss(),t.domElement.remove());this.back=null,this.front=null,this.css.domElement.remove(),this.veil.remove(),delete this.root.dataset.webgl,delete this.root.dataset.flight}}computeFrame(){const{width:t,height:e}=this,s=Math.max(120,t-this.inset.left-this.inset.right),a=Math.max(90,e-this.inset.top-this.inset.bottom),i=T(s*.045,10,72),o=T(a*.06,12,80),r=Math.min((s-i*2)/at,(a-o*2)/ht),n=Math.max(160,Math.floor(at*r/16)*16),h=n*ht/at,l=n/at,d=Math.round(this.inset.left+(s-n)/2),u=Math.round(this.inset.top+(a-h)/2);return{k:l,sx:(t/2-(d+n/2))/l,sy:(u+h/2-e/2)/l}}resize(){if(this.disposed)return;const t=Math.max(1,this.root.clientWidth),e=Math.max(1,this.root.clientHeight);t===this.width&&e===this.height&&this.focal>1||(this.width=t,this.height=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.focal=e/2/Math.tan(St*q/2),this.css.setSize(t,e),this.back?.setPixelRatio(this.backRatio),this.back?.setSize(t,e,!1),this.front?.setSize(t,e,!1),this.frameGoal=this.computeFrame(),this.frame={...this.frameGoal},this.frameMoving=!1,this.applyZoom(),this.current&&!this.flight&&this.started&&this.rest(this.current),this.tick=0)}applyZoom(){const t=this.frameGoal.k,e=Math.max(t,li),s=T(Math.round(t*500)/1e3,.1,.6);for(const a of this.stations){const i=this.fullIds.has(a.id),o=i?e:s;a.full=i,a.zoom!==o&&(a.zoom=o,a.host.style.setProperty("--lpl-zoom",String(o)),a.host.style.setProperty("--lpl-unzoom",String(1/o)),a.object.scale.setScalar(1/o))}}restPose(t,e={position:new A,target:new A,up:new A,distance:0}){return e.distance=this.focal/this.frame.k,e.target.set(this.frame.sx,this.frame.sy,0).applyQuaternion(t.quaternion).add(t.position),e.position.set(0,0,e.distance).applyQuaternion(t.quaternion).add(e.target),e.up.set(0,1,0).applyQuaternion(t.quaternion),e}poseA={position:new A,target:new A,up:new A,distance:0};rest(t){const e=this.restPose(t,this.poseA);this.basePos.copy(e.position),this.target.copy(e.target),this.upNow.copy(e.up)}stationU(t){return(this.stops[t]||0)/this.trailSpan}pathKind(){return this.path==="globe"?"globe":this.path==="ring"?"carousel":this.path==="tunnel"?"push":this.path==="voyage"?"sail":null}autoKind(t){return this.pathKind()||We[t%We.length]}randomKind(){const t=this.pathKind(),e=t?[...je,t]:[...je];return this.lastRandom=Fs(e,this.lastRandom),this.lastRandom}globeFar(){const t=ae(Math.max(1,this.stations.length)),e=Math.min(St*q/2,Math.atan(Math.tan(St*q/2)*this.camera.aspect));return(t+280)/Math.sin(e)*1.05}beginFlight(t,e,s,a){this.flight&&this.flight.to!==t&&this.resetCard(this.flight.to),this.root.dataset.flight=e,this.flight={kind:e,to:t,fromIndex:a,elapsed:0,duration:e==="cut"?1:e==="fade"?Math.min(s,1100):s,fromPos:this.basePos.clone(),fromTarget:this.target.clone(),fromUp:this.upNow.clone(),sign:t.index%2?-1:1,landed:!1,rush:!1,fxSwapped:!1},this.sparkFrom=this.sparkU,this.sparkDir=Math.sign(this.stationU(t.index)-this.sparkU)||1,this.rideFrom=this.rideU,this.ride?.ready&&this.curve?this.rideOffset.copy(this.ride.last).sub(this.curve.getPoint(T(this.rideU,0,1),is)):this.rideOffset.set(0,0,0),this.paintBackdrop(this.atmos),e!=="fade"&&(this.veilGoal=0),this.fxGoal=0,this.current=t,this.tick=0}resetCard(t){t.pivot.position.copy(t.position),t.pivot.quaternion.copy(t.quaternion),t.swing=0,t.host.style.opacity&&(t.host.style.opacity=""),t.opacity=1}animateCard(t,e,s){if(e!=="flip"&&e!=="drop")return;const a=1-V(0,.2,s),i=V(.4,.52,s),o=T((s-.4)/.56,0,1),r=s<.4?a:i,n=Math.round(r*50)/50;if(n!==t.opacity&&(t.opacity=n,t.host.style.opacity=n>=1?"":String(n)),s<.4){t.pivot.position.copy(t.position),t.pivot.quaternion.copy(t.quaternion);return}if(e==="flip"){const h=-90*q*(1-Xe(o,.8));D.setFromAxisAngle(as,h),F.set(0,st,0).applyQuaternion(D).add(ot.set(0,-st,0)).applyQuaternion(t.quaternion),t.pivot.position.copy(t.position).add(F),t.pivot.quaternion.copy(t.quaternion).multiply(D)}else{const h=1-Xe(o,.9);D.setFromAxisAngle(as,14*q*h),F.set(0,2300*h,0).applyQuaternion(t.quaternion),t.pivot.position.copy(t.position).add(F),t.pivot.quaternion.copy(t.quaternion).multiply(D)}}updateFlight(t){const e=this.flight;if(!e){this.current&&(this.frameMoving&&this.stepFrame(t),this.rest(this.current));return}this.frameMoving&&this.stepFrame(t),e.elapsed+=t*(e.rush?5:1);const s=e.kind==="cut"?1:T(e.elapsed/(e.duration/1e3),0,1),a=e.to,i=this.restPose(a,this.poseA),o=e.fromPos,r=i.position,n=Math.max(1,this.stations.length-1);if(e.kind==="fade"||e.kind==="cut")this.veilGoal=s<.42?V(0,.36,s):1-V(.46,1,s),this.veilNow=this.veilGoal+1e-4,s>=.42&&!e.landed?(this.basePos.copy(r),this.target.copy(i.target),this.upNow.copy(i.up),this.progress=a.index/n,this.sparkU=this.stationU(a.index)):s<.42&&(this.basePos.copy(o),this.target.copy(e.fromTarget),this.upNow.copy(e.fromUp));else if(e.kind==="globe"||e.kind==="carousel"){e.kind==="globe"?this.flyGlobe(e,s,i):this.flyCarousel(e,s,i),this.floor?.visible&&this.basePos.y<this.floorY+240&&(this.basePos.y=this.floorY+240),this.progress=j(e.fromIndex,a.index,nt(s))/n;const h=this.sparkU;this.sparkU=j(this.sparkFrom,this.stationU(a.index),nt(T(s/.86,0,1))),this.sparkSpeed=Math.abs(this.sparkU-h)/Math.max(t,.001)}else{const h=Te(s),l=o.distanceTo(r),d=i.distance,u=Math.min(d,2800),p=F.set(0,0,1).applyQuaternion(a.quaternion),m=ot.copy(o).sub(e.fromTarget).normalize(),v=T(l*.32,500,2600),x=W.copy(o),y=At.copy(r);let k=!1;switch(e.kind){case"establish":y.addScaledVector(p,d*.55);break;case"orbit":x.addScaledVector(m,v*.6).addScaledVector(Z,l*.05),y.addScaledVector(p,v*.5);break;case"dive":x.addScaledVector(m,v*.6).addScaledVector(Z,l*.3+600),y.addScaledVector(p,u*.35).addScaledVector(i.up,u*1.25);break;case"rise":x.addScaledVector(m,v*.6).addScaledVector(Z,-(l*.16+300)),y.addScaledVector(p,u*.35).addScaledVector(i.up,-u*1.05);break;case"zoom":{const N=T(l*.9+2600,3200,14e3);x.addScaledVector(m,N),y.addScaledVector(p,N);break}case"slide":case"push":k=!0;break;case"sail":x.addScaledVector(m,v*.8).addScaledVector(Z,50),y.addScaledVector(p,v*1.15).addScaledVector(Z,50);break;case"spin":x.addScaledVector(m,v*.7).addScaledVector(Z,l*.06),y.addScaledVector(p,v*.8);break;case"flip":case"drop":x.addScaledVector(m,v*.75).addScaledVector(Z,l*.08+200),y.addScaledVector(p,v*.9).addScaledVector(i.up,u*.22);break;default:x.addScaledVector(m,v).addScaledVector(Z,l*.1),y.addScaledVector(p,v*1.15).addScaledVector(Z,l*.06)}const M=this.basePos;if(k)M.copy(o).lerp(r,h);else{const N=1-h;M.copy(o).multiplyScalar(N*N*N).addScaledVector(x,3*N*N*h).addScaledVector(y,3*N*h*h).addScaledVector(r,h*h*h)}if(e.kind==="orbit"){const N=e.sign*46*q*(1-yi(s))*V(.08,.5,s);D.setFromAxisAngle(i.up,N),M.add(F.set(0,0,d).applyQuaternion(a.quaternion).applyQuaternion(D)).sub(ot.set(0,0,d).applyQuaternion(a.quaternion))}if(this.path==="globe"){const N=M.length(),_=520*Math.log1p(Math.exp(T((ae(this.stations.length)+1100-N)/520,-20,20)))*V(0,.16,s)*(1-V(.84,1,s));_>.5&&N>1&&M.multiplyScalar((N+_)/N)}const P=(this.path==="voyage"||this.path==="tunnel")&&a.index<e.fromIndex,z=k||P?h:Qe(Math.min(1,s*1.14));this.target.copy(e.fromTarget).lerp(i.target,z);const B=Math.sin(Math.PI*T((s-.6)/.4,0,1))**2*.012;if(M.sub(this.target).multiplyScalar(1-B).add(this.target),this.floor?.visible&&M.y<this.floorY+240&&(M.y=this.floorY+240),this.upNow.copy(e.fromUp).lerp(i.up,nt(s)).normalize(),e.kind==="spin"){const N=e.sign*Math.PI*2*nt(T((s-.06)/.86,0,1));D.setFromAxisAngle(F.copy(M).sub(this.target).normalize(),N),this.upNow.applyQuaternion(D)}this.animateCard(a,e.kind,s),this.progress=j(e.fromIndex,a.index,nt(s))/n;const H=nt(T(s/.86,0,1)),K=this.sparkU;this.sparkU=j(this.sparkFrom,this.stationU(a.index),H),this.sparkSpeed=Math.abs(this.sparkU-K)/Math.max(t,.001)}!e.fxSwapped&&s>=.5&&(e.fxSwapped=!0,this.swapFx()),!e.landed&&s>=(e.kind==="fade"?.42:hi)&&(e.landed=!0,this.fxKind==="confetti"&&(this.fxBurst=0),this.events.onLand(a.id)),s>=1&&(this.flight=null,this.veilGoal=0,e.kind==="cut"&&this.ride&&(this.ride.ready=!1),this.resetCard(a),this.rest(a),this.sparkSpeed=0,this.sparkU=this.stationU(a.index),this.computeAtmos(this.atmosGoal),this.paintBackdrop(this.atmosGoal),this.events.onArrive(a.id))}flyGlobe(t,e,s){const a=F.copy(t.fromPos),i=ot.copy(s.position),o=Math.max(a.length(),1),r=Math.max(i.length(),1);a.divideScalar(o),i.divideScalar(r);const n=Math.max(this.globeFar(),o,r),h=nt(T(e/.42,0,1)),l=Te(T((e-.46)/.54,0,1)),d=nt(T((e-.1)/.68,0,1)),u=W.copy(a).applyQuaternion(os.identity().slerp(D.setFromUnitVectors(a,i),d));this.basePos.copy(u).multiplyScalar(o+(n-o)*h-(n-r)*l),this.target.copy(t.fromTarget).multiplyScalar(1-V(.04,.4,e)).addScaledVector(s.target,V(.52,.94,e)),this.upNow.copy(t.fromUp).lerp(le(u,At),V(0,.3,e)).lerp(s.up,V(.78,1,e)).normalize()}flyCarousel(t,e,s){const a=(d,u)=>Math.hypot(d.x,d.z)>200?Math.atan2(d.x,-d.z):Math.atan2(d.x-u.x,u.z-d.z),i=a(t.fromTarget,t.fromPos);let o=a(s.target,s.position)-i;o-=Math.round(o/(Math.PI*2))*Math.PI*2;const r=Te(e),n=Qe(Math.min(1,e*1.08)),h=T(260+Math.abs(o)*440,260,1500)*Math.sin(Math.PI*nt(e))**2,l=(d,u,p,m,v)=>{const x=Math.sin(i),y=Math.cos(i),k=Math.sin(i+o),M=Math.cos(i+o),P=j(u.x*x-u.z*y,p.x*k-p.z*M,m)-v,z=j(u.x*y+u.z*x,p.x*M+p.z*k,m),B=Math.sin(i+o*m),H=Math.cos(i+o*m);return d.set(B*P+H*z,j(u.y,p.y,m),-H*P+B*z)};l(this.basePos,t.fromPos,s.position,r,h),l(this.target,t.fromTarget,s.target,n,0),this.upNow.copy(t.fromUp).lerp(s.up,nt(e)).normalize()}stepFrame(t){const e=1-Math.exp(-t*9),s=this.frame,a=this.frameGoal;s.k=j(s.k,a.k,e),s.sx=j(s.sx,a.sx,e),s.sy=j(s.sy,a.sy,e),Math.abs(s.k-a.k)<a.k*6e-4&&Math.abs(s.sx-a.sx)<.6&&Math.abs(s.sy-a.sy)<.6&&(this.frame={...a},this.frameMoving=!1,this.applyZoom())}rideSize(){const t=this.frameGoal,e=Math.max(0,(this.height-this.inset.top-this.inset.bottom-ht*t.k)/2),s=Math.max(0,(this.width-this.inset.left-this.inset.right-at*t.k)/2);return this.rideBeside=s>e*1.25,T((this.rideBeside?s:e)*.74,40,84)/t.k}rideBeside=!0;perch(t,e,s){const a=this.perchSide(t);return this.rideBeside?s.set(a*(ct+e*.6),-st+e*.5,e*.3):s.set(a*(ct-e*.62),-st-e*.62,e*.3),s.applyQuaternion(t.quaternion).add(t.position)}updateRide(t){const e=this.ride;if(!e)return;const s=this.flight,a=s?.kind==="fade"&&!s.landed?this.stations[s.fromIndex]||this.current:this.current;if(e.root.visible=!!a&&this.started,!a||!this.started)return;const i=this.rideSize(),o=F;let r=0;if(s&&s.kind!=="fade"&&this.curve){const M=T(s.elapsed/(s.duration/1e3),0,1),P=ji(T(M/.84,0,1)),z=this.stationU(s.to.index);this.rideU=j(this.rideFrom,z,P),this.curve.getPoint(T(this.rideU,0,1),o),o.addScaledVector(this.rideOffset,1-V(0,.3,P));const B=V(.66,1,P);B>0&&o.addScaledVector(this.perch(s.to,i,ot).sub(this.curve.getPoint(z,W)),B);const H=V(0,.3,P)*(1-B);H>0&&o.addScaledVector(ot.copy(this.basePos).sub(o).normalize(),i*.5*H),r=Math.sin(Math.PI*T(M/.92,0,1))**2,this.target.lerp(o,(this.path==="tunnel"?.1:.26)*r)}else this.perch(a,i,o),this.rideU=this.stationU(a.index);e.ready||(e.last.copy(o),e.ready=!0);const n=ot.copy(o).sub(e.last),h=n.length()/t;e.last.copy(o),e.parked=j(e.parked,s?0:1,1-Math.exp(-t*4));const l=W;if(s&&h>90)l.copy(n).normalize();else{const M=At.set(1,0,0).applyQuaternion(a.quaternion);this.curve?this.curve.getTangent(T(this.rideU,0,1),l):l.copy(M);const P=l.dot(M);l.multiplyScalar(.62).addScaledVector(M,(Math.abs(P)>.05?Math.sign(P):-this.perchSide(a))*.78).normalize()}const d=At.copy(e.heading);e.heading.dot(l)<-.9&&e.heading.addScaledVector(this.upNow,.3),e.heading.lerp(l,1-Math.exp(-t*8)).normalize();const u=e.heading,p=is.copy(this.upNow).addScaledVector(u,-this.upNow.dot(u));p.lengthSq()<.02&&p.set(0,0,1).applyQuaternion(this.camera.quaternion).addScaledVector(u,-p.dot(u)),p.normalize();const m=d.cross(u).dot(p)/t,v=e.kind==="plane"?.5:e.kind==="rocket"?.22:.12;e.bank=j(e.bank,T(-m*v,-.75,.75)*(1-e.parked),1-Math.exp(-t*5)),e.root.quaternion.setFromRotationMatrix(Bi.makeBasis(u,p,ot.crossVectors(u,p)));const x=Math.max(1,o.distanceTo(this.basePos));e.root.scale.setScalar(T(i*(1+.7*r),(46+66*r)*x/this.focal,150*x/this.focal)),e.root.position.copy(o);const y=this.time,k=e.body;e.kind==="ship"?(k.position.y=Math.sin(y*1.7)*.03,k.rotation.set(Math.sin(y*1.3)*.09+e.bank,0,Math.sin(y*1.1+1)*.05),e.flag&&(e.flag.rotation.y=Math.sin(y*5.2)*.5)):e.kind==="plane"?(k.position.y=Math.sin(y*1.9)*.05*e.parked,k.rotation.set(e.bank+(.55+Math.sin(y*1.4)*.07)*e.parked,0,.1+(.1+Math.sin(y*1.7)*.05)*e.parked)):(k.position.y=Math.sin(y*2.3)*.025*e.parked,k.rotation.set(e.bank,0,e.parked*(Math.PI/2-.1)+Math.sin(y*1.6)*.03),e.flame&&e.flame.scale.set((.34+.66*(1-e.parked))*(.82+.3*Math.sin(y*31)*Math.sin(y*17.3)),.9+.12*Math.sin(y*23),.9+.12*Math.cos(y*27))),this.updatePuffs(t,e,h)}updatePuffs(t,e,s){const a=this.puffs;if(!a?.visible)return;const i=a.geometry.getAttribute("position"),o=a.geometry.getAttribute("aSize"),r=a.geometry.getAttribute("aAlpha"),n=e.kind==="rocket",h=e.root.scale.x,l=n?.5:.75;for(e.puffAt+=t*(this.flight&&s>140?n?46:34:0);e.puffAt>=1;){e.puffAt-=1;const u=this.puffNext;this.puffNext=(u+1)%dt,this.puffAge[u]=0;const p=m=>U(u+Math.floor(this.time*60),m)-.5;W.copy(e.heading).multiplyScalar(n?-.62:-.5).multiplyScalar(h).add(e.root.position),n||W.addScaledVector(this.upNow,-.36*h),i.setXYZ(u,W.x+p(81)*h*.16,W.y+p(82)*h*.12,W.z+p(83)*h*.16),this.puffDrift.set([p(84)*h*.5,(n?p(85):.3)*h*.5,p(86)*h*.5],u*3)}let d=!1;for(let u=0;u<dt;u+=1){const p=this.puffAge[u]+=t;if(p>=l){r.getX(u)!==0&&(r.setX(u,0),d=!0);continue}d=!0;const m=p/l;i.setXYZ(u,i.getX(u)+this.puffDrift[u*3]*t,i.getY(u)+this.puffDrift[u*3+1]*t,i.getZ(u)+this.puffDrift[u*3+2]*t),o.setX(u,h*(n?.42*(1-m*.6):.16+.26*m)),r.setX(u,(n?.95:.7)*(1-m)**1.6)}d&&(i.needsUpdate=!0,o.needsUpdate=!0,r.needsUpdate=!0)}swapFx(){const t=this.fxNext;if(!t){this.fxGoal=this.fxKind==="none"?0:1;return}this.fxNext=null,this.fxKind=t.fx,this.fxColor=t.color,this.fxFade=0,this.fxGoal=t.fx==="none"?0:1,t.fx==="confetti"&&!this.flight?this.fxBurst=0:t.fx==="confetti"&&(this.fxBurst=99);const e=this.fx;if(!e||!this.current)return;const s=e.material.uniforms;s.uMode.value=Math.max(0,ui[t.fx]),s.uTintA.value.set(t.color),s.uTintB.value.set(this.look.accent2),s.uTintC.value.set(this.look.dark?"#ffffff":this.look.surface),s.uTintD.value.set(this.look.dark?this.look.surface:this.look.text).lerp(new b(t.color),.35),e.position.copy(this.current.position),e.quaternion.copy(this.current.quaternion)}applyLook(){const t=this.look,e=new b(t.surface),s=new b(t.accent);if(this.computeAtmos(this.atmosGoal),this.atmosReady||(gt(this.atmos,this.atmosGoal,this.atmosGoal,0),this.atmosReady=!0),this.paintBackdrop(this.atmosGoal),this.root.style.setProperty("--lpl-accent",t.accent),this.dome){const a=this.dome.material.uniforms;a.uKind.value=t.world==="space"?1:t.world==="studio"?2:t.world==="void"?3:t.world==="candy"?4:t.world==="warp"?5:0,a.uIsles.value=t.world==="sea"?1:0,a.uTintA.value.set("#6a4cff").lerp(s,.35),a.uTintB.value.set("#1fb6a6").lerp(new b(t.accent2),.3)}if(this.floor&&(this.floor.visible=t.world==="studio"||t.world==="ocean"||t.world==="sea",this.floor.material.uniforms.uKind.value=t.world==="sea"?2:t.world==="ocean"?1:0,this.floor.material.uniforms.uLine.value.set(t.dark?"#ffffff":"#20242a")),this.steles&&this.steles.material.color.copy(e),this.dust){const a=t.dark||t.world==="space"||t.world==="warp";this.dust.material.uniforms.uColor.value.set(a?"#cfd8ff":"#ffffff"),this.dust.material.uniforms.uOpacity.value=t.world==="void"?.3:t.world==="sea"?.34:a?.42:.62}this.streaks&&(this.streaks.visible=t.world==="warp",this.streaks.material.uniforms.uColor.value.set("#dfe6ff"),this.streaks.material.uniforms.uColor2.value.set(t.accent).lerp(Tt,.3)),this.charms&&(this.charms.visible=t.world==="candy",this.charms.material.uniforms.uPink.value.set("#ff8fc0").lerp(s,.3),this.charms.material.uniforms.uViolet.value.set("#b79cff").lerp(zt.set(t.accent2),.3),this.charms.material.uniforms.uOpacity.value=t.dark?.8:.92),this.placeSteles(),this.applySceneryLook(),this.applyTrailLook(),this.buildRide(),this.tick=0}paintBackdrop(t){const e=this.look.world==="warp"?zt.copy(t.horizon).lerp(t.zenith,.7):t.horizon,s=`${t.zenith.getHexString()}${e.getHexString()}${t.ground.getHexString()}`;s!==this.backdropKey&&(this.backdropKey=s,this.root.style.setProperty("--lpl-world-top",`#${s.slice(0,6)}`),this.root.style.setProperty("--lpl-world-mid",`#${s.slice(6,12)}`),this.root.style.setProperty("--lpl-world-low",`#${s.slice(12,18)}`))}computeAtmos(t){const e=this.look,s=new b(e.surface),a=new b(e.text);if(e.world==="sky"||e.world==="ocean"){const o=T(this.progress,0,1)*(Jt.length-1),r=Math.min(Jt.length-2,Math.floor(o));if(gt(t,Jt[r],Jt[r+1],V(0,1,o-r)),e.world==="ocean"&&(t.cloud*=.7),e.dark&&!e.sky){const n=new b("#070a1a");for(const h of[t.zenith,t.horizon,t.ground,t.cloudLit,t.cloudShade])h.multiplyScalar(.3).lerp(n,.3);t.sun.multiplyScalar(.55),t.stars=Math.max(t.stars,.75)}}else if(e.world==="space")t.zenith.set("#04050c"),t.ground.set("#080a18"),t.horizon.set("#1a2350"),t.sun.set("#aebcff"),t.cloudLit.set("#3c4c80"),t.cloudShade.set("#0d1230"),t.lift=.5,t.turn=this.progress*2-1,t.stars=1,t.cloud=0;else if(e.world==="sea")if(e.dark)gt(t,$e,$e,0);else{const o=T(this.progress,0,1)*(te.length-1),r=Math.min(te.length-2,Math.floor(o));gt(t,te[r],te[r+1],V(0,1,o-r))}else if(e.world==="candy"){const o=e.dark?ki:bi;gt(t,o,o,0),t.turn=.2+this.progress*.8}else if(e.world==="warp")gt(t,Je,Je,0),t.horizon.lerp(zt.set(e.accent),.22);else if(e.world==="studio")e.dark?(t.zenith.set("#0c0d10"),t.horizon.set("#262930"),t.ground.set("#101115")):(t.zenith.set("#d5d3cc").lerp(s,.3),t.horizon.set("#f4f2ed").lerp(s,.4),t.ground.set("#c9c6be").lerp(s,.25)),t.sun.set("#ffffff"),t.cloudLit.copy(t.horizon),t.cloudShade.copy(t.ground),t.lift=.8,t.turn=.4,t.stars=0,t.cloud=0;else{const o=e.dark?s.clone().multiplyScalar(.55):s.clone().lerp(a,.1);t.zenith.copy(o).lerp(e.dark?new b("#000000"):a,.06),t.ground.copy(o).lerp(e.dark?new b("#000000"):a,e.dark?.3:.05),t.horizon.copy(o),t.sun.set("#ffffff"),t.cloudLit.copy(o),t.cloudShade.copy(o),t.lift=.7,t.turn=0,t.stars=0,t.cloud=0}const i=e.sky;i&&(t.zenith.set(i.zenith),t.horizon.set(i.horizon),t.ground.set(i.ground),t.sun.set(i.sun),t.cloudLit.copy(t.sun).lerp(Tt,.6),t.cloudShade.copy(t.horizon).lerp(t.zenith,.45),t.stars=i.stars,t.cloud=i.clouds)}onPointer=t=>{if(t.pointerType==="touch"){this.pointer.on=!1;return}const e=this.root.getBoundingClientRect();this.pointer.x=T((t.clientX-e.left)/Math.max(1,e.width)*2-1,-1,1),this.pointer.y=T((t.clientY-e.top)/Math.max(1,e.height)*2-1,-1,1),this.pointer.on=!0,this.tick=0};onPointerLeave=()=>{this.pointer.on=!1,this.tick=0};onVisibility=()=>{cancelAnimationFrame(this.raf),!document.hidden&&!this.disposed&&this.start()};onContextLost=t=>{t.preventDefault()};start(){this.last=performance.now(),cancelAnimationFrame(this.raf),!document.hidden&&(this.raf=requestAnimationFrame(this.loop))}loop=t=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.loop);const e=t-this.last,s=Math.min(.05,Math.max(.001,e/1e3));this.last=t,this.time+=s*(this.reduced?.12:1),this.tick+=1,this.updateFlight(s),this.updateRide(s);const a=this.look.parallax&&!this.reduced&&this.pointer.on,i=this.flight?.35:1,o=1-Math.exp(-s*4.2);this.sway.x=j(this.sway.x,a?this.pointer.x*i:0,o),this.sway.y=j(this.sway.y,a?this.pointer.y*i:0,o);const r=Math.abs(this.sway.x-(a?this.pointer.x*i:0))>.0015||Math.abs(this.sway.y-(a?this.pointer.y*i:0))>.0015;r||(this.sway.x=a?this.pointer.x*i:0,this.sway.y=a?this.pointer.y*i:0);const n=this.camera;if(n.position.copy(this.basePos),n.up.copy(this.upNow),this.sway.x||this.sway.y){const p=F.copy(this.basePos).sub(this.target),m=ot.crossVectors(this.upNow,p).normalize();D.setFromAxisAngle(this.upNow,this.sway.x*3.2*q),p.applyQuaternion(D),D.setFromAxisAngle(m,-this.sway.y*2.2*q),p.applyQuaternion(D),n.position.copy(this.target).add(p)}n.lookAt(this.target),n.updateMatrixWorld(),this.eyeKnown&&(F.copy(n.position).sub(this.eyeBefore).divideScalar(s),F.lengthSq()>9e4*9e4&&F.set(0,0,0),this.eyeSpeed.lerp(F,1-Math.exp(-s*12))),this.eyeBefore.copy(n.position),this.eyeKnown=!0;const h=!!this.fxNext||this.fxKind!=="none"&&(this.fxFade>.002||this.fxGoal>0)&&(this.fxKind!=="confetti"||this.fxBurst<5),l=Math.abs(this.veilNow-this.veilGoal)>.002,d=!!this.flight||r||this.frameMoving||l||this.tick<4;if(!d&&!h&&this.tick%2)return;this.computeAtmos(this.atmosGoal),gt(this.atmos,this.atmos,this.atmosGoal,1-Math.exp(-s*2.4)),!this.back&&this.tick%6===0&&this.paintBackdrop(this.atmos),this.updateStations(),this.css.render(this.cssScene,n),this.updateVeil(s),this.back&&this.renderBack(d,e);const u=d||h;this.front&&(u||this.tick%(this.ride?2:8)===0)&&this.renderFront(s*(u?1:this.ride?2:4),h)};updateVeil(t){if(this.veilNow===this.veilGoal)return;const e=this.veilGoal>this.veilNow?7:3.4;this.veilNow+=T(this.veilGoal-this.veilNow,-t*e,t*e),Math.abs(this.veilNow-this.veilGoal)<.002&&(this.veilNow=this.veilGoal),this.veil.style.opacity=String(Math.round(this.veilNow*1e3)/1e3),this.veil.style.visibility=this.veilNow>0?"visible":"hidden"}updateStations(){const t=this.camera.position,e=F.set(0,0,-1).applyQuaternion(this.camera.quaternion),s=this.flight?.to,a=this.flight?this.stations[this.flight.fromIndex]:null,i=this.flight?.kind==="flip"||this.flight?.kind==="drop",o=this.path,r=o==="tunnel"?(this.focal/this.frame.k-t.z)/_t:0;o==="tunnel"&&this.flight&&(this.tunnelBack=j(this.tunnelBack,this.flight.to.index<r-.002?1:0,.16));for(const n of this.stations){const h=n===s&&i;o==="tunnel"&&!h&&this.swingDoor(n,r);const l=ot.copy(n.pivot.position).sub(t),d=l.length(),u=l.dot(e),p=n===this.current||n===s||n.full,m=-l.dot(At.set(0,0,1).applyQuaternion(n.pivot.quaternion))/Math.max(d,1);let v=p||d<(n.shown?3e4:27e3)&&u>(n.shown?-2600:-1400);o==="globe"?v=n===this.current||n===s||m>(n.shown?0:.03):(o==="ring"&&!p&&m<0||o==="tunnel"&&!h&&r>n.index+.62)&&(v=!1),v!==n.shown&&(n.shown=v,n.pivot.visible=v);const x=v&&m<0;if(x!==n.away&&(n.away=x,n.host.toggleAttribute("data-away",x)),!v||h){this.syncOccluder(n,v);continue}let y;if(o==="globe")y=V(.02,.3,m);else{const k=n===this.current||n===s||n===a?1:V(1e3,2300,d);y=(p?1:T(1-(d-12e3)/16e3,.12,1))*k,o==="tunnel"&&(y*=1-Math.max(V(n.index+.44,n.index+.62,r),this.tunnelBack*V(n.index+.03,n.index+.4,r)))}y=Math.round(y*25)/25,y!==n.opacity&&(n.opacity=y,n.host.style.opacity=y>=1?"":String(y)),this.syncOccluder(n,v)}}tunnelBack=0;swingDoor(t,e){const s=V(t.index+.06,t.index+.4,e);if(s===t.swing)return;if(t.swing=s,s<=0){t.pivot.position.copy(t.position),t.pivot.quaternion.copy(t.quaternion);return}const a=t.index%2?1:-1;D.setFromAxisAngle(Z,-a*s*96*q),W.set(a*ct,0,0),t.pivot.position.copy(W).sub(At.copy(W).applyQuaternion(D)).applyQuaternion(t.quaternion).add(t.position),t.pivot.quaternion.copy(t.quaternion).multiply(D)}syncOccluder(t,e){const s=t.occluder;s&&(s.visible=e&&t.opacity>.5,s.visible&&(s.matrix.compose(t.pivot.position,t.pivot.quaternion,W.set(1,1,1)),s.matrixWorldNeedsUpdate=!0))}renderBack(t,e){const s=this.back,a=this.atmos,i=T(a.lift,-.3,.95);this.sunDir.set(Math.sin(a.turn)*Math.sqrt(1-i*i),i,-Math.cos(a.turn)*Math.sqrt(1-i*i)).normalize();const o=this.camera.position,r=this.height*this.backRatio/(2*Math.tan(St*q/2));if(this.dome){const l=this.dome.material.uniforms;this.dome.position.copy(o),l.uTime.value=this.time,l.uCloud.value=a.cloud,l.uZenith.value.copy(a.zenith),l.uHorizon.value.copy(a.horizon),l.uGround.value.copy(a.ground),l.uSun.value.copy(a.sun),l.uCloudLit.value.copy(a.cloudLit),l.uCloudShade.value.copy(a.cloudShade),l.uSunDir.value.copy(this.sunDir)}if(this.stars&&(this.stars.position.copy(o),this.stars.visible=a.stars>.01,this.stars.material.uniforms.uTime.value=this.time,this.stars.material.uniforms.uDpr.value=this.backRatio,this.stars.material.uniforms.uOpacity.value=a.stars),this.floor?.visible){const l=this.floor.material.uniforms;this.floor.position.set(o.x,this.floorY,o.z),l.uTime.value=this.time,l.uHorizon.value.copy(a.horizon),l.uGround.value.copy(a.ground).lerp(a.zenith,this.look.world==="ocean"?.45:0),l.uZenith.value.copy(a.zenith),l.uSun.value.copy(a.sun),l.uSunDir.value.copy(this.sunDir)}if(this.dust){const l=this.dust.material.uniforms;l.uTime.value=this.time,l.uScale.value=r,l.uDpr.value=this.backRatio,l.uEye.value.copy(o)}if(this.streaks?.visible){const l=this.streaks.material.uniforms,d=this.reduced?0:this.eyeSpeed.length();d>80&&this.streakDir.lerp(W.copy(this.eyeSpeed).divideScalar(d),.2).normalize(),l.uTime.value=this.time,l.uDpr.value=this.backRatio,l.uAmount.value=V(240,2600,d),l.uLength.value=Math.min(d*.085,900),l.uEye.value.copy(o),l.uDir.value.copy(this.streakDir),l.uRes.value.set(this.width*this.backRatio,this.height*this.backRatio)}if(this.charms?.visible){const l=this.charms.material.uniforms;l.uTime.value=this.time,l.uScale.value=r,l.uDpr.value=this.backRatio,l.uEye.value.copy(o)}if(this.globe){const l=this.look.dark||this.look.world==="space"||this.look.world==="warp";zt.copy(a.horizon).lerp(a.zenith,.4).lerp(l?Tt:a.ground,l?.08:.25);for(const d of this.globe.shell)d.uniforms.uBase.value.copy(zt).lerp(d.uniforms.uRim.value,.14)}this.fog.color.copy(a.horizon),this.hemi.color.copy(a.zenith).lerp(a.horizon,.6),this.hemi.groundColor.copy(a.ground);const n=this.look.world==="space"||this.look.world==="warp";this.hemi.intensity=n?1.1:2.2,this.sunLight.color.copy(a.sun),this.sunLight.intensity=n?.8:1.3,this.sunLight.position.copy(this.sunDir),this.steles&&this.steles.material.color.set(this.look.surface).lerp(a.horizon,this.look.dark||this.look.world==="space"?.55:.3);const h=t?null:this.cardHole();if(h){const{width:l,height:d}=this;s.setScissorTest(!0);const u=[[0,d-h.top,l,h.top],[0,0,l,d-h.bottom],[0,d-h.bottom,h.left,h.bottom-h.top],[h.right,d-h.bottom,l-h.right,h.bottom-h.top]];for(const[p,m,v,x]of u)v<1||x<1||(s.setScissor(p,m,v,x),s.render(this.bg,this.camera));s.setScissorTest(!1)}else s.render(this.bg,this.camera);t&&e<200&&(this.slow=e>24?this.slow+1:Math.max(0,this.slow-1),this.slow>40&&this.backRatio>1&&(this.backRatio=Math.max(1,this.backRatio-.25),this.slow=0,s.setPixelRatio(this.backRatio),s.setSize(this.width,this.height,!1)))}cardHole(){const t=this.current;if(!this.solid||!t||this.flight||t.opacity<1||t.away)return null;const{width:e,height:s}=this,a=26;let i=0,o=e,r=0,n=s;for(let h=0;h<4;h+=1){const l=h%2?1:-1,d=h<2?1:-1;if(F.set(l*(ct-a),d*(st-a),0).applyQuaternion(t.quaternion).add(t.position).project(this.camera),F.z<-1||F.z>1)return null;const u=(F.x*.5+.5)*e,p=(1-(F.y*.5+.5))*s;l<0?i=Math.max(i,u):o=Math.min(o,u),d>0?r=Math.max(r,p):n=Math.min(n,p)}return i=Math.ceil(i)+1,r=Math.ceil(r)+1,o=Math.floor(o)-1,n=Math.floor(n)-1,(o-i)*(n-r)<e*s*.25?null:{left:i,top:r,right:o,bottom:n}}renderFront(t,e){const s=this.front,a=this.height*this.dpr/(2*Math.tan(St*q/2));if(!this.flight&&this.fxNext&&(this.fxGoal=0),this.fxFade+=T(this.fxGoal-this.fxFade,-t*2.6,t*1.6),!this.flight&&this.fxNext&&this.fxFade<=.002&&this.swapFx(),this.fxBurst+=t,this.fx){const o=this.fx.material.uniforms;this.fx.visible=this.fxKind!=="none"&&this.fxFade>.002,o.uTime.value=this.time,o.uFade.value=this.fxFade,o.uBurst.value=this.fxBurst,o.uScale.value=a,o.uDpr.value=this.dpr}const i=this.spark;if(i?.visible&&this.curve&&this.stations.length>1){const o=i.geometry.getAttribute("position"),r=i.geometry.getAttribute("aSize"),n=i.geometry.getAttribute("aAlpha"),h=T(this.sparkSpeed*(this.stations.length-.5)*1.2,0,1),l=1+Math.sin(this.time*2.1)*.08;for(let d=0;d<o.count;d+=1){const u=T(this.sparkU-this.sparkDir*d*this.sparkSpeed*.0045,0,1);this.curve.getPoint(u,F),o.setXYZ(d,F.x,F.y,F.z),r.setX(d,d===0?150*l:10+30*(1-d/o.count)),n.setX(d,d===0?1:h*.42*(1-d/o.count)**1.5)}o.needsUpdate=!0,r.needsUpdate=!0,n.needsUpdate=!0,i.material.uniforms.uScale.value=a,i.material.uniforms.uDpr.value=this.dpr}else if(i?.visible&&this.current){const o=i.geometry.getAttribute("position"),r=i.geometry.getAttribute("aSize"),n=i.geometry.getAttribute("aAlpha");F.set(-ct+34,-st-46,0).applyQuaternion(this.current.quaternion).add(this.current.position);for(let h=0;h<o.count;h+=1)o.setXYZ(h,F.x,F.y,F.z),r.setX(h,h===0?150:0),n.setX(h,h===0?1:0);o.needsUpdate=!0,r.needsUpdate=!0,n.needsUpdate=!0,i.material.uniforms.uScale.value=a,i.material.uniforms.uDpr.value=this.dpr}this.nodes&&(this.nodes.material.uniforms.uScale.value=a,this.nodes.material.uniforms.uDpr.value=this.dpr),this.puffs?.visible&&(this.puffs.material.uniforms.uScale.value=a,this.puffs.material.uniforms.uDpr.value=this.dpr),this.ride&&this.rideLight.position.set(-.55,.9,.7).applyQuaternion(this.camera.quaternion),s.render(this.fg,this.camera)}}const Ii=6,Ui=2800,ns=f=>String(f).padStart(2,"0");function Hi(f){const t=Math.max(0,Math.floor(f/1e3)),e=Math.floor(t/3600);return`${e?`${e}:`:""}${ns(Math.floor(t%3600/60))}:${ns(t%60)}`}const Ki=w.memo(function({slide:t,theme:e,live:s,ready:a,arriving:i,step:o,variables:r,onButton:n}){return S.jsxs("div",{className:"lpl-paper","data-live":s?"":void 0,inert:!s,children:[a&&S.jsx(Ie,{slide:t,theme:e,mode:"play",active:s,step:o,variables:r,onButton:n}),S.jsx("div",{className:"lpl-cover","data-out":i?"":void 0,"data-off":s?"":void 0,"aria-hidden":"true",children:S.jsx(Ie,{slide:t,theme:e,mode:"thumb"})}),S.jsx("div",{className:"lpl-back","aria-hidden":"true"})]})});function Wi(f,t){const e=t.getBoundingClientRect();if(!e.width||!e.height)return!1;const s=Math.min(window.innerWidth-1,Math.max(0,e.left+e.width/2)),a=Math.min(window.innerHeight-1,Math.max(0,e.top+e.height/2));for(const i of document.elementsFromPoint(s,a)){if(t.contains(i))return!1;if(f.contains(i))return!0}return!1}function Mo({node:f,nodes:t,edges:e,project:s,variables:a,zh:i,testPlay:o,onNext:r,onExit:n,onGoTo:h,onVariable:l,onFullscreen:d,fullscreen:u}){const p=JSON.stringify(s.settings?.plugins?.[Ps]?.settings||null),m=w.useMemo(()=>Es(s),[p]),v=w.useMemo(()=>Rs(m),[m]),x=w.useMemo(()=>{const c=Ls(t,e);return c.some(g=>g.id===f.id)?c:[...c,f]},[t,e,f]),y=x.map(c=>c.id).join(`
`),k=Math.max(0,x.findIndex(c=>c.id===f.id)),M=w.useRef(new Map),P=c=>{const g=c.data.pluginValues?.slide,E=M.current.get(c.id);if(E&&E.raw===g)return E.slide;const O=Ds(c.data);return M.current.set(c.id,{raw:g,slide:O}),O},z=P(f),B=Oe(z),H=z.lock&&z.elements.some(c=>!c.hidden&&(c.kind==="button"||c.kind==="image"&&c.action!=="none")),K=w.useRef(new Map),N=c=>{let g=K.current.get(c);return g||(g=document.createElement("div"),g.className="lpl-card",K.current.set(c,g)),g},_=w.useRef(null),R=w.useRef(null),L=w.useRef(null),[Q,Ct]=w.useState(""),[wt,Ft]=w.useState(""),[ft,Fe]=w.useState([]),[xt,he]=w.useState(0),[ue,Ee]=w.useState(!1),[pt,Bt]=w.useState(!1),[fs,jt]=w.useState(!1),[$,Ot]=w.useState(!1),[ps,Re]=w.useState(!1),[de,ms]=w.useState(!0),[vs,ys]=w.useState(!1),It=u??vs,[Et,Le]=w.useState(null),[Rt,Ut]=w.useState(null),[Ge,Ne]=w.useState(()=>Date.now()),[gs,ws]=w.useState(!0),xs=w.useRef(Date.now()),Lt=w.useRef([]),fe=w.useRef(""),pe=w.useRef(!1),Gt=w.useRef(null),Ht=w.useRef(!1),mt=Q===f.id,J=w.useRef({node:f,order:x,index:k,slide:z,locked:H,steps:B,step:xt,ready:mt,autoplay:pt,notes:$,zh:i,onNext:r,onExit:n,onGoTo:h,onVariable:l,onFullscreen:d,slideOf:P});J.current={node:f,order:x,index:k,slide:z,locked:H,steps:B,step:xt,ready:mt,autoplay:pt,notes:$,zh:i,onNext:r,onExit:n,onGoTo:h,onVariable:l,onFullscreen:d,slideOf:P},w.useLayoutEffect(()=>{const c=R.current;if(!c)return;const g=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,E=new Oi(c,{onLand:O=>{const I=J.current,bt=I.order.find(X=>X.id===O),Zt=pe.current&&bt?Oe(I.slideOf(bt)):0;pe.current=!1,Ct(X=>(X&&X!==O&&Ft(X),O)),he(Zt)},onArrive:()=>Ee(!0)},{reducedMotion:g});return L.current=E,ws(E.webgl),()=>{E.dispose(),L.current=null}},[]),w.useLayoutEffect(()=>{L.current?.setLook({world:m.world,dark:v.dark,surface:v.colors.surface,text:v.colors.text,accent:v.colors.accent,accent2:v.colors.accent2,trail:m.trail,parallax:m.parallax,ride:m.ride,sky:m.look?.sky||null})},[m,v]),w.useLayoutEffect(()=>{const c=y?y.split(`
`):[];L.current?.setStations(c.map(g=>({id:g,host:N(g)})),m.path);for(const g of[...K.current.keys()])c.includes(g)||(K.current.delete(g),M.current.delete(g))},[y,m.path]);const De=[f.id,Q,wt,...ft].filter(c=>!!c),qe=[...new Set(De)].sort().join(`
`);w.useLayoutEffect(()=>{L.current?.setDetail(qe.split(`
`))},[qe,y]);const me=x[k-1]?.id||"",Kt=x[k+1]?.id||"";w.useEffect(()=>{if(!ue||Q!==f.id)return;const c=window.setTimeout(()=>{Ft(""),Fe(E=>[...E.filter(O=>O===me||O===Kt),Kt].filter((O,I,bt)=>O&&bt.indexOf(O)===I))},90),g=window.setTimeout(()=>Fe([Kt,me].filter(Boolean)),420);return()=>{window.clearTimeout(c),window.clearTimeout(g)}},[ue,Q,f.id,me,Kt]);const ve=Se(z.fxColor,v);w.useLayoutEffect(()=>{Ee(!1),L.current?.goTo(f.id,{transition:Gs(m.transition,z.transition),duration:z.duration,fx:z.fx,fxColor:ve})},[f.id,y]),w.useEffect(()=>{L.current?.setFx(z.fx,ve)},[z.fx,ve]);const _e=[z.bg.type==="theme"?v.paper:z.bg.type==="image"?"#000":Se(z.bg.color,v),z.bg.type==="gradient"?Se(z.bg.color2,v):"#000"].every(c=>/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c));w.useEffect(()=>{L.current?.setSolid(mt&&_e)},[mt,_e]),w.useLayoutEffect(()=>{for(const[c,g]of K.current)g.toggleAttribute("data-live",c===f.id&&mt)});const ye=w.useRef(f.id);w.useEffect(()=>{ye.current!==f.id&&(fe.current!==f.id&&(Lt.current.push(ye.current),Lt.current.length>200&&Lt.current.shift()),fe.current="",ye.current=f.id,jt(!1))},[f.id]);const vt=w.useCallback(c=>Le({id:Date.now(),text:c}),[]);w.useEffect(()=>{if(!Et)return;const c=window.setTimeout(()=>Le(null),2e3);return()=>window.clearTimeout(c)},[Et]);const tt=w.useCallback(()=>{Bt(!1),jt(!0)},[]),ut=w.useCallback(()=>{const c=J.current;if(!c.ready){L.current?.hurry();return}if(c.step<c.steps){he(c.step+1);return}if(c.locked){vt(C(c.zh,"請用頁面上的按鈕繼續","Use a button on the slide to continue"));return}c.onNext()},[vt]),Wt=w.useCallback(()=>{const c=J.current;if(!c.ready){L.current?.hurry();return}if(c.step>0){he(c.step-1);return}if(c.locked){vt(C(c.zh,"請用頁面上的按鈕繼續","Use a button on the slide to continue"));return}let g="";for(;Lt.current.length&&!g;){const E=Lt.current.pop()||"";E!==c.node.id&&c.order.some(O=>O.id===E)&&(g=E)}if(g||(g=c.order[c.index-1]?.id||""),!g){vt(C(c.zh,"已經是第一頁","This is the first slide"));return}fe.current=g,pe.current=!0,c.onGoTo(g)},[vt]),Yt=w.useCallback(c=>{const g=J.current;if(!(!c||c===g.node.id)){if(g.locked){vt(C(g.zh,"請用頁面上的按鈕繼續","Use a button on the slide to continue"));return}g.onGoTo(c)}},[vt]),bs=w.useCallback(c=>{const g=J.current;if(Bt(!1),c.setVar&&g.onVariable(c.setVar,c.setValue),c.action==="link"){c.url&&window.open(c.url,"_blank","noopener");return}c.action==="exit"&&c.exit?g.onExit(Cs(c.exit)):g.onNext()},[]),ge=w.useCallback(()=>{const c=J.current;if(c.onFullscreen){c.onFullscreen();return}const g=_.current;document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):g?.requestFullscreen?.().catch(()=>{})},[]);w.useEffect(()=>{const c=()=>ys(!!document.fullscreenElement);return c(),document.addEventListener("fullscreenchange",c),()=>document.removeEventListener("fullscreenchange",c)},[]),w.useEffect(()=>{const c=g=>{if(g.defaultPrevented||g.isComposing||g.altKey||g.ctrlKey||g.metaKey)return;const E=g.target instanceof Element?g.target:null;if(E?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), iframe'))return;const O=_.current;if(!O||[...document.querySelectorAll('[aria-modal="true"]')].some(X=>!O.contains(X)&&!Wi(O,X)))return;const I=g.key,bt=!!(E?.closest('button, a, [role="button"], summary')&&E.matches(":focus-visible"));let Zt=!0;if(I==="ArrowRight"||I==="PageDown")g.repeat||(tt(),ut());else if(I===" "||I==="Enter"){if(bt)return;g.repeat||(tt(),ut())}else I==="ArrowLeft"||I==="PageUp"?g.repeat||(tt(),Wt()):I==="Home"?(tt(),Yt(J.current.order[0]?.id||"")):I==="End"?(tt(),Yt(J.current.order[J.current.order.length-1]?.id||"")):I==="n"||I==="N"?Ot(X=>!X):I==="p"||I==="P"?(Bt(X=>!X),jt(!1)):I==="f"||I==="F"?ge():I==="Escape"&&J.current.notes?Ot(!1):Zt=!1;Zt&&(g.preventDefault(),g.stopPropagation())};return window.addEventListener("keydown",c,!0),()=>window.removeEventListener("keydown",c,!0)},[ut,Wt,Yt,ge,tt]);const Nt=mt?pt?z.auto>0?z.auto:Ii:z.auto>0&&!fs?z.auto:0:0,we=Nt>0&&!(H&&xt>=B);w.useEffect(()=>{if(!we)return;const c=window.setTimeout(()=>ut(),Nt*1e3);return()=>window.clearTimeout(c)},[we,Nt,f.id,xt,ut]);const xe=w.useRef(0),Qt=w.useCallback(()=>{Re(!1),window.clearTimeout(xe.current),xe.current=window.setTimeout(()=>Re(!0),Ui)},[]);w.useEffect(()=>(Qt(),()=>window.clearTimeout(xe.current)),[Qt]),w.useLayoutEffect(()=>{const c=_.current;if(!c)return;const g=()=>ms(c.clientWidth>=760);g();const E=new ResizeObserver(g);return E.observe(c),()=>E.disconnect()},[]);const Ve=w.useRef(null);w.useLayoutEffect(()=>{const c=Ve.current;if(!$||!c){L.current?.setInset({});return}L.current?.setInset(de?{right:c.offsetWidth-40}:{bottom:c.offsetHeight-40})},[$,de]),w.useEffect(()=>{if(!$)return;Ne(Date.now());const c=window.setInterval(()=>Ne(Date.now()),1e3);return()=>window.clearInterval(c)},[$]);const ks=c=>{if(c.stopPropagation(),Ht.current){Ht.current=!1;return}c.target.closest(".lpl-ui")||(tt(),ut())},Ss=c=>{if(Qt(),Ht.current=!1,c.pointerType==="mouse"||c.target.closest(".lpl-ui")){Gt.current=null;return}Gt.current={x:c.clientX,y:c.clientY,id:c.pointerId}},Ms=c=>{const g=Gt.current;if(Gt.current=null,!g||g.id!==c.pointerId)return;const E=c.clientX-g.x,O=c.clientY-g.y;Math.abs(E)<48||Math.abs(E)<Math.abs(O)*1.4||(Ht.current=!0,tt(),E<0?ut():Wt())},Xt=x.length,Be=Ns(f.data).trim(),be=x[k+1],As=(c,g)=>{const E=Me(c,P(c));return E?C(i,"第 {0} 頁：{1}","Slide {0}: {1}",g+1,E):C(i,"第 {0} 頁","Slide {0}",g+1)},ke=Rt!==null?x[Rt]:void 0,zs={"--lpl-shadow":v.shadow,"--lpl-rim":v.dark?"rgba(255, 255, 255, .09)":"rgba(255, 255, 255, 0)","--lpl-paper":v.colors.surface,"--lpl-accent":v.colors.accent};return S.jsxs("div",{ref:_,className:"lpl-root","data-larch-ppt-layer":f.id,"data-idle":ps?"":void 0,"data-notes":$?de?"side":"sheet":void 0,"data-ready":mt?"":void 0,"data-settled":ue?"":void 0,"data-world":m.world,style:zs,onClick:ks,onPointerDown:Ss,onPointerUp:Ms,onPointerCancel:()=>{Gt.current=null},onPointerMove:c=>{c.pointerType!=="touch"&&Qt()},children:[S.jsx("div",{ref:R,className:"lpl-world"}),x.map(c=>Ts.createPortal(S.jsx(Ki,{slide:P(c),theme:v,live:c.id===Q,ready:De.includes(c.id),arriving:c.id===f.id&&c.id!==Q,step:c.id===Q?xt:0,variables:c.id===Q?a:void 0,onButton:c.id===Q&&c.id===f.id?bs:void 0}),N(c.id),c.id)),S.jsxs("div",{className:"lpl-ui",onClick:c=>c.stopPropagation(),children:[we&&S.jsx("i",{className:"lpl-count",style:{animationDuration:`${Nt}s`},"aria-hidden":"true"},`${f.id}:${xt}:${Nt}`),Et&&S.jsx("div",{className:"lpl-hint",role:"status",children:Et.text},Et.id),o&&!gs&&S.jsx("div",{className:"lpl-hint lpl-hint-top",role:"status",children:C(i,"這台裝置開不了 3D 背景，先用簡單的背景播放。","This device cannot draw the 3D backdrop, so a plain one is used.")}),S.jsxs("div",{className:"lpl-dock","data-larch-ppt":"dock",children:[S.jsx("button",{type:"button",className:"lpl-btn lpl-btn-step","data-larch-ppt":"prev","aria-label":C(i,"上一步","Previous"),title:C(i,"上一步（←）","Previous (←)"),onClick:()=>{tt(),Wt()},children:S.jsx($s,{"aria-hidden":"true"})}),m.progress&&S.jsxs("nav",{className:"lpl-progress","aria-label":C(i,"簡報頁","Slides"),children:[S.jsxs("div",{className:"lpl-track",style:{"--lpl-n":Xt,"--lpl-i":k},onPointerLeave:()=>Ut(null),children:[x.map((c,g)=>S.jsx("button",{type:"button",className:"lpl-dot","data-seen":g<k?"":void 0,"aria-current":g===k?"page":void 0,"aria-label":As(c,g),onPointerEnter:()=>Ut(g),onFocus:()=>Ut(g),onBlur:()=>Ut(null),onClick:()=>{tt(),Yt(c.id)},children:S.jsx("i",{"aria-hidden":"true"})},c.id)),S.jsx("span",{className:"lpl-marker","aria-hidden":"true"}),ke&&Rt!==null&&S.jsxs("span",{className:"lpl-tip",style:{"--lpl-t":Rt},"aria-hidden":"true",children:[S.jsx("b",{children:Rt+1}),Me(ke,P(ke))||C(i,"沒有標題","Untitled")]})]}),S.jsxs("span",{className:"lpl-page","data-larch-ppt":"page","aria-live":"polite","aria-label":C(i,"第 {0} 頁，共 {1} 頁","Slide {0} of {1}",k+1,Xt),children:[k+1," / ",Xt]})]}),S.jsx("button",{type:"button",className:"lpl-btn lpl-btn-step","data-larch-ppt":"next","aria-label":C(i,"下一步","Next"),title:C(i,"下一步（→）","Next (→)"),onClick:()=>{tt(),ut()},children:S.jsx(Js,{"aria-hidden":"true"})}),S.jsx("span",{className:"lpl-sep","aria-hidden":"true"}),S.jsx("button",{type:"button",className:"lpl-btn lpl-btn-notes","data-larch-ppt":"notes","aria-pressed":$,"aria-label":C(i,"講者筆記","Speaker notes"),title:C(i,"講者筆記（N）","Speaker notes (N)"),onClick:()=>Ot(c=>!c),children:S.jsx(ii,{"aria-hidden":"true"})}),S.jsx("button",{type:"button",className:"lpl-btn","data-larch-ppt":"autoplay","aria-pressed":pt,"aria-label":pt?C(i,"暫停自動播放","Pause autoplay"):C(i,"自動播放","Autoplay"),title:pt?C(i,"暫停自動播放（P）","Pause autoplay (P)"):C(i,"自動播放（P）","Autoplay (P)"),onClick:()=>{Bt(c=>!c),jt(!1)},children:pt?S.jsx(oi,{"aria-hidden":"true"}):S.jsx(ti,{"aria-hidden":"true"})}),S.jsx("button",{type:"button",className:"lpl-btn","data-larch-ppt":"fullscreen","aria-pressed":It,"aria-label":It?C(i,"離開全螢幕","Leave fullscreen"):C(i,"全螢幕","Fullscreen"),title:It?C(i,"離開全螢幕（F）","Leave fullscreen (F)"):C(i,"全螢幕（F）","Fullscreen (F)"),onClick:ge,children:It?S.jsx(ai,{"aria-hidden":"true"}):S.jsx(ni,{"aria-hidden":"true"})})]}),S.jsxs("aside",{ref:Ve,className:"lpl-notes","data-larch-ppt":"notes-panel","data-open":$?"":void 0,"aria-label":C(i,"講者筆記","Speaker notes"),"aria-hidden":!$,inert:!$,children:[S.jsxs("header",{children:[S.jsx("b",{children:C(i,"講者筆記","Speaker notes")}),S.jsxs("span",{children:[k+1," / ",Xt]}),S.jsx("button",{type:"button",className:"lpl-btn","aria-label":C(i,"關閉講者筆記","Close speaker notes"),onClick:()=>Ot(!1),children:S.jsx(ei,{"aria-hidden":"true"})})]}),S.jsx("div",{className:"lpl-notes-body","data-empty":Be?void 0:"",children:Be||C(i,"這一頁沒有筆記。","No notes for this slide.")}),S.jsxs("div",{className:"lpl-notes-next",children:[S.jsx("span",{children:C(i,"下一頁","Up next")}),S.jsx("b",{children:be?Me(be,P(be))||C(i,"第 {0} 頁","Slide {0}",k+2):C(i,"這是最後一頁","This is the last slide")})]}),S.jsxs("footer",{children:[S.jsxs("span",{title:C(i,"開始到現在","Time since the start"),children:[S.jsx(ri,{"aria-hidden":"true"}),S.jsx("span",{className:"lpl-sr",children:C(i,"已經講了","Elapsed")}),Hi(Ge-xs.current)]}),S.jsxs("span",{title:C(i,"現在時間","Current time"),children:[S.jsx(si,{"aria-hidden":"true"}),S.jsx("span",{className:"lpl-sr",children:C(i,"現在時間","Current time")}),new Date(Ge).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})]})]})]})]})]})}export{Mo as default};
