/* Carte : caméra, épingles et choix de ville par-dessus le relief */
const REDUIT=matchMedia('(prefers-reduced-motion:reduce)').matches,SURVOL=matchMedia('(hover:hover)').matches;
/* hauteur de tige [bureau, mobile], ancrage [bureau, mobile] : c centre, d et g au bout de la tige, e à droite et o à gauche du point, n masqué en vue large */
const TIGE={cancun:[92,76,'d','g'],playa:[58,20,'d','n'],tulum:[24,-38,'d','g'],merida:[40,22,'c','d'],veracruz:[34,0,'d','e'],puerto:[26,-38,'c','c'],oaxaca:[62,0,'c','o'],mexico:[70,0,'c','e'],guadalajara:[78,38,'c','c'],vallarta:[36,-40,'g','g'],lapaz:[36,22,'c','c'],monterrey:[54,34,'c','c']};
const PRIO=['cancun','monterrey','mexico','puerto','vallarta','lapaz','merida','tulum','oaxaca','guadalajara','veracruz','playa'];
async function Carte(cv,lay,onPick,onGliss){
 const R=await Relief(cv,...RELIEF);
 let W=0,H=0,sel=null,qual=1,lent=0,filtre=()=>true,raf=0,last=0,t0=0,intro=!REDUIT,px=0,pret=false;
 const cam={x:-7,y:5,d:9,p:.2,r:.25,f:.6,ox:0,oy:0},but={...cam},sol={a:2.55,h:.05,l:.12},solB={a:2.72,h:.33,l:1},foc=[0,0,1.1,0];let focB=0;
 const pins={};PRIO.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='pin';b.innerHTML=`<i></i><s></s><span>${V[k].n}</span>`;b.onclick=()=>onPick(k);lay.append(b);const[x,y]=R.xy(...V[k].g);pins[k]={b,x,y,z:R.alt(x,y),w:0}});
 const mob=()=>W<820;
 function viser(){const m=mob();
  if(sel){const p=pins[sel];Object.assign(but,{x:p.x,y:p.y,d:m?15:13,p:m?.66:.56,r:0,f:.6,ox:m?0:-.34,oy:m?.02:.02})}
  else if(m){const as=W/H;Object.assign(but,{x:3.3,y:-1,d:11.6/Math.tan(.3)/Math.min(Math.max(as,.5),.72),p:.92,r:-.5,f:.6,ox:0,oy:-.05})}
  else{const as=W/H,z=Math.max(1,1.62/as);Object.assign(but,{x:1.1,y:-2.2,d:33.5*z,p:.70,r:0,f:.6,ox:0,oy:-.16})}
  focB=sel?1:0;go()}
 function taille(){const r=cv.getBoundingClientRect();if(!r.width)return;const n=!W;W=r.width;H=r.height;for(const k in pins)pins[k].w=pins[k].b.lastChild.offsetWidth;viser();if(!n&&!intro)Object.assign(cam,but);if(REDUIT){Object.assign(cam,but);Object.assign(sol,solB)}go()}
 function epingles(vis){const m=mob(),pris=[],pos={},ord=sel?[sel,...PRIO.filter(k=>k!==sel)]:PRIO;
  for(const k of PRIO){const p=pins[k];pos[k]=R.ecran(p.x,p.y,p.z)}
  for(const k of ord){const p=pins[k],[x,y]=pos[k],T=TIGE[k],w=p.w,hh=m?28:28,an=sel&&m?'c':T[m?3:2],cote=an==='e'||an==='o',h=cote?-hh/2:sel?(k===sel?46:m?26:T[0]*.62):T[m?1:0];let lx=an==='e'?14:an==='o'?-w-14:an==='d'?-12:an==='g'?-w+12:-w/2;
   if(x+lx+w>W-8)lx=W-8-w-x;if(x+lx<8)lx=8-x;
   const dans=vis&&x>4&&x<W-4&&y>70&&y<H-10,bx=[x+lx,y-h-hh,x+lx+w,y-h],col=pris.some(q=>bx[0]<q[2]+4&&bx[2]>q[0]-4&&bx[1]<q[3]+2&&bx[3]>q[1]-2),ok=filtre(k)||k===sel,montre=dans&&!col&&ok&&an!=='n';
   if(montre)pris.push(bx);const st=p.b.style;st.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;p.b.lastChild.style.transform=`translate(${lx.toFixed(1)}px,${-h-hh}px)`;p.b.children[1].style.height=Math.max(0,h)+'px';
   const c='pin'+(montre?' nom':'')+(dans?'':' hors')+(ok?'':' pale')+(k===sel?' sel':'');if(p.c!==c){p.b.className=p.c=c;p.b.tabIndex=dans?0:-1}}}
 const lisse=t=>t<0?0:t>1?1:t*t*t*(t*(t*6-15)+10);let dep=null;
 function pas(now){raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;let act=false;
  if(intro){if(!t0){t0=now;dep={...cam}}const t=(now-t0)/3400,e=lisse(t);for(const c in cam)cam[c]=dep[c]+(but[c]-dep[c])*e;const s=lisse(t*1.15);sol.h=.05+(solB.h-.05)*s;sol.a=2.55+(solB.a-2.55)*s;sol.l=.12+.88*s;if(t>=1)intro=false;act=true}
  else{const k=REDUIT?1:1-Math.exp(-dt*3.6);for(const c in cam){let b=but[c];if(c==='r')b+=px*.055;const d=b-cam[c];if(Math.abs(d)>(c==='d'?.01:.0008)){cam[c]+=d*k;act=true}else cam[c]=b}
   for(const c in sol){const d=solB[c]-sol[c];if(Math.abs(d)>.002){sol[c]+=d*k;act=true}else sol[c]=solB[c]}}
  if(sel){foc[0]=pins[sel].x;foc[1]=pins[sel].y}const df=focB-foc[3];if(Math.abs(df)>.01){foc[3]+=df*Math.min(1,dt*3);act=true}else foc[3]=focB;
  if(act){lent=lent*.85+dt*150;if(lent>27&&qual>.5){qual=Math.max(.5,qual-.12);lent=20}}R.rendre(cam,{...sol,foc},act?qual:1);epingles(!intro||now-t0>2500);if(!pret){pret=true;cv.classList.add('la')}if(act)go()}
 function go(){if(!raf&&W)raf=requestAnimationFrame(pas)}
 let tx=0,ty=0,gl=false;cv.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;gl=false},{passive:true});cv.addEventListener('touchend',e=>{const a=e.changedTouches[0].clientX-tx,b=e.changedTouches[0].clientY-ty;if(Math.abs(a)>42&&Math.abs(a)>Math.abs(b)*1.4){gl=true;onGliss(a<0?1:-1)}},{passive:true});
 cv.addEventListener('click',ev=>{if(gl){gl=false;return}const r=cv.getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let m=1e9,q=null;for(const k in pins){if(!filtre(k))continue;const p=pins[k],[x,y]=R.ecran(p.x,p.y,p.z),d=Math.hypot(x-X,y-Y);if(d<m){m=d;q=k}}onPick(m<(mob()?44:60)&&q!==sel?q:null)});
 if(SURVOL&&!REDUIT)cv.parentElement.addEventListener('pointermove',e=>{px=(e.clientX/innerWidth)*2-1;go()});
 new ResizeObserver(taille).observe(cv);document.fonts.ready.then(taille);
 return{choisir(k){sel=k;viser()},filtrer(f){filtre=f;go()},go}
}
