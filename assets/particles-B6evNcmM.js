import{G as I,v as R,f as U,S as F,A as O,N as G,t as f,V as T,aI as D,aJ as M,aK as A,M as W,aL as B,u as $}from"./three-engine-CeDgAjYW.js";import{q as L,s as P,r as X}from"./materials-2GZuFvGd.js";import{V as Z}from"./post-eRGs2HWl.js";import{u as K}from"./modelDoc-GT2mey0t.js";const N="vfx:";let q=null;function H(){const s=K();return s?(q??=s.vfx().catch(()=>(q=null,null)),q):Promise.resolve(null)}async function Y(s,e={}){try{return(await H())?.(s,e)??null}catch{return null}}function pe(s){if(!s||typeof s!="object")return;const e=s;if(typeof e.id!="string"||!/^[a-z0-9-]{2,40}$/.test(e.id))return;const t=e.options&&typeof e.options=="object"?e.options:{},a=(i,n,o)=>{const d=Number(i);return Number.isFinite(d)?Math.max(n,Math.min(o,d)):void 0},r={};typeof t.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)&&(r.color=t.color);for(const[i,n,o]of[["size",.1,3],["speed",.1,3],["detail",0,2],["density",0,1],["quantity",1,30],["spread",.2,4]]){const d=a(t[i],n,o);d!==void 0&&(r[i]=d)}return{id:e.id,options:r}}const j=[{id:"explosion",name:"爆炸",group:"爆炸",length:1.7,reach:48},{id:"blast",name:"小爆炸",group:"爆炸",length:.8,reach:32},{id:"impact",name:"重擊",group:"爆炸",length:.8,reach:28},{id:"flame",name:"火焰",group:"火",hint:"持續燃燒的聲音",length:2.4,every:1.7,reach:14},{id:"firejet",name:"噴火",group:"火",hint:"持續噴發的聲音",length:2,every:1.4,reach:22},{id:"breath",name:"點燃",group:"火",hint:"一聲轟地燒起來",length:.6,reach:22},{id:"crackle",name:"餘燼",group:"火",hint:"零星的劈啪聲",length:1.5,every:1.4,reach:12},{id:"magic",name:"魔法閃光",group:"魔法",length:.9,reach:24},{id:"magicburst",name:"魔法爆發",group:"魔法",length:1.2,reach:30},{id:"heal",name:"治癒",group:"魔法",length:1.5,reach:18},{id:"hum",name:"魔力低鳴",group:"魔法",hint:"傳送門、光束、結界這類持續的魔法",length:3,every:2.2,reach:14},{id:"morph",name:"變身",group:"魔法",length:.7,reach:22},{id:"levelup",name:"升級",group:"魔法",length:.7,reach:24},{id:"zap",name:"電光",group:"自然",hint:"滋滋的電流",length:.5,reach:22},{id:"lightning",name:"雷電",group:"自然",hint:"落雷的一聲巨響",length:1.9,reach:60},{id:"thunder",name:"遠雷",group:"自然",hint:"遠遠的隆隆聲",length:2.5,reach:60},{id:"ice",name:"冰",group:"自然",hint:"冰晶碎裂",length:1,reach:24},{id:"splash",name:"水花",group:"自然",length:.4,reach:20},{id:"bubbles",name:"氣泡",group:"自然",hint:"持續冒泡的聲音",length:1.2,every:1.2,reach:10},{id:"rain",name:"雨",group:"自然",hint:"持續的雨聲",length:3,every:2.1,reach:40},{id:"wind",name:"風",group:"自然",hint:"持續的風聲",length:3,every:2.1,reach:26},{id:"swoosh",name:"一陣風",group:"自然",length:.4,reach:18},{id:"poison",name:"毒",group:"自然",hint:"冒泡的毒液",length:1.1,reach:18},{id:"goo",name:"黏液",group:"自然",length:.4,reach:16},{id:"puff",name:"煙",group:"自然",hint:"噗地冒出一團煙",length:1,reach:16},{id:"coins",name:"金幣",group:"閃亮",hint:"一陣金幣叮叮噹噹",length:.5,reach:22},{id:"coin",name:"一枚金幣",group:"閃亮",length:.3,reach:18},{id:"sparkle",name:"星星",group:"閃亮",length:.4,reach:14},{id:"chime",name:"叮",group:"閃亮",length:.6,reach:20},{id:"confetti",name:"彩帶",group:"閃亮",length:.9,reach:24},{id:"heart",name:"愛心",group:"閃亮",length:.7,reach:16},{id:"slash",name:"斬擊",group:"動作",length:.3,reach:18},{id:"whoosh",name:"咻",group:"動作",length:.4,reach:18},{id:"pop",name:"啵",group:"動作",length:.1,reach:14},{id:"gulp",name:"吞下",group:"動作",length:.3,reach:14}],J=new Map(j.map(s=>[s.id,s])),V=s=>s?J.get(s):void 0,Q=24,ee=3,z=s=>s.url||s.id||"",_=s=>V(s.id)?.reach??Q;function te(s,e=0){const t=V(s.id);return t?.every?t.every:Math.max(ee,(t?.length??2)+1.5,e)*(1+Math.random()*.4)}function me(s,e){const t=_(s);return e>=t?0:s.volume*(e<=2?1:Math.pow(1-(e-2)/(t-2),1.6))}function ge(s){if(!s||typeof s!="object")return;const e=s,t=(r,i,n)=>{const o=Number(r);return Number.isFinite(o)?Math.max(0,Math.min(n,o)):i},a={volume:t(e.volume,1,1),delay:t(e.delay,0,2)};return typeof e.url=="string"&&e.url.length<2e3&&/^(https:\/\/|\/)/.test(e.url)?{url:e.url,...typeof e.name=="string"&&e.name?{name:e.name.slice(0,80)}:{},...a}:V(e.id)?{id:e.id,...a}:void 0}const ae={fire:["flame"],coins:["coins"],ink:["goo",.7],"magic-burst":["magicburst"],heal:["heal",.8],sparks:["zap"],slash:["slash"],portal:["hum"],confetti:["confetti"],frost:["ice"],splash:["splash"],goo:["goo"],hearts:["heart"],"level-up":["levelup"],dust:["puff",.7],eat:["gulp"],"fire-breath":["firejet"],rain:["rain"],bubbles:["bubbles",.8],embers:["crackle"]},re={"ice-shard":"ice","ice-shatter":"ice","frost-lance-rain":"ice","frost-field":"ice","frost-wheel":"ice","venom-stream":"poison","venom-pool":"poison","arcane-matrix":"hum","arcane-missile":"magic","shadow-glaive":"slash","prism-parry":"chime","prism-guard":"chime","continuous-beam":"hum","astral-convergence":"magicburst","astral-gate":"hum","dust-devil":"wind","healing-field":"heal","quicksand-seal":"wind","smoke-puff":"puff","tidal-surge":"splash","flame-surge":"firejet","fire-vortex":"flame","fire-explosion":"explosion",fireball:"breath","magma-fissure":"blast","burning-ground":"flame","revival-bloom":"heal","binding-curse":"hum","radiant-beam":"hum","energy-vortex":"hum","energy-burst":"zap","pulse-beam":"hum","thorn-crown":"magic","steam-jet":"puff","charged-beam":"zap","spiral-gale":"swoosh",shockwave:"explosion","storm-enchant":"zap","thunder-strike":"lightning","arc-ray":"zap","plasma-bolt":"zap","soul-siphon":"hum","wind-vortex":"wind","magic-barrier":"hum"};function C(s){const e=ae[s];return e?{id:e[0],volume:e[1]??1,delay:0}:void 0}function E(s){const e=re[s];return e?{id:e,volume:1,delay:0}:void 0}const ve=["soft","spark","star","ring","petal","smoke","snow","heart","leaf","drop","square"],se={soft:0,spark:1,star:2,ring:3,petal:4,smoke:5,snow:6,heart:7,leaf:8,drop:9,square:10},l=s=>({...C(s.id)?{sound:C(s.id)}:{},duration:1,loop:!1,rate:0,burst:30,life:[.6,1.2],emitter:"point",area:.1,speed:[1,3],direction:[0,1,0],spread:180,gravity:0,drag:1,turbulence:0,orbit:0,size:[.15,0],colors:["#ffffff","#ffffff"],alpha:[1,1,0],shape:"soft",blend:"add",spin:0,stretch:0,glow:.5,world:!0,...s}),ie=[l({id:"fire",name:"火焰",loop:!0,duration:1,rate:70,burst:0,life:[.5,1.1],emitter:"disc",area:.28,speed:[.6,1.6],spread:18,gravity:-2.2,drag:1.2,turbulence:1.2,size:[.42,.05],colors:["#fff3b0","#ffb347","#ff5a36","#5a2a2a"],alpha:[.9,.8,0],shape:"soft",glow:1.4}),l({id:"smoke",name:"煙霧",loop:!0,rate:11,burst:0,life:[2.4,4],emitter:"disc",area:.18,speed:[.6,1.1],spread:12,gravity:-.7,drag:.6,turbulence:.9,size:[.3,1.45],colors:["#c9c2bb","#eeeae6","#d4d9e2"],alpha:[0,.36,0],shape:"smoke",blend:"alpha",glow:0,spin:.35}),l({id:"coins",name:"金幣",burst:26,life:[.9,1.4],emitter:"point",speed:[3.5,6.5],direction:[0,1,0],spread:32,gravity:11,drag:.4,size:[.17,.13],colors:["#fff3a8","#ffd23f","#e8a317"],alpha:[1,1,0],shape:"star",glow:1.3,spin:4}),l({id:"ink",name:"墨汁",burst:70,life:[1.6,2.8],emitter:"cone",area:.25,speed:[2.5,6.5],direction:[0,0,1],spread:30,gravity:-.15,drag:3.2,turbulence:1.5,size:[.3,1.7],colors:["#3a2a52","#1d1630","#120e1e"],alpha:[.95,.75,0],shape:"smoke",blend:"alpha",glow:0,spin:.6}),l({id:"magic-burst",name:"魔法爆發",burst:80,life:[.5,1.1],emitter:"sphere",area:.15,speed:[2.5,6],spread:180,drag:3,turbulence:.6,size:[.16,0],colors:["#ffffff","#b38cff","#5f7dff"],alpha:[1,1,0],shape:"star",glow:1.6,spin:3}),l({id:"heal",name:"治療光環",loop:!0,duration:1.5,rate:40,burst:0,life:[1,1.6],emitter:"ring",area:.7,speed:[.5,1.2],direction:[0,1,0],spread:8,gravity:-.6,drag:.5,orbit:1.2,size:[.12,.02],colors:["#eaffd9","#7cf29a","#2fbf71"],alpha:[0,1,0],shape:"star",glow:1.2,spin:2}),l({id:"sparks",name:"電光火花",burst:60,life:[.15,.45],emitter:"point",speed:[6,12],spread:180,gravity:9,drag:2,size:[.05,.01],colors:["#ffffff","#8be9ff","#3a7bff"],alpha:[1,1,0],shape:"spark",stretch:1.2,glow:2}),l({id:"slash",name:"斬擊",burst:70,life:[.18,.35],emitter:"ring",area:1.1,speed:[.5,1.5],direction:[0,0,1],spread:25,drag:4,orbit:9,size:[.14,.02],colors:["#ffffff","#ffe08a","#ff8a3d"],alpha:[1,.9,0],shape:"spark",stretch:1.6,glow:1.8}),l({id:"sparkle",name:"星光閃爍",loop:!0,rate:10,burst:0,life:[.6,1.4],emitter:"sphere",area:.9,speed:[0,.2],spread:180,size:[0,.14],colors:["#ffffff","#fff2a8"],alpha:[0,1,0],shape:"star",glow:1.5,spin:1}),l({id:"portal",name:"傳送門",loop:!0,rate:90,burst:0,life:[.8,1.3],emitter:"ring",area:1.2,speed:[-.9,-.4],direction:[0,0,1],spread:0,orbit:2.5,size:[.1,.02],colors:["#ffffff","#8de3ff","#a46bff"],alpha:[0,1,0],shape:"soft",glow:1.6}),l({id:"confetti",name:"彩帶",burst:120,life:[1.6,2.6],emitter:"point",speed:[4,8],direction:[0,1,0],spread:55,gravity:6,drag:1.4,turbulence:.6,size:[.1,.08],colors:["#ff6b8b","#ffd166","#4ecdc4","#8e7dff"],alpha:[1,1,0],shape:"square",blend:"alpha",glow:0,spin:9}),l({id:"fireflies",name:"螢火蟲",loop:!0,rate:6,burst:10,life:[3,6],emitter:"box",area:4,speed:[.05,.25],spread:180,turbulence:.5,size:[.07,.07],colors:["#f4ffb0","#c8ff6a"],alpha:[0,1,0],shape:"soft",glow:2.5}),l({id:"frost",name:"冰霜",burst:60,life:[.6,1.2],emitter:"ring",area:.4,speed:[3,5],direction:[0,.2,0],spread:90,drag:3,size:[.16,.02],colors:["#ffffff","#bfefff","#6fc3ff"],alpha:[1,.9,0],shape:"snow",glow:1,spin:2}),l({id:"splash",name:"水花",burst:40,life:[.4,.8],emitter:"disc",area:.3,speed:[2,4.5],spread:35,gravity:14,drag:.5,size:[.08,.03],colors:["#ffffff","#bdf1ff"],alpha:[1,.9,0],shape:"drop",blend:"alpha",stretch:.6,glow:.3}),l({id:"goo",name:"黏液飛濺",burst:26,life:[.5,1],emitter:"sphere",area:.3,speed:[2,4],direction:[0,1,0],spread:70,gravity:12,drag:.4,size:[.13,.06],colors:["#8affc7","#22d38a"],alpha:[.95,.9,0],shape:"drop",blend:"alpha",stretch:.3,glow:.4}),l({id:"petals",name:"花瓣飄落",loop:!0,rate:8,burst:0,life:[4,7],emitter:"box",area:5,speed:[.2,.5],direction:[1,-.3,.2],spread:30,gravity:.4,drag:.8,turbulence:.9,size:[.09,.08],colors:["#ffd1e1","#ff9fc2"],alpha:[0,1,0],shape:"petal",blend:"alpha",glow:0,spin:2.5}),l({id:"leaves",name:"落葉",loop:!0,rate:4,burst:0,life:[4,8],emitter:"box",area:5,speed:[.2,.5],direction:[1,-.2,0],spread:40,gravity:.5,drag:.7,turbulence:1,size:[.12,.11],colors:["#ffc14d","#e8743b"],alpha:[0,1,0],shape:"leaf",blend:"alpha",glow:0,spin:3}),l({id:"hearts",name:"愛心",burst:14,life:[1,1.6],emitter:"sphere",area:.3,speed:[.8,1.6],direction:[0,1,0],spread:40,gravity:-1,drag:1,size:[.18,.1],colors:["#ff6f9c","#ff3d6e"],alpha:[1,1,0],shape:"heart",blend:"alpha",glow:.4,spin:1}),l({id:"level-up",name:"升級",burst:50,rate:30,duration:1,life:[.9,1.5],emitter:"ring",area:.6,speed:[1.5,3],direction:[0,1,0],spread:6,gravity:-1,orbit:3,size:[.12,.02],colors:["#ffffff","#ffe066","#ffab00"],alpha:[1,1,0],shape:"star",glow:1.8,spin:3}),l({id:"dust",name:"塵土",burst:18,life:[.6,1.1],emitter:"disc",area:.35,speed:[.6,1.6],direction:[0,.3,0],spread:80,gravity:-.2,drag:2.4,size:[.15,.5],colors:["#e8dcc0","#c9b896"],alpha:[.55,.35,0],shape:"smoke",blend:"alpha",glow:0,spin:.8}),l({id:"eat",name:"吃掉",burst:36,life:[.35,.7],emitter:"sphere",area:.5,speed:[-2.4,-1.2],spread:180,drag:1,size:[.1,.02],colors:["#ffffff","#b6ffd9","#22d38a"],alpha:[1,1,0],shape:"star",glow:1.6,spin:4}),l({id:"fire-breath",name:"噴火",loop:!0,rate:120,burst:0,life:[.35,.7],emitter:"point",speed:[7,10],direction:[0,0,1],spread:14,gravity:-1.5,drag:1.6,turbulence:1,size:[.14,.72],colors:["#ffe08a","#ff9a3a","#ff4a2a","#5a2a24"],alpha:[.85,.7,0],shape:"soft",glow:1}),l({id:"rain",name:"雨",loop:!0,rate:700,burst:0,life:[.6,.9],emitter:"box",area:22,speed:[14,17],direction:[.08,-1,.05],spread:2,size:[.025,.025],colors:["#cfe6ff","#cfe6ff"],alpha:[.5,.5,.2],shape:"spark",blend:"alpha",stretch:2.2,glow:0}),l({id:"bubbles",name:"氣泡",loop:!0,rate:7,burst:0,life:[3,5],emitter:"disc",area:.3,speed:[.5,1.1],direction:[0,1,0],spread:12,gravity:-.5,drag:.4,turbulence:.7,size:[.06,.14],colors:["#ffffff","#c8f4ff"],alpha:[.7,.55,0],shape:"ring",blend:"alpha",glow:.2}),l({id:"embers",name:"餘燼",loop:!0,rate:26,burst:0,life:[2,4],emitter:"sphere",area:3,speed:[.3,1.1],direction:[0,1,0],spread:70,gravity:-.7,drag:.6,turbulence:1.4,size:[.05,.02],colors:["#ffd27a","#ff7a2a","#a8321a"],alpha:[1,.9,0],shape:"spark",glow:1.6}),l({id:"snow",name:"雪",loop:!0,rate:160,burst:0,life:[5,8],emitter:"box",area:22,speed:[.6,1.2],direction:[.1,-1,0],spread:15,turbulence:.6,size:[.06,.06],colors:["#ffffff","#f2f8ff"],alpha:[0,1,.8],shape:"snow",blend:"alpha",glow:.2,spin:1})];function be(s){return s.startsWith(N)?oe(s.slice(N.length)):ie.find(e=>e.id===s)}function oe(s){if(/^[a-z0-9-]{2,40}$/.test(s))return{...l({id:`${N}${s}`,name:s,rate:0,burst:0,duration:2.6}),vfx:{id:s},...E(s)?{sound:E(s)}:{}}}const k=4;function ne(s,e){const t=Math.max(s.life[0],s.life[1],0),a=Math.max(Math.abs(s.speed[0]),Math.abs(s.speed[1])),r=Math.abs(s.gravity)*t*t/2,i=Math.max(s.size[0],s.size[1],0)*(1+(a+Math.abs(s.gravity)*t)*Math.max(0,s.stretch)*.12);return(s.area*1.6*e+a*t+r+Math.abs(s.turbulence)*t*1.6+i)*1.2+1}class ye{constructor(e,t,a=4e3){this.env=e,this.world=t,this.budget=a,this.group.name="l3d-particles"}env;world;group=new I;emitters=[];runs=[];time=0;quad=new R(1,1);budget;onSound=null;listener=null;sounds=[];soundNext=new Map;material(e){const t=e.colors.slice(0,k);for(;t.length<2;)t.push(t[0]||"#ffffff");const a=Array.from({length:k},(i,n)=>new U(t[Math.min(n,t.length-1)])),r=e.blend==="add";return new F({uniforms:{...this.env,tWorld:{value:this.world.texture},uResolution:{value:this.world.resolution},uNow:{value:0},uColors:{value:a},uKeys:{value:t.length},uAlpha:{value:new f(...e.alpha)},uSize:{value:new T(...e.size)},uGravity:{value:e.gravity},uDrag:{value:e.drag},uTurb:{value:e.turbulence},uOrbit:{value:e.orbit},uSpin:{value:e.spin},uStretch:{value:e.stretch},uGlow:{value:e.glow},uShape:{value:se[e.shape]??0},uAdditive:{value:r?1:0},uOrigin:{value:new f},uLocal:{value:e.world?0:1}},vertexShader:le,fragmentShader:ue,transparent:!0,depthWrite:!1,depthTest:!0,blending:r?O:G})}play(e,t,a={}){if(e.vfx)return this.heard(this.playVfx(e,t,a),a.sound);const r=e.rate*Math.max(...e.life)+e.burst,i=this.emitters.reduce((p,y)=>p+(y.done?0:y.capacity),0),n=Math.max(8,Math.min(Math.ceil(r*1.15)+4,Math.max(64,this.budget-i))),o=new D;o.index=this.quad.index,o.setAttribute("position",this.quad.getAttribute("position")),o.setAttribute("uv",this.quad.getAttribute("uv"));const d=new M(new Float32Array(n*4).fill(-1e5),4).setUsage(A),c=new M(new Float32Array(n*4),4).setUsage(A),m=new M(new Float32Array(n*4),4).setUsage(A);o.setAttribute("aBirth",d),o.setAttribute("aMotion",c),o.setAttribute("aExtra",m),o.instanceCount=n;const v=this.material(e),h=new W(o,v);h.frustumCulled=!1,a.follow||(o.boundingSphere=new B(t.clone(),ne(e,a.scale??1)),h.frustumCulled=!0,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1),h.layers.set(Z),h.renderOrder=e.blend==="add"?20:15,this.group.add(h);const u=new $;if(a.direction){const p=a.direction.clone().normalize(),y=Math.abs(p.y)>.95?new f(1,0,0):new f(0,1,0),w=new f().crossVectors(y,p).normalize(),x=new f().crossVectors(p,w);u.makeBasis(w,x,p)}a.scale&&u.scale(new f(a.scale,a.scale,a.scale));const b={effect:e,mesh:h,geometry:o,birth:d,motion:c,extra:m,capacity:n,cursor:0,running:!0,elapsed:0,carry:0,origin:t.clone(),matrix:u,follow:a.follow,random:X(Math.random()*1e9|0),done:!1,repeat:a.repeat??e.loop};return this.emitters.push(b),this.spawn(b,e.burst),this.heard(b,a.sound)}moments=new WeakMap;once(e,t,a){if(!e.loop)return this.play(e,t,a);let r=this.moments.get(e);return r||this.moments.set(e,r={...e,loop:!1}),this.play(r,t,a)}heard(e,t){const a=e.effect.sound;return a&&t&&this.sounds.push({sound:a,source:e,wait:a.delay,repeats:t!=="once"&&e.repeat}),e}silence(e){const t=this.sounds.filter(a=>a.source===e);if(t.length){this.sounds=this.sounds.filter(a=>a.source!==e);for(const a of t)this.sounds.some(r=>z(r.sound)===z(a.sound))||this.soundNext.delete(z(a.sound))}}updateSounds(e){const t=this.listener?.()??null,a=new Map;this.sounds=this.sounds.filter(r=>{const i=r.source;if("handle"in i&&!i.handle)return!i.done;if(r.repeats&&(!i.running||i.done))return!1;if(r.wait-=e,r.wait>0)return!0;const n=t?i.origin.distanceTo(t):0;if(!r.repeats)return this.onSound?.(r.sound,n),!1;if("restartedAt"in i&&i.restartedAt!==void 0){const c=this.time-i.restartedAt;if(c<r.sound.delay-1e-6||c>=r.sound.delay+e-1e-6)return!0}const o=z(r.sound),d=a.get(o);return(!d||n<d.distance)&&a.set(o,{job:r,distance:n}),!0});for(const[r,{job:i,distance:n}]of a)this.time<(this.soundNext.get(r)??0)||n>_(i.sound)||(this.onSound?.(i.sound,n),this.soundNext.set(r,this.time+te(i.sound,"handle"in i.source?i.source.effect.duration+1:0)))}playVfx(e,t,a){const r={effect:e,handle:null,origin:t.clone(),follow:a.follow,direction:a.direction?.clone(),scale:a.scale??1,repeat:!!(a.repeat||e.loop),running:!0,elapsed:0,stoppedAt:0,done:!1};return this.runs.push(r),Y(e.vfx.id,e.vfx.options).then(i=>{if(!i){r.done=!0;return}if(r.done||!this.runs.includes(r)){i.dispose();return}r.handle=i,i.group.position.copy(r.origin),i.group.scale.setScalar(r.scale),r.direction&&i.setDirection(r.direction,0),this.group.add(i.group)}),r}stop(e){this.silence(e);const t=this.emitters.find(r=>r===e);if(t){t.running=!1;return}const a=this.runs.find(r=>r===e);a&&a.running&&(a.running=!1,a.stoppedAt=a.elapsed,a.handle?a.handle.stop():a.done=!0)}aim(e,t){const a=this.runs.find(c=>c===e);if(a){a.direction=t.clone(),a.handle?.setDirection(t,0);return}const r=this.emitters.find(c=>c===e);if(!r)return;const i=t.clone().normalize(),n=Math.abs(i.y)>.95?new f(1,0,0):new f(0,1,0),o=new f().crossVectors(n,i).normalize(),d=new f().crossVectors(i,o);r.matrix.makeBasis(o,d,i)}stopAll(){for(const e of this.emitters)e.running=!1;for(const e of[...this.runs])this.stop(e);this.sounds=[],this.soundNext.clear()}spawn(e,t){const a=e.effect,r=new f(...a.direction);r.lengthSq()<1e-6&&r.set(0,1,0),r.normalize();const i=Math.min(180,Math.max(0,a.spread))*Math.PI/180,n=new f,o=new f,d=new f,c=Math.abs(r.y)>.95?new f(1,0,0):new f(0,1,0),m=new f().crossVectors(c,r).normalize(),v=new f().crossVectors(r,m);for(let h=0;h<t;h++){const u=e.random;switch(a.emitter){case"sphere":{n.set(u()*2-1,u()*2-1,u()*2-1),n.lengthSq()>1&&n.normalize(),o.copy(n).multiplyScalar(a.area);break}case"disc":{const g=u()*Math.PI*2,S=Math.sqrt(u())*a.area;o.copy(m).multiplyScalar(Math.cos(g)*S).addScaledVector(v,Math.sin(g)*S);break}case"ring":{const g=u()*Math.PI*2;o.copy(m).multiplyScalar(Math.cos(g)*a.area).addScaledVector(v,Math.sin(g)*a.area);break}case"box":o.set((u()-.5)*2*a.area,(u()-.5)*.5*a.area+a.area*.3,(u()-.5)*2*a.area);break;case"line":o.copy(r).multiplyScalar((u()-.5)*2*a.area);break;case"cone":{const g=u()*Math.PI*2,S=u()*a.area;o.copy(m).multiplyScalar(Math.cos(g)*S).addScaledVector(v,Math.sin(g)*S);break}default:o.set(0,0,0)}const b=u()*Math.PI*2,p=Math.acos(1-u()*(1-Math.cos(i)));d.copy(r).multiplyScalar(Math.cos(p)).addScaledVector(m,Math.sin(p)*Math.cos(b)).addScaledVector(v,Math.sin(p)*Math.sin(b)),a.emitter==="sphere"&&a.spread>=179&&d.copy(o).normalize();const y=a.speed[0]+u()*(a.speed[1]-a.speed[0]);o.applyMatrix4(e.matrix),d.transformDirection(e.matrix).multiplyScalar(y);const w=a.world?e.origin:new f,x=e.cursor;e.birth.setXYZW(x,w.x+o.x,w.y+o.y,w.z+o.z,this.time),e.motion.setXYZW(x,d.x,d.y,d.z,a.life[0]+u()*(a.life[1]-a.life[0])),e.extra.setXYZW(x,u(),.7+u()*.6,u()<.5?-1:1,u()),e.cursor=(e.cursor+1)%e.capacity}e.birth.needsUpdate=!0,e.motion.needsUpdate=!0,e.extra.needsUpdate=!0}update(e){this.time+=e;for(const t of this.emitters){if(t.follow){const r=t.follow();r?t.origin.copy(r):t.running=!1}const a=t.mesh.material.uniforms;if(a.uNow.value=this.time,a.uOrigin.value.copy(t.origin),t.running){if(t.elapsed+=e,(!t.effect.loop||!t.repeat)&&t.elapsed>=t.effect.duration)t.repeat?t.elapsed>=t.effect.duration+Math.max(...t.effect.life)&&(t.elapsed=0,t.carry=0,t.restartedAt=this.time,this.spawn(t,t.effect.burst)):t.running=!1;else if(t.effect.rate>0){t.carry+=t.effect.rate*e;const r=Math.floor(t.carry);r>0&&(t.carry-=r,this.spawn(t,Math.min(r,t.capacity)))}}!t.running&&!t.done&&(t.stoppedAt??=this.time,this.time-t.stoppedAt>Math.max(...t.effect.life)+.2&&(t.done=!0))}for(const t of this.emitters.filter(a=>a.done))this.group.remove(t.mesh),t.geometry.dispose(),t.mesh.material.dispose();this.emitters=this.emitters.filter(t=>!t.done);for(const t of this.runs){if(t.follow&&t.running){const r=t.follow();r?t.origin.copy(r):this.stop(t)}const a=t.handle;!a||t.done||(t.elapsed+=e,a.group.position.copy(t.origin),t.running&&!t.repeat&&t.elapsed>=t.effect.duration&&this.stop(t),a.update(e),a.finished?t.running&&t.repeat?(a.reset(),t.elapsed=0,t.restartedAt=this.time):(a.dispose(),t.done=!0):!t.running&&t.elapsed-t.stoppedAt>8&&(a.dispose(),t.done=!0))}this.runs=this.runs.filter(t=>!t.done),this.sounds.length&&this.updateSounds(e)}get active(){return this.emitters.length+this.runs.length}get settling(){return this.emitters.some(e=>!e.running||!e.repeat)||this.runs.some(e=>!e.repeat||!e.running)}dispose(){for(const e of this.emitters)e.geometry.dispose(),e.mesh.material.dispose();for(const e of this.runs)e.handle?.dispose(),e.done=!0;this.emitters=[],this.runs=[],this.sounds=[],this.quad.dispose()}}const le=`
${L}${P}
attribute vec4 aBirth;
attribute vec4 aMotion;
attribute vec4 aExtra;
uniform float uNow;
uniform vec3 uColors[${k}];
uniform int uKeys;
uniform vec3 uAlpha;
uniform vec2 uSize;
uniform float uGravity;
uniform float uDrag;
uniform float uTurb;
uniform float uOrbit;
uniform float uSpin;
uniform float uStretch;
uniform vec3 uOrigin;
uniform float uLocal;
varying vec2 vUv;
varying vec4 vColor;
varying float vViewZ;
varying float vSeed;
varying float vLife;
varying vec3 vWorld;
vec3 ramp(float t) {
  float x = t * float(uKeys - 1);
  int i = int(floor(x));
  float f = fract(x);
  vec3 a = uColors[0], b = uColors[1];
  for (int k = 0; k < ${k-1}; k++) if (k == i) { a = uColors[k]; b = uColors[k + 1]; }
  if (i >= uKeys - 1) return uColors[uKeys - 1];
  return mix(a, b, f);
}
void main() {
  float age = uNow - aBirth.w;
  float life = aMotion.w;
  float t = age / life;
  vUv = uv;
  if (t < 0. || t > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  // Drag-integrated motion: v·(1−e^(−kt))/k, plus gravity (with drag terminal speed).
  float k = max(uDrag, .001);
  float travel = (1. - exp(-k * age)) / k;
  vec3 p = aBirth.xyz + aMotion.xyz * travel;
  p.y -= uGravity * (age - travel) / k;
  if (uTurb > 0.) {
    vec3 q = p * .7 + aExtra.x * 17.;
    p += (vec3(l3dNoise3(q + vec3(0., age * .6, 0.)), l3dNoise3(q + 11.3 + age * .5), l3dNoise3(q + 23.7 - age * .4)) - .5) * uTurb * age * 1.6;
  }
  if (uOrbit != 0.) {
    vec2 rel = p.xz - (uLocal > .5 ? vec2(0.) : uOrigin.xz);
    float a = uOrbit * age;
    rel = mat2(cos(a), -sin(a), sin(a), cos(a)) * rel;
    p.xz = rel + (uLocal > .5 ? vec2(0.) : uOrigin.xz);
  }
  if (uLocal > .5) p += uOrigin;
  float size = mix(uSize.x, uSize.y, t) * aExtra.y;
  float alpha = t < .5 ? mix(uAlpha.x, uAlpha.y, t * 2.) : mix(uAlpha.y, uAlpha.z, (t - .5) * 2.);
  vColor = vec4(ramp(t), alpha);
  vSeed = aExtra.x;
  vLife = t;
  vWorld = p;
  vec4 mv = viewMatrix * vec4(p, 1.);
  vec2 corner = (uv - .5);
  float ang = aExtra.x * 6.283 + uSpin * age * aExtra.z;
  if (uStretch > 0.) {
    // Stretch along the screen-space velocity.
    vec3 vel = aMotion.xyz * exp(-k * age) - vec3(0., uGravity * (1. - exp(-k * age)) / k, 0.);
    vec2 sv = (viewMatrix * vec4(vel, 0.)).xy;
    float sl = length(sv);
    vec2 d = sl > 1e-4 ? sv / sl : vec2(0., 1.);
    // (d.y, −d.x) keeps the quad's winding: the other side was mirrored and culled, so stretched sparks never drew.
    vec2 n = vec2(d.y, -d.x);
    float len = 1. + sl * uStretch * .12;
    mv.xy += d * corner.y * size * len + n * corner.x * size;
  } else {
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    mv.xy += rot * corner * size;
  }
  vViewZ = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,ue=`
