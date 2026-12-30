const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:999px)'),SURVOL=matchMedia('(hover:hover)').matches;
const baseEl=$('base');if(baseEl)baseEl.href=document.baseURI;const RACINE=document.baseURI.split(/[?#]/)[0];
const acc=$('#accueil'),page=$('#page'),tete=$('#tete');let clic=null;
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.i&&!i.dataset.x){i.dataset.x=1;i.removeAttribute('srcset');i.src=SRC[i.dataset.i][0]}},true);
/* le HTML est déjà dans les pages publiées ; on ne remplit que ce qui est vide */
const remplir=(e,f)=>{if(e&&!e.firstElementChild)e.innerHTML=L(f())};

/* ---------- Défilement ---------- */
const mot=$('.mot');
const defile=()=>{const y=scrollY;if(acc&&!acc.hidden&&y<innerHeight&&!CALME)mot.style.transform=`translateY(${y*.42}px)`;if(acc)$('#une').classList.toggle('dort',y>innerHeight*.9);const f=$('.feuille',acc&&!acc.hidden?acc:page);tete.classList.toggle('plein',!f||f.getBoundingClientRect().top<tete.offsetHeight*.6);
 const c=$('.corps',page);if(c){const b=c.getBoundingClientRect();tete.style.setProperty('--lu',Math.min(1,Math.max(0,(innerHeight*.6-b.top)/b.height)).toFixed(4))}};
addEventListener('scroll',()=>requestAnimationFrame(defile),{passive:true});

/* ---------- Accueil ---------- */
const points=$('#points'),fiches=$('#fiches'),gal=$('#gal');let cour=null,auto=0;
if(acc){Object.keys(FENTES).forEach(k=>remplir($('#'+k),FENTES[k]));
var heure=()=>{const[h,m]=new Intl.DateTimeFormat('fr-FR',{timeZone:'America/Mexico_City',hour:'numeric',minute:'2-digit'}).format().split(':');$('#heure').innerHTML=`Il est ${+h} <i>h</i> ${m} à Mexico`};heure();setInterval(heure,15000);
}
const fi=k=>$(`.fi[data-k=${k}]`);
function choisir(k,glisse=true){if(k===cour)return;const av=cour;cour=k;
 $$('a',points).forEach(a=>a.classList.toggle('sel',a.dataset.k===k));
 $$('.fi').forEach(f=>{f.classList.toggle('sel',f.dataset.k===k);f.classList.toggle('sort',f.dataset.k===av);f.tabIndex=MOB.matches||f.dataset.k===k?0:-1});
 if(av)voler(av,k);const n=TOUR.indexOf(k);$('#rang span').textContent=n+1;$('#rang').style.setProperty('--x',n/11);
 if(MOB.matches&&glisse){auto=Date.now()+1500;const f=fi(k);fiches.scrollTo({left:f.offsetLeft-(fiches.clientWidth-f.offsetWidth)/2,behavior:CALME||!av?'auto':'smooth'})}}
