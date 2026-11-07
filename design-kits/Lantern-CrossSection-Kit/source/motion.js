(() => {
 'use strict';
 const SPECS=[
  {id:'near',x:.73,y:.25,w:.24,travel:.40,dx:.14,amp:5,period:7.2,phase:0},
  {id:'mid',x:.36,y:.335,w:.12,travel:.44,dx:-.13,amp:4,period:9.6,phase:1.7},
  {id:'far-a',x:.55,y:.44,w:.06,travel:.22,dx:.035,amp:2,period:12,phase:3.6},
  {id:'far-b',x:.75,y:.52,w:.08,travel:.29,dx:.06,amp:3,period:10.8,phase:2.8}
 ];
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const ease=p=>p*p*(3-2*p);

 // Geometry is independent of page scroll and can be reused in other frameworks.
 function position(spec,W,H1,H2,p,seconds){
  const a=seconds*2*Math.PI/spec.period+spec.phase;
  return {
   x:(spec.x+spec.dx*p)*W+Math.sin(a*.73)*spec.amp*.5,
   y:H1+(spec.y-spec.travel*p)*H2+Math.sin(a)*spec.amp,
   rotation:Math.sin(a)*.55
  };
 }
 function createCrossSectionMotion(root){
  if(root.lanternMotion)return root.lanternMotion;
  const upper=root.querySelector('[data-time-panel]');
  const lower=root.querySelector('[data-wish-panel]');
  const oldLantern=root.querySelector('.time-lantern');
  const sprites=SPECS.map(s=>({...s,el:root.querySelector(`[data-id="${s.id}"]`)}));
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let W=0,H1=0,H2=0,visible=false,ready=false,destroyed=false;
  let raf=0,last=0,seconds=0,p=0,target=0,dirty=true,manual=null;
  function measure(){
   W=root.clientWidth;H1=lower.offsetTop;H2=lower.offsetHeight;
   const blend=clamp(W*.32,88,160);
   root.style.setProperty('--seam',`${H1}px`);
   root.style.setProperty('--blend',`${blend}px`);
   if(oldLantern){oldLantern.style.left='-14%';oldLantern.style.top=`${upper.offsetHeight*.12}px`;}
   dirty=true;draw(media.matches?0:p,media.matches?0:seconds);
  }
  function readTarget(){
   if(manual!==null){target=manual;return;}
   const seamViewportY=root.getBoundingClientRect().top+H1;
   const raw=clamp((innerHeight*.88-seamViewportY)/(innerHeight*.68));
   target=ease(raw);
  }
  function draw(progress,time){
   sprites.forEach(s=>{
    if(!s.el)return;
    const pos=position(s,W,H1,H2,progress,time);
    s.el.style.left='0px';s.el.style.top='0px';
    s.el.style.transform=`translate(${pos.x}px,${pos.y}px) translate(-50%,-50%)`;
    s.el.querySelector('.floating').style.transform=`rotate(${pos.rotation}deg)`;
   });
  }
  function frame(now){
   raf=0;
   if(destroyed||!visible||!ready||document.hidden||media.matches){last=0;return;}
   const dt=last?Math.min(now-last,48):16.67;last=now;seconds+=dt/1000;
   if(dirty){readTarget();dirty=false;}
   p+=(target-p)*(1-Math.exp(-dt/140));
   if(Math.abs(target-p)<.0001)p=target;
   draw(p,seconds);raf=requestAnimationFrame(frame);
  }
  function wake(){
   if(!raf&&visible&&ready&&!destroyed&&!document.hidden&&!media.matches)raf=requestAnimationFrame(frame);
  }
  function pause(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
  function onScroll(){dirty=true;wake();}
  function onVisibility(){if(document.hidden)pause();else{dirty=true;wake();}}
  function onMotion(){pause();p=0;target=0;dirty=true;draw(0,0);if(!media.matches)wake();}
  const resize=new ResizeObserver(()=>{measure();wake();});resize.observe(root);resize.observe(upper);resize.observe(lower);
  const intersection=new IntersectionObserver(entries=>{
   const item=entries.find(e=>e.target===root);if(!item)return;
   visible=item.isIntersecting;
   if(visible){dirty=true;readTarget();p=target;draw(media.matches?0:p,media.matches?0:seconds);wake();}else pause();
  },{rootMargin:'200px 0px'});intersection.observe(root);
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',onScroll,{passive:true});
  document.addEventListener('visibilitychange',onVisibility);
  media.addEventListener('change',onMotion);
  measure();
  Promise.all([...root.querySelectorAll('img')].map(im=>im.decode().catch(()=>{}))).then(()=>{
   if(destroyed)return;ready=true;measure();readTarget();p=target;draw(media.matches?0:p,media.matches?0:seconds);wake();
  });
  const controller={
   setProgress(value){manual=value===null?null:clamp(value);dirty=true;if(media.matches){draw(0,0);return;}readTarget();wake();},
   getProgress(){return p;},
   refresh(){measure();wake();},
   destroy(){
    if(destroyed)return;destroyed=true;pause();resize.disconnect();intersection.disconnect();
    removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);
    document.removeEventListener('visibilitychange',onVisibility);media.removeEventListener('change',onMotion);
    root.lanternMotion=null;
   }
  };
  root.lanternMotion=controller;return controller;
 }
 window.LanternCrossSection={create:createCrossSectionMotion,position,specs:SPECS};
 document.querySelectorAll('[data-lantern-pair]').forEach(root=>{
  const controller=createCrossSectionMotion(root);
  // Preview controls live outside the wedding component. Remove this block in production.
  document.querySelector('[data-jump]')?.addEventListener('click',()=>{
   const seam=root.getBoundingClientRect().top+scrollY+root.querySelector('[data-wish-panel]').offsetTop;
   scrollTo({top:seam-innerHeight*.52,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
  document.querySelector('[data-seam]')?.addEventListener('click',()=>root.classList.toggle('show-seam'));
  document.querySelector('[data-auto]')?.addEventListener('click',()=>controller.setProgress(null));
  document.querySelector('[data-progress]')?.addEventListener('input',event=>controller.setProgress(Number(event.target.value)/100));
 });
})();
