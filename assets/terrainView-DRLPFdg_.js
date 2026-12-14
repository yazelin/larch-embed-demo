import{V as oe,D as C,R as q,H as Q,a as K,U as H,C as ae,L as ie,G as re,M as ne,B as he,b as L,c as le}from"./three-engine-CeDgAjYW.js";import{l as ce,b as ue,c as de,d as me,e as fe,f as xe,i as pe,j as X,a as Y}from"./materials-2GZuFvGd.js";import{r as ge,a as ve}from"./strokes-c3nJq5lh.js";const we=32,Z={uGrassDark:"#47684b",uGrassLight:"#6f925b",uGrassDry:"#b2aa76",uMeadow:"#8aa76c",uGrassTop:"#98b47a",uDirt:"#9a7a5a",uSand:"#d6c8a4",uRock:"#9a948a",uRockDark:"#6f6c66",uSnow:"#eef3f8",uCobble:"#a29b8a",uGrout:"#8b8476",uPathDirt:"#b9a081",uPlank:"#a8825f",uSeabed:"#c8b98a"};class Ge{constructor(t,o,i=[],r={}){this.terrain=t,this.env=o,this.origin=new oe(r.origin?.[0]??0,r.origin?.[1]??0),this.chunk=r.chunk??we,this.lazyPaths=!!r.lazyPaths;const a=t.res+1;this.heightTex=new C(new Uint16Array(a*a),a,a,q,Q),this.detailTex=new C(new Uint8Array(a*a*4),a,a,K,H),this.waterTex=new C(new Uint16Array(a*a),a,a,q,Q),this.fullPathPixels=Math.min(2048,Math.max(256,Math.round(t.size*4))),this.pathPixels=this.lazyPaths&&!i.length?1:this.fullPathPixels,this.pathTex=new C(new Uint8Array(this.pathPixels*this.pathPixels*4),this.pathPixels,this.pathPixels,K,H),this.pathTex2=new C(new Uint8Array(this.pathPixels*this.pathPixels*4),this.pathPixels,this.pathPixels,K,H),this.occupancyPixels=Math.min(512,Math.max(128,Math.round(t.size*2))),this.occupancyTex=new C(new Uint8Array(this.occupancyPixels*this.occupancyPixels),this.occupancyPixels,this.occupancyPixels,q,H);for(const n of[this.heightTex,this.detailTex,this.waterTex,this.pathTex,this.pathTex2,this.occupancyTex])n.wrapS=n.wrapT=ae,n.minFilter=n.magFilter=ie,n.generateMipmaps=!1;this.ao=new Float32Array(a*a).fill(1),this.material=ce(o,{uniforms:{tPath:{value:this.pathTex},tPath2:{value:this.pathTex2},tWater:{value:this.waterTex},tDetail:{value:this.detailTex},uSize:{value:t.size},uOrigin:{value:this.origin},uSeaLevel:{value:Number.isFinite(t.seaLevel)?t.seaLevel:-1e3},uGrassRadius:{value:0},tBurn:{value:null},uBurnOn:{value:0},...pe(Z)},vertexShader:ye,fragmentShader:be}),this.group.name="l3d-terrain",this.group.position.set(this.origin.x,0,this.origin.y),this.setStrokes(i,!1),r.deferMesh?(this.computeAo(),this.refreshTextures()):this.rebuild()}terrain;env;group=new re;version=0;material;heightTex;pathTex2;detailTex;pathTex;waterTex;occupancyTex;occupancyPixels;chunks=[];ao;pathPixels;strokes=[];edgeHeight;origin;chunk;fullPathPixels;lazyPaths;get complete(){const t=Math.ceil(this.terrain.res/this.chunk)**2;let o=0;for(let i=0;i<t;i++)this.chunks[i]&&o++;return o===t}get chunkMeshes(){return this.chunks.filter(Boolean)}releaseChunks(){for(const t of this.chunks)t&&(t.geometry.dispose(),this.group.remove(t));this.chunks=[]}ensureChunks(t=1/0){const o=this.terrain,i=this.chunk,r=Math.ceil(o.res/i);for(let a=0;a<r&&t>0;a++)for(let n=0;n<r&&t>0;n++){const e=a*r+n;if(this.chunks[e])continue;const l=n*i,d=a*i;this.makeChunk(e,n,a,this.chunkGeometry(l,d,Math.min(o.res,l+i),Math.min(o.res,d+i))),t--}return this.complete}lodGeometry(t=4){return this.chunkGeometry(0,0,this.terrain.res,this.terrain.res,t,2.5)}makeChunk(t,o,i,r){const a=new ne(r,this.material);a.receiveShadow=!0,a.castShadow=!0,a.name=`terrain-${o}-${i}`,this.chunks[t]=a,this.group.add(a)}setPalette(t){const o={...Z,...t||{}};for(const[i,r]of Object.entries(o))this.material.uniforms[i]?.value?.set(r)}pathAt(t,o){const i=this.pathPixels,r=this.pathTex.image.data,a=Math.max(0,Math.min(i-1,Math.floor((t/this.terrain.size+.5)*i))),n=Math.max(0,Math.min(i-1,Math.floor((o/this.terrain.size+.5)*i))),e=(a+n*i)*4,l=this.pathTex2.image.data;return Math.max(r[e],r[e+1],r[e+2],l[e],l[e+1],l[e+2])/255}setStrokes(t,o=!0){this.strokes=t;const i=this.lazyPaths&&!t.length?1:this.fullPathPixels;if(i!==this.pathPixels){this.pathPixels=i;for(const a of[this.pathTex,this.pathTex2])a.dispose(),a.image={data:new Uint8Array(i*i*4),width:i,height:i}}const r=ge(t,this.terrain.size,this.pathPixels);this.pathTex.image.data.set(r),this.pathTex.needsUpdate=!0,this.pathTex2.image.data.set(ve(t,this.terrain.size,this.pathPixels)),this.pathTex2.needsUpdate=!0,o&&this.refreshTextures()}setOccupancy(t){const o=this.occupancyPixels,i=this.terrain.size,r=i/o,a=i/2,n=this.occupancyTex.image.data;n.fill(0);for(const e of t){const l=e.kind==="circle"?e.r||.5:Math.hypot(e.hx||.5,e.hz||.5),d=Math.max(0,Math.floor((e.x-l+a)/r)),P=Math.min(o-1,Math.ceil((e.x+l+a)/r)),A=Math.max(0,Math.floor((e.z-l+a)/r)),p=Math.min(o-1,Math.ceil((e.z+l+a)/r)),c=Math.cos(e.rot||0),u=Math.sin(e.rot||0);for(let g=A;g<=p;g++)for(let M=d;M<=P;M++){const G=(M+.5)*r-a-e.x,y=(g+.5)*r-a-e.z;let k;if(e.kind==="circle")k=(e.r||.5)-Math.hypot(G,y);else{const S=G*c-y*u,R=G*u+y*c;k=Math.min((e.hx||.5)-Math.abs(S),(e.hz||.5)-Math.abs(R))}const z=Math.round(Math.max(0,Math.min(1,(k+.05)/.35))*255),T=M+g*o;z>n[T]&&(n[T]=z)}}this.occupancyTex.needsUpdate=!0}rebuild(t,o=!0){const i=this.terrain,r=this.chunk,a=Math.ceil(i.res/r);(o||!t)&&this.computeAo(t),this.refreshTextures(t);for(let n=0;n<a;n++)for(let e=0;e<a;e++){const l=e*r,d=n*r,P=Math.min(i.res,l+r),A=Math.min(i.res,d+r);if(t&&(t.i1<l-1||t.i0>P+1||t.j1<d-1||t.j0>A+1))continue;const p=n*a+e,c=this.chunkGeometry(l,d,P,A),u=this.chunks[p];u?(u.geometry.dispose(),u.geometry=c):this.makeChunk(p,e,n,c)}}refreshTextures(t){const o=this.terrain,i=o.res+1,r=this.heightTex.image.data,a=this.waterTex.image.data,n=this.detailTex.image.data,e=o.grassOnPaths,l=t?Math.max(0,t.j0-1):0,d=t?Math.min(o.res,t.j1+1):o.res,P=t?Math.max(0,t.i0-1):0,A=t?Math.min(o.res,t.i1+1):o.res;for(let p=l;p<=d;p++)for(let c=p*i+P,u=p*i+A;c<=u;c++)r[c]=ee(o.heights[c]),a[c]=ee(Number.isFinite(o.water[c])?o.water[c]:-1e3),n[c*4]=o.grass[c],n[c*4+1]=o.flowers[c],n[c*4+2]=e?e[c]:0,n[c*4+3]=255;this.heightTex.needsUpdate=!0,this.waterTex.needsUpdate=!0,this.detailTex.needsUpdate=!0,this.version++,this.material.uniforms.uSeaLevel.value=Number.isFinite(o.seaLevel)?o.seaLevel:-1e3}computeAo(t){const o=this.terrain,i=o.res+1,r=X(o),a=[[1,0],[.707,.707],[0,1],[-.707,.707],[-1,0],[-.707,-.707],[0,-1],[.707,-.707]],n=[1.5,4,9],e=10,l=t?Math.max(0,t.i0-e):0,d=t?Math.min(o.res,t.i1+e):o.res,P=t?Math.max(0,t.j0-e):0,A=t?Math.min(o.res,t.j1+e):o.res;for(let p=P;p<=A;p++)for(let c=l;c<=d;c++){const u=o.heights[c+p*i];let g=0;for(const[M,G]of a){let y=0;for(const k of n){const z=Math.round(c+M*k/r),T=Math.round(p+G*k/r);if(z<0||T<0||z>o.res||T>o.res)continue;const S=(o.heights[z+T*i]-u)/k;S>y&&(y=S)}g+=y/Math.sqrt(1+y*y)}this.ao[c+p*i]=Math.max(.35,1-g/a.length*1.15)}}chunkGeometry(t,o,i,r,a=1,n=0){const e=this.terrain,l=e.res+1,d=X(e),P=e.size/2,A=(h,s)=>{const w=[];for(let m=h;m<s;m+=a)w.push(m);return w.push(s),w},p=A(t,i),c=A(o,r),u=p.length,g=c.length,M=n>0?2*(u+g)-4:0,G=u*g+M,y=new Float32Array(G*3),k=new Float32Array(G*3),z=new Float32Array(G*3),T=new Float32Array(G*3),S=new Float32Array(G),R=new Float32Array(G),F=this.edgeHeight,te=this.origin.x,se=this.origin.y;let b=0;for(const h of c)for(const s of p){const w=s+h*l;y[b*3]=s*d-P,y[b*3+1]=e.heights[w],y[b*3+2]=h*d-P;let m,f,N,_;if(F&&(s===0||h===0||s===e.res||h===e.res)){const W=s*d-P+te,O=h*d-P+se;m=s>0?e.heights[s-1+h*l]:F(W-d,O),f=s<e.res?e.heights[s+1+h*l]:F(W+d,O),N=h>0?e.heights[s+(h-1)*l]:F(W,O-d),_=h<e.res?e.heights[s+(h+1)*l]:F(W,O+d)}else m=e.heights[Math.max(0,s-1)+h*l],f=e.heights[Math.min(e.res,s+1)+h*l],N=e.heights[s+Math.max(0,h-1)*l],_=e.heights[s+Math.min(e.res,h+1)*l];let E=m-f,V=2*d,$=N-_;const I=Math.hypot(E,V,$)||1;E/=I,V/=I,$/=I,k[b*3]=E,k[b*3+1]=V,k[b*3+2]=$;const j=w*Y;let U=0;for(let W=0;W<Y;W++)U+=e.ground[j+W];const B=U>0?1/U:0;z[b*3]=U>0?e.ground[j]*B:1,z[b*3+1]=e.ground[j+1]*B,z[b*3+2]=e.ground[j+2]*B,T[b*3]=e.ground[j+3]*B,T[b*3+1]=e.ground[j+4]*B,T[b*3+2]=e.ground[j+5]*B,S[b]=this.ao[w],R[b]=e.grass[w]/255,b++}const x=new(G>65535?Uint32Array:Uint16Array)((u-1)*(g-1)*6+M*6);let v=0;for(let h=0;h<g-1;h++)for(let s=0;s<u-1;s++){const w=s+h*u,m=w+1,f=w+u,N=f+1;(s+h)%2?(x[v++]=w,x[v++]=f,x[v++]=m,x[v++]=m,x[v++]=f,x[v++]=N):(x[v++]=w,x[v++]=f,x[v++]=N,x[v++]=w,x[v++]=N,x[v++]=m)}if(M){const h=[];for(let s=0;s<u;s++)h.push(s);for(let s=1;s<g;s++)h.push(u-1+s*u);for(let s=u-2;s>=0;s--)h.push(s+(g-1)*u);for(let s=g-2;s>0;s--)h.push(s*u);h.forEach((s,w)=>{const m=u*g+w;for(let f=0;f<3;f++)y[m*3+f]=y[s*3+f],k[m*3+f]=k[s*3+f],z[m*3+f]=z[s*3+f],T[m*3+f]=T[s*3+f];y[m*3+1]-=n,S[m]=S[s],R[m]=R[s]});for(let s=0;s<M;s++){const w=h[s],m=h[(s+1)%M],f=u*g+s,N=u*g+(s+1)%M;x[v++]=w,x[v++]=m,x[v++]=f,x[v++]=m,x[v++]=N,x[v++]=f}}const D=new he;return D.setAttribute("position",new L(y,3)),D.setAttribute("normal",new L(k,3)),D.setAttribute("aG0",new L(z,3)),D.setAttribute("aG1",new L(T,3)),D.setAttribute("aAo",new L(S,1)),D.setAttribute("aGrass",new L(R,1)),D.setIndex(new L(x,1)),D.computeBoundingSphere(),D.computeBoundingBox(),D}dispose(){this.chunks.forEach(t=>t.geometry.dispose()),this.material.dispose(),[this.heightTex,this.detailTex,this.pathTex,this.pathTex2,this.waterTex,this.occupancyTex].forEach(t=>t.dispose())}}function ee(J){return le.toHalfFloat(Math.max(-65e3,Math.min(65e3,J)))}const ye=`
${fe}
attribute vec3 aG0;
attribute vec3 aG1;
attribute float aAo;
attribute float aGrass;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vG0;
varying vec3 vG1;
varying float vAo;
varying float vGrass;
void main() {
  vec3 transformed = position;
  vec3 objectNormal = normal;
  vec4 l3dWorldPos = modelMatrix * vec4(transformed, 1.);
  vec3 l3dWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
  vWorldPos = l3dWorldPos.xyz;
  vNormal = l3dWorldNormal;
  vG0 = aG0; vG1 = aG1; vAo = aAo; vGrass = aGrass;
  gl_Position = projectionMatrix * viewMatrix * l3dWorldPos;
  ${xe}
}
`,be=`
${ue}
${de}
${me}
uniform sampler2D tPath;
uniform sampler2D tPath2;
uniform sampler2D tWater;
uniform sampler2D tDetail;
uniform float uSize;
uniform vec2 uOrigin;
uniform float uSeaLevel;
uniform float uGrassRadius;
uniform sampler2D tBurn;
uniform float uBurnOn;
uniform vec3 uGrassTop;
uniform vec3 uGrassDark, uGrassLight, uGrassDry, uMeadow, uDirt, uSand, uRock, uRockDark, uSnow, uCobble, uGrout, uPathDirt, uPlank, uSeabed;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying vec3 vG0;
varying vec3 vG1;
varying float vAo;
varying float vGrass;

void main() {
  vec2 xz = vWorldPos.xz;
  vec3 n = normalize(vNormal);
  float large = l3dFbm(xz * .045);
  float mid = l3dNoise(xz * .35);
  float fine = l3dNoise(xz * 2.1);

  // Ground layers.
  vec3 grass = mix(uGrassDark, uGrassLight, smoothstep(.25, .8, large * .8 + mid * .35));
  grass = mix(grass, uGrassDry, smoothstep(.62, .9, l3dNoise(xz * .07 + 13.) ) * .45);
  grass *= mix(.78, 1.04, fine);
  vec3 meadow = mix(uMeadow, uGrassDry, mid * .5) * mix(.85, 1.05, fine);
  vec3 pebbles = l3dVoronoi(xz * 3.2);
  vec3 dirt = mix(uDirt * .82, uDirt * 1.12, fine) * mix(1., 1.18, smoothstep(.22, .05, pebbles.x));
  vec3 sand = mix(uSand * .92, uSand * 1.05, l3dNoise(xz * vec2(1.4, 4.7) + mid)) ;
  // Rock: strata and cracks, read from the side so cliffs look layered.
  float strata = sin(vWorldPos.y * 2.1 + l3dNoise(xz * .5) * 3.) * .5 + .5;
  vec3 cracks = l3dVoronoi(vec2(xz.x + xz.y, vWorldPos.y) * .9);
  // Gentle strata: strong bands read as dirty scribbles on a hillside a few dozen metres away.
  vec3 rock = mix(uRockDark, uRock, strata * .3 + .45 + fine * .15);
  // Cracks fade to their average tone once they'd be thinner than a pixel or two (they flickered on far cliffs).
  float crackDetail = 1. - smoothstep(.04, .16, length(fwidth(vec2(xz.x + xz.y, vWorldPos.y) * .9)));
  rock *= mix(.94, mix(.82, 1., smoothstep(.0, .12, cracks.y - cracks.x)), crackDetail);
  vec3 snow = uSnow * mix(.94, 1.02, fine);

  float slope = 1. - n.y;
  float cliff = smoothstep(.34, .58, slope + (mid - .5) * .16);
  vec3 col = grass * vG0.x + meadow * vG0.y + dirt * vG0.z + sand * vG1.x + rock * vG1.y + snow * vG1.z;
  // Where grass stands, the ground between blades is the grass's own shade; past the grass's reach the ground takes
  // the colour of the blade tips and their travelling waves of light, so far meadows still read as lush grass.
  float grassy = clamp(vGrass * (vG0.x + vG0.y), 0., 1.);
  float camDist = length(vWorldPos.xz - cameraPosition.xz);
  float beyond = uGrassRadius > 0. ? smoothstep(uGrassRadius * .62, uGrassRadius * .95, camDist) : 1.;
  vec3 under = mix(uGrassDark * .9, uGrassLight * .82, smoothstep(.3, .75, large));
  vec3 tops = uGrassTop * mix(vec3(.88, 1., .9), vec3(1.08, 1.05, .86), l3dNoise(xz * .028 + 3.1)) * mix(.9, 1.06, mid);
  float streak = l3dNoise(vec2(dot(xz, uWindDir), dot(xz, vec2(-uWindDir.y, uWindDir.x)) * 6.) * 1.3);
  tops *= mix(.92, 1.06, streak);
  vec2 wv = l3dWind(xz, 1.) * .55;
  tops *= 1. + clamp(length(wv) * 1.6, 0., 1.) * .14;
  col = mix(col, mix(under, tops, beyond), grassy * mix(.75, .92, beyond));
  col = mix(col, rock, cliff);
  float bumpH = fine * .25 + (1. - smoothstep(.0, .25, pebbles.x)) * vG0.z * .4 + cliff * (1. - smoothstep(0., .1, cracks.y - cracks.x)) * .8;

  // Paths.
  vec2 puv = (xz - uOrigin + uSize * .5) / uSize;
  vec4 pm = texture(tPath, puv);
  float edge = (l3dNoise(xz * 1.7) - .5) * .5 + (fine - .5) * .25;
  float onCobble = smoothstep(.45, .62, pm.r + edge);
  float onDirt = smoothstep(.4, .6, pm.g + edge);
  float onPlank = smoothstep(.45, .6, pm.b + edge * .5);
  // Grass let onto a path (可以長在路上, the detail mask's B): the ground under its blades turns grassy too, the path
  // showing through, so it reads as overgrown from afar (past the blades) as well. 0 everywhere else: untouched.
  float overgrown = texture(tDetail, puv).b * grassy * .65;
  onCobble *= 1. - overgrown; onDirt *= 1. - overgrown; onPlank *= 1. - overgrown;
  if (onCobble > 0.) {
    vec3 stones = l3dVoronoi(xz * 3.4);
    // Fade the pattern out where it would shimmer (far away, at grazing angles).
    float detail = 1. - smoothstep(.08, .3, length(fwidth(xz * 3.4)));
    float gap = stones.y - stones.x;
    float grout = mix(.8, smoothstep(.05, .3, gap), detail);
    vec3 stone = uCobble * mix(.86, 1.1, mix(.5, stones.z, detail)) * mix(.92, 1.04, fine);
    float dome = smoothstep(.0, .5, gap) * detail;
    vec3 cob = mix(uGrout, stone * (.88 + dome * .16), grout);
    col = mix(col, cob, onCobble);
    // No relief: the stones are shaded in colour. Any screen-space bump here turned each stone's edge into dark
    // stair-step dashes, worst under a low sun where the light ramp is steep.
  }
  col = mix(col, uPathDirt * mix(.88, 1.06, fine) * mix(1., .9, smoothstep(.3, .0, pebbles.x)), onDirt);
  if (onPlank > 0.) {
    float board = fract(dot(xz, vec2(.9, .45)) * 1.6);
    vec3 wood = uPlank * mix(.78, 1.08, l3dNoise(vec2(board * 3., dot(xz, vec2(-.45, .9)) * 4.)));
    wood *= smoothstep(.0, .06, board) * smoothstep(1., .94, board) * .25 + .75;
    col = mix(col, wood, onPlank);
  }

  // Modern paths: asphalt with painted lines, paving tiles, glowing neon lines.
  vec4 pm2 = texture(tPath2, puv);
  float neonGlow = 0.;
  if (pm2.r + pm2.g + pm2.b > .01) {
    float onAsphalt = smoothstep(.42, .6, pm2.r + edge * .3);
    float onTiles = smoothstep(.42, .6, pm2.g + edge * .3);
    float onNeon = smoothstep(.42, .6, pm2.b + edge * .2);
    onAsphalt *= 1. - overgrown; onTiles *= 1. - overgrown; onNeon *= 1. - overgrown;
    // (Linear colours: #3e4149 asphalt, #ece6d6 paint.)
    vec3 asphalt = vec3(.048, .052, .062) * mix(.86, 1.1, fine) * mix(.9, 1.06, l3dNoise(xz * 9.));
    asphalt = mix(asphalt, vec3(.83, .79, .67), smoothstep(.45, .7, pm2.a) * onAsphalt);
    col = mix(col, asphalt, onAsphalt);
    vec2 tile = fract(xz * 1.25);
    float grout2 = smoothstep(.0, .05, tile.x) * smoothstep(1., .95, tile.x) * smoothstep(.0, .05, tile.y) * smoothstep(1., .95, tile.y);
    vec3 paving = mix(vec3(.2, .19, .18), vec3(.42, .4, .37) * mix(.9, 1.06, l3dHash12(floor(xz * 1.25))), grout2);
    col = mix(col, paving, onTiles);
    col = mix(col, vec3(.016, .02, .034) * mix(.9, 1.1, fine), onNeon);
    neonGlow = smoothstep(.2, .9, pm2.a) * onNeon;
    bumpH += onTiles * (1. - grout2) * -.4;
  }

  // Water: wet bands on the banks, sandy seabed and dancing caustics underneath.
  float pond = texture(tWater, puv).r;
  float level = max(uSeaLevel, pond);
  float below = level - vWorldPos.y;
  float seaBelow = 0.;
  float wet = max(smoothstep(.55, .0, -below) * step(below, 0.), uWetness * .7);
  col *= mix(1., .68, wet);
  // Snow settles on whatever faces the sky (not on water, not on steep rock).
  float snowy = uSnowCover * smoothstep(.55, .9, n.y) * step(below, 0.) * smoothstep(.0, .4, fine + uSnowCover * .8);
  // Soft blue-white, not glaring, in wind-blown drifts: big swells of brighter snow and cooler blue hollows, so a
  // snowfield reads as a landscape instead of one flat white sheet.
  float drift = smoothstep(.2, .8, large * .7 + mid * .3);
  col = mix(col, mix(vec3(.38, .48, .66), vec3(.52, .59, .68), drift) * mix(.9, 1.04, fine), snowy);
  if (below > 0.) {
    col = mix(col, uSeabed * mix(.85, 1.05, fine), smoothstep(.2, 1.2, below) * .7);
    seaBelow = below;
  }

  // Burnt ground: soot where the grass fire passed, embers glowing under the flames.
  vec2 burn = uBurnOn > .5 ? texture(tBurn, puv).rg : vec2(0.);
  col = mix(col, vec3(.075, .065, .055) * mix(.8, 1.2, fine), burn.g * .82);

  n = l3dBump(n, vWorldPos, bumpH, .5);
  vec3 v = normalize(cameraPosition - vWorldPos);
  float shadow = l3dSunShadow() * l3dCloudShadow(vWorldPos);
  vec3 lit = l3dLight(col, n, v, shadow, vAo, .35, .05 + wet * .5, wet);
  // Dancing light on the floor under water, fading with depth but never quite gone until the daylight itself does.
  if (seaBelow > 0.) lit += col * l3dCausticLight(vWorldPos, n, seaBelow, shadow) * (1. - smoothstep(14., 30., seaBelow));
  lit += vec3(1.6, .55, .14) * burn.r * (.55 + .45 * l3dNoise(xz * 4. + uTime * 3.));
  lit += vec3(.25, 1.6, 2.2) * neonGlow * (.85 + .15 * sin(uTime * 2. + dot(xz, vec2(.3, .2))));
  lit += l3dPoints(col, n, vWorldPos);
  lit = l3dFog(lit, vWorldPos);
  gl_FragColor = vec4(lit, 1.);
}
`;export{Z as G,Ge as T};
