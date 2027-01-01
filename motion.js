'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const body=document.body;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const motion={
  paused:reduced.matches, active:'', resting:'', drag:false, x:0,y:0, aimX:0,aimY:0,
  waveX:.5,waveY:.4,wx:.5,wy:.4,power:0,intent:0,dirty:true,t:0,
  visible:new Set(),positions:[],showing:'desk'
};
const scene=$('#scene'),computer=$('.machine'),objs=$$('.item'),crt=$('#crt'),monitor=crt.getContext('2d');
const wave=$('#wave'),ribbon=wave.getContext('2d'),portrait=$('#portrait');
const projectsOnDesk=['relief','task','fleet'];
const observer=new IntersectionObserver(entries=>{
  for(const e of entries){if(e.isIntersecting)motion.visible.add(e.target.id);else motion.visible.delete(e.target.id)}
  motion.dirty=true;
});
observer.observe(scene); observer.observe(wave);
function setActive(which){
  if(motion.active===which)return;
  motion.active=which;
  objs.forEach(el=>el.classList.toggle('active',el.dataset.open===which));
  motion.dirty=true;
}
function position(e,el){
  const r=el.getBoundingClientRect();
  return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)];
}
function resetScene(){
  motion.aimX=motion.aimY=0; motion.drag=false;
  setActive(motion.resting);
}
function moveDesk(e){
  const [x,y]=position(e,scene);
  motion.aimX=(x-.5)*2;motion.aimY=(y-.5)*2;
  if(motion.drag){
    const index=x<(innerWidth<=560?.33:.205)?0:x<(innerWidth<=560?.665:.70)?1:2;
    setActive(projectsOnDesk[index]);
  }else if(e.pointerType!=='touch'){
    const item=e.target.closest('.item');
    setActive(item?.dataset.open||motion.resting);
  }
}
let startX=0,startY=0,pressed=false,cancelClickUntil=0;
scene.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  startX=e.clientX;startY=e.clientY;pressed=true;
  const target=e.target.closest('.item');
  if(target)setActive(target.dataset.open);
});
scene.addEventListener('pointermove',e=>{
  if(pressed && Math.abs(startX-e.clientX)>9 && Math.abs(startX-e.clientX)>Math.abs(startY-e.clientY)){
    if(!motion.drag){motion.drag=true;scene.setPointerCapture(e.pointerId)}
  }
  moveDesk(e);
});
function releaseDesk(){
  pressed=false;
  if(motion.drag){motion.resting=motion.active;cancelClickUntil=performance.now()+320;}
  resetScene();
}
scene.addEventListener('pointerup',releaseDesk);
scene.addEventListener('pointercancel',releaseDesk);
scene.addEventListener('pointerleave',()=>{if(!pressed)resetScene()});
scene.addEventListener('click',e=>{
  if(performance.now()<cancelClickUntil){e.preventDefault();e.stopImmediatePropagation()}
},true);
for(const item of objs){
  item.addEventListener('focus',()=>setActive(item.dataset.open));
  item.addEventListener('blur',()=>{if(!motion.drag)setActive(motion.resting)});
}
$('.monitor').addEventListener('click',()=>{
  const cycle=['','task','fleet','relief'];
  motion.resting=cycle[(cycle.indexOf(motion.resting)+1)%cycle.length];
  setActive(motion.resting);
});
function neon(ctx,colour,blur=14){
  ctx.fillStyle=ctx.strokeStyle=ctx.shadowColor=colour;ctx.shadowBlur=blur;
}
function drawCRT(time){
  const c=monitor,mode=motion.active;
  c.clearRect(0,0,500,320); c.save();
  c.lineCap='round';c.lineJoin='round';c.textAlign='center';
  const glow=mode==='fleet'?'#6ef7db':mode==='relief'?'#ffa580':'#d486ff';
  const g=c.createRadialGradient(250,152,0,250,150,210);g.addColorStop(0,glow+'28');g.addColorStop(1,glow+'00');c.fillStyle=g;c.fillRect(0,0,500,320);
  if(!mode ||mode==='task'){
    const t=time*(mode?1.7:1);
    const count=29;
    for(let i=0;i<count;i++){
      const u=i/(count-1),x=52+396*u;
      const env=Math.pow(Math.sin(Math.PI*u),1.35),h=4+env*(12+80*(.55+.45*Math.sin(12*u-t*3.2))*Math.pow(Math.cos(13*u+t*1.7),2)+18*Math.sin(i*1.2-t*3)**2);
      const middle=mode?136:160;
      neon(c,i%4===1?'#e7a4ff':'#b864ff',18);
      c.lineWidth=8.4;c.beginPath();c.moveTo(x,middle-h);c.lineTo(x,middle+h);c.stroke();
      c.lineWidth=3.2;c.strokeStyle='#faeaff';c.stroke();
    }
  }else if(mode==='fleet'){
    c.lineWidth=8;
    for(let j=0;j<3;j++)for(let i=0;i<8;i++){
      const lit=8*j+i<Math.floor((time*6)%28);
      neon(c,lit?'#56ffd4':'#685281',lit?16:0);
      c.beginPath();c.roundRect(77+i*45,56+j*52,28,33,7);c.fill();
    }
    c.lineWidth=5;neon(c,'#6cf2d0',8);c.beginPath();c.moveTo(77,220);c.lineTo(77+343*Math.min((time*6)%28/24,1),220);c.stroke();
  }else{
    c.lineWidth=7;neon(c,'#ff996f');
    c.beginPath();
    for(let i=29;i<472;i++){
      const u=((i-time*115)%215+215)%215;
      const y=140-22*Math.exp(-((u-42)**2)/80)+27*Math.exp(-((u-81)**2)/30)-87*Math.exp(-((u-95)**2)/68)+68*Math.exp(-((u-112)**2)/72)-17*Math.exp(-((u-151)**2)/228);
      c.lineTo(i,y);
    }
    c.stroke();
  }
  if(mode){neon(c,glow,10);c.font='bold 43px DM, sans-serif';c.fillStyle='#fff5ff';c.fillText({fleet:'IoT systems',task:'AI & voice',relief:'Full stack'}[mode],250,278)}
  c.restore();
}
function updateWave(e){
  [motion.waveX,motion.waveY]=position(e,wave);
  motion.intent=1;motion.dirty=true;
}
wave.addEventListener('pointermove',updateWave);
wave.addEventListener('pointerdown',updateWave);
for(const event of ['pointerleave','pointercancel','pointerup'])wave.addEventListener(event,e=>{
  if(event==='pointerup' && e.pointerType==='mouse')return;
  motion.intent=0;
});
function sizeWave(){
  const r=wave.getBoundingClientRect();
  if(!r.width)return;
  let dpr=Math.min(devicePixelRatio||1,2);
  wave.width=Math.round(r.width*dpr);wave.height=Math.round(r.height*dpr);motion.dirty=true;
}
new ResizeObserver(sizeWave).observe(wave);
function drawWave(t){
  const c=ribbon,w=wave.width,h=wave.height;
  if(!w||!h)return;
  c.clearRect(0,0,w,h);
  const step=innerWidth<600?4.2:4.8,n=Math.ceil(Math.min(218,w/(step*Math.min(devicePixelRatio||1,2)))),rows=innerWidth<600?29:39;
  const reach=motion.power,px=motion.wx,py=motion.wy;
  for(let j=0;j<rows;j++){
    let v=j/(rows-1),f=v*Math.PI;
    const col=v<.38?'#67fcdc':v<.58?'#abfaff':v<.82?'#49c2ff':'#9186ff';
    c.beginPath();
    for(let i=-2;i<=n+2;i++){
      const u=i/n;
      const a=2*Math.PI*u;
      const sine=Math.sin(a*1.81+f*1.3+t*.74);
      const drift=Math.sin(a*.87-f*.87-t*.98);
      const d=(u-px),lens=Math.exp(-d*d*36)*reach;
      const y=h*(.47+.23*sine*(.9-.23*v)+.095*drift+.115*(v-.5)+lens*((py-.5)*.78+Math.sin(d*27+t*3+v*2.2)*.098));
      const x=w*(u+.022*Math.cos(f+a+t*.6)*Math.sin(a*.5)+lens*d*.21);
      const r=clamp((h/341)*(.97+.97*(1-v)+.23*Math.sin(a-f+t)+.72*lens),.72,4);
      c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2);
    }
    c.fillStyle=col;
    c.globalAlpha=.29+.57*(1-v)+.12*Math.cos(v*10);
    c.fill();
  }
  c.globalAlpha=1;
}
function revealPortrait(e){
  if(motion.paused)return;
  const [x,y]=position(e,portrait);
  const st=portrait.style;
  st.setProperty('--lens-x',100*x+'%');st.setProperty('--lens-y',100*y+'%');
  st.setProperty('--radius','25%');
  st.setProperty('--sunx',((.5-x)*39)+'px');st.setProperty('--suny',((.5-y)*27)+'px');
  st.setProperty('--cutx',((x-.5)*20)+'px');
}
portrait.addEventListener('pointermove',revealPortrait);
portrait.addEventListener('pointerdown',revealPortrait);
const clearLens=()=>['--radius','--sunx','--suny','--cutx'].forEach(k=>portrait.style.removeProperty(k));
portrait.addEventListener('pointerleave',clearLens);
portrait.addEventListener('pointercancel',clearLens);
portrait.addEventListener('click',()=>{
  let full=portrait.classList.toggle('colourful');
  portrait.setAttribute('aria-pressed',full);
  portrait.setAttribute('aria-label',full?'Switch to black and white':'Reveal portrait in colour');
  clearLens();
});
$$('.kinetic').forEach(word=>{
  word.setAttribute('aria-label',word.textContent);
  const old=word.innerText||word.textContent, dot=!!word.querySelector('.dot');
  word.textContent='';
  Array.from(old).forEach((ch,i)=>{
    const span=document.createElement('span');
    span.setAttribute('aria-hidden','true');
    span.textContent=ch;span.className='letter'+(dot&&ch==='.'?' dot':'');
    const pop=()=>{
      if(motion.paused)return;
      span.getAnimations().filter(anim=>anim.id==='bounce').forEach(anim=>anim.cancel());
      span.animate([{transform:'none'},{transform:'translateY(-.115em) rotate('+(i%2?6:-6)+'deg)',offset:.33},{transform:'translateY(.026em) rotate(-1deg)',offset:.69},{transform:'none'}],{duration:490,easing:'ease-out',id:'bounce'});
    };
    span.addEventListener('pointerenter',pop);
    word.appendChild(span);
  });
});
document.addEventListener('pointermove',e=>{
  if(motion.paused||motion.showing!=='midnight')return;
  body.style.setProperty('--mx',e.clientX+'px');body.style.setProperty('--my',e.clientY+'px');
},{passive:true});
const pause=$('#motion');
function pauseMotion(freeze){
  motion.paused=freeze;
  body.classList.toggle('paused',freeze);
  if(freeze)document.getAnimations().filter(a=>a.id==='bounce').forEach(a=>a.cancel());
  const label=freeze?'Resume motion':'Pause motion';
  pause.setAttribute('aria-label',label);pause.title=label;
  pause.firstElementChild.firstElementChild.setAttribute('href',freeze?'#play':'#pause');
  motion.dirty=true;
}
pause.addEventListener('click',()=>pauseMotion(!motion.paused));
reduced.addEventListener('change',e=>pauseMotion(e.matches));
pauseMotion(motion.paused);
let previous=0,lastWave=0;
function frame(ms){
  requestAnimationFrame(frame);
  if(document.hidden || $('#sheet').open || (motion.paused&&!motion.dirty))return;
  const dt=Math.min(.04,(ms-previous)*.001);previous=ms;
  if(!motion.paused)motion.t+=dt;
  const ease=1-Math.exp(-dt*9);
  if(motion.showing==='desk'&&motion.visible.has('scene')){
    motion.x+=(motion.aimX-motion.x)*ease;motion.y+=(motion.aimY-motion.y)*ease;
    if(!motion.paused){
      const k=clamp(innerWidth/1150,.45,1.04);
      [computer,...objs].forEach((el,i)=>{
        const dx=motion.x*k*[-5,8,13,11][i],dy=motion.y*k*[-2,4,6,3][i];
        el.style.transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0)';
      });
    }
    drawCRT(motion.t);
  }
  if(motion.showing==='midnight'&&motion.visible.has('wave')&&(ms-lastWave>27 ||motion.dirty)){
    motion.wx+=(motion.waveX-motion.wx)*.24;motion.wy+=(motion.waveY-motion.wy)*.24;motion.power+=(motion.intent-motion.power)*.23;
    drawWave(motion.t);lastWave=ms;
  }
  motion.dirty=false;
}
requestAnimationFrame(frame);