${L}${P}
uniform sampler2D tWorld;
uniform vec2 uResolution;
uniform float uGlow;
uniform float uShape;
uniform float uAdditive;
varying vec2 vUv;
varying vec4 vColor;
varying float vViewZ;
varying float vSeed;
varying float vLife;
varying vec3 vWorld;
float shapeMask(vec2 uv) {
  vec2 q = uv - .5;
  float r = length(q);
  if (uShape < .5) return smoothstep(.5, .0, r);
  if (uShape < 1.5) return smoothstep(.5, .1, abs(q.x) * 2.4 + abs(q.y) * .9) * smoothstep(.5, .3, r);
  if (uShape < 2.5) { float a = atan(q.y, q.x); float s = .16 + .2 * pow(abs(cos(a * 2.)), 6.); return smoothstep(s, s * .45, r) + smoothstep(.22, 0., r) * .6; }
  if (uShape < 3.5) return smoothstep(.06, 0., abs(r - .36)) ;
  if (uShape < 4.5) { vec2 e = q / vec2(.24, .44); return smoothstep(1., .75, length(e)); }
  if (uShape < 5.5) { float n = l3dNoise(uv * 4. + vSeed * 9.) * .5 + l3dNoise(uv * 8.3 + vSeed * 3.) * .3; return smoothstep(.5, .05, r + (n - .4) * .25); }
  if (uShape < 6.5) { float a = atan(q.y, q.x); float arm = smoothstep(.07, .0, abs(sin(a * 3.)) * r) * smoothstep(.48, .3, r); return max(arm, smoothstep(.12, .05, r)); }
  if (uShape < 7.5) { vec2 h = q * 2.4; h.y -= sqrt(abs(h.x)) * .55 - .1; return smoothstep(.62, .5, length(h)); }
  if (uShape < 8.5) { vec2 e = vec2(q.x * 2.2, q.y * 1.1); float leaf = smoothstep(.5, .42, length(e) + abs(q.x) * .2); return leaf * (1. - smoothstep(.015, .0, abs(q.x)) * .4); }
  if (uShape < 9.5) { vec2 d = q; d.y += .08; float drop = smoothstep(.32, .26, length(d * vec2(1., 1. - d.y * 1.2))); return drop; }
  return step(abs(q.x), .42) * step(abs(q.y), .28);
}
/**
 * Smoke and dust as little volumes, not flat discs: billowing density that churns and frays as the puff ages, shaded
 * like a soft ball of vapour — lit on the sun's side, cool sky light in the hollows, and glowing silver at its thin
 * edges when the sun is behind it (light scattered forward through the vapour).
 */
