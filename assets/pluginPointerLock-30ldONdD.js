const d="allow-scripts allow-pointer-lock";const r=String.raw`(function(){
  'use strict';
  if(window.__larchPointerBridge)return;
  window.__larchPointerBridge=true;
  var held=false,told=false,byCard=false,freedAt=0,touchedAt=0,asked=null;
  function holder(){return document.pointerLockElement||null;}
  var leave=document.exitPointerLock;
  function letGo(){if(!holder()||!leave)return;byCard=true;try{leave.call(document);}catch(_error){}}
  if(leave)document.exitPointerLock=function(){if(holder())byCard=true;return leave.apply(document,arguments);};
  document.addEventListener('pointerlockchange',function(){
    var on=Boolean(holder());
    if(on&&held)letGo();
    if(!on){freedAt=byCard?0:Date.now();byCard=false;}
    if(on===told)return;
    told=on;
    parent.postMessage({type:'larch:pointer-lock',locked:on},'*');
  },true);
  window.addEventListener('pointerdown',function(){touchedAt=Date.now();},true);
  window.addEventListener('keydown',function(event){
    if(event.key!=='Escape'){if(!event.repeat)touchedAt=Date.now();return;}
    asked=null;
    if(!holder())return;
    event.preventDefault();event.stopImmediatePropagation();
    letGo();
  },true);
  var ask=window.Element&&Element.prototype.requestPointerLock;
  function early(){return freedAt&&touchedAt>=freedAt?Math.max(0,${1300}-(Date.now()-freedAt)):0;}
  function settle(){
    if(!asked||held)return;
    var wait=early(),one=asked;
    if(wait){setTimeout(settle,wait);return;}
    asked=null;
    try{Promise.resolve(ask.apply(one.element,one.given)).then(one.done,one.failed);}catch(error){one.failed(error);}
  }
  window.addEventListener('message',function(event){
    if(event.source!==parent||!event.data||event.data.type!=='larch:pointer-hold')return;
    held=event.data.on===true;
    if(held)letGo();else settle();
  });
  if(typeof ask!=='function')return;
  Element.prototype.requestPointerLock=function(){
    if(!held&&!early())return ask.apply(this,arguments);
    if(asked){asked.element=this;asked.given=arguments;return asked.answer;}
    var one=asked={element:this,given:arguments};
    one.answer=new Promise(function(done,failed){one.done=done;one.failed=failed;});
    one.answer.catch(function(){});
    settle();
    return one.answer;
  };
})();`,a=`<script data-larch-pointer-bridge>${r}<\/script>`;function i(e,t){if(!e||e.indexOf(t)>=0)return e||"";const n=/^\s*<!doctype[^>]*>/i.exec(e),o=n?n[0].length:0;return e.slice(0,o)+t+e.slice(o)}const l=e=>i(e,a),s=e=>{const t=e;return t&&typeof t=="object"&&t.type==="larch:pointer-lock"?t.locked===!0:null},c=(e,t)=>{e?.postMessage({type:"larch:pointer-hold",on:t},"*")};export{d as P,a,c as h,i,s as p,l as w};
