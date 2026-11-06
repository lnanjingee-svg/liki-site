/** Pointer-seeded paper reveal. All rendering stays local; no image or video overlays. */
export class BurnIntro {
 constructor({onComplete}){
  this.root=document.querySelector('#intro');this.canvas=document.querySelector('#burn-canvas');this.button=document.querySelector('#welcome-trigger');this.ctx=this.canvas.getContext('2d');this.onComplete=onComplete;
  this.active=true;this.started=0;this.frame=0;this.lastPaint=0;this.seeds=[];this.particles=[];this.finished=false;this.abort=new AbortController();this.signal=this.abort.signal;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.root.hidden=false;this.root.classList.remove('is-finishing','ready');this.root.dataset.phase='waiting';
  if(!this.ctx){this.button.addEventListener('click',()=>this.finish(true),{signal:this.signal});this.button.addEventListener('keydown',event=>{if(['Enter','Escape',' '].includes(event.key))this.finish(true);},{signal:this.signal});return;}
  this.resize();this.root.classList.add('ready');
  this.pointer=event=>{if(!this.active||this.finished)return;if(event.pointerType==='touch'&&event.type==='pointermove'&&!event.buttons)return;this.ignite(event.clientX,event.clientY);};
  this.root.addEventListener('pointermove',this.pointer,{signal:this.signal});this.root.addEventListener('pointerdown',this.pointer,{signal:this.signal});
  this.button.addEventListener('click',()=>{if(!this.started)this.ignite(this.w*.5,this.h*.5);},{signal:this.signal});
  window.addEventListener('keydown',event=>{if(!this.active)return;if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();this.finish(true);}else if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopImmediatePropagation();this.ignite(this.w*.5,this.h*.5);}else if(event.key==='Tab'){event.preventDefault();this.button.focus({preventScroll:true});}},{capture:true,signal:this.signal});
  window.addEventListener('resize',()=>{this.resize();if(this.started&&!document.hidden)this.schedule();},{signal:this.signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){this.hiddenAt=performance.now();cancelAnimationFrame(this.frame);this.frame=0;}else if(this.hiddenAt){if(this.started)this.started+=performance.now()-this.hiddenAt;this.hiddenAt=0;if(this.started)this.schedule();}},{signal:this.signal});
  window.addEventListener('pagehide',()=>this.dispose(),{signal:this.signal});
  this.button.focus({preventScroll:true});
 }
 resize(){
  this.w=innerWidth;this.h=innerHeight;this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(this.w*this.dpr);this.canvas.height=Math.round(this.h*this.dpr);this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);
  this.paper=document.createElement('canvas');this.paper.width=this.canvas.width;this.paper.height=this.canvas.height;const p=this.paper.getContext('2d');p.scale(this.dpr,this.dpr);p.fillStyle='#f5f3eb';p.fillRect(0,0,this.w,this.h);
  let randomSeed=8521;const random=()=>{randomSeed=(randomSeed*1664525+1013904223)>>>0;return randomSeed/4294967296;};
  const grainCount=Math.min(23000,Math.round(this.w*this.h/36));for(let i=0;i<grainCount;i++){p.fillStyle=`rgba(109,96,73,${.025+random()*.045})`;const x=random()*this.w,y=random()*this.h;p.fillRect(x,y,.4+random()*.7,.5+random()*1.4);}
  p.fillStyle='#292b25';const fontSize=Math.max(60,Math.min(110,this.w*.08));const quoteSize=Math.max(13,Math.min(18,this.w*.032));const welcomeY=this.h/2-fontSize*.16-quoteSize*.9;
  p.font=`400 ${fontSize}px "Songti SC",SimSun,serif`;p.textAlign='center';p.textBaseline='middle';p.fillText('欢',this.w/2-fontSize*.65,welcomeY);p.fillText('迎',this.w/2+fontSize*.65,welcomeY);
  const quoteY=welcomeY+fontSize*.8+quoteSize*.6;p.fillStyle='#74796d';p.font=`400 ${quoteSize}px Georgia,"Times New Roman",serif`;p.fillText('Ultimately, it comes down to taste.',this.w/2,quoteY);p.fillStyle='#8a8d81';p.font=`400 ${Math.max(10,quoteSize*.7)}px Georgia,"Times New Roman",serif`;p.fillText('—— Steve Jobs',this.w/2,quoteY+quoteSize*1.65);
  this.gw=400;this.gh=Math.min(650,Math.max(72,Math.round(this.gw*this.h/this.w)));const size=this.gw*this.gh;this.arrivals=new Float32Array(size).fill(Infinity);this.noise=new Float32Array(size);
  for(let y=0;y<this.gh;y++)for(let x=0;x<this.gw;x++){const nx=x/this.gw,ny=y/this.gh;this.noise[y*this.gw+x]=.23*Math.sin(nx*36+ny*15)+.15*Math.sin(nx*89-ny*72)+.08*Math.sin(nx*219+ny*173);}
  this.mask=document.createElement('canvas');this.mask.width=this.gw;this.mask.height=this.gh;this.maskCtx=this.mask.getContext('2d');this.maskData=this.maskCtx.createImageData(this.gw,this.gh);
  this.edge=document.createElement('canvas');this.edge.width=this.gw;this.edge.height=this.gh;this.edgeCtx=this.edge.getContext('2d');this.edgeData=this.edgeCtx.createImageData(this.gw,this.gh);
  for(const seed of this.seeds)this.spreadSeed(seed);this.ctx.clearRect(0,0,this.w,this.h);this.ctx.drawImage(this.paper,0,0,this.w,this.h);
 }
 ignite(x,y){
  if(this.reduced){this.finish(false);return;}
  const now=performance.now();if(!this.started){this.started=now;this.root.dataset.phase='burning';}
  const t=(now-this.started)/1000;const previous=this.seeds.at(-1);if(previous&&(t-previous.time<.14||Math.hypot(x-this.w*previous.x,y-this.h*previous.y)<14))return;
  if(this.seeds.length<40){const seed={x:Math.max(0,Math.min(1,x/this.w)),y:Math.max(0,Math.min(1,y/this.h)),time:t};this.seeds.push(seed);this.spreadSeed(seed);}
  this.schedule();
 }
 spreadSeed(seed){
  const farthestCorner=Math.max(Math.hypot(seed.x*this.w,seed.y*this.h),Math.hypot((1-seed.x)*this.w,seed.y*this.h),Math.hypot(seed.x*this.w,(1-seed.y)*this.h),Math.hypot((1-seed.x)*this.w,(1-seed.y)*this.h));for(let y=0;y<this.gh;y++)for(let x=0;x<this.gw;x++){const i=y*this.gw+x;const distance=Math.hypot((x/this.gw-seed.x)*this.w,(y/this.gh-seed.y)*this.h)/farthestCorner;const arrival=seed.time+Math.max(0,distance*6.65+this.noise[i]*Math.min(1,distance*12));if(arrival<this.arrivals[i])this.arrivals[i]=arrival;}
 }
 schedule(){if(this.frame||!this.active||this.finished||document.hidden)return;this.frame=requestAnimationFrame(now=>this.draw(now));}
 draw(now){
  this.frame=0;if(!this.active||this.finished)return;if(now-this.lastPaint<24){this.schedule();return;}this.lastPaint=now;const seconds=(now-this.started)/1000;if(seconds>=7.6){this.finish(false);return;}
  const time=seconds+Math.pow(Math.max(0,seconds-5.2),2)*.72;const mask=this.maskData.data,edge=this.edgeData.data;let consumed=0;const emission=[];
  for(let i=0;i<this.arrivals.length;i++){
   const age=time-this.arrivals[i],j=i*4;const alpha=Math.max(0,Math.min(1,(age+.018)/.052));mask[j]=mask[j+1]=mask[j+2]=0;mask[j+3]=alpha*255;edge[j+3]=0;
   if(age>.04)consumed++;
   if(age>-.10&&age<.045){
    const ember=age>-.035;const flicker=.78+.22*Math.sin(i*1.77+seconds*17);const strength=ember?Math.max(0,1-Math.abs(age+.004)/.045):Math.min(1,(age+.10)/.065);
    edge[j]=ember?255:49;edge[j+1]=ember?Math.round((79+Math.max(0,1-Math.abs(age)/.02)*114)*flicker):32;edge[j+2]=ember?Math.round(10+30*flicker):18;edge[j+3]=Math.min(255,strength*255);
    if(ember&&age>-.015&&age<.015&&i%113===0)emission.push({x:(i%this.gw)/this.gw*this.w,y:Math.floor(i/this.gw)/this.gh*this.h});
   }
  }
  this.root.dataset.coverage=String(Math.round(consumed/this.arrivals.length*100));
  this.maskCtx.putImageData(this.maskData,0,0);this.edgeCtx.putImageData(this.edgeData,0,0);const c=this.ctx;c.clearRect(0,0,this.w,this.h);c.drawImage(this.paper,0,0,this.w,this.h);c.globalCompositeOperation='destination-out';c.filter='blur(.9px)';c.drawImage(this.mask,0,0,this.w,this.h);c.globalCompositeOperation='source-over';c.filter='blur(.55px)';c.drawImage(this.edge,0,0,this.w,this.h);c.filter='none';
  c.save();c.globalCompositeOperation='screen';c.filter='blur(4px)';c.globalAlpha=.75;c.drawImage(this.edge,0,0,this.w,this.h);c.restore();
  if(this.particles.length<110&&emission.length){for(let i=0;i<Math.min(3,emission.length);i++){const source=emission[Math.floor(Math.random()*emission.length)];this.particles.push({x:source.x,y:source.y,vx:(Math.random()-.5)*1.3,vy:-.4-Math.random()*1.4,life:1,size:.5+Math.random()*1.6,ash:Math.random()>.6});}}
  for(const particle of this.particles){particle.x+=particle.vx;particle.y+=particle.vy;particle.life-=.019;c.globalAlpha=Math.max(0,particle.life)*.8;c.fillStyle=particle.ash?'#70665b':'#ffb743';c.beginPath();c.arc(particle.x,particle.y,particle.size,0,Math.PI*2);c.fill();}c.globalAlpha=1;this.particles=this.particles.filter(p=>p.life>0);
  if(consumed/this.arrivals.length>.998){this.finish(false);return;}this.schedule();
 }
 finish(immediate=false){
  if(this.finished||!this.active)return;this.finished=true;cancelAnimationFrame(this.frame);this.frame=0;this.root.dataset.phase='complete';this.root.dataset.elapsed=this.started?((performance.now()-this.started)/1000).toFixed(2):'0';this.root.classList.add('is-finishing');
  const complete=()=>{if(!this.active)return;this.root.hidden=true;this.active=false;this.abort.abort();this.onComplete();};
  if(immediate)complete();else this.timer=setTimeout(complete,this.reduced?180:350);
 }
 dispose(){this.active=false;cancelAnimationFrame(this.frame);clearTimeout(this.timer);this.abort?.abort();this.particles=[];}
}