vec4 smokePuff() {
  vec2 q = vUv - .5;
  float r = length(q) * 2.;
  vec2 p = q * 2.4 + vSeed * 7.3;
  float t = uTime * .22;
  float n = l3dNoise(p * 1.6 + vec2(vSeed * 3., -t)) * .5 + l3dNoise(p * 3.7 + vec2(t * .7, -t * 1.3)) * .32 + l3dNoise(p * 8.3 - t * 2.) * .18;
  // Rounder and denser when young; wispy and eaten away by the time it fades.
  float erode = mix(.22, .62, vLife);
  float dens = smoothstep(1., .28, r + (n - .5) * (.55 + vLife * .5)) * smoothstep(erode - .2, erode + .25, n + (1. - r) * .45);
  if (dens < .01) return vec4(0.);
  // A pseudo-normal over the ball, roughened by the same noise, for the light.
  vec2 g = vec2(l3dNoise(p * 2.2 + 3.1) - l3dNoise(p * 2.2 - 3.1), l3dNoise(p * 2.2 + 7.7) - l3dNoise(p * 2.2 - 7.7));
  vec3 nrm = normalize(vec3(q * 2.1 + g * .7, sqrt(max(0., 1. - r * r)) + .2));
  vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz);
  float wrap = clamp(dot(nrm, sunV) * .55 + .45, 0., 1.);
  float through = pow(clamp(-sunV.z, 0., 1.), 3.) * (1. - dens * .75);
  vec3 sky = mix(uHemiGround, uHemiSky, nrm.y * .5 + .5);
  vec3 col = vColor.rgb * (sky * (.62 + .2 * nrm.y) + uSunColor * wrap * .62) + uSunColor * through * .9;
  // The fire under it and nearby lanterns light the vapour from inside (warm glowing smoke at night).
  vec3 lamps = vec3(0.);
  for (int i = 0; i < 8; i++) {
    if (i >= uLightCount) break;
    vec3 d = uLightPos[i].xyz - vWorld;
    float r = uLightPos[i].w, dist = length(d);
    if (dist > r) continue;
    float f = 1. - dist / r;
    lamps += uLightColor[i].rgb * uLightColor[i].a * f * f;
  }
  // By day the sun dominates (fire-tinted smoke in daylight reads as brown dust); at night the glow shows.
  col += vColor.rgb * lamps * (.24 + .3 * (1. - dens)) * mix(.3, 1., uNight);
  return vec4(col, dens);
}
void main() {
  bool puff = uShape > 4.5 && uShape < 5.5 && uAdditive < .5;
  vec4 smoke = puff ? smokePuff() : vec4(0.);
  float m = puff ? smoke.a : shapeMask(vUv);
  if (m < .01) discard;
  vec2 suv = gl_FragCoord.xy / uResolution;
  float world = texture(tWorld, suv).a;
  if (world < vViewZ) discard;
  // Soft where they meet surfaces, and never right in the camera's face.
  float soft = clamp((world - vViewZ) * (puff ? 1.2 : 2.5), 0., 1.) * smoothstep(.15, .6, vViewZ);
  float a = vColor.a * m * soft;
  vec3 col = vColor.rgb * (1. + uGlow);
  if (puff) {
    gl_FragColor = vec4(smoke.rgb, a);
  } else if (uAdditive < .5) {
    // Lit a little by the sky and sun so alpha particles sit in the scene.
    col *= mix(uHemiSky * 1.1 + uSunColor * .25, vec3(1.), .55);
    gl_FragColor = vec4(col, a);
  } else gl_FragColor = vec4(col, a);
}
`;export{j as F,ie as P,N as V,pe as a,ve as b,Y as c,me as d,z as e,V as f,ye as g,H as h,be as p,ge as s,E as v};
