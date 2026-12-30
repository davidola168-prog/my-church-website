// ===== EDIT YOUR CHURCH DETAILS HERE =====
const CONFIG={
 bank:{bankName:'Ecobank',acct:'0122002622',acctName:'World Soul Winning Evangel. Ministry'},
 events:[               // pos: which part of the photo stays in view
  {title:'Sunday Worship Service',venue:'CAC WOSEM, Kaura, Abuja',img:'7',pos:'50% 30%'},
  {title:'Harvest of Compensation',venue:'CAC WOSEM, Kaura, Abuja',img:'4',pos:'50% 50%'},
  {title:'Youth Programme',venue:'',img:'6',pos:'50% 20%'}]
};
const $=s=>document.querySelector(s),img=n=>`assets/images/${n}.jpg`,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#menu').innerHTML=[['home','Home'],['about','About Us'],['live','Live Service'],['events','Events'],['donate','Donate']].map(([i,t])=>`<li><a href="#${i}">${t}</a></li>`).join('');
$('#burger').onclick=()=>$('#burger').setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
$('#menu').onclick=()=>$('#menu').classList.remove('open');
const photos=[1,2,3,4,5,6].map(n=>`<div class="slide"><img class="bg" src="${img(n)}" alt=""><img class="fg" src="${img(n)}" alt="Church life, photo ${n}"></div>`).join('');
[$('#slides'),$('#about .slides')].forEach(box=>{box.innerHTML=photos;[...box.children].forEach((e,i)=>e.style.animationDelay=i*7-2+'s')});
if(!calm){ window.gsap&&gsap.from('.in',{y:30,opacity:0,stagger:.2,duration:1})}
$('#learn').onclick=e=>{const m=$('#more');m.hidden=!m.hidden;e.target.textContent=m.hidden?'Learn More':'Show less'};
$('#cards').innerHTML=CONFIG.events.map(e=>`<article class="card"><img src="${img(e.img)}" style="object-position:${e.pos}" alt="${e.title}"><div><h3>${e.title}</h3><p>${e.venue}</p></div></article>`).join('');
// cards glide left and right by themselves; they wait while you hold them
const row=$('#cards');let x=0,dir=1,held=false,last=0;
['pointerdown','touchstart'].forEach(n=>row.addEventListener(n,()=>held=true,{passive:true}));
['pointerup','pointercancel','touchend'].forEach(n=>addEventListener(n,()=>held=false,{passive:true}));
function glide(t){const dt=Math.min(t-last,50);last=t;const max=row.scrollWidth-row.clientWidth;
 if(held)x=row.scrollLeft;else{x+=dir*dt*.04;if(x>=max){x=max;dir=-1}if(x<=0){x=0;dir=1}row.scrollLeft=x}requestAnimationFrame(glide)}
if(!calm)requestAnimationFrame(glide);
const bank=$('#bank');
for(const[id,v]of Object.entries(CONFIG.bank)){$('#'+id).textContent=v||'To be added';const b=bank.querySelector(`[data-c="${id}"]`);if(b)b.disabled=!v}
$('#give').onclick=()=>bank.showModal();$('#close').onclick=()=>bank.close();
bank.onclick=e=>{if(e.target===bank)return bank.close();const btn=e.target,id=btn.dataset.c;if(!id)return;
 const say=(m,done)=>{clearTimeout(btn.timer);btn.classList.remove('done');void btn.offsetWidth;btn.classList.toggle('done',!!done);btn.textContent=m;btn.timer=setTimeout(()=>{btn.textContent='Copy';btn.classList.remove('done')},2500)},value=CONFIG.bank[id];
 const t=document.createElement('textarea');t.value=value;t.readOnly=true;bank.append(t);t.focus();t.select();t.setSelectionRange(0,value.length);
 let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();btn.focus();
 if(ok)return say('Copied',true);
 const fail=()=>{getSelection().selectAllChildren($('#'+id));say('Selected: copy it')};
 navigator.clipboard?navigator.clipboard.writeText(value).then(()=>say('Copied',true),fail):fail()};
