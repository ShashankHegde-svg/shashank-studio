'use strict';
const work=Portfolio.projects;
const previewArt=Portfolio.art;
const layoutPrefs={editorial:'grid',midnight:'list',desk:'list'};
const collection=$('#collection'),sheet=$('#sheet'),panel=$('#sheet-body');
const socials=Portfolio.socials;
$$('.social').forEach(el=>el.innerHTML=el.closest('.bio')?socials.split('</a>').slice(0,2).join('</a>')+'</a>':socials);
function mark(id){return '<svg aria-hidden="true"><use href="#'+id+'"/></svg>'}
function drawCollection(){
 const mode=body.dataset.mode,layout=layoutPrefs[mode];
 collection.dataset.layout=layout;
 $$('.switch-view button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===layout));
 collection.innerHTML=work.filter(w=>mode!=='midnight'||w.id!=='task').map(w=>
 '<button class="project" data-open="'+w.id+'" aria-label="Explore '+w.name+'">'+previewArt(w)+'<span class="words"><span class="title">'+w.name+'</span><span class="summary">'+w.description+'</span></span><span class="plus">'+mark('plus')+'</span></button>').join('');
 for(const b of $$('.project')){
   b.addEventListener('pointermove',e=>{
    if(motion.paused||e.pointerType==='touch')return;
    const [u,v]=position(e,b);
    b.style.setProperty('--x',100*u+'%');b.style.setProperty('--y',100*v+'%');
    b.style.setProperty('--dx',(u-.5)*19+'px');b.style.setProperty('--dy',(v-.5)*16+'px');
   });
   b.addEventListener('pointerleave',()=>b.removeAttribute('style'));
 }
}
function changeMode(mode,scroll=true){
 if(!Object.hasOwn(layoutPrefs,mode))mode='editorial';
 motion.showing=mode;
 body.dataset.mode=mode;
 $$('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===mode));
 $$('[data-display]').forEach(section=>section.hidden=section.dataset.display!==mode);
 $('meta[name="theme-color"]').content=getComputedStyle(body).getPropertyValue('--paper').trim();
 $('#heading').textContent=mode==='editorial'?'Selected work':'Projects';
 if(scroll)window.scrollTo({top:0,behavior:'instant'});
 resetScene();clearLens();
 drawCollection();
 motion.dirty=true;
 if(mode==='midnight')sizeWave();
 const target=mode==='midnight'?$('.project-zone'):$('[data-display='+mode+']');
 $$('.reveal').forEach(x=>x.classList.remove('reveal'));
 void target.offsetWidth;
 target.classList.add('reveal');
}
$$('[data-theme],[data-go]').forEach(button=>button.addEventListener('click',()=>{
 const next=button.dataset.theme||button.dataset.go; const hash='#'+next;
 if(location.hash===hash)changeMode(next);
 else location.hash=hash;
}));
window.addEventListener('hashchange',()=>{if(sheet.open)sheet.close();changeMode(location.hash.slice(1))});
$$('[data-layout]').forEach(b=>b.addEventListener('click',()=>{
 layoutPrefs[body.dataset.mode]=b.dataset.layout;drawCollection();
 if(!motion.paused)collection.animate([{opacity:.42,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
}));
const handleScroll=()=>body.classList.toggle('scrolled',window.scrollY>5);
window.addEventListener('scroll',handleScroll,{passive:true});
handleScroll();
const scenarios={
  career:{heading:'Sample match',options:['React developer','Python developer'],replies:[['React, HTML and CSS match','Next step · Practise TypeScript by adding typed props to a React component.'],['Python and SQL match','Next step · Use FastAPI to turn a small Python script into an API.']]},
  feedback:{heading:'Sample roadmap',options:['Requested','Planned','Released'],replies:[['Dark mode','Customers add votes and discuss the idea.'],['In the next release','The team moves the request to the roadmap.'],['Now available','Everyone who followed the request receives a release update.']]},
  hmac:{heading:'Illustrative verification',options:['Original','Change a word'],replies:[['“Meet at noon”','The original message matches its authentication tag.'],['“Meet at sundown”','The text has changed. Verification with the original tag fails.']]},
  meme:{heading:'A sample upload',options:['Upload','Mint','Transfer'],replies:[['Save to IPFS','The image gets a content identifier.'],['Create the token','The smart contract assigns it to your wallet.'],['Send to a friend','The ownership record changes while the image stays in place.']]},
 task:{
  heading:'Try a sample request',options:['Schedule a meeting','Draft an email'],
  replies:[['“Plan a design review for Friday at 3.”','Friday · 3 pm · Design review. The event waits for your approval before it’s added.'],['“Email my team about the demo.”','Draft for review · Hi everyone, let’s meet to walk through our new demo.']]
 },
 relief:{
  heading:'Follow a sample request',options:['Request','Volunteer','Delivery'],
  replies:[['Drinking water needed','A shelter requests 20 bottles of drinking water.'],['A volunteer picks up the request','The volunteer confirms the quantity and coordinates delivery with the shelter.'],['Supplies delivered','The shelter confirms receipt of all 20 bottles. The request is now closed.']]
 }
};
function addSample(id){
 if(scenarios[id]){
  const s=scenarios[id];
  panel.insertAdjacentHTML('beforeend','<div class="sample"><h3>'+s.heading+'</h3><div class="choices">'+s.options.map((x,i)=>'<button data-pick="'+i+'">'+x+'</button>').join('')+'</div><div class="output" aria-live="polite"></div></div>');
  function pick(i){
   $$('.choices button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
   const output=$('.output');output.innerHTML='<strong>'+s.replies[i][0]+'</strong>'+s.replies[i][1];
   if(!motion.paused)output.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
  }
  $$('.choices button').forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
  pick(0);
 }else if(id==='fleet'){
  panel.insertAdjacentHTML('beforeend','<div class="sample"><h3>Sample rollout</h3><label for="failures">Failures in a batch of 10<b id="failure-val"></b></label><input type="range" min="0" max="10" value="1" step="1" id="failures"><div class="fleet" aria-hidden="true">'+('<i></i>'.repeat(10))+'</div><div class="output" aria-live="polite"></div></div>');
  function simulate(){
   const n=+$('#failures').value;
   $('#failure-val').textContent=n+' / 10';
   $$('.fleet i').forEach((el,i)=>el.className=i<10-n?'ok':'miss');
   const next=n===0?14:n<2?10:Math.max(1,Math.ceil(10/(n*.8)));
   $('.output').innerHTML='<strong>Next batch: '+next+' device'+(next===1?'':'s')+'</strong>'+(n===0?'All updates succeeded. Increase the next batch.':n<2?'One update failed. Keep the next batch the same size.':'Failures are rising. Slow the rollout and retry affected devices.');
  }
  $('#failures').addEventListener('input',simulate);simulate();
 }
}
const toolkit=[
 {id:'relief',name:'Full-stack development',summary:'From a responsive interface to its database.',about:'A form is only useful if the request reaches the right person. With ReliefHands, I connected forms, APIs and notifications so volunteers could follow requests for supplies.',tech:'React · Next.js · FastAPI · Express · Node.js · REST APIs',see:'relief'},
 {id:'task',name:'AI & voice',summary:'Speech, language models and human decisions.',about:'I connect a speech recogniser and a language model with tools the user can control. TaskButler shows the proposed action and waits for approval before sending mail.',tech:'Python · LangGraph · LiveKit · Deepgram · Cartesia',see:'task'},
 {id:'fleet',name:'IoT systems',summary:'Connected devices and live fleet monitoring.',about:'I simulate vehicle controllers and track how firmware updates progress. A physical ESP32 provides a way to work with real hardware alongside the simulations.',tech:'MQTT · ESP32 · Docker · FastAPI',see:'fleet'},
 {id:'design',name:'Interface design',summary:'Sketches, layouts and interaction design.',about:'I like putting two approaches side by side, testing how quickly I can understand each one and building the better interaction in the browser.',tech:'Figma · HTML · CSS · Responsive design · Prototyping',see:'feedback'},
 {id:'data',name:'Data & developer tools',summary:'Documents, relational data and deployment.',about:'I use relational databases to track fleets and document databases for flexible records such as feedback, discussions and user requests.',tech:'MongoDB · PostgreSQL · MySQL · Firestore · Firebase · Git · GitHub · Docker',see:'feedback'},
 {id:'languages',name:'Programming',summary:'The languages behind my projects.',about:'I use Python for backend services, JavaScript and TypeScript for interfaces, and C, C++ and Java for coursework and problem solving.',tech:'Python · JavaScript · TypeScript · C · C++ · Java · SQL · Solidity',see:'hmac'}
];
const thoughts=[
 ['Growth','I don’t have everything figured out yet, and I’m comfortable with that. I’m learning to grow at my own pace.'],
 ['AI','AI can open up new creative possibilities. I still want to understand the tools I use and question their decisions.'],
 ['Consistency','You don’t need to know everything before you begin. You just need the willingness to start and the patience to keep going.'],
 ['Patience','I’ve spent hours debugging a problem that came down to a small configuration mistake. Sometimes I need to step away and question my first assumption.'],
 ['A favourite line','“Jo seekha hai, woh yaad rahega. Jo banna hai, woh banke dikhaayenge.”','I’ll remember what I’ve learned, and I’ll become the person I’ve set out to be.']
];
$('#toolkit').innerHTML=toolkit.map(t=>`<button data-skill="${t.id}" class="skill-row"><span>${t.name}</span><span>${t.tech}</span>${mark('plus')}</button>`).join('');
$('.quote-steps').innerHTML=thoughts.map((t,i)=>`<button data-quote="${i}">${t[0]}</button>`).join('');
function quote(i){
 const target=$('.quote-carousel');
 target.innerHTML=`<blockquote>${thoughts[i][1]}</blockquote>${thoughts[i][2]?'<p>'+thoughts[i][2]+'</p>':''}`;
 $$('[data-quote]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 if(!motion.paused)target.animate([{opacity:.2,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380});
}
quote(0);
const tags=stack=>'<div class="tags">'+stack.map(s=>'<span>'+s+'</span>').join('')+'</div>';
function openPanel(key,skill=false){
 const p=work.find(x=>x.id===key),t=toolkit.find(x=>x.id===key);
 if(skill&&t){
   panel.innerHTML=`<span class="stack">Skills</span><h2 id="sheet-title">${t.name}</h2><p>${t.about}</p>${tags(t.tech.split(' · '))}<button class="pill see" data-project="${t.see}">Explore ${work.find(w=>w.id===t.see).name}</button>`;
 }else if(p){
   panel.innerHTML=`<span class="stack">${p.type}</span><h2 id="sheet-title">${p.name}</h2><p>${p.about}</p>${tags(p.stack)}${Portfolio.links(p)}`;
   addSample(p.id);
 }else if(key==='contact'){
   panel.innerHTML=`<span class="stack">Contact · Mangaluru, India</span><h2 id="sheet-title">Let’s talk.</h2>
     <p>Have an idea or an opportunity to share? I’d love to hear from you.</p>
     <div class="channels"><a href="mailto:${Portfolio.mail}">${Portfolio.mail}</a><a href="tel:+919113094089">+91 91130 94089</a></div>
     <form class="send-note" action="https://formsubmit.co/${Portfolio.mail}" method="post">
      <label>Your name<input autocomplete="name" name="name" type="text" required maxlength="80"></label>
      <label>Your email<input autocomplete="email" type="email" name="email" required maxlength="180"></label>
      <label>Your message<textarea name="message" rows="4" required maxlength="1200"></textarea></label>
      <button class="pill" type="submit">Send message</button><small role="status"></small>
     </form><div class="social">${socials}</div>`;
   Portfolio.wireForm($('.send-note'),'Studio');
 }else if(key==='experience'){
   panel.innerHTML=`<span class="stack">Experience</span><h2 id="sheet-title">Hackathons</h2>${$('.events').innerHTML}`;
 }else{
   panel.innerHTML=`<span class="stack">Full-Stack Developer &amp; AI Enthusiast</span><h2 id="sheet-title">Hi, I’m Shashank.</h2>
    <img class="bio-lake" src="assets/lake.webp" alt="Shashank by a lake">
    <p>I’m a final-year Computer Science and Engineering student in Mangaluru, Karnataka. I’m drawn to problems that make someone’s day a little easier.</p>
    <p>I think about how a product works, how it looks and how someone feels using it. I want to build software that feels simple, even when the engineering behind it is complex.</p>
    <p>When I’m away from the screen, a good photograph, a meaningful line from a film or just the right song can make an ordinary moment stay with me.</p>
    <p><strong>Always learning. Always building. Always evolving.</strong></p>
    <div class="external-links"><a href="${Portfolio.download}"${Portfolio.out}>Download resume</a><a href="${Portfolio.resume}"${Portfolio.out}>View PDF</a></div><div class="social">${socials}</div>`;
 }
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;
 $('.close-sheet').focus({preventScroll:true});
}
$('.close-sheet').addEventListener('click',()=>sheet.close());
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
sheet.addEventListener('close',()=>{motion.dirty=true;resetScene()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if('scroll' in d)$(body.dataset.mode==='desk'?'.skills-zone':'.archive').scrollIntoView({behavior:motion.paused?'instant':'smooth',block:'start'});
 if('top' in d)window.scrollTo({top:0,behavior:motion.paused?'instant':'smooth'});
 if(d.quote)quote(+d.quote);
 if(d.open||d.info||d.skill||d.project)openPanel(d.open||d.info||d.skill||d.project,!!(d.skill||b.closest('.scene')));
});
changeMode(location.hash.slice(1),false);
document.fonts.ready.then(()=>{motion.dirty=true});
requestAnimationFrame(()=>requestAnimationFrame(()=>body.classList.add('initialized')));
const halo=$('#halo');
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||motion.paused||document.querySelector('dialog[open]')){halo.className='';return}
 halo.className=e.target.closest('a,button,summary')?'show sticky':'show';
 halo.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0) translate(-50%,-50%)';
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>halo.className='');

