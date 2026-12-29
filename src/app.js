const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:999px)'),SURVOL=matchMedia('(hover:hover)').matches;
const baseEl=$('base');if(baseEl)baseEl.href=document.baseURI;const RACINE=document.baseURI.split(/[?#]/)[0];
const acc=$('#accueil'),page=$('#page'),tete=$('#tete');let clic=null;
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.i&&!i.dataset.x){i.dataset.x=1;i.removeAttribute('srcset');i.src=SRC[i.dataset.i][0]}},true);
/* le HTML est déjà dans les pages publiées ; on ne remplit que ce qui est vide */
const remplir=(e,f)=>{if(e&&!e.firstElementChild)e.innerHTML=L(f())};

/* ---------- Défilement ---------- */
const mot=$('.mot');
const defile=()=>{const y=scrollY;if(acc&&!acc.hidden&&y<innerHeight&&!CALME)mot.style.transform=`translateY(${y*.42}px)`;if(acc)$('.mont').classList.toggle('dort',y>innerHeight*.9);const f=$('.feuille',acc&&!acc.hidden?acc:page);tete.classList.toggle('plein',!f||f.getBoundingClientRect().top<tete.offsetHeight*.6);
 if(!CALME&&acc&&!acc.hidden){const b=$('#fin').getBoundingClientRect();if(b.top<innerHeight)$('#fin img').style.transform=`translateY(${(Math.min(1,Math.max(0,(innerHeight-b.top)/(innerHeight+b.height)))*13-13).toFixed(2)}%)`}
 const c=$('.corps',page);if(c){const b=c.getBoundingClientRect();tete.style.setProperty('--lu',Math.min(1,Math.max(0,(innerHeight*.6-b.top)/b.height)).toFixed(4))}};
addEventListener('scroll',()=>requestAnimationFrame(defile),{passive:true});

/* ---------- Accueil ---------- */
const points=$('#points'),fiches=$('#fiches'),gal=$('#gal');let cour=null,auto=0;
if(acc){Object.keys(FENTES).forEach(k=>remplir($('#'+k),FENTES[k]));$('#fin img').style.objectPosition='';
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
document.addEventListener('click',e=>{const b=e.target.closest('.rub button');if(b){if(!document.startViewTransition||CALME)return trier(b.dataset.b);const T=$$('.liste .ar');T.forEach((t,i)=>t.style.viewTransitionName='a-'+i);const tr=document.startViewTransition(()=>trier(b.dataset.b));tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''));return}
 const p=e.target.closest('.part');if(!p)return;const u=location.href.split('#s')[0],dit=t=>{p.textContent=t;setTimeout(()=>p.textContent='Partager',2200)};
 if(navigator.share)navigator.share({title:$('h1',page).textContent,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>dit('Lien copié'),()=>dit('Copie impossible'));else dit('Copie impossible')});

/* ---------- Menu ---------- */
const menu=$('#menu'),bm=$('#bm');remplir($('#menu .vs'),pMenu);
const ouvrir=o=>{menu.hidden=!o;bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';document.body.classList.toggle('ouvert',o);document.body.style.overflow=o?'hidden':'';if(o&&!CALME)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.15,1)'})};
bm.onclick=()=>ouvrir(menu.hidden);menu.addEventListener('click',e=>{if(e.target.closest('a'))ouvrir(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){ouvrir(false);bm.focus()}});

