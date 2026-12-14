import{aa as et,S as pt,h as vt,i as wt,aM as gt,L as Mt,f as T,t as x,B as rt,b as L,G as Y,u as q,aD as B,Q as D}from"./three-engine-CeDgAjYW.js";import{p as bt,S as xt}from"./springs-DQhz4xeo.js";import{l as it,b as ct,e as Z,d as J,f as lt,r as I,c as yt}from"./materials-2GZuFvGd.js";import{v as St}from"./modelDoc-GT2mey0t.js";let F=null;function ht(){if(F)return F;const f=512,t=f/2,s=document.createElement("canvas");s.width=s.height=f;const a=s.getContext("2d"),r=(i,d,e,n)=>{const l=I(e),m=i+t/2,p=d+t/2,M=n?90:22;for(let g=0;g<M;g++){const o=l()*Math.PI*2,c=Math.pow(l(),.7)*t*(n?.36:.3),u=m+Math.cos(o)*c,w=p+Math.sin(o)*c,h=n?t*(.16+l()*.1):t*(.17+l()*.11),b=n?t*.016:h*(.42+l()*.16),v=n?o+(l()-.5)*.5:o+Math.PI/2+(l()-.5)*1.3,y=Math.round(150+l()*105);a.save(),a.translate(u,w),a.rotate(v),a.fillStyle=`rgb(${y},${y},${y})`,a.beginPath(),a.moveTo(0,-h/2),a.quadraticCurveTo(b,-h*.05,0,h/2),a.quadraticCurveTo(-b,-h*.05,0,-h/2),a.fill(),n||(a.fillStyle="rgba(255,255,255,.18)",a.beginPath(),a.moveTo(0,-h/2),a.quadraticCurveTo(b,-h*.05,0,h/2),a.closePath(),a.fill(),a.strokeStyle="rgba(0,0,0,.16)",a.lineWidth=t*.006,a.beginPath(),a.moveTo(0,-h*.45),a.lineTo(0,h*.45),a.stroke()),a.restore()}};return r(0,0,11,!1),r(t,0,23,!1),r(0,t,37,!1),r(t,t,51,!0),F=new vt(s),F.colorSpace=wt,F.generateMipmaps=!0,F.minFilter=gt,F.magFilter=Mt,F.anisotropy=4,F}const U={tree:{dark:"#21503b",mid:"#468a48",light:"#7db862",warm:"#a7c978"},blossom:{dark:"#b9557f",mid:"#f19ab8",light:"#ffe2ec",warm:"#fff0d8"},autumn:{dark:"#8f3c1f",mid:"#e0782f",light:"#ffc95a",warm:"#ffe08a"},birch:{dark:"#46783c",mid:"#82b758",light:"#c2dd88",warm:"#dde29c"},bush:{dark:"#265839",mid:"#4a8c46",light:"#7eb862",warm:"#a5c777"},pine:{dark:"#123827",mid:"#25603d",light:"#5b9a58",warm:"#9cbf6a"}};class Ct{pos=[];corner=[];card=[];nor=[];col=[];idx=[];add(t,s,a,r,i,d,e,n,l){const m=this.pos.length/3,p=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[M,g]of p)this.pos.push(t.x,t.y,t.z),this.corner.push(M,g),this.card.push(a,r,e+i,d),this.nor.push(s.x,s.y,s.z),this.col.push(n.r,n.g,n.b,l);this.idx.push(m,m+1,m+2,m,m+2,m+3)}build(){const t=new rt;return t.setAttribute("position",new L(new Float32Array(this.pos),3)),t.setAttribute("aCorner",new L(new Float32Array(this.corner),2)),t.setAttribute("aCard",new L(new Float32Array(this.card),4)),t.setAttribute("normal",new L(new Float32Array(this.nor),3)),t.setAttribute("aTint",new L(new Float32Array(this.col),4)),t.setIndex(this.idx),t.computeBoundingSphere(),t.boundingSphere&&(t.boundingSphere.radius+=1.2),t.computeBoundingBox(),t}}function X(f,t,s,a,r,i={}){const d=new Ct,e=I(r*131+7),n=new T(a.dark),l=new T(a.mid),m=new T(a.light),p=new T(a.warm||a.light),M=i.quadrants??[0,1,2],g=new T;for(const o of f){const c=Math.max(10,Math.round(o.r*o.r*58*(i.density??1)));for(let u=0;u<c;u++){const w=new x(e()*2-1,e()*2-.7,e()*2-1);w.lengthSq()<1e-4&&w.set(0,1,0),w.normalize();const h=.38+.62*Math.sqrt(e()),b=o.c.clone().addScaledVector(w,o.r*h),v=b.clone().sub(t),y=v.length()/Math.max(s,.01),S=w.clone().multiplyScalar(.55).add(v.normalize().multiplyScalar(.45)).normalize(),z=S.y*.5+.5,A=Math.min(1,Math.max(0,z*.55+h*.35+(e()-.5)*.25));g.copy(n).lerp(l,Math.min(1,A*1.6)).lerp(m,Math.max(0,A*1.6-.6)),S.y>.55&&e()<.4&&g.lerp(p,.35);const k=1+(e()-.5)*.14;g.multiplyScalar(k);const N=Math.min(1,h*.55+z*.35+Math.min(1,y)*.2),C=o.r*(i.size??.46)*(.75+e()*.5),W=Math.max(0,b.y)*(i.swayScale??.08);d.add(b,S,C,e()*Math.PI*2,e()*.99,N,M[Math.floor(e()*M.length)],g.clone(),W)}}return d.build()}const zt=`
${Z}
${J}
attribute vec2 aCorner;
attribute vec4 aCard;
attribute vec4 aTint;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying float vAo;
varying float vRand;
void main() {
  mat4 inst = mat4(1.);
  #ifdef USE_INSTANCING
    inst = instanceMatrix;
  #endif
  float scale = length(inst[0].xyz);
  vec4 root = modelMatrix * inst * vec4(0., 0., 0., 1.);
  vec4 centerW = modelMatrix * inst * vec4(position, 1.);
  // The crown leans with gusts (more toward the top), each card flutters on its own.
  vec2 w = l3dWind(root.xz, 1.) * aTint.w * scale * .55;
  centerW.xz += w;
  float rnd = fract(aCard.z);
  float flutter = sin(uTime * (2.2 + rnd * 2.) + rnd * 40.) * .12 * (.35 + uWindStrength);
  float ang = aCard.y + flutter;
  vec2 c = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * (aCorner * aCard.x * scale);
  // Spread the card across the camera's right and up axes (billboard), nudged toward the camera.
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 camBack = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  centerW.xyz += camRight * c.x + camUp * c.y + camBack * aCard.x * scale * .15;
  vec4 mv = viewMatrix * centerW;
  vec3 transformed = position;
  vec3 objectNormal = normal;
  vec4 l3dWorldPos = centerW;
  vec3 l3dWorldNormal = normalize(mat3(modelMatrix) * mat3(inst) * objectNormal);
  vWorldPos = l3dWorldPos.xyz;
  vNormal = l3dWorldNormal;
  vColor = aTint.rgb;
  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif
  float quad = floor(aCard.z);
  vUv = (aCorner * .5 + .5) * .5 + vec2(mod(quad, 2.), floor(quad / 2.)) * .5;
  vAo = aCard.w;
  vRand = rnd;
  gl_Position = projectionMatrix * mv;
  ${lt}
}
`,Pt=`
${ct}
uniform sampler2D tLeaf;
uniform float uA2C;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying float vAo;
varying float vRand;
void main() {
  vec4 leaf = texture(tLeaf, vUv);
  // Keep coverage stable at every distance (sharpen alpha by its own derivative).
  float a = (leaf.a - .45) / max(fwidth(leaf.a), 1e-3) + .5;
  if (uA2C < .5 && a < .5) discard;
  if (a <= 0.) discard;
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorldPos);
  float shadow = l3dSunShadowFast() * l3dCloudShadow(vWorldPos);
  vec3 col = vColor * (.72 + leaf.r * .42) * mix(1., .85, uWetness);
  // Snow caps the crowns.
  col = mix(col, vec3(.92, .95, 1.), uSnowCover * smoothstep(.15, .75, n.y) * smoothstep(.35, .8, leaf.r + .3) * .85);
  float ndl = dot(n, uSunDir);
  // Soft wrap light on the round crown, cool blue-green shade, warm glow through backlit leaves.
  float diff = smoothstep(-.35, .85, ndl);
  vec3 lit = col * (uSunColor * diff * shadow * .95 + l3dAmbient(n) * mix(.42, 1.05, vAo));
  lit += col * uSunColor * l3dTranslucency(n, v, 2.) * (.35 + .65 * shadow) * .5;
  lit += uSunColor * pow(max(dot(reflect(-uSunDir, n), v), 0.), 24.) * .05 * shadow;
  lit += l3dPoints(col, n, vWorldPos);
  lit = l3dFog(lit, vWorldPos);
  gl_FragColor = vec4(lit, clamp(a, 0., 1.));
}
`;function At(f,t){const s=it(f,{uniforms:{tLeaf:{value:ht()},uA2C:{value:t?1:0}},vertexShader:zt,fragmentShader:Pt,side:et});return s.alphaToCoverage=t,s}function kt(f){return new pt({uniforms:{...f,tLeaf:{value:ht()}},vertexShader:`
      ${Z.replace("#include <shadowmap_pars_vertex>","")}
      ${J}
      attribute vec2 aCorner; attribute vec4 aCard; attribute vec4 aTint;
      varying vec2 vUv;
      void main() {
        mat4 inst = mat4(1.);
        #ifdef USE_INSTANCING
          inst = instanceMatrix;
        #endif
        float scale = length(inst[0].xyz);
        vec4 root = modelMatrix * inst * vec4(0., 0., 0., 1.);
        vec4 centerW = modelMatrix * inst * vec4(position, 1.);
        centerW.xz += l3dWind(root.xz, 1.) * aTint.w * scale * .55;
        vec4 mv = viewMatrix * centerW;
        float ang = aCard.y;
        mv.xy += mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * aCorner * aCard.x * scale;
        float quad = floor(aCard.z);
        vUv = (aCorner * .5 + .5) * .5 + vec2(mod(quad, 2.), floor(quad / 2.)) * .5;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D tLeaf; varying vec2 vUv;
      void main() { if (texture(tLeaf, vUv).a < .5) discard; gl_FragColor = vec4(1.); }`,side:et})}const jt=["tree","blossom","autumn","pine","birch","bush","rock","boulder","palm","mushroom","kelp","seagrass"],tt=["kelp","seagrass"],Nt=4,Wt=64,ot=45;function It(f,t){return(f.variant??Math.abs(Math.round(f.x*7.31+f.z*3.17+t)))%Nt}class E{pos=[];nor=[];col=[];part=[];sway=[];idx=[];add(t,s,a,r,i,d){const e=this.pos.length/3;for(let n=0;n<t.length;n+=3)this.pos.push(t[n],t[n+1],t[n+2]),this.nor.push(s[n],s[n+1],s[n+2]),this.col.push(a[n],a[n+1],a[n+2]),this.part.push(i),this.sway.push(d(t[n+1],t[n],t[n+2]));for(const n of r)this.idx.push(e+n)}build(){const t=new rt;return t.setAttribute("position",new L(new Float32Array(this.pos),3)),t.setAttribute("normal",new L(new Float32Array(this.nor),3)),t.setAttribute("color",new L(new Float32Array(this.col),3)),t.setAttribute("aPart",new L(new Float32Array(this.part),1)),t.setAttribute("aSway",new L(new Float32Array(this.sway),1)),t.setIndex(this.idx),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function O(f){const t=(1+Math.sqrt(5))/2;let s=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(r=>{const i=Math.hypot(r[0],r[1],r[2]);return[r[0]/i,r[1]/i,r[2]/i]}),a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let r=0;r<f;r++){const i=new Map,d=(n,l)=>{const m=n<l?`${n}_${l}`:`${l}_${n}`,p=i.get(m);if(p!==void 0)return p;const M=s[n],g=s[l],o=[(M[0]+g[0])/2,(M[1]+g[1])/2,(M[2]+g[2])/2],c=Math.hypot(o[0],o[1],o[2]);return s.push([o[0]/c,o[1]/c,o[2]/c]),i.set(m,s.length-1),s.length-1},e=[];for(const[n,l,m]of a){const p=d(n,l),M=d(l,m),g=d(m,n);e.push([n,p,g],[l,M,p],[m,g,M],[p,M,g])}a=e}return s=s.slice(),{positions:s.flat(),indices:a.flat()}}function $(f,t,s,a){const r=(c,u,w)=>{let h=Math.imul(c,374761393)+Math.imul(u,668265263)+Math.imul(w,1440662683)+Math.imul(a,2246822519);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},i=Math.floor(f),d=Math.floor(t),e=Math.floor(s),n=f-i,l=t-d,m=s-e,p=n*n*(3-2*n),M=l*l*(3-2*l),g=m*m*(3-2*m),o=(c,u,w)=>c+(u-c)*w;return o(o(o(r(i,d,e),r(i+1,d,e),p),o(r(i,d+1,e),r(i+1,d+1,e),p),M),o(o(r(i,d,e+1),r(i+1,d,e+1),p),o(r(i,d+1,e+1),r(i+1,d+1,e+1),p),M),g)}const P=f=>new T(f);function dt(f,t,s,a,r,i,d,e,n,l,m,p=.22){const M=O(n),g=[],o=[],c=[];for(let u=0;u<M.positions.length;u+=3){const w=M.positions[u],h=M.positions[u+1],b=M.positions[u+2],v=$(w*2.2+i,h*2.2,b*2.2,i)-.5,y=$(w*5.1+i*.3,h*5.1,b*5.1,i+7)-.5,S=1+v*p*2+y*p*.6,z=t.x+w*s.x*S,A=t.y+h*s.y*S,k=t.z+b*s.z*S;g.push(z,A,k);const N=z-a.x,C=(A-a.y)*1.15,W=k-a.z,_=Math.hypot(N,C,W)||1;let V=w*.45+N/_*.55,G=h*.45+C/_*.55,j=b*.45+W/_*.55;const K=Math.hypot(V,G,j)||1;V/=K,G/=K,j/=K,o.push(V,G,j);const ut=Math.min(1,_/r),ft=(G+1)/2,mt=Math.max(0,Math.min(1,ut*.55+ft*.55-.12+y*.3)),Q=d.clone().lerp(e,mt);c.push(Q.r,Q.g,Q.b)}f.add(g,o,c,M.indices,l,u=>Math.max(0,u)*m)}function R(f,t,s,a,r,i,d,e=7,n=5){const l=I(d),m=s.clone().sub(t),p=m.length();m.normalize();const M=Math.abs(m.y)<.9?new x(0,1,0).cross(m).normalize():new x(1,0,0),g=m.clone().cross(M).normalize(),o=new x((l()-.5)*.3,0,(l()-.5)*.3).multiplyScalar(p),c=[],u=[],w=[],h=[];for(let b=0;b<=n;b++){const v=b/n,y=t.clone().addScaledVector(m,p*v).addScaledVector(o,Math.sin(v*Math.PI)*.5),S=a+(r-a)*v,z=b===0?1.35:1;for(let A=0;A<e;A++){const k=A/e*Math.PI*2,N=M.clone().multiplyScalar(Math.cos(k)).addScaledVector(g,Math.sin(k)),C=1+($(Math.cos(k)*2,v*4,Math.sin(k)*2,d)-.5)*.25,W=y.clone().addScaledVector(N,S*z*C);c.push(W.x,W.y,W.z),u.push(N.x,N.y,N.z);const _=.78+.22*v+($(k*3,v*9,0,d+3)-.5)*.2;w.push(i.r*_,i.g*_,i.b*_)}}for(let b=0;b<n;b++)for(let v=0;v<e;v++){const y=b*e+v,S=b*e+(v+1)%e,z=y+e,A=S+e;h.push(y,z,S,S,z,A)}f.add(c,u,w,h,0,b=>Math.max(0,b)*.02)}const Lt={tree:{dark:"#1f4a24",light:"#86b94a",bark:"#6a4a35",height:[2.4,3.4],crown:[1.9,2.6],blobs:[5,8]},blossom:{dark:"#c95f8a",light:"#ffd3e2",bark:"#5d4436",height:[2.2,3],crown:[1.8,2.4],blobs:[5,8]},autumn:{dark:"#a3451f",light:"#ffbf4a",bark:"#5e4433",height:[2.4,3.2],crown:[1.8,2.5],blobs:[5,7]},birch:{dark:"#4f7d2a",light:"#c7e07a",bark:"#e8e2d6",height:[3.4,4.4],crown:[1.4,1.9],blobs:[4,6]}};function Ft(f,t){const s=Lt[f],a=I(t*977+13),r=new E,i=s.height[0]+a()*(s.height[1]-s.height[0]),d=s.crown[0]+a()*(s.crown[1]-s.crown[0]),e=P(s.bark),n=new x((a()-.5)*.4,i,(a()-.5)*.4);R(r,new x(0,-.15,0),n,.2*(f==="birch"?.7:1),.11,e,t);const l=new x(n.x,i+d*.5,n.z);for(let o=0;o<3;o++){const c=a()*Math.PI*2,u=new x(n.x*.6,i*(.55+a()*.2),n.z*.6);R(r,u,new x(Math.cos(c)*d*.55,i+d*.3,Math.sin(c)*d*.55),.08,.045,e,t+o*31,5,3)}const m=[{c:l.clone(),r:d*.78}],p=Math.round(s.blobs[0]+a()*(s.blobs[1]-s.blobs[0]));for(let o=0;o<p;o++){const c=o/p*Math.PI*2+a()*.6,u=d*(.5+a()*.22);m.push({c:new x(l.x+Math.cos(c)*u,l.y+(a()-.4)*d*.8,l.z+Math.sin(c)*u),r:d*(.42+a()*.22)})}m.push({c:new x(l.x+(a()-.5)*.4,l.y+d*.55,l.z+(a()-.5)*.4),r:d*.48});const M=U[f]??U.tree,g=P(M.dark).multiplyScalar(.7);for(const o of m)dt(r,o.c,new x(o.r*.62,o.r*.55,o.r*.62),l,d,t+Math.round(o.c.x*100),g,P(M.dark),1,1,.08,.12);return{solid:r.build(),cards:X(m,l,d,M,t,{quadrants:[0,1,2]})}}function _t(f){const t=I(f*733+5),s=new E,a=4+t()*2.2;R(s,new x(0,-.15,0),new x(0,a*.62,0),.2,.1,P("#5a3f2c"),f);const r=U.pine,i=5+Math.floor(t()*2),d=[];for(let e=0;e<i;e++){const n=e/(i-1),l=(1.7-n*1.35)*(.92+t()*.16),m=a*(.34+n*.62),p=O(1),M=[],g=[],o=[];for(let u=0;u<p.positions.length;u+=3){const w=p.positions[u],h=p.positions[u+1],b=p.positions[u+2],v=h>0?1-h:1+h*.3,y=l*.72*Math.max(.05,v);M.push(w*y,m+h*l*.55+(h>0?l*.3:0),b*y),g.push(w,.5,b);const S=P(r.dark).multiplyScalar(.75);o.push(S.r,S.g,S.b)}s.add(M,g,o,p.indices,1,u=>Math.max(0,u)*.05);const c=Math.max(5,Math.round(l*7));for(let u=0;u<c;u++){const w=u/c*Math.PI*2+t()*.5;d.push({c:new x(Math.cos(w)*l*.7,m+(t()-.3)*.3,Math.sin(w)*l*.7),r:.42+l*.18})}d.push({c:new x(0,m+l*.55,0),r:.3+l*.25})}return{solid:s.build(),cards:X(d,new x(0,a*.7,0),a*.5,r,f,{quadrants:[3],size:.7,density:.9,swayScale:.05})}}function Tt(f){const t=I(f*557+9),s=new E,a=.78+t()*.45,r=new x(0,a*.5,0),i=U.bush,d=[{c:r.clone(),r:a*.85}];for(let e=0;e<3;e++){const n=t()*Math.PI*2;d.push({c:new x(Math.cos(n)*a*.55,a*.38+t()*a*.3,Math.sin(n)*a*.55),r:a*(.5+t()*.2)})}for(const e of d)dt(s,e.c,new x(e.r*.7,e.r*.6,e.r*.7),r,a,f+Math.round(e.c.x*100),P(i.dark).multiplyScalar(.7),P(i.dark),1,1,.1,.12);return{solid:s.build(),cards:X(d,r,a,i,f,{quadrants:[0,1,2],size:.66,swayScale:.1})}}function at(f,t){const s=I(f*331+17),a=new E,r=O(t?3:2),i=(t?1.6:.7)*(.8+s()*.5),d=(t?1.2:.45)*(.7+s()*.5),e=(t?1.4:.6)*(.8+s()*.5),n=[],l=[],m=[],p=P("#9a9284"),M=P("#6e675e"),g=P("#6f9a3a");for(let c=0;c<r.positions.length;c+=3){const u=r.positions[c],w=r.positions[c+1],h=r.positions[c+2],b=$(u*1.6+f,w*1.6,h*1.6,f),v=$(u*4,w*4,h*4,f+1),y=.78+b*.38+v*.1;let S=w*d*y;S<-d*.25&&(S=-d*.25+(S+d*.25)*.2),n.push(u*i*y,S+d*.2,h*e*y),l.push(u,w,h);const z=Math.max(0,w-.35)*1.6*($(u*3,w*3,h*3,f+5)+.3),A=M.clone().lerp(p,.45+v*.5).lerp(g,Math.min(.85,z));m.push(A.r,A.g,A.b)}a.add(n,l,m,r.indices,2,()=>0);const o=a.build();return o.computeVertexNormals(),o}function $t(f){const t=I(f*211+3),s=new E,a=4.2+t()*1.5,r=new x((t()-.5)*1.6,0,(t()-.5)*1.6),i=new x(r.x,a,r.z);R(s,new x(0,-.1,0),i,.2,.13,P("#8a6a48"),f,7,8);const d=P("#2f6b2a"),e=P("#8fcf5a"),n=7+Math.floor(t()*3);for(let l=0;l<n;l++){const m=l/n*Math.PI*2+t()*.3,p=2.2+t()*.6,M=[],g=[],o=[],c=[],u=7;for(let w=0;w<=u;w++){const h=w/u,b=Math.sin(h*Math.PI*.9)*.9-h*h*1.4,v=i.x+Math.cos(m)*p*h,y=i.y+b,S=i.z+Math.sin(m)*p*h,z=Math.sin(h*Math.PI)*.45+.04,A=-Math.sin(m)*z,k=Math.cos(m)*z;M.push(v+A,y-.05,S+k,v,y+.06,S,v-A,y-.05,S-k);for(let C=0;C<3;C++)g.push(0,1,0);const N=d.clone().lerp(e,.3+h*.6);for(let C=0;C<3;C++)o.push(N.r,N.g,N.b);if(w>0){const C=w*3,W=C-3;c.push(W,C,W+1,W+1,C,C+1,W+1,C+1,W+2,W+2,C+1,C+2)}}s.add(M,g,o,c,1,w=>Math.max(0,w)*.05)}return s.build()}function Et(f){const t=I(f*97+1),s=new E,a=.5+t()*.35,r=.45+t()*.25;R(s,new x(0,-.05,0),new x(0,a,0),.12,.1,P("#f1e6d2"),f,7,3);const i=O(2),d=[],e=[],n=[],l=P(t()>.5?"#e0533d":"#c86ad8"),m=P("#fff7ea");for(let p=0;p<i.positions.length;p+=3){const M=i.positions[p],g=i.positions[p+1],o=i.positions[p+2],c=g>0?g:g*.25;d.push(M*r,a+c*r*.75,o*r),e.push(M,g,o);const u=$(M*4.5,g*4.5,o*4.5,f)>.72&&g>.1,w=g<0?P("#f3e2c4"):u?m:l;n.push(w.r,w.g,w.b)}return s.add(d,e,n,i.indices,2,()=>0),s.build()}function H(f,t,s,a,r,i,d){const e=[],n=[],l=[],m=[],p=t.length;for(let o=0;o<p;o++){const c=o/(p-1),u=t[o],h=t[Math.min(p-1,o+1)].clone().sub(t[Math.max(0,o-1)]).normalize().clone().cross(a).normalize(),b=s(c)/2,v=r.clone().lerp(i,c);for(const y of[-1,1])e.push(u.x+a.x*b*y,u.y+a.y*b*y,u.z+a.z*b*y),n.push(h.x,h.y,h.z),l.push(v.r,v.g,v.b)}for(let o=0;o+1<p;o++){const c=o*2;m.push(c,c+1,c+2,c+1,c+3,c+2)}f.add(e,n,l,m,3,o=>Math.max(0,o)*d);const M=n.map(o=>-o),g=[];for(let o=0;o+1<p;o++){const c=o*2;g.push(c,c+2,c+1,c+1,c+2,c+3)}f.add(e,M,l,g,3,o=>Math.max(0,o)*d)}function Rt(f){const t=I(f*131+7),s=new E,a=3+Math.floor(t()*3),r=P("#5f7a24"),i=P("#b7c45a"),d=P("#7c6a26");for(let e=0;e<a;e++){const n=t()*Math.PI*2,l=t()*.4,m=Math.cos(n)*l,p=Math.sin(n)*l,M=2.4+t()*2.6,g=t()*Math.PI*2,o=h=>new x(m+Math.cos(g)*h*h*.5+Math.sin(h*5+e)*.08,h*M,p+Math.sin(g)*h*h*.5),c=Array.from({length:9},(h,b)=>o(b/8)),u=new x(Math.cos(g+1.4),0,Math.sin(g+1.4));H(s,c,()=>.05,u,r,d,.32);const w=6+Math.floor(t()*4);for(let h=0;h<w;h++){const b=.18+h/w*.78,v=o(b),y=h%2?1:-1,S=new x(Math.cos(g+y*1.2+t()*.4),0,Math.sin(g+y*1.2+t()*.4)),z=.5+t()*.45,A=Array.from({length:5},(k,N)=>{const C=N/4;return v.clone().addScaledVector(S,C*z*.7).add(new x(0,C*z*.6,0)).addScaledVector(u,Math.sin(C*6+h)*.05)});H(s,A,k=>.16*Math.sin(Math.PI*Math.min(1,.15+k*.9))+.02,u.clone().multiplyScalar(1).add(new x(0,.25,0)).normalize(),r.clone().lerp(i,b*.5),i,.32)}}return s.build()}function Gt(f){const t=I(f*173+11),s=new E,a=14+Math.floor(t()*8),r=P("#2f7a3c"),i=P("#8fd06a");for(let d=0;d<a;d++){const e=t()*Math.PI*2,n=t()*.28,l=.35+t()*.55,m=.15+t()*.3,p=new x(Math.cos(e),0,Math.sin(e)),M=Array.from({length:5},(o,c)=>{const u=c/4;return new x(Math.cos(e)*n,0,Math.sin(e)*n).addScaledVector(p,u*u*m).add(new x(0,u*l,0))}),g=new x(-p.z,0,p.x);H(s,M,o=>.045*(1-o*.8),g,r,i,.9)}return s.build()}const st=new Map;function nt(f,t){const s=`${f}:${t}`,a=st.get(s);if(a)return a;const r=t*101+f.length*7+1,i=f==="pine"?_t(r):f==="bush"?Tt(r):f==="rock"?{solid:at(r,!1)}:f==="boulder"?{solid:at(r,!0)}:f==="palm"?{solid:$t(r)}:f==="mushroom"?{solid:Et(r)}:f==="kelp"?{solid:Rt(r)}:f==="seagrass"?{solid:Gt(r)}:Ft(f,r);return st.set(s,i),i}const Kt={tree:.35,blossom:.35,autumn:.35,birch:.3,pine:.4,bush:.9,rock:.6,boulder:1.5,palm:.3,mushroom:.3,kelp:0,seagrass:0};class Qt{group=new Y;material;cardMaterial;cardDepth;meshes=new Map;born=new Map;growing=[];time=0;first=!0;seaShadows=!0;constructor(t,s=!0){this.material=it(t,{vertexShader:qt,fragmentShader:Bt,vertexColors:!0}),this.cardMaterial=At(t,s),this.cardDepth=kt(t),this.group.name="l3d-foliage"}setSeaShadows(t){if(t!==this.seaShadows){this.seaShadows=t;for(const[s,a]of this.meshes)if(tt.includes(s.split(":")[0]))for(const r of a)r.castShadow=t}}setMsaa(t){this.cardMaterial.alphaToCoverage=t,this.cardMaterial.uniforms.uA2C.value=t?1:0}signatures=new Map;slots=new Map;set(t){const s=o=>`${o.kind}:${Math.round(o.x*20)}:${Math.round(o.z*20)}`,a=new Map;for(const o of t){const c=s(o);a.set(c,this.born.get(c)??(this.first?-100:this.time+Math.random()*.12))}this.born=a,this.first=!1;const r=new Map;t.forEach((o,c)=>{const u=`${o.kind}:${It(o,c)}`,w=r.get(u)??[];w.push(o),r.set(u,w)});const i=new Map;for(const[o,c]of r){if(c.length<Wt){i.set(o,c);continue}for(const u of c){const w=`${o}:${Math.floor(u.x/ot)}:${Math.floor(u.z/ot)}`,h=i.get(w)??[];h.push(u),i.set(w,h)}}const d=o=>o.map(c=>`${s(c)}:${Math.round(c.y*20)}:${Math.round(c.rot*100)}:${Math.round(c.scale*100)}:${c.tint??""}`).join("|"),e=new Map;for(const[o,c]of i)e.set(o,d(c));for(const[o,c]of this.meshes)if(e.get(o)!==this.signatures.get(o)){for(const u of c)this.group.remove(u),u.dispose();this.meshes.delete(o)}this.signatures=e,this.growing=this.growing.filter(o=>o.meshes.every(c=>c.parent===this.group));const n=new q,l=new D,m=new x,p=new x,M=new x(0,1,0),g=new T;for(const[o,c]of i){if(this.meshes.has(o))continue;const[u,w]=o.split(":"),h=nt(u,Number(w)),b=[St(new B(h.solid,this.material,c.length))];if(h.cards){const v=new B(h.cards,this.cardMaterial,c.length);v.customDepthMaterial=this.cardDepth,b.push(v)}c.forEach((v,y)=>{l.setFromAxisAngle(M,v.rot),m.set(v.x,v.y,v.z),p.setScalar(v.scale),n.compose(m,l,p);const S=v.tint??(Math.sin(v.x*12.9898+v.z*78.233)*43758.5453%1+1)%1;g.setRGB(.9+S*.2,.92+S*.16,.9+(1-S)*.16);for(const z of b)z.setMatrixAt(y,n),z.setColorAt(y,g)});for(const v of b)v.castShadow=this.seaShadows||!tt.includes(u),v.receiveShadow=!0,v.computeBoundingSphere(),v.boundingSphere&&(v.boundingSphere.radius+=2),v.name=o,this.group.add(v);c.forEach((v,y)=>{const S=this.born.get(s(v))??-100;if(!(this.time-S>=1.6)){this.growing.push({meshes:b,index:y,inst:v,born:S}),l.setFromAxisAngle(M,v.rot),n.compose(m.set(v.x,v.y,v.z),l,p.setScalar(.001));for(const z of b)z.setMatrixAt(y,n)}}),this.meshes.set(o,b)}this.slots=new Map;for(const[o,c]of i){const u=this.meshes.get(o);u&&c.forEach((w,h)=>this.slots.set(w,{meshes:u,index:h}))}}pose(t,s){const a=this.slots.get(t);if(!a)return!1;const r=new q().compose(new x(s.x,s.y,s.z),new D().setFromAxisAngle(new x(0,1,0),s.rot),new x().setScalar(s.scale));for(const i of a.meshes)i.setMatrixAt(a.index,r),i.instanceMatrix.needsUpdate=!0;return!0}standIns(){const t=new Y,s=new q().compose(new x(0,-500,0),new D,new x(.001,.001,.001)),a=new T(1,1,1);for(const r of["tree","pine","rock"]){const i=nt(r,0),d=[new B(i.solid,this.material,1)];if(i.cards){const e=new B(i.cards,this.cardMaterial,1);e.customDepthMaterial=this.cardDepth,d.push(e)}for(const e of d)e.setMatrixAt(0,s),e.setColorAt(0,a),e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,t.add(e)}return t}update(t){if(this.time+=t,!this.growing.length)return;const s=new q,a=new D,r=new x,i=new x,d=new x(0,1,0),e=new Set;this.growing=this.growing.filter(n=>{const l=this.time-n.born,m=l>=1.6?1:Math.max(.001,bt(l,0,xt.pop)),p=1+(m-1)*.6;a.setFromAxisAngle(d,n.inst.rot),r.set(n.inst.x,n.inst.y,n.inst.z),i.set(n.inst.scale*m/Math.sqrt(Math.max(.2,p)),n.inst.scale*m*p,n.inst.scale*m/Math.sqrt(Math.max(.2,p))),s.compose(r,a,i);for(const M of n.meshes)M.setMatrixAt(n.index,s),e.add(M);return l<1.6});for(const n of e)n.instanceMatrix.needsUpdate=!0}dispose(){for(const t of this.meshes.values())for(const s of t)s.dispose();this.material.dispose(),this.cardMaterial.dispose(),this.cardDepth.dispose()}}const qt=`
${Z}
${J}
attribute float aPart;
attribute float aSway;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vColor;
varying float vPart;
varying vec3 vLocal;
void main() {
  vec3 transformed = position;
  vec3 objectNormal = normal;
  mat4 inst = mat4(1.);
  #ifdef USE_INSTANCING
    inst = instanceMatrix;
  #endif
  vec4 root = modelMatrix * inst * vec4(0., 0., 0., 1.);
  // Sway: the whole crown leans with gusts; leaves flutter on top.
  vec2 w = l3dWind(root.xz, 1.);
  vec3 offset = vec3(w.x, 0., w.y) * aSway * .55;
  if (aPart > .5 && aPart < 1.5) {
    float f = sin(uTime * 4.2 + dot(position, vec3(3.1, 2.3, 4.7))) * .02 * (.4 + uWindStrength);
    offset += normal * f;
  }
  if (aPart > 2.5) {
    // Sea plants: no wind down there, a slow current that sways them, ripples running up toward the tips.
    float t = uTime;
    offset = vec3(sin(t * 1.05 + root.x * .31 + position.y * .8) + .35 * sin(t * 2.3 + position.y * 2.4 + root.z),
                  0.,
                  cos(t * .82 + root.z * .27 + position.y * .65) + .3 * cos(t * 1.9 + position.y * 2.1 + root.x)) * aSway * .3;
  }
  vec4 l3dWorldPos = modelMatrix * inst * vec4(transformed, 1.);
  l3dWorldPos.xyz += offset;
  vec3 l3dWorldNormal = normalize(mat3(modelMatrix) * mat3(inst) * objectNormal);
  vWorldPos = l3dWorldPos.xyz;
  vNormal = l3dWorldNormal;
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif
  vPart = aPart;
  vLocal = position;
  gl_Position = projectionMatrix * viewMatrix * l3dWorldPos;
  ${lt}
}
`,Bt=`
${ct}
${yt}
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vColor;
varying float vPart;
varying vec3 vLocal;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorldPos);
  if (!gl_FrontFacing) n = -n;
  float shadow = l3dSunShadowFast() * l3dCloudShadow(vWorldPos);
  vec3 col = vColor;
  vec3 lit;
  if (vPart > 2.5) {
    // Sea plants: smooth blades, a little see-through (the light glows through them), softly shaded.
    lit = l3dLight(col, n, v, mix(.65, 1., shadow), .9, .35, .05, .12);
    lit += col * uSunColor * l3dTranslucency(n, v, 2.) * .45;
  } else if (vPart > .5 && vPart < 1.5) {
    // Leaves: soft clumps of light and shade (painterly), a hint of leaf grain, wrapped light, glow when backlit.
    float clumps = l3dNoise3(vLocal * 3.2);
    float grain = l3dNoise3(vLocal * 13.);
    float detailFade = 1. - smoothstep(12., 45., length(cameraPosition - vWorldPos));
    n = l3dBump(n, vWorldPos, clumps * .7 + grain * .3 * detailFade, .32);
    col *= mix(.8, 1.12, smoothstep(.3, .75, clumps)) * mix(.96, 1.04, grain);
    float ao = mix(.5, 1., smoothstep(-.5, .8, vNormal.y * .6 + clumps * .4));
    lit = l3dLight(col, n, v, shadow, ao, .45, .05, .1);
    lit += col * uSunColor * l3dTranslucency(n, v, 2.5) * .55 * (.4 + .6 * shadow);
  } else if (vPart > 1.5) {
    // Stone and caps: chunky, matte.
    float grain = l3dNoise3(vLocal * 7.) * .7 + l3dNoise3(vLocal * 19.) * .3;
    n = l3dBump(n, vWorldPos, grain, .6);
    col *= mix(.85, 1.08, grain);
    lit = l3dLight(col, n, v, shadow, mix(.6, 1., vNormal.y * .5 + .5), .3, .08, .15);
  } else {
    // Bark.
    float bark = l3dNoise3(vec3(vLocal.x * 14., vLocal.y * 3., vLocal.z * 14.));
    n = l3dBump(n, vWorldPos, bark, .8);
    col *= mix(.75, 1.05, bark);
    lit = l3dLight(col, n, v, shadow, .85, .3, .04, .1);
  }
  lit += l3dPoints(col, n, vWorldPos);
  lit = l3dFog(lit, vWorldPos);
  gl_FragColor = vec4(lit, 1.);
}
`;export{jt as F,tt as S,Qt as a,Kt as b,It as c,nt as f};
