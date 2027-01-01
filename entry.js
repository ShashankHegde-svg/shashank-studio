// The main portfolio stays usable without this enhancement, including on deep links.
(() => {
  const cover=document.querySelector('#cover');
  if (!cover || !cover.showModal) return;
  const find=selector=>cover.querySelector(selector);
  const pauseControl=find('.cover-pause');
  const pagePause=document.getElementById('motion');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const replay=document.querySelector('[data-replay]');
  const studio=cover.classList.contains('studio-entry');
  let paused=false,leaving=false,started=0,lastFrame=0,raf=0,dx=0,dy=0;
  let draw=()=>{},entered=()=>{},dismissed=()=>{};

  function tick(now){
    if(!cover.open || leaving || paused)return;
    if(now-lastFrame>25){
      draw(Math.min(.06,(now-lastFrame)/1000),now);
      lastFrame=now;
    }
    raf=requestAnimationFrame(tick);
  }
  function syncPause(){
    paused=pagePause.getAttribute('aria-label')==='Resume motion';
    pauseControl.title=paused?'Resume motion':'Pause motion';
    pauseControl.setAttribute('aria-label',pauseControl.title);
    pauseControl.querySelector('use').setAttribute('href',paused?'#play':'#pause');
    cancelAnimationFrame(raf);
    if(!cover.open)return;
    draw(0,performance.now());
    if(!paused)raf=requestAnimationFrame(tick);
  }
  pauseControl.addEventListener('click',()=>{pagePause.click();syncPause()});
  reduce.addEventListener('change',syncPause);
  function open(){
    if(cover.open)return;
    leaving=false;
    dx=dy=0;
    started=lastFrame=performance.now();
    cover.setAttribute('data-initial-focus','');
    cover.showModal();
    cover.scrollTop=0;
    entered();
    syncPause();
  }
  async function enter(view='',immediate=false){
    if(leaving||!cover.open)return;
    leaving=true;
    cancelAnimationFrame(raf);
    dismissed();
    const focusTo=studio?document.querySelector('[data-theme="'+(view||'editorial')+'"]'):document.querySelector('.logo');
    if(view && studio){
      if(location.hash!=='#'+view)history.pushState(null,'','#'+view);
      changeMode(view);
    }
    if(!immediate&&!paused&&cover.animate){
      const timing={duration:520,easing:'cubic-bezier(.73,0,.22,1)',fill:'forwards'};
      if(!studio){
        find('.cover-page').animate([
          {transform:'perspective(1600px) rotateY(0)'},
          {transform:'perspective(1600px) rotateY(-101deg)'}
        ],{...timing,duration:490,fill:'none'});
      }
      const frames=studio?[{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}]:
        [{opacity:1},{opacity:1,offset:.35},{opacity:0,transform:'translateY(-2%) scale(.985)'}];
      const transition=cover.animate(frames,timing);
      // Some browsers suspend animations as soon as a tab loses focus.
      try{await Promise.race([transition.finished,new Promise(resolve=>setTimeout(resolve,650))])}catch{}
      transition.cancel();
    }
    cover.close();
    if(!view || !studio)window.scrollTo({top:0,behavior:'instant'});
    focusTo?.focus({preventScroll:true});
  }
  function move(e){
    if(paused||leaving)return;
    dx=e.clientX/innerWidth*2-1;dy=e.clientY/innerHeight*2-1;
  }
  cover.addEventListener('pointermove',move,{passive:true});
  cover.addEventListener('pointerdown',move,{passive:true});
  cover.addEventListener('pointerleave',()=>{dx=dy=0});
  cover.querySelectorAll('[data-enter]').forEach(b=>b.addEventListener('click',()=>enter(b.dataset.enter,b.classList.contains('cover-skip'))));
  cover.addEventListener('cancel',e=>{e.preventDefault();enter('',true)});
  const bottom=()=>cover.scrollTop+cover.clientHeight>=cover.scrollHeight-2;
  cover.addEventListener('keydown',e=>{
    cover.removeAttribute('data-initial-focus');
    if(bottom()&&['ArrowDown','PageDown'].includes(e.key)){e.preventDefault();enter()}
  });
  cover.addEventListener('wheel',e=>{
    if(!e.ctrlKey&&e.deltaY>3&&bottom())enter();
  },{passive:true});
  let startY=0;
  cover.addEventListener('touchstart',e=>{startY=bottom()?e.touches[0].clientY:0},{passive:true});
  cover.addEventListener('touchend',e=>{
    if(e.changedTouches.length===1&&startY-e.changedTouches[0].clientY>48)enter();
  },{passive:true});
  addEventListener('hashchange',()=>enter('',true));
  if(studio){
    const art=find('#sculpture'),shape=makeSculpture(art);
    let look=0,timer;
    const localTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
    const updateTime=()=>{find('time').textContent=localTime.format(new Date())};
    function preview(name){
      cover.dataset.look=name;
      look=['editorial','midnight','desk'].indexOf(name);
      if(cover.open&&paused)draw(0,performance.now());
    }
    cover.querySelectorAll('.cover-index button').forEach(button=>{
      for(const event of ['focus','pointerenter'])button.addEventListener(event,()=>preview(button.dataset.enter));
      for(const event of ['blur','pointerleave'])button.addEventListener(event,()=>preview('editorial'));
    });
    art.addEventListener('click',()=>{if(!paused)shape.spin()});
    draw=(dt,now)=>{
      const progress=paused?1:1-Math.pow(1-Math.min(1,(now-started)/1250),3);
      shape.draw(dt,dx,dy,look,progress);
    };
    entered=()=>{preview('editorial');updateTime();timer=setInterval(updateTime,1000)};
    dismissed=()=>clearInterval(timer);
    new ResizeObserver(()=>{if(cover.open&&paused)draw(0,performance.now())}).observe(art);
  } else {
    const sticker=find('.book-friend'),toys=find('.page-toys');
    sticker.addEventListener('click',()=>{
      if(paused)return;
      find('.cover-eye').animate([{scale:'1 1'},{scale:'1 .06',offset:.28},{scale:'1 .06',offset:.7},{scale:'1 1'}],{duration:440});
      sticker.animate([{rotate:'9deg'},{rotate:'-14deg',scale:1.12},{rotate:'9deg'}],{duration:570});
    });
    let px,py;
    draw=()=>{
      const x=paused?0:dx,y=paused?0:dy;
      if(px===x&&py===y)return;
      px=x;py=y;
      const r=sticker.getBoundingClientRect();
      const u=(x+1)*innerWidth/2-r.x-r.width/2,v=(y+1)*innerHeight/2-r.y-r.height*.42;
      const dist=Math.max(70,Math.hypot(u,v));
      sticker.style.setProperty('--see-x',paused?'0px':u/dist*8+'px');
      sticker.style.setProperty('--see-y',paused?'0px':v/dist*9+'px');
      toys.style.setProperty('--drift-x',x*9+'px');
      toys.style.setProperty('--drift-y',y*8+'px');
    };
  }
  replay.hidden=false;
  replay.addEventListener('click',()=>{
    history.replaceState(null,'',location.pathname+location.search);
    if(studio)changeMode('editorial');
    window.scrollTo({top:0,behavior:'instant'});
    open();
  });
  if(!location.hash && window.scrollY===0)open();
})();
