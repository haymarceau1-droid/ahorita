const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:999px)'),SURVOL=matchMedia('(hover:hover)').matches;
const NIV=['À éviter','Possible','Idéal'],cap=s=>s[0].toUpperCase()+s.slice(1);
const ext='target="_blank" rel="sponsored nofollow noopener"';
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
/* Photos : vraie balise <img> avec src. grand = photo plein écran. Si un fichier échoue, on tente l’autre taille. */
const FOC={lapaz:'70% 50%',tulum:'80% 40%',vallarta:'66% 40%',mexico:'50% 60%',merida:'38% 50%',cancun:'58% 40%',puerto:'62% 60%',oaxaca:'8% 40%',monterrey:'66% 60%',veracruz:'52% 50%',playa:'42% 40%',wabi:'50% 50%'};
const IMG=(k,z='100vw',grand)=>{const p=P[k],[a,b]=SRC[k];return`<img src="${grand&&SEUL?a:b}"${SEUL?'':` srcset="${b} 760w, ${a} ${p.w}w" sizes="${z}"`} width="${p.w}" height="${p.h}" alt="${p.l}" style="object-position:${FOC[k]};--b:${p.c}"${grand||SEUL?'':' loading="lazy"'} data-i="${k}">`};
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.i&&!i.dataset.x){i.dataset.x=1;i.removeAttribute('srcset');i.src=SRC[i.dataset.i][0]}},true);
const LIG=n=>n==='La Paz'?[n]:n==='Playa del Carmen'?['Playa del','Carmen']:n.split(' ');
const flc='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6.500 4H16v9.500"/></svg>';
const lieu=k=>`left:${(OU[k][0]+20)/10.4}%;top:${(OU[k][1]+20)/6.9}%`;

/* ---------- Ouverture : le nom se couche derrière le volcan quand on descend ---------- */
const mot=$('.mot'),tete=$('#tete');
const defile=()=>{const y=scrollY;if(!acc.hidden&&y<innerHeight&&!CALME)mot.style.transform=`translateY(${y*.42}px)`;$('.mont').classList.toggle('dort',y>innerHeight*.9);const f=$('.feuille',acc.hidden?page:acc);tete.classList.toggle('plein',!f||f.getBoundingClientRect().top<tete.offsetHeight*.6);
 if(!CALME&&!acc.hidden){const b=$('#fin').getBoundingClientRect();if(b.top<innerHeight)$('#fin img').style.transform=`translateY(${(Math.min(1,Math.max(0,(innerHeight-b.top)/(innerHeight+b.height)))*13-13).toFixed(2)}%)`}
 const c=$('.corps',page);if(c){const b=c.getBoundingClientRect();tete.style.setProperty('--lu',Math.min(1,Math.max(0,(innerHeight*.6-b.top)/b.height)).toFixed(4))}};
addEventListener('scroll',()=>requestAnimationFrame(defile),{passive:true});
const heure=()=>{const[h,m]=new Intl.DateTimeFormat('fr-FR',{timeZone:'America/Mexico_City',hour:'numeric',minute:'2-digit'}).format().split(':');$('#heure').innerHTML=`Il est ${+h} <i>h</i> ${m} à Mexico`};heure();setInterval(heure,15000);

