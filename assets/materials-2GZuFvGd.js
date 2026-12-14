import{deflate as F,inflate as Y}from"./compression-NJe3JlLV.js";import{S as K,d as oe,e as se,f as re}from"./three-engine-CeDgAjYW.js";function ie(e){let t=e>>>0||2654435769;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const O=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function R(e=1){const t=ie(e),n=new Uint8Array(256);for(let c=0;c<256;c++)n[c]=c;for(let c=255;c>0;c--){const u=Math.floor(t()*(c+1)),l=n[c];n[c]=n[u],n[u]=l}const a=new Uint8Array(512),o=new Uint8Array(512);for(let c=0;c<512;c++)a[c]=n[c&255],o[c]=a[c]%12;const r=.5*(Math.sqrt(3)-1),i=(3-Math.sqrt(3))/6;return(c,u)=>{const l=(c+u)*r,s=Math.floor(c+l),h=Math.floor(u+l),m=(s+h)*i,f=c-(s-m),g=u-(h-m),d=f>g?1:0,p=f>g?0:1,v=f-d+i,x=g-p+i,S=f-1+2*i,N=g-1+2*i,L=s&255,_=h&255;let w=0,M=0,P=0,y=.5-f*f-g*g;if(y>=0){const A=o[L+a[_]]*3;y*=y,w=y*y*(O[A]*f+O[A+1]*g)}let z=.5-v*v-x*x;if(z>=0){const A=o[L+d+a[_+p]]*3;z*=z,M=z*z*(O[A]*v+O[A+1]*x)}let D=.5-S*S-N*N;if(D>=0){const A=o[L+1+a[_+1]]*3;D*=D,P=D*D*(O[A]*S+O[A+1]*N)}return 70*(w+M+P)}}function j(e,t,n,a=4,o=2,r=.5){let i=0,c=1,u=1,l=0;for(let s=0;s<a;s++)i+=e(t*u,n*u)*c,l+=c,c*=r,u*=o;return i/l}function J(e,t,n,a=4){let o=0,r=.5,i=1,c=1;for(let u=0;u<a;u++){let l=1-Math.abs(e(t*i,n*i));l*=l,o+=l*r*c,c=l,r*=.5,i*=2}return Math.min(1,o)}const W=["grass","meadow","dirt","sand","rock","snow"],k=W.length;function q(e,t,n){const a=e.patches;if(!a?.length)return null;const o=e.size/2;if(Math.abs(t)<=o&&Math.abs(n)<=o)return null;for(const r of a){const i=r.t.size/2;if(Math.abs(t-r.x)<=i&&Math.abs(n-r.z)<=i)return r}return null}function ce(e,t,n){const a=e.size/2,o=Math.max(0,Math.abs(t)-a),r=Math.max(0,Math.abs(n)-a);let i=null,c=o*o+r*r;for(const u of e.patches){const l=u.t.size/2,s=Math.max(0,Math.abs(t-u.x)-l),h=Math.max(0,Math.abs(n-u.z)-l),m=s*s+h*h;m<c&&(c=m,i=u)}return i}function Se(e){return[{t:e,x:0,z:0,patch:null},...(e.patches||[]).map(t=>({t:t.t,x:t.x,z:t.z,patch:t}))]}function le(e){const t=e.size/2;let n=-t,a=t,o=-t,r=t;for(const i of e.patches||[]){const c=i.t.size/2;n=Math.min(n,i.x-c),a=Math.max(a,i.x+c),o=Math.min(o,i.z-c),r=Math.max(r,i.z+c)}return{minX:n,maxX:a,minZ:o,maxZ:r}}function be(e){if(!e.patches?.length)return e.size;const t=le(e);return 2*Math.max(-t.minX,t.maxX,-t.minZ,t.maxZ)}const E=100;function B(e=160,t=160,n=-1.2){const a=(t+1)*(t+1),o=new Uint8Array(a*k);for(let i=0;i<a;i++)o[i*k]=255;const r=new Float32Array(a).fill(NaN);return{size:e,res:t,heights:new Float32Array(a),ground:o,grass:new Uint8Array(a).fill(200),flowers:new Uint8Array(a),water:r,seaLevel:n}}const U=e=>e.size/e.res;function I(e,t,n){const a=e.size/2;return[(t+a)/e.size*e.res,(n+a)/e.size*e.res]}function T(e,t,n){const a=e.size/2;return[t/e.res*e.size-a,n/e.res*e.size-a]}function V(e,t,n,a){const[o,r]=I(e,n,a),i=e.res,c=Math.max(0,Math.min(i,o)),u=Math.max(0,Math.min(i,r)),l=Math.min(i-1,Math.floor(c)),s=Math.min(i-1,Math.floor(u)),h=c-l,m=u-s,f=i+1,g=t[l+s*f],d=t[l+1+s*f],p=t[l+(s+1)*f],v=t[l+1+(s+1)*f];return(g*(1-h)+d*h)*(1-m)+(p*(1-h)+v*h)*m}function C(e,t,n){if(e.patches?.length){const o=q(e,t,n)??(Math.abs(t)>e.size/2||Math.abs(n)>e.size/2?ce(e,t,n):null);if(o)return V(o.t,o.t.heights,t-o.x,n-o.z)}const a=V(e,e.heights,t,n);return e.outside?e.outside(t,n,a):a}function Le(e,t,n){const a=U(e),o=C(e,t+a,n)-C(e,t-a,n),r=C(e,t,n+a)-C(e,t,n-a),i=-o,c=2*a,u=-r,l=Math.hypot(i,c,u)||1;return[i/l,c/l,u/l]}function he(e,t,n){if(e.patches?.length){const s=q(e,t,n);if(s)return he(s.t,t-s.x,n-s.z)}const[a,o]=I(e,t,n),r=e.res+1,i=Math.round(Math.max(0,Math.min(e.res,a))),c=Math.round(Math.max(0,Math.min(e.res,o))),u=e.water[i+c*r],l=e.seaLevel;return Number.isFinite(u)?Math.max(u,l):l}function ue(e,t,n,a){if(e.patches?.length){const h=q(e,t,n);if(h)return ue(h.t,t-h.x,n-h.z,a)}const[o,r]=I(e,t,n),i=e.res+1,c=Math.round(Math.max(0,Math.min(e.res,o))),u=Math.round(Math.max(0,Math.min(e.res,r))),l=(c+u*i)*k;let s=0;for(let h=0;h<k;h++)s+=e.ground[l+h];return s?e.ground[l+W.indexOf(a)]/s:0}function $(e,t,n,a){const[o,r]=I(e,t,n),i=a/U(e)+1;return{i0:Math.max(0,Math.floor(o-i)),i1:Math.min(e.res,Math.ceil(o+i)),j0:Math.max(0,Math.floor(r-i)),j1:Math.min(e.res,Math.ceil(r+i))}}const Q=(e,t)=>{if(e>=t)return 0;const n=1-e/t;return n*n*(3-2*n)};function ze(e,t,n,a,o,r,i=1.5){const c=e.res+1,u=U(e),l=$(e,(t+n)/2,(a+o)/2,Math.hypot(n-t,o-a)/2+u+i);for(let s=l.j0;s<=l.j1;s++)for(let h=l.i0;h<=l.i1;h++){const[m,f]=T(e,h,s),g=Math.max(0,Math.hypot(Math.max(0,t-m,m-n),Math.max(0,a-f,f-o))-u),d=Q(g,i);d>0&&(e.heights[h+s*c]+=(r-e.heights[h+s*c])*d)}return l}function Ae(e,t){const n=$(e,t.x,t.z,t.radius),a=e.res+1;U(e);const o=t.kind==="smooth"?e.heights.slice():null;for(let r=n.j0;r<=n.j1;r++)for(let i=n.i0;i<=n.i1;i++){const[c,u]=T(e,i,r),l=Q(Math.hypot(c-t.x,u-t.z),t.radius)*t.strength;if(l<=0)continue;const s=i+r*a;switch(t.kind){case"raise":e.heights[s]+=l*.5;break;case"lower":e.heights[s]-=l*.5;break;case"flatten":e.heights[s]+=((t.level??e.heights[s])-e.heights[s])*Math.min(1,l*1.5);break;case"smooth":{const h=o;let m=0,f=0;for(let g=-1;g<=1;g++)for(let d=-1;d<=1;d++){const p=i+d,v=r+g;p<0||v<0||p>e.res||v>e.res||(m+=h[p+v*a],f++)}e.heights[s]+=(m/f-e.heights[s])*Math.min(1,l*1.2);break}case"paint":{const h=Math.max(0,W.indexOf(t.layer??"grass")),m=s*k,f=Math.min(1,l*1.4);for(let g=0;g<k;g++){const d=e.ground[m+g];e.ground[m+g]=g===h?Math.min(255,Math.round(d+(255-d)*f)):Math.round(d*(1-f))}h===0||h===1?e.grass[s]=Math.max(e.grass[s],Math.round(200*f)):e.grass[s]=Math.round(e.grass[s]*(1-f));break}case"grass":case"flowers":{const h=t.kind==="grass"?e.grass:e.flowers,m=Math.min(1,l*1.4);if(h[s]=t.erase?Math.round(h[s]*(1-m)):Math.min(255,Math.round(h[s]+(255-h[s])*m)),t.erase)t.kind==="grass"&&e.grassOnPaths&&(e.grassOnPaths[s]=Math.round(e.grassOnPaths[s]*(1-m)));else if(t.paths?.[s]){const f=e.grassOnPaths??=new Uint8Array(h.length);f[s]=Math.min(255,Math.round(f[s]+(255-f[s])*m))}break}case"pond":{const h=t.level??C(e,t.x,t.z),m=.9*l;e.heights[s]=Math.min(e.heights[s],h-m*1.6+.05),l>.08&&(e.water[s]=Number.isFinite(e.water[s])?Math.max(e.water[s],h-.12):h-.12);const f=s*k,g=Math.min(1,l*1.2);for(let d=0;d<k;d++)e.ground[f+d]=d===3?Math.max(e.ground[f+d],Math.round(255*g)):Math.round(e.ground[f+d]*(1-g*.8));e.grass[s]=Math.round(e.grass[s]*(1-Math.min(1,l*2))),e.flowers[s]=Math.round(e.flowers[s]*(1-Math.min(1,l*2)));break}case"erase-water":l>.2&&(e.water[s]=NaN);break}}return n}function ke(e){const t=e.res+1,n=t*t,a=new Uint8Array(n),o=[];for(let r=0;r<n;r++){if(a[r]||!Number.isFinite(e.water[r]))continue;const i=[];for(o.push(r),a[r]=1;o.length;){const h=o.pop();i.push(h);const m=h%t,f=h/t|0;for(const[g,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=m+g,v=f+d;if(p<0||v<0||p>e.res||v>e.res)continue;const x=p+v*t;a[x]||!Number.isFinite(e.water[x])||(a[x]=1,o.push(x))}}const c=new Set(i);let u=1/0,l=-1/0;for(const h of i){l=Math.max(l,e.water[h]);const m=h%t,f=h/t|0;for(const[g,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const p=m+g,v=f+d;if(p<0||v<0||p>e.res||v>e.res){u=Math.min(u,-1/0);continue}const x=p+v*t;c.has(x)||(u=Math.min(u,e.heights[x]))}}const s=Math.min(l,u-.12);for(const h of i)e.water[h]=e.heights[h]<s-.02?s:NaN}}function G(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode.apply(null,Array.from(e.subarray(a,a+32768)));return btoa(t)}function ee(e){const t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);return n}function Z(e,t,n,a){const o=new Uint16Array(e.length);for(let r=0;r<e.length/t;r++){let i=0;for(let c=0;c<t;c++){const u=e[c+r*t],l=Number.isFinite(u)?Math.max(-32e3,Math.min(32e3,Math.round(u*n))):a??0;o[c+r*t]=l-i&65535,i=l}}return G(F(new Uint8Array(o.buffer)))}function X(e,t,n,a,o){const r=new Float32Array(t);try{const i=Y(ee(e)),c=new Uint8Array(i.byteLength);c.set(i);const u=new Uint16Array(c.buffer,0,Math.min(t,c.byteLength>>1));for(let l=0;l<t/n;l++){let s=0;for(let h=0;h<n;h++){const m=h+l*n;s=s+(u[m]??0)&65535;const f=s>=32768?s-65536:s;r[m]=o!==void 0&&f===o?NaN:f/a}}}catch{o!==void 0&&r.fill(NaN)}return r}const te=-32767;function De(e){const t=e.res+1;return{v:1,size:e.size,res:e.res,seaLevel:Number.isFinite(e.seaLevel)?e.seaLevel:null,heights:Z(e.heights,t,E),ground:G(F(e.ground)),grass:G(F(e.grass)),flowers:G(F(e.flowers)),water:Z(e.water,t,E,te),...e.grassOnPaths?.some(n=>n)?{grassOnPaths:G(F(e.grassOnPaths))}:{}}}function _e(e){const t=Math.max(16,Math.min(1024,Number(e?.size)||160)),n=Math.max(16,Math.min(512,Math.round(Number(e?.res)||160))),a=B(t,n,e?.seaLevel===null?-1/0:Number.isFinite(Number(e?.seaLevel))?Number(e?.seaLevel):-1.2);if(!e?.heights)return a;const o=n+1,r=o*o;a.heights=X(e.heights,r,o,E);const i=(c,u,l)=>{try{if(c){const s=Y(ee(c));if(s.length===u)return s}}catch{}return new Uint8Array(u).fill(l)};if(a.ground=i(e.ground,r*k,0),!a.ground.some(c=>c))for(let c=0;c<r;c++)a.ground[c*k]=255;if(a.grass=i(e.grass,r,200),a.flowers=i(e.flowers,r,0),a.water=e.water?X(e.water,r,o,E,te):new Float32Array(r).fill(NaN),typeof e.grassOnPaths=="string"&&e.grassOnPaths){const c=i(e.grassOnPaths,r,0);c.some(u=>u)&&(a.grassOnPaths=c)}return a}function Ne(e={}){const t=e.size??160,n=e.res??160,a=B(t,n,e.seaLevel??-1.2),o=R(e.seed??7),r=R((e.seed??7)+101),i=e.height??9,c=e.rugged??.45,u=n+1,l=t/2;for(let s=0;s<=n;s++)for(let h=0;h<=n;h++){const[m,f]=T(a,h,s),g=m/l,d=f/l,p=j(r,g*1.4,d*1.4,3)*.28*(.4+c),v=Math.hypot(g,d)+p,x=Math.max(0,1-Math.pow(Math.max(0,v)/.82,2.6)),S=j(o,g*2.2,d*2.2,4)*.5+.5,N=J(r,g*1.3+3.1,d*1.3-1.7,3),L=Math.max(0,N-.45)/.55;let _=x*(1.1+Math.pow(S,1.6)*i*.75+L*L*(3-2*L)*i*.35*x);_=_-2.6*(1-x)-(1-Math.min(1,x*3))*1.2;const w=h+s*u;a.heights[w]=_;const M=w*k,P=_<a.seaLevel+1.1,y=L*L*x;for(let z=0;z<k;z++)a.ground[M+z]=0;if(P)a.ground[M+3]=255,a.grass[w]=0;else if(y>.35)a.ground[M+4]=Math.round(Math.min(1,(y-.35)*3)*255),a.ground[M]=255-a.ground[M+4],a.grass[w]=Math.round(160*(1-Math.min(1,(y-.35)*3)));else{const z=Math.max(0,o(g*5+9,d*5-4));a.ground[M]=Math.round(255*(1-z*.7)),a.ground[M+1]=Math.round(255*z*.7),a.grass[w]=210,a.flowers[w]=Math.round(Math.max(0,o(g*7-2,d*7+5)-.25)*255)}}return a}function de(e,t){const n=Math.max(16,Math.min(1024,Math.round(t))),a=Math.max(16,Math.min(512,Math.round(n/U(e)))),o=B(n,a,e.seaLevel),r=a+1,i=e.res+1,c=e.size/2,u=e.grassOnPaths?o.grassOnPaths=new Uint8Array(r*r):null;for(let l=0;l<=a;l++)for(let s=0;s<=a;s++){const[h,m]=T(o,s,l),f=Math.max(-c,Math.min(c,h)),g=Math.max(-c,Math.min(c,m)),d=s+l*r;o.heights[d]=C(e,f,g);const[p,v]=I(e,f,g),x=Math.max(0,Math.min(e.res,Math.round(p)))+Math.max(0,Math.min(e.res,Math.round(v)))*i;for(let S=0;S<k;S++)o.ground[d*k+S]=e.ground[x*k+S];o.grass[d]=e.grass[x],o.flowers[d]=e.flowers[x],o.water[d]=h===f&&m===g?e.water[x]:NaN,u&&(u[d]=h===f&&m===g?e.grassOnPaths[x]:0)}return u&&!u.some(l=>l)&&(o.grassOnPaths=void 0),o}function Pe(e){if(!Number.isFinite(e.seaLevel))return!1;const t=e.size/2;let n=0,a=0;for(let o=-t;o<=t;o+=e.size/24)for(const[r,i]of[[o,-t],[o,t],[-t,o],[t,o]])a++,C(e,r,i)<e.seaLevel-1&&n++;return n/a>=.55}function Ce(e,t=32){const n=e.size/2;let a=e.seaLevel;if(!Number.isFinite(a)){let s=1/0;for(let h=-n;h<=n;h+=e.size/24)for(const[m,f]of[[h,-n],[h,n],[-n,h],[n,h]])s=Math.min(s,C(e,m,f));a=Math.min(0,s)-1.2}const o=de(e,e.size+t*2);o.seaLevel=a;const r=o.res+1,i=R(Math.round(e.size*7)+19),c=Math.max(8,(o.size/2-n)*.8),u=a-4.5,l=W.indexOf("sand");for(let s=0;s<=o.res;s++)for(let h=0;h<=o.res;h++){const[m,f]=T(o,h,s),g=Math.hypot(Math.max(0,Math.abs(m)-n),Math.max(0,Math.abs(f)-n));if(g<=0)continue;const d=Math.min(1,Math.max(0,g/c+j(i,m*.05,f*.05,2)*.12)),p=h+s*r,v=o.heights[p],x=v+(u-v)*d*d*(3-2*d);if(o.heights[p]=x,x<a+1.1){for(let S=0;S<k;S++)o.ground[p*k+S]=S===l?255:0;o.grass[p]=0,o.flowers[p]=0}}return o}function He(e,t,n,a,o,r,i,c=0,u=0){const l=$(e,n,a,o*1.15),s=e.res+1,h=i?i.base:C(e,n,a),m=R(Math.round((n+c)*13+(a+u)*7)+11),f=Number.isFinite(e.seaLevel)?e.seaLevel:h-1.5,g=h,d=(p,v,x)=>{const S=W.indexOf(v),N=p*k,L=Math.max(0,Math.min(1,x));if(!(L<=0)){for(let _=0;_<k;_++){const w=e.ground[N+_];e.ground[N+_]=_===S?Math.min(255,Math.round(w+(255-w)*L)):Math.round(w*(1-L))}v!=="grass"&&v!=="meadow"&&(e.grass[p]=Math.round(e.grass[p]*(1-L)))}};for(let p=l.j0;p<=l.j1;p++)for(let v=l.i0;v<=l.i1;v++){const[x,S]=T(e,v,p),N=x+c,L=S+u,w=Math.hypot(x-n,S-a)/(o*(1+j(m,N*.06,L*.06,3)*.16));if(w>=1.12)continue;const M=v+p*s,P=e.heights[M],y=i?i.under[M]:P,z=b=>{e.heights[M]=i?Math.max(P,b):b},D=w<1?1-w:0,A=D*D*(3-2*D);switch(t){case"hill":z(y+r*A*A*(1+j(m,N*.12,L*.12,2)*.15)),d(M,"meadow",A*.4);break;case"mountain":{const b=Math.pow(D,1.5)*(1+J(m,N*.07,L*.07,4)*.35);z(y+r*b),d(M,"rock",D>.25?.85:D*3),r>7&&D>.62&&d(M,"snow",(D-.62)*3.5);break}case"plateau":{const b=1-Math.min(1,Math.max(0,(w-.72)/.22)),H=b*b*(3-2*b);z(Math.max(y,y+(h+r-y)*H)),d(M,"rock",w>.68&&w<1.02?.9:0);break}case"volcano":{let b=Math.pow(D,1.25)*r;w<.22&&(b-=r*.42*(1-w/.22)**1.5),z(y+b),d(M,"rock",Math.min(1,D*2.2)),w<.3&&d(M,"dirt",.6);break}case"island":{const b=f+Math.max(.6,r)*A;w<1&&z(Math.max(y,b-(1-A)*1.4)),d(M,w>.62?"sand":"grass",w>.62?Math.min(1,(w-.62)*4):A*.8);break}case"lake":{const b=Math.max(.6,r)*(1-w*w);w<1&&(e.heights[M]=Math.min(P,y,g-b)),w<.9&&(e.water[M]=g-.12),d(M,"sand",w>.7&&w<1.08?.8:0),e.flowers[M]=w<1?0:e.flowers[M];break}case"dunes":{const b=Math.sin((N*.9+j(m,N*.05,L*.05,2)*6)*.55)*.5+.5;z(y+r*.35*A*b+r*.12*A),d(M,"sand",A*1.6),e.flowers[M]=Math.round(e.flowers[M]*(1-A));break}case"crater":{const b=Math.exp(-((w-.82)**2)/.02),H=y+r*(b*.45-(w<.82?(1-(w/.82)**2)*.8:0));e.heights[M]=i?H<y?Math.min(P,H):Math.max(P,H):H,d(M,"dirt",w<1?.7:0),d(M,"rock",b*.8);break}}}return l}const ne=`
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyGround;
uniform vec3 uSunGlow;
uniform vec3 uHemiSky;
uniform vec3 uHemiGround;
uniform float uFogDensity;
uniform float uFogHeight;
uniform float uFogStart;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uNight;
uniform float uCloudCover;
uniform float uScenery;
uniform vec4 uLightPos[8];
uniform vec4 uLightColor[8];
uniform int uLightCount;
uniform float uWetness;
uniform float uSnowCover;
uniform float uQuality;
uniform float uLite;
uniform sampler2D tCaustic;
uniform vec4 uSeaLight;
`,ae=`
float l3dHash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 l3dHash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float l3dHash13(vec3 p3) { p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float l3dNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(l3dHash12(i), l3dHash12(i + vec2(1., 0.)), u.x), mix(l3dHash12(i + vec2(0., 1.)), l3dHash12(i + vec2(1., 1.)), u.x), u.y);
}
float l3dNoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3. - 2. * f);
  float a = l3dHash13(i), b = l3dHash13(i + vec3(1, 0, 0)), c = l3dHash13(i + vec3(0, 1, 0)), d = l3dHash13(i + vec3(1, 1, 0));
  float e = l3dHash13(i + vec3(0, 0, 1)), f1 = l3dHash13(i + vec3(1, 0, 1)), g = l3dHash13(i + vec3(0, 1, 1)), h = l3dHash13(i + vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, f1, u.x), mix(g, h, u.x), u.y), u.z);
}
float l3dFbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * l3dNoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float l3dFbm3(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 3; i++) { s += a * l3dNoise3(p); p = p * 2.07 + 11.3; a *= .5; } return s; }
// Cellular (Worley) distance: x nearest, y second nearest, z a random id of the nearest cell.
vec3 l3dVoronoi(vec2 p) {
  vec2 n = floor(p), f = fract(p);
  float d1 = 8., d2 = 8.; float id = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 o = l3dHash22(n + g);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = l3dHash12(n + g); } else if (d < d2) { d2 = d; }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}
`,fe=`
vec3 l3dSky(vec3 dir) {
  float h = dir.y;
  float up = pow(clamp(h, 0., 1.), .45);
  vec3 col = mix(uSkyHorizon, uSkyZenith, up);
  // The half of the sky facing the sun is warmer (light scattered toward us), the far side deeper blue.
  float facing = dot(normalize(vec2(dir.x, dir.z) + 1e-5), normalize(vec2(uSunDir.x, uSunDir.z) + 1e-5)) * .5 + .5;
  col = mix(col * vec3(.9, .95, 1.06), col + uSunGlow * .12 * (1. - up), facing * (1. - up * .6));
  // A brighter, slightly warmer band right at the horizon (haze).
  col = mix(col, uSkyHorizon * 1.08 + uSunGlow * .05, exp(-abs(h) * 14.) * .55);
  col = mix(col, uSkyGround, smoothstep(.0, -.22, h));
  float s = max(dot(dir, uSunDir), 0.);
  col += uSunGlow * (pow(s, 6.) * .22 + pow(s, 48.) * .5);
  return col;
}
`,me=`
vec3 l3dFog(vec3 col, vec3 worldPos) {
  vec3 d = worldPos - cameraPosition;
  float dist = length(d);
  vec3 dir = d / max(dist, 1e-4);
  // Near things stay crisp, far things melt into the air (a curve rather than a straight exponential).
  float x = max(dist - uFogStart, 0.) * uFogDensity;
  float amount = 1. - exp(-x * x * 1.1 - x * .2);
  // Thicker low down (valleys and water), thinner up high.
  amount *= mix(1., exp(-max(worldPos.y - uFogHeight, 0.) * .03), .55);
  // Aerial perspective: distance turns things toward the sky just above the horizon (a little bluer than it, as real
  // distance does), and the haze glows toward the sun.
  vec3 fogCol = l3dSky(normalize(vec3(dir.x, max(dir.y, .03), dir.z)));
  fogCol = mix(fogCol, fogCol * vec3(.86, .94, 1.08), .5 * (1. - uNight));
  // Looking down from high up, the air between is bluer (it holds the sky above, not the bright horizon).
  fogCol = mix(fogCol, mix(uSkyZenith, uSkyHorizon, .45), clamp(-dir.y * 2.2, 0., .55) * (1. - uNight * .5));
  fogCol += uSunGlow * pow(max(dot(dir, uSunDir), 0.), 8.) * .16 * (1. - uNight);
  return mix(col, fogCol, clamp(amount, 0., .94));
}
`,ge=`
vec3 l3dPoints(vec3 albedo, vec3 n, vec3 p) {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 8; i++) {
    if (i >= uLightCount) break;
    vec3 d = uLightPos[i].xyz - p;
    float r = uLightPos[i].w;
    float dist = length(d);
    if (dist > r) continue;
    float fall = 1. - dist / r;
    fall *= fall;
    float ndl = clamp(dot(n, d / max(dist, 1e-3)) * .7 + .3, 0., 1.);
    sum += uLightColor[i].rgb * uLightColor[i].a * fall * ndl;
  }
  return albedo * sum;
}
`,we=`
vec3 l3dAmbient(vec3 n) { return mix(uHemiGround, uHemiSky, n.y * .5 + .5); }
vec3 l3dLight(vec3 albedo, vec3 n, vec3 v, float shadow, float ao, float wrap, float spec, float gloss) {
  float ndl = dot(n, uSunDir);
  float lin = clamp((ndl + wrap) / (1. + wrap), 0., 1.);
  float band = smoothstep(.02, .24, lin) * .8 + smoothstep(.5, .92, lin) * .2;
  float lit = mix(lin, band, .55) * shadow;
  vec3 shade = l3dAmbient(n) * ao * mix(vec3(1.), vec3(.84, .92, 1.2), (1. - lit) * .55);
  vec3 col = albedo * (uSunColor * lit + shade);
  col += albedo * uSunColor * .09 * (smoothstep(.0, .18, lin) - smoothstep(.18, .5, lin)) * shadow;
  vec3 h = normalize(uSunDir + v);
  float sp = pow(max(dot(n, h), 0.), mix(12., 90., gloss));
  col += uSunColor * spec * sp * shadow * (.4 + gloss);
  return col;
}
// Sunlight gathered by the waves, dancing on whatever lies under water (below metres down): the shared caustic
// picture (caustics.ts) cast along the sun's rays, so the bright patches sit where the shafts of light in the water
// come down; its colours land a hair apart (the fringe of a real caustic), it comes in drifting patches rather than
// one even net, and only faces turned toward the sun catch it. Multiply by the surface's own colour.
vec3 l3dCausticLight(vec3 p, vec3 n, float below, float shadow) {
  if (uSeaLight.y <= 0. || below <= 0.) return vec3(0.);
  vec3 sun = normalize(vec3(uSunDir.x, max(uSunDir.y, .35), uSunDir.z));
  vec2 uv = (p.xz + sun.xz * (below / sun.y)) / 3.7;
  float face = smoothstep(.02, .45, dot(n, sun));
  if (face <= 0.) return vec3(0.);
  vec3 c;
  if (uLite > .5) c = vec3(texture(tCaustic, uv).r);
  else {
    vec2 o = vec2(.0045, .003);
    c = vec3(texture(tCaustic, uv + o).r, texture(tCaustic, uv).r, texture(tCaustic, uv - o).r);
  }
  // Thin bright lines with dim water between them, in patches that drift.
  c = min(pow(c, vec3(1.8)) * 4.2, vec3(3.2)) * (.5 + 1.3 * texture(tCaustic, uv.yx * .47 + .37).g);
  // Far off the net is finer than a pixel: it settles into its own average instead of sparkling.
  c = mix(c, vec3(.3), smoothstep(34., 95., distance(cameraPosition, p)));
  float reach = smoothstep(0., .3, below) * max(exp(-below * .045), .3);
  return uSunColor * c * (face * shadow * reach * uSeaLight.y * .46);
}
// The same for things in the sea itself (not a pond): how far under the sea's surface the point is.
vec3 l3dSeaCaustic(vec3 p, vec3 n, float shadow) { return l3dCausticLight(p, n, uSeaLight.x - p.y, shadow); }
// A soft glowing edge (back light from the sun, sky light elsewhere): lifts shapes off the background.
vec3 l3dRim(vec3 n, vec3 v, float strength) {
  float rim = pow(1. - clamp(dot(n, v), 0., 1.), 3.2);
  float back = clamp(dot(-v, uSunDir) * .5 + .5, 0., 1.);
  return (uSunColor * .2 * (.25 + back) + uHemiSky * .22) * rim * strength;
}
// Lanterns, campfires, glowing things: up to 8 nearby point lights (positions + radius, colour + strength).${ge}// Light through thin things (leaves, grass, jelly) when the sun is behind them.
float l3dTranslucency(vec3 n, vec3 v, float power) {
  return pow(clamp(dot(-v, uSunDir), 0., 1.), power) * (.35 + .65 * clamp(1. - abs(dot(n, v)), 0., 1.));
}
`,pe=`
#include <shadowmap_pars_vertex>
`,Oe=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vDirectionalShadowCoord[ 0 ] = directionalShadowMatrix[ 0 ] * ( l3dWorldPos + vec4( l3dWorldNormal * directionalLightShadows[ 0 ].shadowNormalBias, 0. ) );
#endif
`,ve=`
#include <packing>
#include <shadowmap_pars_fragment>
/** One hardware-filtered tap: for grass and leaves, where the blades themselves hide the edge (and there are many). */
float l3dSunShadowFast() {
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_PCF )
    DirectionalLightShadow s = directionalLightShadows[ 0 ];
    // Shadows switched off (an editor on 效能, a phone that can't keep up): no taps at all.
    if (s.shadowIntensity <= 0.) return 1.;
    vec4 c = vDirectionalShadowCoord[ 0 ];
    c.xyz /= c.w;
    c.z += s.shadowBias;
    if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.;
    return mix(1., texture(directionalShadowMap[ 0 ], c.xyz), s.shadowIntensity);
  #elif defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow s = directionalLightShadows[ 0 ];
    return getShadow( directionalShadowMap[ 0 ], s.shadowMapSize, s.shadowIntensity, s.shadowBias, s.shadowRadius, vDirectionalShadowCoord[ 0 ] );
  #else
    return 1.;
  #endif
}
float l3dSunShadow() {
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow s = directionalLightShadows[ 0 ];
    #if defined( SHADOWMAP_TYPE_PCF )
      // Four steady hardware-filtered taps (each already a 2×2 bilinear compare). three's own PCF turns its taps by
      // per-pixel noise, which only looks smooth under temporal AA; here it stippled every soft edge (read as grain).
      if (s.shadowIntensity <= 0.) return 1.;
      vec4 c = vDirectionalShadowCoord[ 0 ];
      c.xyz /= c.w;
      c.z += s.shadowBias;
      if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.;
      // Nine taps, weighted toward the centre, spread over a few texels: a soft penumbra that grounds things the way
      // a large soft light does, without the stippling of rotated noise.
      vec2 t = vec2(s.shadowRadius * .5) / s.shadowMapSize;
      #define L3D_TAP(o) texture(directionalShadowMap[ 0 ], vec3(c.xy + (o) * t, c.z))
      // 效能: the four inner taps only, nearly the same soft edge for under half the cost on every lit pixel (the
      // ground most of all).
      if (uLite > .5) {
        float quad = L3D_TAP(vec2(-1., -1.)) + L3D_TAP(vec2(1., -1.)) + L3D_TAP(vec2(-1., 1.)) + L3D_TAP(vec2(1., 1.));
        return mix(1., quad * .25, s.shadowIntensity);
      }
      float sum = L3D_TAP(vec2(0.)) * 2.
        + (L3D_TAP(vec2(-1., -1.)) + L3D_TAP(vec2(1., -1.)) + L3D_TAP(vec2(-1., 1.)) + L3D_TAP(vec2(1., 1.))) * 1.25
        + L3D_TAP(vec2(-2., 0.)) + L3D_TAP(vec2(2., 0.)) + L3D_TAP(vec2(0., -2.)) + L3D_TAP(vec2(0., 2.));
      #undef L3D_TAP
      return mix(1., sum / 11., s.shadowIntensity);
    #else
      return getShadow( directionalShadowMap[ 0 ], s.shadowMapSize, s.shadowIntensity, s.shadowBias, s.shadowRadius, vDirectionalShadowCoord[ 0 ] );
    #endif
  #else
    return 1.;
  #endif
}
`,Me=`
float l3dCloudShadow(vec3 p) {
  if (uCloudCover < .05) return 1.;
  vec2 q = (p.xz + uSunDir.xz / max(uSunDir.y, .2) * (90. - p.y)) * .011 + uWindDir * uTime * .012;
  // 效能: the two broad octaves (the finer two are a few metres across, lost in a cloud's soft shadow).
  float d = (uLite > .5 ? l3dNoise(q) * .5 + l3dNoise(q * 2.03 + 17.1) * .25 + .09375 : l3dFbm(q)) - (1.02 - uCloudCover * .62);
  return 1. - smoothstep(-.02, .14, d) * .5 * (1. - uNight);
}
`,je=`#include <common>
${ne}${ae}${fe}${me}${we}${ve}${Me}`,Te=`#include <common>
${ne}${ae}${pe}`,Fe=`
vec2 l3dWind(vec2 xz, float flex) {
  float t = uTime;
  vec2 w = uWindDir * uWindStrength;
  float gust = l3dNoise(xz * .045 - uWindDir * t * .35) * 1.4 + l3dNoise(xz * .13 - uWindDir * t * .8) * .45;
  float flutter = sin(t * 3.1 + xz.x * .9 + xz.y * .7) * .12 + sin(t * 4.7 + xz.y * 1.3) * .06;
  return (w * (gust + .25) + vec2(flutter) * (.4 + uWindStrength)) * flex;
}
`;function Ge(e,t){return new K({...t,lights:!0,uniforms:{...oe.clone(se.lights),...e,...t.uniforms||{}}})}function We(e,t){return new K({...t,uniforms:{...e,...t.uniforms||{}}})}function Ue(e){const t={};for(const n of Object.keys(e))t[n]={value:new re(e[n])};return t}const Ie=`
  vec4 l3dWorldPos = modelMatrix * vec4(transformed, 1.);
  vec3 l3dWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
`,Re=`
vec3 l3dBump(vec3 n, vec3 p, float h, float strength) {
  vec3 dpdx = dFdx(p), dpdy = dFdy(p);
  float dhdx = dFdx(h), dhdy = dFdy(h);
  vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dhdx * r1 + dhdy * r2);
  return normalize(abs(det) * n - grad * strength);
}
`;export{B as A,Ne as B,Ae as C,De as D,ke as E,T as F,W as G,_e as H,He as I,Se as J,be as K,de as L,Ce as M,ze as N,Pe as O,Ie as V,k as a,je as b,Re as c,Fe as d,Te as e,Oe as f,ue as g,C as h,Ue as i,U as j,R as k,Ge as l,j as m,Le as n,We as o,q as p,ne as q,ie as r,ae as s,le as t,fe as u,me as v,he as w,we as x,J as y,ge as z};