/* un trait part de la ville quittée et rejoint la nouvelle */
function voler(a,b){if(CALME||!points.offsetParent)return;const[x,y]=OU[a],[u,v]=OU[b],d=Math.hypot(u-x,v-y),c=$('#vol');
 c.innerHTML=`<path pathLength="1" d="M${x+20} ${y+20}Q${(x+u)/2+20} ${(y+v)/2+20-d*.28} ${u+20} ${v+20}"/>`;
 c.firstChild.animate([{strokeDashoffset:1},{strokeDashoffset:0,offset:.5},{strokeDashoffset:0,offset:.6},{strokeDashoffset:-1}],{duration:1250,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'})}
const proche=(e,max)=>{const r=$('#relief').getBoundingClientRect();let m=max,q=null;for(const k in OU){const d=Math.hypot((OU[k][0]+20)/1040*r.width+r.left-e.clientX,(OU[k][1]+20)/690*r.height+r.top-e.clientY);if(d<m){m=d;q=k}}return q};
let att;
if(acc){
['touchstart','scrollend'].forEach(t=>fiches.addEventListener(t,()=>auto=0,{passive:true}));
fiches.addEventListener('scroll',()=>{if(Date.now()<auto)return;const c=fiches.scrollLeft+fiches.clientWidth/2;let m=1e9,q;$$('.fi').forEach(f=>{const d=Math.abs(f.offsetLeft+f.offsetWidth/2-c);if(d<m){m=d;q=f.dataset.k}});choisir(q,false)},{passive:true});
if(SURVOL)$('#relief').addEventListener('mousemove',e=>{const q=e.target.closest('span')?.parentNode.dataset.k||proche(e,34);clearTimeout(att);if(q&&q!==cour)att=setTimeout(()=>choisir(q),70)});
points.addEventListener('focusin',e=>{const a=e.target.closest('a');if(a&&a.matches(':focus-visible'))choisir(a.dataset.k)});
/* un appui choisit la ville la plus proche du doigt, un second ouvre le guide */
$('#relief').addEventListener('click',e=>{if(!e.detail)return;const s=e.target.closest('span')?.parentNode.dataset.k,q=s||proche(e,46);if(!q)return;e.preventDefault();e.stopPropagation();if(q!==cour)choisir(q);else{clic=$('.cad',fi(q));aller('ville/'+q)}});
/* toutes les photos de la carte sont prêtes avant qu’on y arrive */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$$('.fi img').forEach(i=>i.loading='eager');o.disconnect()}},{rootMargin:'500px'}).observe(fiches);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('#carte').classList.add('vu');o.disconnect()}},{threshold:.25}).observe($('#relief'));

}

/* ---------- Les villes ---------- */
/* le filtre déplace les vignettes existantes : les photos ne sont jamais rechargées */
function filtrer(){const m=+$('#q-mois').value,e=$('#q-envie').value,ok=k=>(!e||V[k].e.includes(e))&&(m<0||V[k].m[m]!=='0');
 const L=ORD.filter(ok);if(m>=0)L.sort((a,b)=>V[b].m[m]-V[a].m[m]);
 $$('.tu',gal).forEach(t=>{const k=t.dataset.k,i=L.indexOf(k);t.hidden=i<0;t.style.order=i;$('span',t).textContent=m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)});
 $('.vide',gal).hidden=L.length>0;$('.vide',gal).textContent='Aucune ville ne convient. Essayez un autre mois ou une autre envie.';
 const q=$('#compte');if(!CALME&&q.textContent)q.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.75,.15,1)'});
 q.textContent=L.length===12&&m<0?'Et la meilleure période pour chacune.':L.length>1?`${L.length} villes conviennent.`:L.length?'Une ville convient.':''}
if(acc){
$('#q-mois').innerHTML='<option value="-1">N’importe quand</option>'+MOIS.map((m,i)=>`<option value="${i}">${cap(m)}</option>`).join('');
$('#q-envie').innerHTML='<option value="">Un peu de tout</option><option>Plage</option><option>Culture</option><option>Montagne</option>';
$('#choix').addEventListener('change',()=>{if(!document.startViewTransition||CALME)return filtrer();const T=$$('.tu',gal);T.forEach(t=>t.style.viewTransitionName='v-'+t.dataset.k);const tr=document.startViewTransition(filtrer);tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''))});
}