/* ---------- Carte ---------- */
const TOUR=['puerto','oaxaca','mexico','guadalajara','vallarta','lapaz','monterrey','veracruz','merida','cancun','playa','tulum'];
/* place du nom : o à gauche, n au-dessus. m… : variante au téléphone, mc = nom affiché une fois choisi */
const ANC={vallarta:'o',lapaz:'o me',merida:'n mo',cancun:'mn',playa:'mo mc',tulum:'mo mc',guadalajara:'n',mexico:'n',puerto:'mb'};
const points=$('#points'),fiches=$('#fiches');let cour=null,auto=0;
points.innerHTML=TOUR.map((k,i)=>`<a href="#/ville/${k}" data-k="${k}" class="${ANC[k]||''}" style="${lieu(k)};--i:${i}"><i></i><span>${V[k].n}</span></a>`).join('');
fiches.innerHTML=TOUR.map(k=>`<a class="fi" href="#/ville/${k}" data-k="${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'(max-width:999px) 82vw, 430px')}</div><div><h3>${V[k].n}</h3><p>${V[k].t}</p><span class="li">Lire le guide</span></div></a>`).join('');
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
['touchstart','scrollend'].forEach(t=>fiches.addEventListener(t,()=>auto=0,{passive:true}));
fiches.addEventListener('scroll',()=>{if(Date.now()<auto)return;const c=fiches.scrollLeft+fiches.clientWidth/2;let m=1e9,q;$$('.fi').forEach(f=>{const d=Math.abs(f.offsetLeft+f.offsetWidth/2-c);if(d<m){m=d;q=f.dataset.k}});choisir(q,false)},{passive:true});
const proche=(e,max)=>{const r=$('#relief').getBoundingClientRect();let m=max,q=null;for(const k in OU){const d=Math.hypot((OU[k][0]+20)/1040*r.width+r.left-e.clientX,(OU[k][1]+20)/690*r.height+r.top-e.clientY);if(d<m){m=d;q=k}}return q};
let att;if(SURVOL)$('#relief').addEventListener('mousemove',e=>{const q=e.target.closest('span')?.parentNode.dataset.k||proche(e,34);clearTimeout(att);if(q&&q!==cour)att=setTimeout(()=>choisir(q),70)});
points.addEventListener('focusin',e=>{const a=e.target.closest('a');if(a&&a.matches(':focus-visible'))choisir(a.dataset.k)});
/* un appui choisit la ville la plus proche du doigt, un second ouvre le guide */
$('#relief').addEventListener('click',e=>{if(!e.detail)return;const s=e.target.closest('span')?.parentNode.dataset.k,q=s||proche(e,46);if(!q)return;e.preventDefault();e.stopPropagation();if(q!==cour)choisir(q);else{clic=$('.cad',fi(q));location.hash='#/ville/'+q}});
/* toutes les photos de la carte sont prêtes avant qu’on y arrive */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$$('.fi img').forEach(i=>i.loading='eager');o.disconnect()}},{rootMargin:'500px'}).observe(fiches);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('#carte').classList.add('vu');o.disconnect()}},{threshold:.25}).observe($('#relief'));

/* ---------- Les villes ---------- */
const en=m=>'en '+MOIS[m],ORD=['lapaz','puerto','oaxaca','tulum','guadalajara','mexico','cancun','vallarta','merida','monterrey','veracruz','playa'];
const tuile=(k,m,z)=>`<a class="tu" href="#/ville/${k}" data-k="${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,z)}</div><b>${V[k].n}</b><span>${m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)}</span></a>`;
$('#q-mois').innerHTML='<option value="-1">N’importe quand</option>'+MOIS.map((m,i)=>`<option value="${i}">${cap(m)}</option>`).join('');
$('#q-envie').innerHTML='<option value="">Un peu de tout</option><option>Plage</option><option>Culture</option><option>Montagne</option>';
/* le filtre déplace les vignettes existantes : les photos ne sont jamais rechargées */
const gal=$('#gal');gal.innerHTML=ORD.map(k=>tuile(k,-1,'(max-width:999px) 80vw, 40vw')).join('')+'<p class="vide" hidden></p>';
function filtrer(){const m=+$('#q-mois').value,e=$('#q-envie').value,ok=k=>(!e||V[k].e.includes(e))&&(m<0||V[k].m[m]!=='0');
 const L=ORD.filter(ok);if(m>=0)L.sort((a,b)=>V[b].m[m]-V[a].m[m]);
 $$('.tu',gal).forEach(t=>{const k=t.dataset.k,i=L.indexOf(k);t.hidden=i<0;t.style.order=i;$('span',t).textContent=m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)});
 $('.vide',gal).hidden=L.length>0;$('.vide',gal).textContent='Aucune ville ne convient. Essayez un autre mois ou une autre envie.';
 const q=$('#compte');if(!CALME&&q.textContent)q.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.75,.15,1)'});
 q.textContent=L.length===12&&m<0?'Et la meilleure période pour chacune.':L.length>1?`${L.length} villes conviennent.`:L.length?'Une ville convient.':''}
$('#choix').addEventListener('change',()=>{if(!document.startViewTransition||CALME)return filtrer();const T=$$('.tu',gal);T.forEach(t=>t.style.viewTransitionName='v-'+t.dataset.k);const tr=document.startViewTransition(filtrer);tr.ready.catch(()=>{});tr.finished.finally(()=>T.forEach(t=>t.style.viewTransitionName=''))});

