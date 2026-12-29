/* Carte en relief : chaque état est un bloc dont la hauteur s'anime */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=c=>`rgb(${c.map(Math.round)})`;
const COL={base:hex('#F9A81A'),ville:hex('#FFC12E'),sel:hex('#FFFFFF'),bon:hex('#FFC12E'),moy:hex('#EE7F2B'),non:hex('#B01260'),neutre:hex('#E5488F'),mer:hex('#D6146F'),lit:hex('#E8731A'),sha:hex('#8A2F1A'),litR:hex('#B80F5E'),shaR:hex('#75063D')};
const REDUIT=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* position de l'étiquette : [bureau, mobile], décalage en px */
const LAB={cancun:['r',0,-9,'t'],playa:['r',0,4,'r'],tulum:['r',0,16,'b'],merida:['t',0,0,'l'],veracruz:['r',0,0,'r'],puerto:['b',0,0,'b'],oaxaca:['t',0,0,'r'],mexico:['t',0,0,'t'],guadalajara:['t',0,0,'t'],vallarta:['l',0,0,'l'],lapaz:['l',0,0,'l'],monterrey:['t',0,0,'t']};
const PRIO=['cancun','monterrey','mexico','vallarta','puerto','lapaz','merida','tulum','veracruz','guadalajara','oaxaca','playa'];
function Carte(cv,lay,onPick){
 const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,raf=0,sel=null,mois=-1,t0=0,intro=!REDUIT,last=0;
 const cam={x:500,y:315,z:1},tgt={x:500,y:315,z:1};let sun=-.9,sunT=.55;
 const st=GEO.s.map(s=>{let a=0,cx=0,cy=0,n=0;s.r.forEach(r=>{for(let i=0;i<r.length;i+=2){cx+=r[i];cy+=r[i+1];n++}});return{...s,cx:cx/n,cy:cy/n,h:0,v:0,c:[...COL.base],k:0,villes:ORDRE.filter(k=>V[k].s===s.id)}}).sort((a,b)=>a.cy-b.cy);
 const bt={};
 PRIO.forEach(k=>{const b=document.createElement('button');b.className='pin';b.type='button';b.innerHTML=`<i></i><span>${V[k].n}</span>`;b.onclick=()=>onPick(k);b.dataset.k=k;lay.append(b);bt[k]={el:b,w:0,on:null,p:GEO.c[k],st:st.find(s=>s.id===V[k].s)}});
 const note=(k)=>+V[k].m[mois];
 function but(s){
  const isSel=sel&&V[sel].s===s.id;
  if(isSel)return[mois<0?26:20,COL.sel];
  if(mois>=0){if(!s.villes.length)return[4,COL.neutre];const m=s.villes.reduce((a,k)=>a+note(k),0)/s.villes.length;return m>=1.5?[27,COL.bon]:m>=.75?[13,COL.moy]:[3,COL.non]}
  return s.villes.length?[13,COL.ville]:[8,COL.base]}
 function cadrer(now){
  const mob=W<820;let z,x,y;
  const L=mob?10:Math.max(24,W*.03),Rr=mob?16:158,T=mob?34:44,B=mob?26:112;
  z=Math.min((W-L-Rr)/1000,(H-T-B)/632);
  if(sel){const p=GEO.c[sel];const zz=mob?Math.max(1.25,z*3.4):z*2.7;tgt.z=zz;tgt.x=p[0]+(mob?0:(W*.5-W*.33)/zz);tgt.y=p[1]+(mob?0:H*.04/zz)}
  else{tgt.z=z;tgt.x=mob?500+(Rr-L)/2/z:1000-(W/2-Rr)/z;tgt.y=316+(B-T)/2/z}
  if(now){Object.assign(cam,tgt)}go()}
 function taille(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;for(const k in bt)bt[k].w=bt[k].el.offsetWidth;cadrer(true)}
 function poly(r,dx,dy){ctx.moveTo(r[0]+dx,r[1]+dy);for(let i=2;i<r.length;i+=2)ctx.lineTo(r[i]+dx,r[i+1]+dy);ctx.closePath()}
 function dessine(){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
  const z=cam.z*dpr;ctx.setTransform(z,0,0,z,cv.width/2-cam.x*z,cv.height/2-cam.y*z);
  /* ombre portée sur la mer */
  ctx.fillStyle='#9C0B54';ctx.beginPath();
  for(const s of st){if(s.h<.3)continue;const vx=-sun*s.h*1.9,vy=s.h*.75;
   for(const r of s.r){poly(r,0,0);poly(r,vx,vy);for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,ax=r[i],ay=r[i+1],bx=r[j],by=r[j+1];const cr=(bx-ax)*vy-(by-ay)*vx;
     if(cr>0){ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.lineTo(bx+vx,by+vy);ctx.lineTo(ax+vx,ay+vy)}else{ctx.moveTo(bx,by);ctx.lineTo(ax,ay);ctx.lineTo(ax+vx,ay+vy);ctx.lineTo(bx+vx,by+vy)}ctx.closePath()}}}
  ctx.fill();
  const g=(sun+1)/2;ctx.lineJoin='round';
  for(const s of st){const h=s.h;
   if(h>.2){const A1=mix(COL.sha,COL.shaR,s.k),B1=mix(COL.lit,COL.litR,s.k),cR=css(mix(mix(A1,B1,g),s.c,.18)),cL=css(mix(mix(A1,B1,1-g),s.c,.18));
    for(const side of[0,1]){ctx.fillStyle=ctx.strokeStyle=side?cR:cL;ctx.lineWidth=.6/cam.z;ctx.beginPath();
     for(const r of s.r)for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,ax=r[i],ay=r[i+1],bx=r[j],by=r[j+1];if(bx>=ax||(by<ay?1:0)!==side)continue;
      ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.lineTo(bx,by-h);ctx.lineTo(ax,ay-h);ctx.closePath()}
     ctx.fill();ctx.stroke()}}
   ctx.beginPath();for(const r of s.r)poly(r,0,-h);ctx.fillStyle=css(s.c);ctx.fill();
   ctx.strokeStyle=css(mix(s.c,mix(COL.lit,COL.mer,s.k),.55));ctx.lineWidth=.9/Math.sqrt(cam.z);ctx.stroke()}
  etiquettes()}
 function etiquettes(){
  const mob=W<820,placed=[],vis=!intro||performance.now()-t0>900;
  const ord=sel?[sel,...PRIO.filter(k=>k!==sel)]:PRIO,pos={};
  for(const k of PRIO){const b=bt[k];pos[k]=[(b.p[0]-cam.x)*cam.z+W/2,(b.p[1]-b.st.h-cam.y)*cam.z+H/2]}
  for(const k of ord){const b=bt[k],[x,y]=pos[k];const L=LAB[k],far=cam.z>2,side=mob?(k==='cancun'&&cam.z<.8?'t':L[3]):L[0],w=b.w,hh=mob?22:24;
   let lx,ly;const oy=mob||far?0:L[2];
   if(side==='r'){lx=x+11;ly=y-hh/2+oy}else if(side==='l'){lx=x-11-w;ly=y-hh/2+oy}else if(side==='t'){lx=x-w/2;ly=y-hh-9}else{lx=x-w/2;ly=y+9}
   lx=Math.min(lx,W-w-6);if(mob)lx=Math.max(lx,6);
   const inside=x>-10&&x<W+10&&y>10&&y<H-6;
   const box=[lx,ly,lx+w,ly+hh];const hit=placed.some(q=>box[0]<q[2]+2&&box[2]>q[0]-2&&box[1]<q[3]-5&&box[3]>q[1]+5);
   const show=inside&&!hit&&vis;if(show)placed.push(box);
   b.el.style.transform=`translate(${x}px,${y}px)`;b.el.lastChild.style.transform=`translate(${lx-x}px,${ly-y}px)`;
   const cl='pin'+(show?' lab':'')+(inside&&vis?'':' off')+(k===sel?' sel':'')+(mois>=0?' n'+note(k):'');
   if(b.cl!==cl){b.el.className=b.cl=cl;b.el.tabIndex=inside&&vis?0:-1}}}
 function pas(now){
  raf=0;const dt=Math.min(.034,(now-last)/1000||.016);last=now;let act=false;
  if(intro&&!t0)t0=now;const e=now-t0;
  if(intro&&e>2200)intro=false;if(intro)act=true;
  for(const s of st){let[h,c]=but(s);if(intro&&e<250+s.cx*.95){h=0;c=mix(COL.mer,COL.base,.55)}
   if(REDUIT){s.h=h;s.c=[...c];s.k=c===COL.neutre||c===COL.non?1:0;continue}
   const a=(h-s.h)*120-s.v*13;s.v+=a*dt;s.h=Math.max(0,s.h+s.v*dt);s.c=mix(s.c,c,Math.min(1,dt*8));s.k+=((c===COL.neutre||c===COL.non?1:0)-s.k)*Math.min(1,dt*8);
   if(Math.abs(h-s.h)>.05||Math.abs(s.v)>.1||Math.abs(s.c[1]-c[1])>1)act=true;else{s.h=h}}
  const k=REDUIT?1:1-Math.exp(-dt*5.2);
  for(const p of['x','y','z']){const d=tgt[p]-cam[p];if(Math.abs(d)>(p==='z'?.001:.05)){cam[p]+=d*k;act=true}else cam[p]=tgt[p]}
  const ds=sunT-sun;if(Math.abs(ds)>.004){sun+=ds*(REDUIT?1:Math.min(1,dt*(intro?1.3:4)));act=true}
  dessine();if(act)go()}
 function go(){if(!raf&&W)raf=requestAnimationFrame(pas)}
 cv.addEventListener('click',ev=>{const r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;let m=1e9,q=null;for(const k in bt){const b=bt[k],dx=(b.p[0]-cam.x)*cam.z+W/2-x,dy=(b.p[1]-b.st.h-cam.y)*cam.z+H/2-y,d=Math.hypot(dx,dy);if(d<m){m=d;q=k}}onPick(m<(W<820?46:70)&&q!==sel?q:null)});
 if(matchMedia('(hover:hover)').matches)cv.parentElement.addEventListener('pointermove',e=>{sunT=(e.clientX/innerWidth)*2-1;go()});
 new ResizeObserver(taille).observe(cv);document.fonts&&document.fonts.ready.then(taille);
 return{choisir(k){sel=k;if(k&&!matchMedia('(hover:hover)').matches)sunT=(500-GEO.c[k][0])/500;cadrer()},mois(m){mois=m;if(m>=0&&!matchMedia('(hover:hover)').matches)sunT=m/5.5-1;go()},go}
}
