// realistic snow over the whole page, gold dust in the Donate section
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sprite=draw=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);draw(g);return c};
const soft=rgb=>sprite(g=>{const r=g.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,`rgba(${rgb},1)`);r.addColorStop(.4,`rgba(${rgb},.75)`);r.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=r;g.fillRect(-32,-32,64,64)});
const crystal=sprite(g=>{g.strokeStyle='#fff';g.lineCap='round';g.shadowColor='#dff1ff';g.shadowBlur=4;
 for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,-28);
  for(const[y,l]of[[-10,7],[-18,9],[-24,4]]){g.moveTo(-l*.8,y-l*.7);g.lineTo(0,y);g.lineTo(l*.8,y-l*.7)}g.stroke()}});
const flake=soft('255,255,255'),gold=soft('255,217,122');
function field(host,n,cls,speed){const c=document.createElement('canvas');c.className=cls;host.prepend(c);const x=c.getContext('2d');let w,h,seen=true;
 const size=()=>{w=c.width=c.clientWidth;h=c.height=c.clientHeight};size();addEventListener('resize',size);
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);
 const snow=cls=='snow',P=Array.from({length:n},(_,i)=>{const z=Math.random();return{x:Math.random(),y:Math.random(),z,p:Math.random()*7,c:snow&&i%6==0,s:(Math.random()-.5)*.001}});
 (function draw(t=0){if(seen){x.clearRect(0,0,w,h);for(const d of P){if(!calm)d.y=(d.y+speed*(.35+d.z)+1)%1;
   const S=d.c?10+d.z*14:snow?3+d.z*d.z*11:3+d.z*5;
   x.save();x.translate(d.x*w+Math.sin(t/(1600+d.p*200)+d.p)*(8+d.z*22),d.y*h);x.globalAlpha=snow?.45+d.z*.45:.3+.5*Math.abs(Math.sin(t/1800+d.p));
   if(d.c){x.rotate(t*d.s+d.p);x.scale(1,.6+.4*Math.abs(Math.cos(t/1400+d.p)))}
   x.drawImage(d.c?crystal:snow?flake:gold,-S/2,-S/2,S,S);x.restore()}}
  if(!calm)requestAnimationFrame(draw)})()}
field(document.body,innerWidth<800?80:170,'snow',.0011);
field(document.getElementById('donate'),60,'dust',-.0004);
})();