/* ---------- Articles : rubriques et partage ---------- */
let rub='';
function trier(b){rub=b;$$('.rub button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===b));$$('.liste .ar').forEach(a=>a.hidden=!!b&&a.dataset.rub!==b)}
document.addEventListener('click',e=>{const b=e.target.closest('.rub button');if(b){if(!document.startViewTransition||CALME)return trier(b.dataset.b);const T=$$('.liste .ar');T.forEach((t,i)=>t.style.viewTransitionName='a-'+i);const tr=document.startViewTransition(()=>trier(b.dataset.b));tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''));return}});
/* Partager : la feuille du téléphone, sinon la copie. Dans une fiche, c'est l'adresse du plat. */
document.addEventListener('click',e=>{const p=e.target.closest('.o-p');if(!p)return;const f=p.closest('.fp'),u=location.href.split(f?'\n':'#s')[0],titre=$('h2,h1',f||page).textContent+(f?', cuisine du Mexique':''),dit=t=>{const s=$('span',p);s.textContent=t;setTimeout(()=>s.textContent='Partager',2200)};
 if(navigator.share)navigator.share({title:titre,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>dit('Lien copié'),()=>dit('Copie impossible'));else dit('Copie impossible')});

/* ---------- Menu ---------- */
const menu=$('#menu'),bm=$('#bm');remplir($('#menu .vs'),pMenu);remplir($('.feux'),pFeux);
let ferme;const ouvrir=(o,doux)=>{if(ferme){ferme.cancel();ferme=null}if(!o&&doux&&!CALME){ferme=menu.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:320,easing:'cubic-bezier(.6,0,.7,.2)',fill:'forwards'});ferme.onfinish=()=>{menu.hidden=true;ferme.cancel();ferme=null}}else menu.hidden=!o;
 if(o){menu.scrollTop=0;$$('a[data-r]',menu).forEach(a=>{const r=a.dataset.r,n=ici||'',m=r===n||(/s$/.test(r)&&n.startsWith(r.slice(0,-1)+'/'));m?a.setAttribute('aria-current',r===n?'page':'true'):a.removeAttribute('aria-current')});const c=$('.vs [aria-current]',menu),v=$('.vs',menu);v.scrollLeft=c?c.offsetLeft-v.offsetLeft-20:0}
 $$('main,footer').forEach(e=>e.inert=o);bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';document.body.classList.toggle('ouvert',o);document.body.style.overflow=o?'hidden':'';if(o&&!CALME)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.15,1)'})};
matchMedia('(min-width:1000px)').addEventListener('change',e=>{if(e.matches&&!menu.hidden)ouvrir(false)});bm.onclick=()=>ouvrir(menu.hidden||!!ferme,true);menu.addEventListener('click',e=>{if(e.target.closest('a'))ouvrir(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){ouvrir(false,true);bm.focus()}});

/* ---------- Navigation ---------- */
let viser='';const ANCRES=['carte','preparer'],memo={};let ici=null;history.scrollRestoration='manual';
const vers=(e,doux)=>e.scrollIntoView({behavior:doux&&!CALME?'smooth':'auto'});
/* route courante : #/… dans l’aperçu, la vraie adresse sur le site */
const lireRoute=()=>{if(SEUL)return location.hash.slice(2);const c=location.href.startsWith(RACINE)?location.href.slice(RACINE.length).split(/[?#]/)[0].replace(/index\.html$/,'').replace(/\/$/,''):'';return c.replace(/^villes\/(.+)$/,(_,s)=>'ville/'+(DESLUG[s]||s)).replace(/^articles\//,'article/').replace(/^voyages\//,'voyage/')||location.hash.slice(1)};
function aller(r){memo[ici]=scrollY;if(r==='')memo['']=0;if(SEUL){if(location.hash==='#/'+r)rendre();else location.hash='#/'+r;return}const u=new URL(CHEMIN(r),RACINE);if(!PAGE(r)&&!acc){location.href=u;return}history.pushState(null,'',u);rendre()}
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();const d=s.closest('details');if(d){d.classList.add('net');d.open=false;d.offsetHeight;d.classList.remove('net')}vers(document.getElementById(s.dataset.s),1);return}
 const a=e.target.closest('a[data-r]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;const r=a.dataset.r;e.preventDefault();rub=a.dataset.b||'';viser=a.dataset.vers||'';clic=$('.cad',a);
 if(acc&&!acc.hidden&&(ANCRES.includes(r)||r==='')){history.replaceState(null,'',SEUL?'#/'+r:new URL(CHEMIN(r),RACINE));if(r)vers(document.getElementById(r),1);else scrollTo({top:0,behavior:CALME?'auto':'smooth'});return}
 aller(r)});
let so,bo;function suivre(){so&&so.disconnect();bo&&bo.disconnect();const l=$$('.som a',page);
 if(l.length){so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
 const b=$('.barre',page);if(b){const vu=new Set;bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)});[$('.faits',page),$('#dormir',page),$('.suite',page),$('footer')].filter(Boolean).forEach(e=>bo.observe(e))}}