/* ---------- Articles, conseils ---------- */
const ids=Object.keys(A);
$('#arts').innerHTML=ids.map((id,i)=>`<a class="ar" href="#/article/${id}"><div class="cad" style="--b:${P[A[id].s].c}">${IMG(A[id].s,i?'(max-width:999px) 230px, 34vw':'(max-width:999px) 110vw, 58vw')}</div><div><h3>${A[id].t}</h3><p>${A[id].d}</p></div></a>`).join('');
$('#wabi').innerHTML=IMG('wabi','(max-width:999px) 110vw, 50vw')+`<figcaption>${P.wabi.l}</figcaption>`;
$('#fin').innerHTML=IMG('veracruz','100vw');$('#fin img').style.objectPosition='';
$('#faq').innerHTML=PREP.map(([q,r],i)=>`<details name="faq"${i?'':' open'}><summary><h3>${q}</h3></summary><p>${r}</p></details>`).join('');

/* ---------- Blocs des guides ---------- */
const offres=n=>[[LIENS.hotel(n),'Hôtels','Booking.com'],[LIENS.activite(n),'Excursions','GetYourGuide'],[LIENS.voiture(),'Voitures','Discover Cars']];
const RESA=k=>`<aside class="resa"><h3>Réserver à ${V[k].n}</h3>${offres(V[k].n).map(([u,a,b])=>`<a href="${u}" ${ext}><b>${a}</b><span>${b}</span>${flc}</a>`).join('')}<p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const CAL=k=>`<ol class="cal">${MOIS.map((m,i)=>`<li class="n${V[k].m[i]}" style="--i:${i}"><span>${MC[i]}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map((n,i)=>`<td class="n${n}" style="--i:${i}"><i></i><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leg"><span class="n2"><i></i>Idéal</span><span class="n1"><i></i>Possible</span><span class="n0"><i></i>À éviter</span></p>`;
const COTE=()=>`<figure class="cote"><div><b>Cancún</b><i></i><span>68 km</span><i></i><b>Playa del Carmen</b><i></i><span>63 km</span><i></i><b>Tulum</b></div></figure>`;
const autres=L=>`<div class="autres" style="--q:${Math.max(2,L.length)}">${L.map(k=>tuile(k,-1,'(max-width:999px) 90vw, 45vw')).join('')}</div>`;
function pVille(k){const v=V[k],i=TOUR.indexOf(k),sv=[1,2,3].map(n=>TOUR[(i+n)%12]),ar=ids.filter(a=>A[a].v.includes(k)),L=LIG(v.n);
 return`<article class="ville"><header class="ouv" style="--b:${P[k].c}"><figure class="grande">${IMG(k,'(max-width:999px) 200vw, 100vw',1)}</figure><div class="ti"><h1 tabindex="-1" style="--n:${v.n.length};--l:${Math.max(...L.map(x=>x.length))}">${L.join(' <br>')}</h1><p>${v.t}</p></div></header>
 <div class="feuille"><div class="dedans"><dl class="faits"><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Quand</dt><dd>${cap(bons(k))}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div></dl>
 <div class="pres"><p class="chapo">${v.i}</p><div class="loc"><img src="${CARTE}" width="1040" height="690" alt="Position de ${v.n} sur la carte"><i style="${lieu(k)}"></i></div></div>
 <section class="faire"><h2>À faire</h2><div>${v.f.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
 <section><h2>Mois par mois</h2>${CAL(k)}<p class="savoir">${v.k}</p></section>
 ${RESA(k)}
 ${ar.length?`<section class="faire"><h2>À lire aussi</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3><p>${A[a].d}</p></a>`).join('')}</div></section>`:''}
 <section class="suite"><h2>Ensuite</h2>${autres(sv)}</section><p class="credit">Photo : ${P[k].l}, ${P[k].a}, <a href="#/credits">${P[k].li}</a></p></div></div>
 <nav class="barre" aria-label="Réserver">${offres(v.n).map(([u,a])=>`<a href="${u}" ${ext}>${a}</a>`).join('')}</nav></article>`}
function pArt(id){const a=A[id];return`<article class="lire"><header><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p></header><figure class="grande">${IMG(a.s,'(max-width:999px) 130vw, 94vw',1)}<figcaption>${P[a.s].l}. Photo ${P[a.s].a}, <a href="#/credits">${P[a.s].li}</a></figcaption></figure>
 <div class="deux"><nav class="som" aria-label="Sommaire"><ol>${a.som.map(([i,t])=>`<li><a href="#${i}" data-s="${i}">${t}</a></li>`).join('')}</ol></nav><div class="corps">${a.h()}</div></div>
 <section class="suite"><h2>${a.v.length>1?'Les guides':'Le guide'}</h2>${autres(a.v)}</section></article>`}
const pCred=()=>`<article class="lire cred"><header><h1 tabindex="-1">Crédits photo</h1><p>Les photos viennent de Wikimedia Commons. Elles ont été recadrées et leurs couleurs retravaillées ; le volcan de l’accueil a été détouré et placé sur un ciel recomposé. Les versions modifiées des photos « BY-SA » restent sous la même licence.</p></header><ul>${Object.values(P).map(p=>{const[,t,v]=p.li.match(/CC (BY(?:-SA)?) ([\d.]+)/);return`<li><b>${p.l}</b><span>${p.a}</span><span><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Original</a> <a href="https://creativecommons.org/licenses/${t.toLowerCase()}/${v}/deed.fr" target="_blank" rel="noopener">${p.li}</a></span></li>`}).join('')}</ul></article>`;

/* ---------- Menu ---------- */
const menu=$('#menu'),bm=$('#bm');$('#menu .vs').innerHTML=ORDRE.slice().sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map((k,i)=>`<a href="#/ville/${k}" style="--i:${i}">${V[k].n}</a>`).join('');
const ouvrir=o=>{menu.hidden=!o;bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';document.body.classList.toggle('ouvert',o);document.body.style.overflow=o?'hidden':'';if(o&&!CALME)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.15,1)'})};
bm.onclick=()=>ouvrir(menu.hidden);menu.addEventListener('click',e=>{if(e.target.closest('a'))ouvrir(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){ouvrir(false);bm.focus()}});

/* ---------- Navigation ---------- */
const acc=$('#accueil'),page=$('#page');let clic=null,ypos=0,avant='';const ANCRES=['carte','villes','articles','preparer'];
const vers=(e,doux)=>e.scrollIntoView({behavior:doux&&!CALME?'smooth':'auto'});
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();vers(document.getElementById(s.dataset.s),1);return}
 const a=e.target.closest('a[href^="#/"]');if(!a)return;clic=$('.cad',a);const h=a.getAttribute('href'),t=h.split('/')[1];
 if(!acc.hidden&&(ANCRES.includes(t)||h==='#/')){e.preventDefault();history.replaceState(null,'',h);if(h==='#/')scrollTo({top:0,behavior:CALME?'auto':'smooth'});else vers(document.getElementById(t),1)}});
let so,bo;function suivre(){so&&so.disconnect();bo&&bo.disconnect();const l=$$('.som a',page);
 if(l.length){so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
 const b=$('.barre',page);if(b){const vu=new Set;bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)});[$('.faits',page),$('.resa',page),$('.suite',page),$('footer')].forEach(e=>bo.observe(e))}}
function rendre(){const[,t,id]=location.hash.split('/'),y=scrollY,p=t==='ville'&&V[id]?pVille(id):t==='article'&&A[id]?pArt(id):t==='credits'?pCred():'';
 const aller=()=>{if(avant==='accueil')ypos=y;document.body.dataset.p=p?t:'accueil';
  if(!p){acc.hidden=false;page.hidden=true;page.innerHTML='';document.title='Ahorita Mexique : le Mexique, ville par ville';if(ANCRES.includes(t))vers(document.getElementById(t));else scrollTo(0,ypos);ypos=0;avant='accueil';defile();return}
  page.innerHTML=p;animer(page);document.title=(t==='ville'?`${V[id].n} : que faire, quand partir`:t==='article'?A[id].t:'Crédits photo')+' | Ahorita Mexique';
  page.classList.toggle('entre',!!avant);acc.hidden=true;page.hidden=false;avant='page';scrollTo(0,0);suivre();defile();tete.style.setProperty('--lu',0);$('h1',page).focus({preventScroll:true})};
 const c=clic;clic=null;
 if(document.startViewTransition&&!CALME&&avant){if(c)c.style.viewTransitionName='photo';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';aller();const g=!page.hidden&&$('.grande',page);if(g&&c)(g.closest('.lire')?$('img',g):g).style.viewTransitionName='photo'});tr.ready.catch(()=>{});tr.finished.finally(()=>$$('.grande,.grande img').forEach(g=>g.style.viewTransitionName=''))}
 else aller()}
/* ---------- Petites animations à l’arrivée. Les photos restent toujours visibles : seul leur cadrage bouge. ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const animer=r=>$$('h2,.tu .cad,.ar .cad,#wabi,.cal,.loc,.cote,.grille,.resa',r).forEach(e=>{if(e.tagName==='H2'&&!e.firstElementChild)e.innerHTML=`<span>${e.innerHTML}</span>`;CALME?e.classList.add('vu'):io.observe(e)});
document.addEventListener('touchstart',()=>{},{passive:true});
choisir('puerto');filtrer();animer(acc);addEventListener('hashchange',rendre);rendre();
