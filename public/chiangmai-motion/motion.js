(()=>{'use strict';
const C=window.CHIANGMAI_CONFIG,root=document.querySelector('#experience'),button=document.querySelector('#ignite'),intro=document.querySelector('#intro'),hero=document.querySelector('#hero'),status=document.querySelector('#status'),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),launch=document.querySelector('.launch-wrap'),off=document.querySelector('.launch-off'),on=document.querySelector('.launch-on'),halo=document.querySelector('.lantern-halo');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),images={},T=C.timeline;
let seed=C.seed,started=null,frame=0,heroShown=false,particles=[],lastState='idle',ready=false;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
function normal(){return (rand()+rand()+rand()+rand()-2)*1.55}
function makeParticles(){seed=C.seed;return Array.from({length:C.lanternCount},(_,i)=>{const c=C.clusters[i%C.clusters.length],clustered=rand()<.72,x=clamp(clustered?c.x+normal()*c.sx:rand(),-.035,1.035),y=clamp(clustered?c.y+normal()*c.sy:rand()*.88,.025,.90),r=rand(),w=r<.72?8+rand()*14:r<.97?24+rand()*34:64+rand()*31;return{x,y,w,angle:(rand()-.5)*.42,phase:rand()*Math.PI*2,speed:1.8+rand()*3.2,delay:1050+(1-y)*1700+rand()*750,opacity:.45+rand()*.5,sprite:['on','left','right'][i%3]}})}
function resize(){const b=root.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(b.width*dpr);canvas.height=Math.round(b.height*dpr);ctx.setTransform(canvas.width/C.width,0,0,canvas.height/C.height,0,0)}
new ResizeObserver(resize).observe(root);
function state(value){if(lastState===value)return;lastState=value;root.dataset.state=value}
function animate(now){frame=requestAnimationFrame(animate);ctx.clearRect(0,0,C.width,C.height);if(started===null)return;const elapsed=now-started,t=reduced.matches?elapsed*8:elapsed,heroMix=ease((t-T.hero)/1400),seconds=elapsed/1000;
 for(const p of particles){const alpha=ease((t-p.delay)/1500);if(alpha===0)continue;let x=p.x*C.width+Math.sin(seconds*.20+p.phase)*9,y=p.y*C.height;
  if(!reduced.matches){y-=seconds*p.speed;y=((y+100)%(C.height+200)+(C.height+200))%(C.height+200)-100;y+=Math.sin(seconds*.26+p.phase)*7}
  // Move a whole lantern plus padding outside the text rectangle, never cover it.
  const half=p.w*.5+18,top=C.safeArea.top*C.height-55,bottom=C.safeArea.bottom*C.height+55;
  if(y>top-120&&y<bottom+120){const left=C.safeArea.left*C.width-half,right=C.safeArea.right*C.width+half;if(x>left&&x<right){const target=x<C.width*.5?left-14:right+14,feather=ease((y-top+120)/120)*(1-ease((y-bottom)/120));x+=(target-x)*heroMix*feather}}
  const im=images[p.sprite],h=p.w*4/3;ctx.save();ctx.globalAlpha=alpha*p.opacity;ctx.translate(x,y);ctx.rotate(p.angle+Math.sin(seconds*.3+p.phase)*.025);ctx.drawImage(im,-p.w/2,-h/2,p.w,h);ctx.restore();
 }
 const warm=ease((t-100)/1750);on.style.opacity=warm;off.style.opacity=1-warm;halo.style.opacity=warm*.85;
 const flight=ease((t-T.release)/T.flightDuration);launch.style.transform=`translateX(-50%) translate(${flight*35}px,${-flight*root.clientHeight*.95}px) scale(${1-flight*.55}) rotate(${flight*7}deg)`;launch.style.opacity=1-ease((flight-.78)/.22);
 if(t>=T.reveal&&t<T.hero)state('revealing');
 if(t>=T.hero&&!heroShown){heroShown=true;state('hero');hero.hidden=false;requestAnimationFrame(()=>hero.classList.add('is-visible'));status.textContent='Đã mở thiệp cưới.';document.querySelector('#replay').hidden=false}
 if(t>=T.complete)intro.hidden=true;
}
function start(){if(!ready||started!==null)return;button.disabled=true;state('igniting');status.textContent='Đang thắp đèn và mở thiệp.';started=performance.now();root.dispatchEvent(new CustomEvent('lantern:start'));}
function reset(){started=null;heroShown=false;state('idle');hero.hidden=true;hero.classList.remove('is-visible');intro.hidden=false;on.style.opacity=0;off.style.opacity=1;halo.style.opacity=0;launch.style.transform='translateX(-50%)';launch.style.opacity=1;button.disabled=!ready;document.querySelector('#replay').hidden=true;status.textContent='';button.focus();}
button.addEventListener('click',start);document.querySelector('#replay').addEventListener('click',reset);document.querySelector('#show-safe').addEventListener('change',e=>root.classList.toggle('show-safe',e.target.checked));
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);window.__hiddenAt=performance.now()}else{if(started!==null&&window.__hiddenAt)started+=performance.now()-window.__hiddenAt;frame=requestAnimationFrame(animate)}});
for(const name of C.names){const row=document.createElement('div');row.textContent=name;document.querySelector('#couple-names').append(row)}
Promise.all(Object.entries(C.assets).map(([key,src])=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{images[key]=im;resolve()};im.onerror=()=>reject(Error(src));im.src=src}))).then(()=>{ready=true;particles=makeParticles();resize();button.disabled=false;button.textContent='Thắp sáng bầu trời';frame=requestAnimationFrame(animate);window.ChiangMaiMotion={play:start,replay:reset,config:C,get state(){return root.dataset.state},get particleCount(){return particles.length}}}).catch(()=>{button.textContent='Không tải được ảnh. Mở lại thư mục đầy đủ.';status.textContent='Thiếu tệp hình ảnh, vui lòng kiểm tra thư mục assets.'});
})();