function rendre(retour){const r=lireRoute(),p=PAGE(r);if(!p&&!acc){location.reload();return}
 const premier=ici===null,deja=premier&&p&&page.firstElementChild;
 const poser=()=>{document.body.dataset.p=p?p.type:'accueil';$$('#tete nav a').forEach(a=>a.toggleAttribute('aria-current',!!p&&(a.dataset.r==='articles'&&/^article/.test(r))||(a.dataset.r==='voyages'&&/^voyage/.test(r))||(a.dataset.r==='villes'&&/^ville/.test(r))||a.dataset.r===r));
  document.title=p?p.titre:ACC;
  if(!p){acc.hidden=false;page.hidden=true;page.innerHTML='';ici=r;if(ANCRES.includes(r)&&retour!==true)vers(document.getElementById(r));else scrollTo(0,memo['']||memo[r]||0);ici='';defile();document.dispatchEvent(new Event('page'));return}
  if(!deja)page.innerHTML=L(p.html());animer(page);if(p.type==='articles'&&rub)trier(rub);
  page.classList.toggle('entre',!premier);if(acc)acc.hidden=true;page.hidden=false;ici=r;scrollTo(0,retour===true?memo[r]||0:0);if(viser&&document.getElementById(viser))vers(document.getElementById(viser));viser='';tete.style.setProperty('--lu',0);const cl=$('[data-co]',page);tete.style.setProperty('--co',cl?getComputedStyle(cl).getPropertyValue('--co'):'');suivre();voyager();carnet();dater();defile();document.dispatchEvent(new Event('page'));if(!premier)$('h1',page).focus({preventScroll:true})};
 const c=clic;clic=null;
 if(document.startViewTransition&&!CALME&&!premier){if(c)c.style.viewTransitionName='photo';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poser();const g=!page.hidden&&$('.grande',page);if(g&&c)(g.closest('.lire')?$('img',g):g).style.viewTransitionName='photo'});tr.ready.catch(()=>{});tr.finished.finally(()=>$$('.grande,.grande img').forEach(g=>g.style.viewTransitionName=''))}
 else poser()}
/* ---------- Petites animations à l’arrivée. Les photos restent toujours visibles : seul leur cadrage bouge. ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const animer=r=>$$('h2:not(.lv h2):not(.cu-t h2),.trace,.plat .cad,.tu .cad,.ar .cad,#wabi,.cal,.loc,.cote,.grille,.resa',r).forEach(e=>{if(e.tagName==='H2'&&!e.firstElementChild)e.innerHTML=`<span>${e.innerHTML}</span>`;CALME?e.classList.add('vu'):io.observe(e)});
document.addEventListener('touchstart',()=>{},{passive:true});
if(acc){choisir('puerto');filtrer();animer(acc)}
io.observe($('.terre-nuit'));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){e[0].target.classList.add('vu');o.disconnect()}}).observe($('.oswald'));
/* « Retour » : on revient là où on était */
if(SEUL){let nav=false;document.addEventListener('click',()=>{nav=true;setTimeout(()=>nav=false,60)},true);addEventListener('hashchange',()=>rendre(!nav))}else addEventListener('popstate',()=>rendre(true));

/* ---------- Carnet : une liste d'identifiants, gardée dans le navigateur ---------- */
const versHTML=L;let garde=[];try{garde=JSON.parse(localStorage.getItem('carnet')||'[]').filter(i=>LIEUX[i])}catch{}
const ecrit=()=>{try{localStorage.setItem('carnet',JSON.stringify(garde))}catch{}};
const recu=()=>SEUL?[]:decodeURIComponent(location.hash.slice(1)).split(',').filter(i=>LIEUX[i]);
function carnet(){$$('.gar').forEach(b=>b.setAttribute('aria-pressed',garde.includes(b.dataset.g)));const n=$('#bk span');n.hidden=!garde.length;n.textContent=garde.length;$('#bk').setAttribute('aria-label',garde.length?`Mon carnet, ${garde.length} adresse${garde.length>1?'s':''}`:'Mon carnet');
 const l=$('#c-liste',page);if(!l)return;const R=recu(),neuf=R.filter(i=>!garde.includes(i)),L=R.length?R:garde;l.innerHTML=(neuf.length?`<p class="recu"><span>On vous a envoyé ce carnet : ${R.length} adresse${R.length>1?'s':''}.</span><button type="button" class="bt2" id="c-plus">Tout ajouter au mien</button></p>`:'')+versHTML(pListe(L));$('#c-vide').hidden=L.length>0;$('#c-act').hidden=!garde.length;$('#c-lien').hidden=SEUL;$$('.gar',l).forEach(b=>b.setAttribute('aria-pressed',garde.includes(b.dataset.g)));$$('h2',l).forEach(h=>h.classList.add('vu'));dater()}
