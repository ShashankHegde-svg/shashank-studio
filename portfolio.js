/* Content shared by both portfolios. All rendered text is local, developer-authored copy. */
'use strict';
const Portfolio = (() => {
  const projects = [
    {
      id:'task', name:'TaskButler', type:'AI voice assistant', repo:'TaskButler', demo:'https://taskbutler-23.web.app',
      description:'Speak a request, review the draft, then send it.',
      about:'I built a voice assistant that turns a spoken request into a draft email or a calendar invitation. You can review the details before it acts. It also connects to Spotify for music and focus sessions.',
      stack:['Next.js','FastAPI','LangGraph','LiveKit','Deepgram','Cartesia','MongoDB'], art:'mic-art'
    },{
      id:'fleet', name:'CONVOY', type:'IoT & distributed systems', repo:'Intelligent-Adaptive-Fleet-Level-OTA-TCU',
      description:'Firmware updates that adapt to fleet health.',
      about:'My team and I built a way to test firmware updates on simulated vehicle control units. The dashboard tracks each device. If failures rise, the controller reduces the next batch and retries affected devices.',
      stack:['Next.js','FastAPI','PostgreSQL','MQTT','Docker','ESP32'],art:'car-art'
    },{
      id:'career',name:'CareerLens AI',type:'Resume analysis',repo:'Resume_analyzer',
      description:'Turn a job description into a 30-day learning plan.',
      about:'CareerLens compares the skills on a resume with the requirements of a job. It surfaces matches, identifies missing skills and builds a 30-day study plan using a local skills catalogue.',
      stack:['React','Vite','Python','FastAPI']
    },{
      id:'relief',name:'ReliefHands',type:'Community software',repo:'ReliefHands',
      description:'Connect requests for help with nearby volunteers.',
      about:'ReliefHands brings donors, volunteers and NGOs together during a crisis. People can request supplies, volunteers can coordinate a response, and email notifications keep everyone updated.',
      stack:['React','FastAPI','Node.js','MongoDB'],art:'bag-art'
    },{
      id:'feedback',name:'FeedbackHub',type:'Full-stack SaaS',repo:'FeedBackLoop',
      description:'A public feedback board and product roadmap.',
      about:'Customers suggest features, vote and discuss ideas on a shared board. Teams can move a request from planning to release and notify the people who asked for it.',
      stack:['React','MongoDB','REST APIs','Google OAuth','JWT']
    },{
      id:'meme',name:'MemeChain',type:'Blockchain',repo:'MemeShareChain',
      description:'Share memes and trace ownership across wallets.',
      about:'Upload a meme, mint it as an NFT and transfer it to a friend. The image lives on IPFS while a Solidity contract records likes and ownership and checks for duplicate uploads.',
      stack:['React','Solidity','Ethereum','IPFS','MetaMask']
    },{
      id:'hmac',name:'HMAC-SHA256 Lab',type:'Message authentication',repo:'Hashed-Based-Message-Authentication-',
      description:'See how changing one letter affects verification.',
      about:'I built a small web lab for sending and checking messages. The sender generates a tag using a shared key. The receiver can verify it and see how even a tiny change affects the result.',
      stack:['Python','Flask','HMAC-SHA256','JavaScript']
    }
  ];
  const github='https://github.com/ShashankHegde-svg/';
  const out=' target="_blank" rel="noopener noreferrer"';
  const social={
    GitHub:github.slice(0,-1),LinkedIn:'https://www.linkedin.com/in/shashankgopalkrishnahegde/',
    Instagram:'https://www.instagram.com/shashank.hegde_/',LeetCode:'https://leetcode.com/u/hegdegshashank/'
  };
  const socials=Object.entries(social).map(([name,url])=>`<a href="${url}"${out}>${name}</a>`).join('');
  const resume='https://drive.google.com/file/d/1nLM5CNgenAs_JFd1eLX_KVNa0yNa9Ezn/view';
  const download='https://drive.google.com/uc?export=download&id=1nLM5CNgenAs_JFd1eLX_KVNa0yNa9Ezn';
  const mail='shashankhegde193@gmail.com';
  const drawings={
    career:`<g transform="rotate(-8 80 80)"><rect x="35" y="12" width="97" height="141" rx="10" fill="#236095"/><rect x="30" y="8" width="96" height="139" rx="10" fill="#fffdf6"/><circle cx="59" cy="40" r="15" fill="#ff9361"/><path d="M83 34h26m-26 11h19M47 71h62M47 86h46M47 101h55M47 116h28" stroke="#324983" stroke-width="7"/><path class="scanner" d="M20 33h118" stroke="#04b6aa" stroke-width="5"/></g><g transform="translate(115 108)"><circle r="29" fill="#bcf9e7" stroke="#0e6363" stroke-width="6"/><path d="m-13 0 9 10 18-18" stroke="#126059" stroke-width="7"/></g>`,
    feedback:`<g class="reply-card" transform="rotate(-8 77 71)"><path fill="#7540cd" d="M10 34Q10 19 26 19H105Q120 19 120 36V83Q120 98 104 98H52L28 117V98H26Q10 98 10 83Z"/><path d="M29 44h68M29 59h49M29 74h36" stroke="#fff" stroke-width="7"/></g><g class="vote-card"><rect x="68" y="68" height="77" width="77" rx="17" fill="#fffdf2" stroke="#44246a" stroke-width="4"/><path d="m90 101 16-16 16 16" stroke="#7540cd" stroke-width="7"/><path d="M98 121h-8m4-4v8m13-7 5-4v15m10-14h8l-7 14" stroke="#342251" stroke-width="4"/></g>`,
    meme:`<path d="M35 106 73 38l54 62Z" stroke="#ad5d30" stroke-width="5"/><g class="cube" fill="#7953d6" stroke="#38275e" stroke-width="3"><path d="m74 6 29 17v32L74 72 45 55V23Z"/><path fill="#fff3bc" d="m74 6 29 17-29 17-29-17Z"/><path fill="#ffaaab" d="M45 23l29 17v32L45 55Z"/></g><g class="smirk"><rect x="9" y="73" width="86" height="77" rx="14" fill="#fff9e1" stroke="#422342" stroke-width="4"/><circle cx="52" cy="111" r="29" fill="#ffbc36"/><path d="M33 105h13m10-3v5m-16 9q13 15 24-2" stroke="#332342" stroke-width="5"/></g><path fill="#5edbca" stroke="#29355d" stroke-width="4" d="m124 68 25 14v30l-25 14-25-14V82Zm-25 14 25 15 25-15m-25 15v29"/>`,
    hmac:`<path class="shackle" d="M50 81V53a30 30 0 0 1 60 0v26" stroke="#233a52" stroke-width="17"/><rect x="23" y="61" rx="16" width="113" height="84" fill="#10585c"/><rect x="23" y="55" rx="16" width="113" height="83" fill="#ffd756" stroke="#2d4043" stroke-width="4"/><circle cx="80" cy="87" r="11" fill="#2d4043"/><path d="M80 85v27" stroke="#2d4043" stroke-width="10"/>`
  };
  const art=p=>`<span class="art art-${p.id}" aria-hidden="true">${p.art?'<span class="piece '+p.art+'"></span>':'<svg class="art-svg" viewBox="0 0 160 160" fill="none" stroke-linejoin="round" stroke-linecap="round">'+drawings[p.id]+'</svg>'}<i class="fx"></i></span>`;
  const links=p=>`<div class="external-links"><a href="${github+p.repo}"${out}>View code on GitHub</a>${p.demo?`<a href="${p.demo}"${out}>Open live demo</a>`:''}</div>`;
  const certificates=[
    ['Programming in Java','NPTEL','1nwyk1lVMmVmRKTlwOSvDgJdatDZcuiXj','Courses','Elite · 83%'],
    ['Blockchain and its Applications','NPTEL','1IePg_e2JhQ3xMkfr9iw_znUFa67H-F-T','Courses','55%'],
    ['Claude Code in Action','Anthropic','1ITkGg77yop-5UA8wZ-iomjTxVDANy4BK','Courses'],
    ['Complete Web Development Course','Udemy','1_DT4YvQzdiPzaCuutkBfvc-SYbjLQ1xf','Courses'],
    ['Problem Solving (Basic)','HackerRank','1CgyX41chNE8UY_bDl9izQj9swCeGKKWY','Courses'],
    ['Introduction to AI-powered Automation','UiPath Academy','1IEVjcPof5ao-acPRRBqXAvilvz9sTd3X','Courses'],
    ['Automation Explorer Training','UiPath Academy','1UdNAGIJtQWv5Zj-D9ZDc2GZbYh0HU4Vk','Courses'],
    ['Srinathon 2.0','Srinivas Institute of Technology','1TTgk8JQKKOohG61FT7w9FwKil8GIaAM9','Events','Hackathon participation'],
    ['Bengaluru AI Hackathon','Sapthagiri NPS University','1XwectSYVgC_46KIsHRje0zLSIJRDKyAK','Events','Hackathon participation'],
    ['Web App Development with Flutter','Canara Engineering College','1mjDQOi5S5s_SGwiKvOZJBpVXuCS7nuLz','Events','Workshop'],
    ...[
      ['Introduction to MongoDB','1FGDwphnycGJGt5VonV3Q83xDmdfk0Jox'],
      ['Getting started','11CuGhicIVZOrEzv4AqvA4alt13a_Qr6T'],
      ['The document model','1_CnmWW3DPO5c9YITkUCXujgLk8kGYu76'],
      ['Connecting to a database','1Tv5qYnCEFT1zvc6F6zWSEvSvRKwzzW-c'],
      ['Replacing and deleting documents','1Sl7B7AIuFHTfKzWRwNTaljlDuznoygzA'],
      ['Inserting and finding documents','1x7DMVt9zvjKsCRbuz7RTnhvRT2LPBZ4z'],
      ['Modifying query results','1xDisMkjwAHeLTJSUADWOCWeiu9FjccpP'],
      ['Indexes','1pqFJSl0n5CPt6_f1X4ymNUu4IHyWNJpj'],
      ['Aggregation','17nd_2PY5Z8L8ID-MMYQDXGRNfr344j4N'],
      ['Atlas Search','1gxzcpwEWR1gu1sE8kuYTfssAOYndYw0Y'],
      ['Transactions','1zZx28OHb_8Hh3mvAKmB0cp3aSqpgBUaV'],
      ['Introduction to data modelling','1g70j05SH8MHiX_WYGWRR_uDeE-ucnzs5']
    ].map(([name,id])=>[name,'MongoDB University',id,'MongoDB'])
  ];
  const drive=(i,mode='view')=>'https://drive.google.com/file/d/'+certificates[i][2]+'/'+mode;
  const preview=i=>`<a class="view-credential" data-cert="${i}" href="${drive(i)}"${out}>View certificate</a>`;
  const library=document.createElement('dialog');
  library.className='records';library.setAttribute('aria-label','Certificate collection');
  document.body.append(library);
  function gallery(group='All'){
    const categories=['All','Courses','MongoDB','Events'];
    const row=([name,issuer,id,cat,note],i)=>`<a class="record" href="${drive(i)}" data-cert="${i}" ${out}><strong>${name}</strong><small>${issuer}${note?' · '+note:''}</small></a>`;
    library.innerHTML=`<div class="records-bar"><h2>Certificates</h2><button class="close-records" data-dismiss aria-label="Close">×</button></div>
    <div class="categories">${categories.map(c=>`<button data-group="${c}" aria-pressed="${group===c}">${c}</button>`).join('')}</div>
    <div class="record-list">${certificates.map((c,i)=> (group==='All'?i<10:c[3]===group)?row(c,i):'').join('')}
    ${group==='All'?`<details><summary>MongoDB for Students · 12 certificates</summary>${certificates.slice(10).map((c,i)=>row(c,i+10)).join('')}</details>`:''}</div>`;
    if(!library.open)library.showModal();
    library.scrollTop=0;
    library.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
  const doc=document.createElement('dialog');
  doc.className='records certificate-document';doc.setAttribute('aria-label','Certificate preview');document.body.append(doc);
  for(const d of [doc,library])d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-dismiss]'))d.close()});
  doc.addEventListener('close',()=>doc.replaceChildren());
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-cert],[data-group]');
    if(!b||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(b.dataset.group){gallery(b.dataset.group);return}
    const i=Number(b.dataset.cert);
    if(!certificates[i])return;
    e.preventDefault();
    doc.innerHTML=`<div class="records-bar"><h2>${certificates[i][0]}</h2><button data-dismiss class="close-records" aria-label="Close preview">×</button></div>
    <a class="open-drive" href="${drive(i)}" ${out}>Open in Google Drive</a>
    <iframe title="${certificates[i][0]} certificate" src="${drive(i,'preview')}" allowfullscreen></iframe>`;
    doc.showModal();
  });
  function wireForm(form,edition){
    const status=form.querySelector('[role="status"]');
    const defaultText='FormSubmit delivers your message to my inbox.';
    status.textContent=defaultText;
    form.action='https://formsubmit.co/'+mail;form.method='post';
    form.insertAdjacentHTML('beforeend',`<input type="hidden" name="_subject" value="Portfolio message · ${edition}"><input type="hidden" name="_template" value="table"><input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>`);
    const send=form.querySelector('[type="submit"]');
    const reset=()=>{send.disabled=false;status.textContent=defaultText};
    window.addEventListener('pageshow',reset);
    form.addEventListener('input',e=>{e.target.setCustomValidity('');reset()});
    form.addEventListener('submit',e=>{
      for(const field of form.querySelectorAll('[required]')){
        if(!field.value.trim()){e.preventDefault();field.setCustomValidity('Please enter more than a space.');field.reportValidity();return}
      }
      if(navigator.onLine===false){e.preventDefault();status.textContent='You’re offline. Reconnect and try again, or copy your message.';return}
      if(send.disabled||form.elements._honey.value){e.preventDefault();return}
      status.textContent='Continue to FormSubmit to finish sending.';send.disabled=true;
      setTimeout(reset,12000);
    });
  }
  return {projects,links,art,certificates,drive,preview,gallery,wireForm,socials,out,mail,download,resume};
})();