/* ---------- Navigation ---------- */
let viser='';const ANCRES=['carte','villes','preparer'],memo={};let ici=null;history.scrollRestoration='manual';
const vers=(e,doux)=>e.scrollIntoView({behavior:doux&&!CALME?'smooth':'auto'});
/* route courante : #/… dans l’aperçu, la vraie adresse sur le site */
const lireRoute=()=>{if(SEUL)return location.hash.slice(2);const c=location.href.startsWith(RACINE)?location.href.slice(RACINE.length).split(/[?#]/)[0].replace(/index\.html$/,'').replace(/\/$/,''):'';return c.replace(/^villes\//,'ville/').replace(/^articles\//,'article/')||location.hash.slice(1)};
function aller(r){memo[ici]=scrollY;if(r==='')memo['']=0;if(SEUL){if(location.hash==='#/'+r)rendre();else location.hash='#/'+r;return}const u=new URL(CHEMIN(r),RACINE);if(!PAGE(r)&&!acc){location.href=u;return}history.pushState(null,'',u);rendre()}
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();const d=s.closest('details');if(d){d.classList.add('net');d.open=false;d.offsetHeight;d.classList.remove('net')}vers(document.getElementById(s.dataset.s),1);return}
 const a=e.target.closest('a[data-r]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;const r=a.dataset.r;e.preventDefault();rub=a.dataset.b||'';viser=a.dataset.vers||'';clic=$('.cad',a);
 if(acc&&!acc.hidden&&(ANCRES.includes(r)||r==='')){history.replaceState(null,'',SEUL?'#/'+r:new URL(CHEMIN(r),RACINE));if(r)vers(document.getElementById(r),1);else scrollTo({top:0,behavior:CALME?'auto':'smooth'});return}
 aller(r)});
let so,bo;function suivre(){so&&so.disconnect();bo&&bo.disconnect();const l=$$('.som a',page);
 if(l.length){so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
 const b=$('.barre',page);if(b){const vu=new Set;bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)});[$('.faits',page),$('#dormir',page),$('.resa',page),$('.suite',page),$('footer')].forEach(e=>bo.observe(e))}}
function rendre(retour){const r=lireRoute(),p=PAGE(r);if(!p&&!acc){location.reload();return}
 const premier=ici===null,deja=premier&&p&&page.firstElementChild;
 const poser=()=>{document.body.dataset.p=p?p.type:'accueil';$$('#tete nav a').forEach(a=>a.toggleAttribute('aria-current',!!p&&a.dataset.r==='articles'&&/^article/.test(r)));
  document.title=p?p.titre:'Ahorita Mexique : le Mexique, ville par ville';
  if(!p){acc.hidden=false;page.hidden=true;page.innerHTML='';ici=r;if(ANCRES.includes(r)&&retour!==true)vers(document.getElementById(r));else scrollTo(0,memo['']||memo[r]||0);ici='';defile();return}
  if(!deja)page.innerHTML=L(p.html());animer(page);if(p.type==='articles'&&rub)trier(rub);
  page.classList.toggle('entre',!premier);if(acc)acc.hidden=true;page.hidden=false;ici=r;scrollTo(0,retour===true?memo[r]||0:0);if(viser&&document.getElementById(viser))vers(document.getElementById(viser));viser='';tete.style.setProperty('--lu',0);const cl=$('[data-co]',page);tete.style.setProperty('--co',cl?getComputedStyle(cl).getPropertyValue('--co'):'');suivre();defile();if(!premier)$('h1',page).focus({preventScroll:true})};
 const c=clic;clic=null;
 if(document.startViewTransition&&!CALME&&!premier){if(c)c.style.viewTransitionName='photo';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poser();const g=!page.hidden&&$('.grande',page);if(g&&c)(g.closest('.lire')?$('img',g):g).style.viewTransitionName='photo'});tr.ready.catch(()=>{});tr.finished.finally(()=>$$('.grande,.grande img').forEach(g=>g.style.viewTransitionName=''))}
 else poser()}
/* ---------- Petites animations à l’arrivée. Les photos restent toujours visibles : seul leur cadrage bouge. ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const animer=r=>$$('h2,.plat .cad,.tu .cad,.ar .cad,#wabi,.cal,.loc,.cote,.grille,.resa',r).forEach(e=>{if(e.tagName==='H2'&&!e.firstElementChild)e.innerHTML=`<span>${e.innerHTML}</span>`;CALME?e.classList.add('vu'):io.observe(e)});
document.addEventListener('touchstart',()=>{},{passive:true});
if(acc){choisir('puerto');filtrer();animer(acc)}
/* « Retour » : on revient là où on était */
if(SEUL){let nav=false;document.addEventListener('click',()=>{nav=true;setTimeout(()=>nav=false,60)},true);addEventListener('hashchange',()=>rendre(!nav))}else addEventListener('popstate',()=>rendre(true));
rendre();
