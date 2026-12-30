// ===== LOCATIONS: add real branches here =====
const PLACES=[ // first one is the main church
 ['Kaura, Abuja (Main)',9.02,7.45],['Akure',7.25,5.2],['Ibadan',7.38,3.9],['Ilorin',8.5,4.55],['Iwo',7.63,4.18],
 ['Lagos',6.52,3.38],['Minna',9.61,6.55],['Modakeke',7.45,4.53],['Offa',8.15,4.72],['Ogbomoso',8.13,4.24],
 ['Osogbo',7.77,4.56],['Owode-Yewa',6.8,2.95],['Sagamu',6.84,3.65],['Port Harcourt',4.82,7.03],['Oyo',7.85,3.93],['Ado-Ekiti',7.62,5.22]];
// nations we are reaching for (not branches): one appears after every 2 towns
[['United States',39,-98],['United Kingdom',54,-2],['Brazil',-10,-52],['India',22,79],
 ['South Africa',-30,25],['Canada',56,-106],['Australia',-25,134],['Japan',36,138]]
 .forEach((w,i)=>PLACES.splice(3+i*3,0,[...w,true]));
(()=>{const el=document.getElementById('earth'),tag=document.getElementById('tag');
let R;try{R=new THREE.WebGLRenderer({antialias:innerWidth>800,alpha:true})}catch(e){el.style.height='auto';el.innerHTML='<p>'+PLACES.map(p=>p[0]).join(' · ')+'</p>';return}
R.setPixelRatio(Math.min(devicePixelRatio,1.5));el.append(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50),G=new THREE.Group();scene.add(G);
const v=(la,lo,r=1)=>{const a=la*Math.PI/180,o=lo*Math.PI/180;return new THREE.Vector3(r*Math.cos(a)*Math.cos(o),r*Math.sin(a),-r*Math.cos(a)*Math.sin(o))};
G.add(new THREE.Mesh(new THREE.SphereGeometry(1,48,48),new THREE.MeshBasicMaterial({map:new THREE.TextureLoader().load(EARTH)})));
[[1.04,.22],[1.1,.1]].forEach(([r,o])=>scene.add(new THREE.Mesh(new THREE.SphereGeometry(r,48,48),new THREE.MeshBasicMaterial({color:0x8fd0ff,transparent:true,opacity:o,side:THREE.BackSide}))));
const dots=PLACES.map((p,i)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(i?.007:.013,10,10),new THREE.MeshBasicMaterial({color:i?(p[3]?0x8fd0ff:0xffffff):0xffd76a}));d.position.copy(v(p[1],p[2],1.01));d.userData=p;G.add(d);return d});
const flows=PLACES.slice(1).map(p=>{const a=v(PLACES[0][1],PLACES[0][2],1.01),b=v(p[1],p[2],1.01),m=a.clone().add(b).normalize().multiplyScalar(1+a.distanceTo(b)*.35),c=new THREE.QuadraticBezierCurve3(a,m,b);
 G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(40)),new THREE.LineBasicMaterial({color:0x8fd0ff,transparent:true,opacity:.7})));
 const s=new THREE.Mesh(new THREE.SphereGeometry(.004,6,6),new THREE.MeshBasicMaterial({color:0xffffff}));G.add(s);return[c,s]});
let ry=-1.7,rx=.25,dist=3.5,drag,moved,idle=0,seen=true;
let at=0;
const point=()=>{const p=PLACES[at],t=-Math.PI/2-p[2]*Math.PI/180;ry+=Math.atan2(Math.sin(t-ry),Math.cos(t-ry));rx=p[1]*Math.PI/180;dist=3.35;tag.textContent=(p[3]?'The Gospel to ':'')+p[0]};
const size=()=>{const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?55:40;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
el.onpointerdown=e=>{drag=[e.clientX,e.clientY];moved=0;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];moved+=Math.abs(x)+Math.abs(y);ry+=x*.005;rx=Math.max(-1.2,Math.min(1.2,rx+y*.005));drag=[e.clientX,e.clientY];idle=Date.now()+3000};
el.onpointercancel=()=>drag=null;
el.onpointerup=()=>drag=null;
point();setInterval(()=>{if(!seen||drag||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 at=(at+1)%PLACES.length;point();if(!at){ry+=Math.PI*2;dist=3.8}},3000); // full spin after each tour
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(el);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function loop(t){requestAnimationFrame(loop);if(!seen)return;if(!calm&&!drag)ry+=.0004;
 G.rotation.x+=(rx-G.rotation.x)*.08;G.rotation.y+=(ry-G.rotation.y)*.05;cam.position.z+=(dist-cam.position.z)*.06;
 flows.forEach(([c,s],i)=>s.position.copy(c.getPoint(((t||0)/3000+i/7)%1)));R.render(scene,cam);
 dots.forEach((d,i)=>d.scale.setScalar(i==at?1.8+Math.sin((t||0)/200)*.5:1));
 const w=dots[at].getWorldPosition(new THREE.Vector3()),front=w.z>.3;w.project(cam);tag.hidden=!front;
 tag.style.left=(w.x+1)/2*el.clientWidth+'px';tag.style.top=(1-w.y)/2*el.clientHeight+'px'})();
})();