document.addEventListener('click',e=>{const g=e.target.closest('.gar');if(g){const i=g.dataset.g;garde=garde.includes(i)?garde.filter(x=>x!==i):[...garde,i];ecrit();
  if(garde.includes(i)&&!CALME)g.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.75,.15,1)'});
  carnet();return}
 if(e.target.id==='c-plus'){garde=[...new Set([...garde,...recu()])];ecrit();history.replaceState(null,'',new URL(CHEMIN('carnet'),RACINE));carnet()}
 if(e.target.id==='c-imp')print();
 if(e.target.id==='c-lien'){const b=e.target,u=new URL(CHEMIN('carnet'),RACINE)+'#'+garde.join(','),dit=t=>{b.textContent=t;setTimeout(()=>b.textContent='Copier le lien du carnet',2200)};navigator.clipboard?navigator.clipboard.writeText(u).then(()=>dit('Lien copié'),()=>dit('Copie impossible')):dit('Copie impossible')}});

/* ---------- Dates : choisies une fois, reportées sur tous les liens Booking ---------- */
let S={v:2};try{S={v:2,...JSON.parse(localStorage.getItem('dates')||'{}')}}catch{}
const iso=(d,n=0)=>{const x=new Date(d+'T12:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)},auj=()=>new Intl.DateTimeFormat('en-CA').format(new Date());
if(S.a&&S.a<auj())S={v:S.v};
const du=(a,d)=>{const[,m,j]=a.split('-').map(Number),[,n,l]=d.split('-').map(Number),J=x=>x===1?'1er':x;return m===n?`du ${J(j)} au ${J(l)} ${MOIS[m-1]}`:`du ${J(j)} ${MOIS[m-1]} au ${J(l)} ${MOIS[n-1]}`};
function dater(){const ok=S.a&&S.d;
 $$('[data-d]',page).forEach(c=>{const k=c.dataset.d;if(k==='v')c.value=S.v;else{c.value=S[k]||'';c.min=k==='d'&&S.a?iso(S.a,1):auj();c.parentNode.classList.toggle('nul',!S[k])}});
 $$('a[data-b]').forEach(l=>{const u=new URL(l.href),n=+l.dataset.n,a=S.a&&(n?iso(S.a,+l.dataset.j):S.a),d=n?a&&iso(a,n):S.d;for(const[k,v]of[['checkin',a&&d&&a],['checkout',a&&d],['group_adults',a&&d&&S.v],['no_rooms',a&&d&&Math.ceil(S.v/2)]])v?u.searchParams.set(k,v):u.searchParams.delete(k);l.href=u});
 $$('.px').forEach(p=>p.textContent=ok?'Voir les prix '+du(S.a,S.d):p.dataset.t);
 $$('.jours[data-n]',page).forEach(p=>{p.dataset.t??=p.textContent;const n=+p.dataset.n,a=S.a&&iso(S.a,+p.dataset.j);p.textContent=a?cap(du(a,iso(a,n)))+`, ${n} nuit${n>1?'s':''}`:p.dataset.t});
 const dv=$('.dv',page);if(dv)dv.textContent=S.a?'Les liens d’hôtels ouvrent Booking.com aux bonnes dates, étape par étape.':'Les dates de chaque étape et les prix des hôtels suivront.'}
document.addEventListener('change',e=>{const c=e.target.closest('[data-d]');if(!c)return;const k=c.dataset.d;S[k]=k==='v'?+c.value:c.value;if(k!=='v'){if(S.a&&(!S.d||S.d<=S.a))S.d=iso(S.a,3);if(!S.a)delete S.d}try{localStorage.setItem('dates',JSON.stringify(S))}catch{}dater()});
document.addEventListener('submit',e=>{if(e.target.matches('.dates'))e.preventDefault()});

/* ---------- Voyages : la phrase, la liste et la carte ---------- */
let oe;const REP={'7':[5,8],'10':[9,11],'14':[12,16],'21':[18,30]};
function tracer(x){const c=$('#p-carte',page);if(!c||c.dataset.v===x)return;const av=$('svg',c),de=av.getAttribute('viewBox').split(' ').map(Number),L=villesV(x),a=CADRE(L,1.24);c.dataset.v=x;c.style.cssText=co(T[x].c);$$('.lv',page).forEach(l=>l.classList.toggle('sel',l.dataset.v===x));
 const fin=()=>{if(c.dataset.v!==x)return;c.innerHTML=TRACE(L,1.24,1);c.classList.remove('vu');c.offsetWidth;c.classList.add('vu')};if(CALME)return fin();
 $$('i',c).forEach(i=>i.remove());$('g',av).innerHTML='';const t0=performance.now();(function pas(t){if(c.dataset.v!==x)return;const p=Math.min(1,(t-t0)/620),q=1-Math.pow(1-p,3);av.setAttribute('viewBox',de.map((n,i)=>n+(a[i]-n)*q).join(' '));p<1?requestAnimationFrame(pas):fin()})(t0)}
function composer(){const j=$('#p-j').value,m=$('#p-m').value,e=$('#p-e').value,dur=x=>!j||(T[x].j>=REP[j][0]&&T[x].j<=REP[j][1]),env=x=>!e||T[x].e.includes(e),sai=x=>m===''||noteV(x,+m)>0,tri=L=>m===''?L:L.sort((a,b)=>noteV(b,+m)-noteV(a,+m));
 let L=tri(tours.filter(x=>dur(x)&&env(x)&&sai(x))),dit=L.length>1?`${L.length} voyages conviennent.`:'Un voyage convient.';
 if(!L.length){L=tri(tours.filter(x=>env(x)&&sai(x))).sort((a,b)=>Math.abs(T[a].j-(+j||10))-Math.abs(T[b].j-(+j||10))).slice(0,3);dit=L.length?'Rien d’exact. Voici ce qui s’en approche le plus.':'Ce mois est déconseillé pour cette envie. Essayez-en un autre.'}
 if(!j&&m===''&&!e)dit=`${tours.length} voyages étape par étape, avec les trajets et les hôtels.`;
 const f=()=>{$$('.lv',page).forEach(l=>{const i=L.indexOf(l.dataset.v);l.hidden=i<0;l.style.order=i;$('.quand',l).textContent=m===''?cap(moisV(l.dataset.v)):NIV[noteV(l.dataset.v,+m)]+' '+en(m)});$('#p-dit').textContent=dit};f();if(L[0])tracer(L[0])}
function voyager(){oe&&oe.disconnect();const f=$('#phrase',page);
 if(f){f.addEventListener('submit',e=>e.preventDefault());f.addEventListener('change',composer);const li=$('.listev',page);tracer(tours[0]);$('.lv',page).classList.add('sel');
  if(SURVOL)li.addEventListener('mouseover',e=>{const a=e.target.closest('.lv');if(a)tracer(a.dataset.v)});li.addEventListener('focusin',e=>{const a=e.target.closest('.lv');if(a)tracer(a.dataset.v)});
  let pret=0;oe=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&pret)tracer(e.target.dataset.v)}),{rootMargin:MOB.matches?'-62% 0px -30% 0px':'-30% 0px -55% 0px'});$$('.lv',li).forEach(l=>oe.observe(l));setTimeout(()=>pret=1,400)}
 const r=$('.route',page);if(r){oe=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.trace .et',r).forEach(i=>i.classList.toggle('sel',i.dataset.e===e.target.dataset.e))}),{rootMargin:MOB.matches?'-58% 0px -30% 0px':'-35% 0px -50% 0px'});$$('.etape',r).forEach(e=>oe.observe(e))}}

/* ---------- Recherche ---------- */
const ch=$('#cherche'),cq=$('#c-q'),cr=$('#c-r'),nu=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').toLowerCase();let IDX,avant;
const index=()=>IDX??=[...ORDRE.map(k=>[V[k].n,'Guide de ville','ville/'+k,'',V[k].t+' '+V[k].r+' '+V[k].e.join(' '),5]),...tours.map(x=>[T[x].t,'Voyage','voyage/'+x,'',T[x].d+' '+villesV(x).map(k=>V[k].n).join(' '),4]),...ids.map(a=>[A[a].t,'Article','article/'+a,'',A[a].d+' '+A[a].e.join(' '),4]),
 ...ORDRE.map(k=>[D[k].q[0],'Spécialité, '+V[k].n,'ville/'+k,'manger',D[k].q[1],3]),['Sécurité','Avis officiels par État','securite','','dangereux danger police homicides zones déconseillées '+Object.values(ETATS).map(e=>e[0]).join(' '),5],['Cuisine',NPLATS+' plats','cuisine','','manger nourriture',5],...PLATS.flatMap(r=>r[4].map(p=>[p[0],'Plat, '+r[0],'cuisine','plat-'+nomId(p[0]),p[1],3])),...Object.values(LIEUX).map(l=>[l.n,{voir:'À voir',dormir:'Hôtel',manger:'Restaurant'}[l.g]+', '+V[l.k].n,'ville/'+l.k,l.g,l.t+' '+l.o,2])].map(x=>[...x,nu(x[0]),nu(x[0]+' '+x[1]+' '+x[4])]);
function chercher(){const M=nu(cq.value).split(/\s+/).filter(Boolean);if(!M.length){cr.innerHTML=L(`<p>Par exemple</p><ul>${[['Oaxaca','ville/oaxaca'],['Deux semaines','voyage/mexico-oaxaca-puerto-14-jours'],['Les baleines','article/baleines-au-mexique'],['Le budget','article/budget-voyage-mexique']].map(([n,r])=>`<li><a href="#/${r}"><b>${n}</b></a></li>`).join('')}</ul>`);return}
 const R=index().map(x=>{let s=0;for(const m of M){const d=x[6].startsWith(m)?6:(' '+x[6]).includes(' '+m)?4:x[6].includes(m)?2:(' '+x[7]).includes(' '+m)?1:-99;s+=d}return[s*3+x[5],x]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,12);
 cr.innerHTML=R.length?L(`<ul>${R.map(([,x])=>`<li><a href="#/${x[2]}"${x[3]?` data-vers="${x[3]}"`:''}><b>${x[0]}</b><span>${x[1]}</span></a></li>`).join('')}</ul>`):'<p>Rien trouvé. Essayez le nom d’une ville ou d’un plat.</p>'}
const fouiller=o=>{if(o===!ch.hidden)return;if(o){avant=document.activeElement;if(!menu.hidden)ouvrir(false)}ch.hidden=!o;document.body.style.overflow=o?'hidden':'';if(o){cq.value='';chercher();cq.focus();if(!CALME)ch.animate([{opacity:0},{opacity:1}],{duration:220})}else avant&&avant.focus({preventScroll:true})};
$('#bc').onclick=()=>fouiller(true);$('#c-x').onclick=()=>fouiller(false);cq.oninput=chercher;$('form',ch).onsubmit=e=>{e.preventDefault();const a=$('a',cr);if(a&&cq.value.trim())a.click()};
ch.addEventListener('click',e=>{if(e.target===ch)fouiller(false);else if(e.target.closest('a'))ch.hidden=true,document.body.style.overflow=''});
ch.addEventListener('keydown',e=>{const F=[cq,...$$('a',cr),$('#c-x')],i=F.indexOf(document.activeElement);if(e.key==='Escape')fouiller(false);else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();F[(i+(e.key==='ArrowDown'?1:-1)+F.length-1)%(F.length-1)].focus()}else if(e.key==='Tab'){e.preventDefault();F[(i+(e.shiftKey?-1:1)+F.length)%F.length].focus()}});
addEventListener('keydown',e=>{if(e.key==='/'&&ch.hidden&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();fouiller(true)}});

if(document.body.dataset.p==='perdu'){tete.classList.add('plein');ici='perdu';carnet()}else rendre();
