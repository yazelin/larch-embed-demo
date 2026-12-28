import{G as I,P as R,C as O,S as D,A as G,v as U,b as h,a as T,aN as W,aO as A,D as N,M as B,aP as H,O as $}from"./three-engine-DlklYyQ-.js";import{q as P,s as F,r as Z}from"./materials-Dm309WWG.js";import{V as X}from"./post-B1ESxTwu.js";import{u as K}from"./modelDoc-Bi9lPZZX.js";import{g as r,k as j}from"./gameLang-DiZQPQo5.js";const C="vfx:";let q=null;function Y(){const i=K();return i?(q??=i.vfx().catch(()=>(q=null,null)),q):Promise.resolve(null)}async function J(i,e={}){try{return(await Y())?.(i,e)??null}catch{return null}}function ve(i){if(!i||typeof i!="object")return;const e=i;if(typeof e.id!="string"||!/^[a-z0-9-]{2,40}$/.test(e.id))return;const t=e.options&&typeof e.options=="object"?e.options:{},a=(n,l,o)=>{const c=Number(n);return Number.isFinite(c)?Math.max(l,Math.min(o,c)):void 0},s={};typeof t.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)&&(s.color=t.color);for(const[n,l,o]of[["size",.1,3],["speed",.1,3],["detail",0,2],["density",0,1],["quantity",1,30],["spread",.2,4]]){const c=a(t[n],l,o);c!==void 0&&(s[n]=c)}return{id:e.id,options:s}}const Q=[{id:"explosion",get name(){return r("爆炸","Explosion")},get group(){return r("爆炸","Explosion")},length:1.7,reach:48},{id:"blast",get name(){return r("小爆炸","Small explosion")},get group(){return r("爆炸","Explosion")},length:.8,reach:32},{id:"impact",get name(){return r("重擊","Heavy hit")},get group(){return r("爆炸","Explosion")},length:.8,reach:28},{id:"flame",get name(){return r("火焰","Fire")},get group(){return r("火","Fire")},get hint(){return r("持續燃燒的聲音","Steady burning")},length:2.4,every:1.7,reach:14},{id:"firejet",get name(){return r("噴火","Fire jet")},get group(){return r("火","Fire")},get hint(){return r("持續噴發的聲音","Steady jet of flame")},length:2,every:1.4,reach:22},{id:"breath",get name(){return r("點燃","Ignite")},get group(){return r("火","Fire")},get hint(){return r("一聲轟地燒起來","One whoosh as it catches fire")},length:.6,reach:22},{id:"crackle",get name(){return r("餘燼","Embers")},get group(){return r("火","Fire")},get hint(){return r("零星的劈啪聲","Scattered crackles")},length:1.5,every:1.4,reach:12},{id:"magic",get name(){return r("魔法閃光","Magic flash")},get group(){return r("魔法","Magic")},length:.9,reach:24},{id:"magicburst",get name(){return r("魔法爆發","Magic burst")},get group(){return r("魔法","Magic")},length:1.2,reach:30},{id:"heal",get name(){return r("治癒","Heal")},get group(){return r("魔法","Magic")},length:1.5,reach:18},{id:"hum",get name(){return r("魔力低鳴","Magic hum")},get group(){return r("魔法","Magic")},get hint(){return r("傳送門、光束、結界這類持續的魔法","For ongoing magic such as portals, beams and barriers")},length:3,every:2.2,reach:14},{id:"morph",get name(){return r("變身","Morph")},get group(){return r("魔法","Magic")},length:.7,reach:22},{id:"levelup",get name(){return r("升級","Level up")},get group(){return r("魔法","Magic")},length:.7,reach:24},{id:"zap",get name(){return r("電光","Zap")},get group(){return r("自然","Nature")},get hint(){return r("滋滋的電流","Sizzling current")},length:.5,reach:22},{id:"lightning",get name(){return r("雷電","Lightning")},get group(){return r("自然","Nature")},get hint(){return r("落雷的一聲巨響","One loud crack as lightning strikes")},length:1.9,reach:60},{id:"thunder",get name(){return r("遠雷","Distant thunder")},get group(){return r("自然","Nature")},get hint(){return r("遠遠的隆隆聲","Rumbling far away")},length:2.5,reach:60},{id:"ice",get name(){return r("冰","Ice")},get group(){return r("自然","Nature")},get hint(){return r("冰晶碎裂","Ice crystals shattering")},length:1,reach:24},{id:"splash",get name(){return r("水花","Splash")},get group(){return r("自然","Nature")},length:.4,reach:20},{id:"bubbles",get name(){return r("氣泡","Air bubbles")},get group(){return r("自然","Nature")},get hint(){return r("持續冒泡的聲音","Steady bubbling")},length:1.2,every:1.2,reach:10},{id:"rain",get name(){return r("雨","Rain")},get group(){return r("自然","Nature")},get hint(){return r("持續的雨聲","Steady rain")},length:3,every:2.1,reach:40},{id:"wind",get name(){return r("風","Wind")},get group(){return r("自然","Nature")},get hint(){return r("持續的風聲","Steady wind")},length:3,every:2.1,reach:26},{id:"swoosh",get name(){return r("一陣風","Gust")},get group(){return r("自然","Nature")},length:.4,reach:18},{id:"poison",get name(){return r("毒","Poison")},get group(){return r("自然","Nature")},get hint(){return r("冒泡的毒液","Bubbling venom")},length:1.1,reach:18},{id:"goo",get name(){return r("黏液","Goo")},get group(){return r("自然","Nature")},length:.4,reach:16},{id:"puff",get name(){return r("煙","Smoke")},get group(){return r("自然","Nature")},get hint(){return r("噗地冒出一團煙","A puff of smoke")},length:1,reach:16},{id:"coins",get name(){return r("金幣","Coin")},get group(){return r("閃亮","Shiny")},get hint(){return r("一陣金幣叮叮噹噹","A shower of jingling coins")},length:.5,reach:22},{id:"coin",get name(){return r("一枚金幣","Single coin")},get group(){return r("閃亮","Shiny")},length:.3,reach:18},{id:"sparkle",get name(){return r("星星","Star")},get group(){return r("閃亮","Shiny")},length:.4,reach:14},{id:"chime",get name(){return r("叮","Ding")},get group(){return r("閃亮","Shiny")},length:.6,reach:20},{id:"confetti",get name(){return r("彩帶","Confetti")},get group(){return r("閃亮","Shiny")},length:.9,reach:24},{id:"heart",get name(){return r("愛心","Heart")},get group(){return r("閃亮","Shiny")},length:.7,reach:16},{id:"slash",get name(){return r("斬擊","Slash")},get group(){return r("動作","Action")},length:.3,reach:18},{id:"whoosh",get name(){return r("咻","Whoosh")},get group(){return r("動作","Action")},length:.4,reach:18},{id:"pop",get name(){return r("啵","Pop")},get group(){return r("動作","Action")},length:.1,reach:14},{id:"gulp",get name(){return r("吞下","Gulp")},get group(){return r("動作","Action")},length:.3,reach:14}],ee=new Map(Q.map(i=>[i.id,i])),E=i=>i?ee.get(i):void 0,te=24,re=3,M=i=>i.url||i.id||"",_=i=>E(i.id)?.reach??te;function ae(i,e=0){const t=E(i.id);return t?.every?t.every:Math.max(re,(t?.length??2)+1.5,e)*(1+Math.random()*.4)}function be(i,e){const t=_(i);return e>=t?0:i.volume*(e<=2?1:Math.pow(1-(e-2)/(t-2),1.6))}function ye(i){if(!i||typeof i!="object")return;const e=i,t=(s,n,l)=>{const o=Number(s);return Number.isFinite(o)?Math.max(0,Math.min(l,o)):n},a={volume:t(e.volume,1,1),delay:t(e.delay,0,2)};return typeof e.url=="string"&&e.url.length<2e3&&/^(https:\/\/|\/)/.test(e.url)?{url:e.url,...typeof e.name=="string"&&e.name?{name:e.name.slice(0,80)}:{},...a}:E(e.id)?{id:e.id,...a}:void 0}const se={fire:["flame"],coins:["coins"],ink:["goo",.7],"magic-burst":["magicburst"],heal:["heal",.8],sparks:["zap"],slash:["slash"],portal:["hum"],confetti:["confetti"],frost:["ice"],splash:["splash"],goo:["goo"],hearts:["heart"],"level-up":["levelup"],dust:["puff",.7],eat:["gulp"],"fire-breath":["firejet"],rain:["rain"],bubbles:["bubbles",.8],embers:["crackle"]},ie={"ice-shard":"ice","ice-shatter":"ice","frost-lance-rain":"ice","frost-field":"ice","frost-wheel":"ice","venom-stream":"poison","venom-pool":"poison","arcane-matrix":"hum","arcane-missile":"magic","shadow-glaive":"slash","prism-parry":"chime","prism-guard":"chime","continuous-beam":"hum","astral-convergence":"magicburst","astral-gate":"hum","dust-devil":"wind","healing-field":"heal","quicksand-seal":"wind","smoke-puff":"puff","tidal-surge":"splash","flame-surge":"firejet","fire-vortex":"flame","fire-explosion":"explosion",fireball:"breath","magma-fissure":"blast","burning-ground":"flame","revival-bloom":"heal","binding-curse":"hum","radiant-beam":"hum","energy-vortex":"hum","energy-burst":"zap","pulse-beam":"hum","thorn-crown":"magic","steam-jet":"puff","charged-beam":"zap","spiral-gale":"swoosh",shockwave:"explosion","storm-enchant":"zap","thunder-strike":"lightning","arc-ray":"zap","plasma-bolt":"zap","soul-siphon":"hum","wind-vortex":"wind","magic-barrier":"hum"};function V(i){const e=se[i];return e?{id:e[0],volume:e[1]??1,delay:0}:void 0}function L(i){const e=ie[i];return e?{id:e,volume:1,delay:0}:void 0}const we=["soft","spark","star","ring","petal","smoke","snow","heart","leaf","drop","square"],ne={soft:0,spark:1,star:2,ring:3,petal:4,smoke:5,snow:6,heart:7,leaf:8,drop:9,square:10},u=i=>j({...V(i.id)?{sound:V(i.id)}:{},duration:1,loop:!1,rate:0,burst:30,life:[.6,1.2],emitter:"point",area:.1,speed:[1,3],direction:[0,1,0],spread:180,gravity:0,drag:1,turbulence:0,orbit:0,size:[.15,0],colors:["#ffffff","#ffffff"],alpha:[1,1,0],shape:"soft",blend:"add",spin:0,stretch:0,glow:.5,world:!0,...i},i),oe=[u({id:"fire",get name(){return r("火焰","Fire")},loop:!0,duration:1,rate:70,burst:0,life:[.5,1.1],emitter:"disc",area:.28,speed:[.6,1.6],spread:18,gravity:-2.2,drag:1.2,turbulence:1.2,size:[.42,.05],colors:["#fff3b0","#ffb347","#ff5a36","#5a2a2a"],alpha:[.9,.8,0],shape:"soft",glow:1.4}),u({id:"smoke",get name(){return r("煙霧","Smoke")},loop:!0,rate:11,burst:0,life:[2.4,4],emitter:"disc",area:.18,speed:[.6,1.1],spread:12,gravity:-.7,drag:.6,turbulence:.9,size:[.3,1.45],colors:["#c9c2bb","#eeeae6","#d4d9e2"],alpha:[0,.36,0],shape:"smoke",blend:"alpha",glow:0,spin:.35}),u({id:"coins",get name(){return r("金幣","Coin")},burst:26,life:[.9,1.4],emitter:"point",speed:[3.5,6.5],direction:[0,1,0],spread:32,gravity:11,drag:.4,size:[.17,.13],colors:["#fff3a8","#ffd23f","#e8a317"],alpha:[1,1,0],shape:"star",glow:1.3,spin:4}),u({id:"ink",get name(){return r("墨汁","Ink")},burst:70,life:[1.6,2.8],emitter:"cone",area:.25,speed:[2.5,6.5],direction:[0,0,1],spread:30,gravity:-.15,drag:3.2,turbulence:1.5,size:[.3,1.7],colors:["#3a2a52","#1d1630","#120e1e"],alpha:[.95,.75,0],shape:"smoke",blend:"alpha",glow:0,spin:.6}),u({id:"magic-burst",get name(){return r("魔法爆發","Magic burst")},burst:80,life:[.5,1.1],emitter:"sphere",area:.15,speed:[2.5,6],spread:180,drag:3,turbulence:.6,size:[.16,0],colors:["#ffffff","#b38cff","#5f7dff"],alpha:[1,1,0],shape:"star",glow:1.6,spin:3}),u({id:"heal",get name(){return r("治療光環","Healing aura")},loop:!0,duration:1.5,rate:40,burst:0,life:[1,1.6],emitter:"ring",area:.7,speed:[.5,1.2],direction:[0,1,0],spread:8,gravity:-.6,drag:.5,orbit:1.2,size:[.12,.02],colors:["#eaffd9","#7cf29a","#2fbf71"],alpha:[0,1,0],shape:"star",glow:1.2,spin:2}),u({id:"sparks",get name(){return r("電光火花","Electric sparks")},burst:60,life:[.15,.45],emitter:"point",speed:[6,12],spread:180,gravity:9,drag:2,size:[.05,.01],colors:["#ffffff","#8be9ff","#3a7bff"],alpha:[1,1,0],shape:"spark",stretch:1.2,glow:2}),u({id:"slash",get name(){return r("斬擊","Slash")},burst:70,life:[.18,.35],emitter:"ring",area:1.1,speed:[.5,1.5],direction:[0,0,1],spread:25,drag:4,orbit:9,size:[.14,.02],colors:["#ffffff","#ffe08a","#ff8a3d"],alpha:[1,.9,0],shape:"spark",stretch:1.6,glow:1.8}),u({id:"sparkle",get name(){return r("星光閃爍","Twinkling stars")},loop:!0,rate:10,burst:0,life:[.6,1.4],emitter:"sphere",area:.9,speed:[0,.2],spread:180,size:[0,.14],colors:["#ffffff","#fff2a8"],alpha:[0,1,0],shape:"star",glow:1.5,spin:1}),u({id:"portal",get name(){return r("傳送門","Portal")},loop:!0,rate:90,burst:0,life:[.8,1.3],emitter:"ring",area:1.2,speed:[-.9,-.4],direction:[0,0,1],spread:0,orbit:2.5,size:[.1,.02],colors:["#ffffff","#8de3ff","#a46bff"],alpha:[0,1,0],shape:"soft",glow:1.6}),u({id:"confetti",get name(){return r("彩帶","Confetti")},burst:120,life:[1.6,2.6],emitter:"point",speed:[4,8],direction:[0,1,0],spread:55,gravity:6,drag:1.4,turbulence:.6,size:[.1,.08],colors:["#ff6b8b","#ffd166","#4ecdc4","#8e7dff"],alpha:[1,1,0],shape:"square",blend:"alpha",glow:0,spin:9}),u({id:"fireflies",get name(){return r("螢火蟲","Fireflies")},loop:!0,rate:6,burst:10,life:[3,6],emitter:"box",area:4,speed:[.05,.25],spread:180,turbulence:.5,size:[.07,.07],colors:["#f4ffb0","#c8ff6a"],alpha:[0,1,0],shape:"soft",glow:2.5}),u({id:"frost",get name(){return r("冰霜","Frost")},burst:60,life:[.6,1.2],emitter:"ring",area:.4,speed:[3,5],direction:[0,.2,0],spread:90,drag:3,size:[.16,.02],colors:["#ffffff","#bfefff","#6fc3ff"],alpha:[1,.9,0],shape:"snow",glow:1,spin:2}),u({id:"splash",get name(){return r("水花","Splash")},burst:40,life:[.4,.8],emitter:"disc",area:.3,speed:[2,4.5],spread:35,gravity:14,drag:.5,size:[.08,.03],colors:["#ffffff","#bdf1ff"],alpha:[1,.9,0],shape:"drop",blend:"alpha",stretch:.6,glow:.3}),u({id:"goo",get name(){return r("黏液飛濺","Goo splash")},burst:26,life:[.5,1],emitter:"sphere",area:.3,speed:[2,4],direction:[0,1,0],spread:70,gravity:12,drag:.4,size:[.13,.06],colors:["#8affc7","#22d38a"],alpha:[.95,.9,0],shape:"drop",blend:"alpha",stretch:.3,glow:.4}),u({id:"petals",get name(){return r("花瓣飄落","Drifting petals")},loop:!0,rate:8,burst:0,life:[4,7],emitter:"box",area:5,speed:[.2,.5],direction:[1,-.3,.2],spread:30,gravity:.4,drag:.8,turbulence:.9,size:[.09,.08],colors:["#ffd1e1","#ff9fc2"],alpha:[0,1,0],shape:"petal",blend:"alpha",glow:0,spin:2.5}),u({id:"leaves",get name(){return r("落葉","Falling leaves")},loop:!0,rate:4,burst:0,life:[4,8],emitter:"box",area:5,speed:[.2,.5],direction:[1,-.2,0],spread:40,gravity:.5,drag:.7,turbulence:1,size:[.12,.11],colors:["#ffc14d","#e8743b"],alpha:[0,1,0],shape:"leaf",blend:"alpha",glow:0,spin:3}),u({id:"hearts",get name(){return r("愛心","Hearts")},burst:14,life:[1,1.6],emitter:"sphere",area:.3,speed:[.8,1.6],direction:[0,1,0],spread:40,gravity:-1,drag:1,size:[.18,.1],colors:["#ff6f9c","#ff3d6e"],alpha:[1,1,0],shape:"heart",blend:"alpha",glow:.4,spin:1}),u({id:"level-up",get name(){return r("升級","Level up")},burst:50,rate:30,duration:1,life:[.9,1.5],emitter:"ring",area:.6,speed:[1.5,3],direction:[0,1,0],spread:6,gravity:-1,orbit:3,size:[.12,.02],colors:["#ffffff","#ffe066","#ffab00"],alpha:[1,1,0],shape:"star",glow:1.8,spin:3}),u({id:"dust",get name(){return r("塵土","Dust")},burst:18,life:[.6,1.1],emitter:"disc",area:.35,speed:[.6,1.6],direction:[0,.3,0],spread:80,gravity:-.2,drag:2.4,size:[.15,.5],colors:["#e8dcc0","#c9b896"],alpha:[.55,.35,0],shape:"smoke",blend:"alpha",glow:0,spin:.8}),u({id:"eat",get name(){return r("吃掉","Eat")},burst:36,life:[.35,.7],emitter:"sphere",area:.5,speed:[-2.4,-1.2],spread:180,drag:1,size:[.1,.02],colors:["#ffffff","#b6ffd9","#22d38a"],alpha:[1,1,0],shape:"star",glow:1.6,spin:4}),u({id:"fire-breath",get name(){return r("噴火","Fire jet")},loop:!0,rate:120,burst:0,life:[.35,.7],emitter:"point",speed:[7,10],direction:[0,0,1],spread:14,gravity:-1.5,drag:1.6,turbulence:1,size:[.14,.72],colors:["#ffe08a","#ff9a3a","#ff4a2a","#5a2a24"],alpha:[.85,.7,0],shape:"soft",glow:1}),u({id:"rain",get name(){return r("雨","Rain")},loop:!0,rate:700,burst:0,life:[.6,.9],emitter:"box",area:22,speed:[14,17],direction:[.08,-1,.05],spread:2,size:[.025,.025],colors:["#cfe6ff","#cfe6ff"],alpha:[.5,.5,.2],shape:"spark",blend:"alpha",stretch:2.2,glow:0}),u({id:"bubbles",get name(){return r("氣泡","Air bubbles")},loop:!0,rate:7,burst:0,life:[3,5],emitter:"disc",area:.3,speed:[.5,1.1],direction:[0,1,0],spread:12,gravity:-.5,drag:.4,turbulence:.7,size:[.06,.14],colors:["#ffffff","#c8f4ff"],alpha:[.7,.55,0],shape:"ring",blend:"alpha",glow:.2}),u({id:"embers",get name(){return r("餘燼","Embers")},loop:!0,rate:26,burst:0,life:[2,4],emitter:"sphere",area:3,speed:[.3,1.1],direction:[0,1,0],spread:70,gravity:-.7,drag:.6,turbulence:1.4,size:[.05,.02],colors:["#ffd27a","#ff7a2a","#a8321a"],alpha:[1,.9,0],shape:"spark",glow:1.6}),u({id:"snow",get name(){return r("雪","Snow")},loop:!0,rate:160,burst:0,life:[5,8],emitter:"box",area:22,speed:[.6,1.2],direction:[.1,-1,0],spread:15,turbulence:.6,size:[.06,.06],colors:["#ffffff","#f2f8ff"],alpha:[0,1,.8],shape:"snow",blend:"alpha",glow:.2,spin:1})];function xe(i){return i.startsWith(C)?le(i.slice(C.length)):oe.find(e=>e.id===i)}function le(i){if(/^[a-z0-9-]{2,40}$/.test(i))return{...u({id:`${C}${i}`,name:i,rate:0,burst:0,duration:2.6}),vfx:{id:i},...L(i)?{sound:L(i)}:{}}}const z=4;function ue(i,e){const t=Math.max(i.life[0],i.life[1],0),a=Math.max(Math.abs(i.speed[0]),Math.abs(i.speed[1])),s=Math.abs(i.gravity)*t*t/2,n=Math.max(i.size[0],i.size[1],0)*(1+(a+Math.abs(i.gravity)*t)*Math.max(0,i.stretch)*.12);return(i.area*1.6*e+a*t+s+Math.abs(i.turbulence)*t*1.6+n)*1.2+1}class Se{constructor(e,t,a=4e3){this.env=e,this.world=t,this.budget=a,this.group.name="l3d-particles"}env;world;group=new I;emitters=[];runs=[];time=0;quad=new R(1,1);budget;onSound=null;listener=null;sounds=[];soundNext=new Map;material(e){const t=e.colors.slice(0,z);for(;t.length<2;)t.push(t[0]||"#ffffff");const a=Array.from({length:z},(n,l)=>new O(t[Math.min(l,t.length-1)])),s=e.blend==="add";return new D({uniforms:{...this.env,tWorld:{value:this.world.texture},uResolution:{value:this.world.resolution},uNow:{value:0},uColors:{value:a},uKeys:{value:t.length},uAlpha:{value:new h(...e.alpha)},uSize:{value:new T(...e.size)},uGravity:{value:e.gravity},uDrag:{value:e.drag},uTurb:{value:e.turbulence},uOrbit:{value:e.orbit},uSpin:{value:e.spin},uStretch:{value:e.stretch},uGlow:{value:e.glow},uShape:{value:ne[e.shape]??0},uAdditive:{value:s?1:0},uOrigin:{value:new h},uLocal:{value:e.world?0:1}},vertexShader:de,fragmentShader:ce,transparent:!0,depthWrite:!1,depthTest:!0,blending:s?G:U})}play(e,t,a={}){if(e.vfx)return this.heard(this.playVfx(e,t,a),a.sound);const s=e.rate*Math.max(...e.life)+e.burst,n=this.emitters.reduce((g,w)=>g+(w.done?0:w.capacity),0),l=Math.max(8,Math.min(Math.ceil(s*1.15)+4,Math.max(64,this.budget-n))),o=new W;o.index=this.quad.index,o.setAttribute("position",this.quad.getAttribute("position")),o.setAttribute("uv",this.quad.getAttribute("uv"));const c=new A(new Float32Array(l*4).fill(-1e5),4).setUsage(N),f=new A(new Float32Array(l*4),4).setUsage(N),m=new A(new Float32Array(l*4),4).setUsage(N);o.setAttribute("aBirth",c),o.setAttribute("aMotion",f),o.setAttribute("aExtra",m),o.instanceCount=l;const b=this.material(e),p=new B(o,b);p.frustumCulled=!1,a.follow||(o.boundingSphere=new H(t.clone(),ue(e,a.scale??1)),p.frustumCulled=!0,p.matrixAutoUpdate=!1,p.matrixWorldAutoUpdate=!1),p.layers.set(X),p.renderOrder=e.blend==="add"?20:15,this.group.add(p);const d=new $;if(a.direction){const g=a.direction.clone().normalize(),w=Math.abs(g.y)>.95?new h(1,0,0):new h(0,1,0),x=new h().crossVectors(w,g).normalize(),S=new h().crossVectors(g,x);d.makeBasis(x,S,g)}a.scale&&d.scale(new h(a.scale,a.scale,a.scale));const y={effect:e,mesh:p,geometry:o,birth:c,motion:f,extra:m,capacity:l,cursor:0,running:!0,elapsed:0,carry:0,origin:t.clone(),matrix:d,follow:a.follow,random:Z(Math.random()*1e9|0),done:!1,repeat:a.repeat??e.loop};return this.emitters.push(y),this.spawn(y,e.burst),this.heard(y,a.sound)}moments=new WeakMap;once(e,t,a){if(!e.loop)return this.play(e,t,a);let s=this.moments.get(e);return s||this.moments.set(e,s={...e,loop:!1}),this.play(s,t,a)}heard(e,t){const a=e.effect.sound;return a&&t&&this.sounds.push({sound:a,source:e,wait:a.delay,repeats:t!=="once"&&e.repeat}),e}silence(e){const t=this.sounds.filter(a=>a.source===e);if(t.length){this.sounds=this.sounds.filter(a=>a.source!==e);for(const a of t)this.sounds.some(s=>M(s.sound)===M(a.sound))||this.soundNext.delete(M(a.sound))}}updateSounds(e){const t=this.listener?.()??null,a=new Map;this.sounds=this.sounds.filter(s=>{const n=s.source;if("handle"in n&&!n.handle)return!n.done;if(s.repeats&&(!n.running||n.done))return!1;if(s.wait-=e,s.wait>0)return!0;const l=t?n.origin.distanceTo(t):0;if(!s.repeats)return this.onSound?.(s.sound,l),!1;if("restartedAt"in n&&n.restartedAt!==void 0){const f=this.time-n.restartedAt;if(f<s.sound.delay-1e-6||f>=s.sound.delay+e-1e-6)return!0}const o=M(s.sound),c=a.get(o);return(!c||l<c.distance)&&a.set(o,{job:s,distance:l}),!0});for(const[s,{job:n,distance:l}]of a)this.time<(this.soundNext.get(s)??0)||l>_(n.sound)||(this.onSound?.(n.sound,l),this.soundNext.set(s,this.time+ae(n.sound,"handle"in n.source?n.source.effect.duration+1:0)))}playVfx(e,t,a){const s={effect:e,handle:null,origin:t.clone(),follow:a.follow,direction:a.direction?.clone(),scale:a.scale??1,repeat:!!(a.repeat||e.loop),running:!0,elapsed:0,stoppedAt:0,done:!1};return this.runs.push(s),J(e.vfx.id,e.vfx.options).then(n=>{if(!n){s.done=!0;return}if(s.done||!this.runs.includes(s)){n.dispose();return}s.handle=n,n.group.position.copy(s.origin),n.group.scale.setScalar(s.scale),s.direction&&n.setDirection(s.direction,0),this.group.add(n.group)}),s}stop(e){this.silence(e);const t=this.emitters.find(s=>s===e);if(t){t.running=!1;return}const a=this.runs.find(s=>s===e);a&&a.running&&(a.running=!1,a.stoppedAt=a.elapsed,a.handle?a.handle.stop():a.done=!0)}aim(e,t){const a=this.runs.find(f=>f===e);if(a){a.direction=t.clone(),a.handle?.setDirection(t,0);return}const s=this.emitters.find(f=>f===e);if(!s)return;const n=t.clone().normalize(),l=Math.abs(n.y)>.95?new h(1,0,0):new h(0,1,0),o=new h().crossVectors(l,n).normalize(),c=new h().crossVectors(n,o);s.matrix.makeBasis(o,c,n)}stopAll(){for(const e of this.emitters)e.running=!1;for(const e of[...this.runs])this.stop(e);this.sounds=[],this.soundNext.clear()}spawn(e,t){const a=e.effect,s=new h(...a.direction);s.lengthSq()<1e-6&&s.set(0,1,0),s.normalize();const n=Math.min(180,Math.max(0,a.spread))*Math.PI/180,l=new h,o=new h,c=new h,f=Math.abs(s.y)>.95?new h(1,0,0):new h(0,1,0),m=new h().crossVectors(f,s).normalize(),b=new h().crossVectors(s,m);for(let p=0;p<t;p++){const d=e.random;switch(a.emitter){case"sphere":{l.set(d()*2-1,d()*2-1,d()*2-1),l.lengthSq()>1&&l.normalize(),o.copy(l).multiplyScalar(a.area);break}case"disc":{const v=d()*Math.PI*2,k=Math.sqrt(d())*a.area;o.copy(m).multiplyScalar(Math.cos(v)*k).addScaledVector(b,Math.sin(v)*k);break}case"ring":{const v=d()*Math.PI*2;o.copy(m).multiplyScalar(Math.cos(v)*a.area).addScaledVector(b,Math.sin(v)*a.area);break}case"box":o.set((d()-.5)*2*a.area,(d()-.5)*.5*a.area+a.area*.3,(d()-.5)*2*a.area);break;case"line":o.copy(s).multiplyScalar((d()-.5)*2*a.area);break;case"cone":{const v=d()*Math.PI*2,k=d()*a.area;o.copy(m).multiplyScalar(Math.cos(v)*k).addScaledVector(b,Math.sin(v)*k);break}default:o.set(0,0,0)}const y=d()*Math.PI*2,g=Math.acos(1-d()*(1-Math.cos(n)));c.copy(s).multiplyScalar(Math.cos(g)).addScaledVector(m,Math.sin(g)*Math.cos(y)).addScaledVector(b,Math.sin(g)*Math.sin(y)),a.emitter==="sphere"&&a.spread>=179&&c.copy(o).normalize();const w=a.speed[0]+d()*(a.speed[1]-a.speed[0]);o.applyMatrix4(e.matrix),c.transformDirection(e.matrix).multiplyScalar(w);const x=a.world?e.origin:new h,S=e.cursor;e.birth.setXYZW(S,x.x+o.x,x.y+o.y,x.z+o.z,this.time),e.motion.setXYZW(S,c.x,c.y,c.z,a.life[0]+d()*(a.life[1]-a.life[0])),e.extra.setXYZW(S,d(),.7+d()*.6,d()<.5?-1:1,d()),e.cursor=(e.cursor+1)%e.capacity}e.birth.needsUpdate=!0,e.motion.needsUpdate=!0,e.extra.needsUpdate=!0}update(e){this.time+=e;for(const t of this.emitters){if(t.follow){const s=t.follow();s?t.origin.copy(s):t.running=!1}const a=t.mesh.material.uniforms;if(a.uNow.value=this.time,a.uOrigin.value.copy(t.origin),t.running){if(t.elapsed+=e,(!t.effect.loop||!t.repeat)&&t.elapsed>=t.effect.duration)t.repeat?t.elapsed>=t.effect.duration+Math.max(...t.effect.life)&&(t.elapsed=0,t.carry=0,t.restartedAt=this.time,this.spawn(t,t.effect.burst)):t.running=!1;else if(t.effect.rate>0){t.carry+=t.effect.rate*e;const s=Math.floor(t.carry);s>0&&(t.carry-=s,this.spawn(t,Math.min(s,t.capacity)))}}!t.running&&!t.done&&(t.stoppedAt??=this.time,this.time-t.stoppedAt>Math.max(...t.effect.life)+.2&&(t.done=!0))}for(const t of this.emitters.filter(a=>a.done))this.group.remove(t.mesh),t.geometry.dispose(),t.mesh.material.dispose();this.emitters=this.emitters.filter(t=>!t.done);for(const t of this.runs){if(t.follow&&t.running){const s=t.follow();s?t.origin.copy(s):this.stop(t)}const a=t.handle;!a||t.done||(t.elapsed+=e,a.group.position.copy(t.origin),t.running&&!t.repeat&&t.elapsed>=t.effect.duration&&this.stop(t),a.update(e),a.finished?t.running&&t.repeat?(a.reset(),t.elapsed=0,t.restartedAt=this.time):(a.dispose(),t.done=!0):!t.running&&t.elapsed-t.stoppedAt>8&&(a.dispose(),t.done=!0))}this.runs=this.runs.filter(t=>!t.done),this.sounds.length&&this.updateSounds(e)}get active(){return this.emitters.length+this.runs.length}get settling(){return this.emitters.some(e=>!e.running||!e.repeat)||this.runs.some(e=>!e.repeat||!e.running)}dispose(){for(const e of this.emitters)e.geometry.dispose(),e.mesh.material.dispose();for(const e of this.runs)e.handle?.dispose(),e.done=!0;this.emitters=[],this.runs=[],this.sounds=[],this.quad.dispose()}}const de=`
${P}${F}
attribute vec4 aBirth;
attribute vec4 aMotion;
attribute vec4 aExtra;
uniform float uNow;
uniform vec3 uColors[${z}];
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
  for (int k = 0; k < ${z-1}; k++) if (k == i) { a = uColors[k]; b = uColors[k + 1]; }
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
`,ce=`
${P}${F}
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
`;export{Q as F,oe as P,C as V,ve as a,we as b,J as c,be as d,M as e,E as f,Se as g,Y as h,xe as p,ye as s,L as v};
