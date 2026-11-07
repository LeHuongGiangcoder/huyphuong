(() => {
 'use strict';
 const LANTERNS=[
  {id:'hero',x:.51,y:.16,w:.29,speed:.0055,sway:3,period:10,phase:0},
  {id:'right-edge',x:.96,y:.27,w:.145,speed:.0046,sway:2,period:12,phase:1.2},
  {id:'left-edge',x:.035,y:.415,w:.125,speed:.0042,sway:2,period:11.5,phase:2.4},
  {id:'far-right',x:.85,y:.51,w:.055,speed:.0018,sway:1,period:15,phase:.8},
  {id:'far-left',x:.26,y:.55,w:.04,speed:.0016,sway:1,period:16,phase:3.4},
  {id:'mid-center',x:.60,y:.59,w:.145,speed:.004,sway:2.5,period:13,phase:1.8},
  {id:'low-left',x:.14,y:.67,w:.07,speed:.0032,sway:1.5,period:14,phase:4.1},
  {id:'far-low-right',x:.81,y:.72,w:.045,speed:.0017,sway:1,period:17,phase:2.9},
  {id:'low-center',x:.36,y:.755,w:.065,speed:.003,sway:1.5,period:14.5,phase:5.1},
  {id:'bottom-right',x:.69,y:.845,w:.065,speed:.0033,sway:1.5,period:15.5,phase:2.1}
 ];
 const CLOUDS=[
  {id:'main-cloud',x:.56,y:.21,w:.65,ax:12,ay:4,periodX:26,periodY:19,phase:0},
  {id:'wisp-cloud',x:.70,y:.29,w:.72,ax:16,ay:5,periodX:34,periodY:23,phase:1.9}
 ];
 const mod=(a,n)=>((a%n)+n)%n;
 function lanternState(s,t,W,H){
  const angle=t*2*Math.PI/s.period+s.phase;
  // 26% overscan above/below hides body and glow completely before recycling.
  const y=-.26+mod(s.y+.26-s.speed*t,1.52);
  return {
   x:s.x*W+Math.sin(angle)*s.sway,
   y:y*H+Math.sin(angle*.83)*s.sway*.7,
   rotation:Math.sin(angle*.71)*.7
  };
 }
 function cloudState(s,t,W,H){
  return {
   x:s.x*W+Math.sin(t*2*Math.PI/s.periodX+s.phase)*s.ax,
   y:s.y*H+Math.sin(t*2*Math.PI/s.periodY+s.phase*.63)*s.ay,
   rotation:Math.sin(t*2*Math.PI/31+s.phase)*.15
  };
 }
 function create(root){
  if(root.romanticMotion)return root.romanticMotion;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const cache=s=>({...s,el:root.querySelector(`[data-id="${s.id}"]`),float:root.querySelector(`[data-id="${s.id}"] .romantic-float`)});
  const lanterns=LANTERNS.map(cache),clouds=CLOUDS.map(cache);
  let W=root.clientWidth,H=root.clientHeight,t=0,raf=0,last=0;
  let visible=false,ready=false,paused=false,destroyed=false;
  const subscribers=new Set();
  function transform(s,p){
   if(!s.el)return;s.el.style.left='0px';s.el.style.top='0px';
   s.el.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-50%)`;
   if(s.float)s.float.style.transform=`rotate(${p.rotation}deg)`;
  }
  function draw(){
   const time=media.matches?0:t;
   lanterns.forEach(s=>transform(s,lanternState(s,time,W,H)));
   clouds.forEach(s=>transform(s,cloudState(s,time,W,H)));
   subscribers.forEach(fn=>fn({seconds:time,paused,reducedMotion:media.matches}));
  }
  function canRun(){return ready&&visible&&!paused&&!destroyed&&!document.hidden&&!media.matches;}
  function frame(now){
   raf=0;if(!canRun()){last=0;return;}
   const dt=last?Math.min(now-last,48):16.67;last=now;t+=dt/1000;draw();
   raf=requestAnimationFrame(frame);
  }
  function wake(){if(!raf&&canRun())raf=requestAnimationFrame(frame);}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
  function measure(){W=root.clientWidth;H=root.clientHeight;draw();wake();}
  function onVisibility(){if(document.hidden)stop();else wake();}
  function onMotion(){stop();draw();wake();}
  const resize=new ResizeObserver(measure);resize.observe(root);
  const intersection=new IntersectionObserver(entries=>{
   const e=entries.find(e=>e.target===root);if(!e)return;
   visible=e.isIntersecting;if(visible)wake();else stop();
  },{rootMargin:'120px 0px'});intersection.observe(root);
  document.addEventListener('visibilitychange',onVisibility);media.addEventListener('change',onMotion);
  draw();
  Promise.all([...root.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))).then(()=>{
   if(destroyed)return;ready=true;measure();wake();
  });
  const controller={
   pause(){paused=true;stop();draw();},
   play(){paused=false;draw();wake();},
   reset(){t=0;last=0;draw();wake();},
   seek(seconds){t=Math.max(0,Number(seconds)||0);last=0;draw();wake();},
   getState(){return {seconds:t,paused,reducedMotion:media.matches};},
   subscribe(fn){subscribers.add(fn);fn({seconds:media.matches?0:t,paused,reducedMotion:media.matches});return()=>subscribers.delete(fn);},
   destroy(){
    if(destroyed)return;destroyed=true;stop();resize.disconnect();intersection.disconnect();
    document.removeEventListener('visibilitychange',onVisibility);media.removeEventListener('change',onMotion);
    subscribers.clear();root.romanticMotion=null;
   }
  };
  root.romanticMotion=controller;return controller;
 }
 window.RomanticLanterns={create,lanternState,cloudState,lanterns:LANTERNS,clouds:CLOUDS};
 document.querySelectorAll('[data-romantic-scene]').forEach(root=>{
  const motion=create(root);
  // Demo controls only. Remove this block when mounting the wedding component.
  const scope=root.closest('.romantic-demo')||root.parentElement;
  const toggle=scope.querySelector('[data-toggle]');
  toggle?.addEventListener('click',()=>motion.getState().paused?motion.play():motion.pause());
  scope.querySelector('[data-reset]')?.addEventListener('click',()=>motion.reset());
  scope.querySelector('[data-forward]')?.addEventListener('click',()=>motion.seek(motion.getState().seconds+30));
  motion.subscribe(state=>{
   if(toggle){toggle.textContent=state.reducedMotion?'Chuyển động tắt':state.paused?'Chạy':'Tạm dừng';toggle.disabled=state.reducedMotion;}
   const clock=scope.querySelector('[data-clock]');if(clock)clock.textContent=`${Math.floor(state.seconds)}s`;
  });
 });
})();
