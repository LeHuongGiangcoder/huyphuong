(() => {
  // One independent instance per section; no animation framework required.
  const CONFIG = {
    duration: 2800,
    easing: 'cubic-bezier(0.37, 0, 0.22, 1)',
    start: { x: .50, y: .45 },
    end: { x: -.14, y: .12 },
    reveal: [1600, 1750, 1875, 2000, 2125],
    textDuration: 800,
    idleDuration: 7200,
    idleAmplitude: 5
  };
  document.querySelectorAll('[data-lantern-section]').forEach(stage => {
    const carrier=stage.querySelector('.carrier');
    const floater=stage.querySelector('.floater');
    const lines=[...stage.querySelectorAll('.line')];
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let animations=[], idle=null, triggered=false, completed=false;
    let observer;
    const point=(x,y,angle=0)=>`translate(${x*stage.clientWidth}px,${y*stage.clientHeight}px) rotate(${angle}deg)`;
    function stop(){animations.forEach(a=>a.cancel());animations=[];if(idle)idle.cancel();idle=null;}
    function initial(){carrier.style.transform=point(CONFIG.start.x,CONFIG.start.y);lines.forEach(el=>{el.style.opacity='0';el.style.transform='translateY(14px)';});}
    function final(){carrier.style.transform=point(CONFIG.end.x,CONFIG.end.y);lines.forEach(el=>{el.style.opacity='1';el.style.transform='none';});}
    function idleStart(){if(reduce.matches||document.hidden)return;idle=floater.animate([
      {transform:'translateY(0px) rotate(0deg)'},
      {transform:`translateY(-${CONFIG.idleAmplitude}px) rotate(-.45deg)`},
      {transform:'translateY(0px) rotate(0deg)'}
    ],{duration:CONFIG.idleDuration,iterations:Infinity,easing:'ease-in-out'});}
    function play(){
      triggered=true;completed=false;stop();initial();
      if(reduce.matches){completed=true;final();return;}
      const {start:s,end:e}=CONFIG;
      // Sample a quadratic Bezier to keep a smooth continuous shallow arc.
      const frames=Array.from({length:41},(_,i)=>{
        const t=i/40,u=1-t;
        const x=u*u*s.x+2*u*t*.18+t*t*e.x;
        const y=u*u*s.y+2*u*t*.24+t*t*e.y;
        return {offset:t,transform:point(x,y,-1.6*Math.sin(Math.PI*t))};
      });
      const flight=carrier.animate(frames,{duration:CONFIG.duration,easing:CONFIG.easing,fill:'both'});
      animations.push(flight);
      lines.forEach((el,i)=>animations.push(el.animate([
        {opacity:0,transform:'translateY(14px)'},
        {opacity:1,transform:'translateY(0px)'}
      ],{duration:CONFIG.textDuration,delay:CONFIG.reveal[i]??2125,easing:'ease-out',fill:'both'})));
      Promise.all(animations.map(a=>a.finished)).then(()=>{
        completed=true;final();animations.forEach(a=>a.cancel());animations=[];idleStart();
      }).catch(()=>{});
    }
    stage.classList.add('enhanced');
    initial();
    const loaded=Promise.all([...stage.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));
    loaded.then(()=>{
      if(reduce.matches){triggered=true;completed=true;final();return;}
      observer=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.4)&&!triggered){play();observer.disconnect();}
      },{threshold:.4});observer.observe(stage);
    });
    const replay=document.querySelector('[data-replay]');
    const endButton=document.querySelector('[data-final]');
    if(replay)replay.addEventListener('click',()=>loaded.then(()=>{observer?.disconnect();play();}));
    if(endButton)endButton.addEventListener('click',()=>{observer?.disconnect();triggered=true;stop();completed=true;final();idleStart();});
    reduce.addEventListener('change',()=>{if(triggered){stop();completed=true;final();if(!reduce.matches)idleStart();}});
    document.addEventListener('visibilitychange',()=>{
      animations.forEach(a=>document.hidden?a.pause():a.play());
      if(idle){if(document.hidden)idle.pause();else idle.play();}
      else if(!document.hidden&&completed)idleStart();
    });
    let lastWidth=stage.clientWidth,lastHeight=stage.clientHeight;
    new ResizeObserver(()=>{
      if(stage.clientWidth===lastWidth&&stage.clientHeight===lastHeight)return;
      lastWidth=stage.clientWidth;lastHeight=stage.clientHeight;
      // Resize settles to final state instead of replaying the entrance.
      if(triggered){stop();completed=true;final();idleStart();}else initial();
    }).observe(stage);
  });
})();