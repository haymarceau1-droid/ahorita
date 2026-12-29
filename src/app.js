const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NIV=['À éviter','Possible','Idéal'],REG=['Caraïbes','Pacifique','Centre','Nord'];
const ico=d=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I={lit:'<path d="M3.5 18.5v-13M3.5 15h17v3.5M20.5 15v-2.5a3 3 0 0 0-3-3H10V15"/><circle cx="6.8" cy="11.5" r="1.6"/>',bil:'<path d="M4 7h16v3.200a2 2 0 0 0 0 3.6V17H4v-3.2a2 2 0 0 0 0-3.6Z"/><path d="M14 7v10"/>',voi:'<path d="M4 16.5v-4l2-5.5h12l2 5.5v4ZM4 12.5h16M6 16.5V19M18 16.5V19"/>',fl:'<path d="M4 12h16M14 6l6 6-6 6"/>',lieu:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/>',cal:'<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',sol:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.6 7 7M17 17l1.400 1.4M5.600 18.4 7 17M17 7l1.400-1.4"/>',av:'<path d="M3 13.5 21 5l-5 15-4-6.5-9 0Z"/><path d="m12 13.5 9-8.5"/>',tps:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.500 2"/>',
 _:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><path d="M9 17.5h6"/>',bou:'<path d="M12 3 5 5.8V11c0 5 3 8.3 7 10 4-1.7 7-5 7-10V5.800Z"/>',arg:'<rect x="3" y="6.5" width="18" height="11.5" rx="2.5"/><circle cx="12" cy="12.25" r="2.6"/>',bus:'<rect x="4.5" y="4" width="15" height="13.5" rx="2.5"/><path d="M4.500 11.5h15M8 20v-2.5M16 20v-2.5"/>',eau:'<path d="M12 3.5s6 6.7 6 10.9a6 6 0 0 1-12 0C6 10.2 12 3.5 12 3.5Z"/>',net:'<path d="M4 10a12 12 0 0 1 16 0M7 13.5a7.500 7.5 0 0 1 10 0M10 17a3 3 0 0 1 4 0"/>'};
const ext='target="_blank" rel="sponsored nofollow noopener"';
const RESA=k=>`<aside class="resa"><h3>Réserver à ${V[k].n}</h3><ul class="opt"><li><a href="${LIENS.hotel(V[k].n)}" ${ext}><b>Voir les hôtels</b><span>Booking.com</span>${ico(I.fl)}</a></li><li><a href="${LIENS.activite(V[k].n)}" ${ext}><b>Trouver une excursion</b><span>GetYourGuide</span>${ico(I.fl)}</a></li><li><a href="${LIENS.voiture()}" ${ext}><b>Comparer les voitures</b><span>Discover Cars</span>${ico(I.fl)}</a></li></ul><p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const LEG='<p class="leg"><span class="n2">Idéal</span><span class="n1">Possible</span><span class="n0">À éviter</span></p>';
const CAL=k=>LEG+`<ol class="cal" aria-label="Meilleurs mois pour ${V[k].n}">${MC.map((m,i)=>`<li class="n${V[k].m[i]}"><span>${m}</span><em class="vh">${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>LEG+`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map(n=>`<td class="n${n}"><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const COTE=()=>`<figure class="cote"><svg viewBox="0 0 700 190" role="img" aria-label="Cancún, puis Playa del Carmen à 68 km, puis Tulum à 63 km"><rect width="700" height="190" fill="${K.nu}"/><path d="M0 0H700V112Q610 98 520 110T340 108T170 112T0 106Z" fill="${K.or}"/><path d="M0 0H700V92Q610 78 520 90T340 88T170 92T0 86Z" fill="${K.so}"/><path d="M60 58H640" stroke="#000" stroke-width="2.5"/>${[[60,'Cancún','start',52],[355,'Playa del Carmen','middle',355],[640,'Tulum','end',648]].map(([x,n,a,tx])=>`<circle cx="${x}" cy="58" r="8" fill="#fff" stroke="#000" stroke-width="2.5"/><text x="${tx}" y="34" text-anchor="${a}" class="cv">${n}</text>`).join('')}<text x="207" y="80" text-anchor="middle" class="ck">68 km</text><text x="497" y="80" text-anchor="middle" class="ck">63 km</text><text x="350" y="156" text-anchor="middle" class="cm">Mer des Caraïbes</text></svg></figure>`;
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
const cap=s=>s[0].toUpperCase()+s.slice(1),de=n=>(/^[AEIOUYÉ]/.test(n)?'d’':'de ')+n,en=m=>(/^[ao]/.test(MOIS[m])?'en ':'en ')+MOIS[m];

/* ---------- Accueil ---------- */
const accueil=$('#accueil'),page=$('#page'),hero=$('.hero'),pan=$('#panneau');
let sel=null,carte=null;const MOB=matchMedia('(max-width:819px)'),doux=()=>REDUIT?'auto':'smooth';const f={ville:'',mois:-1,envie:''};
const carteV=(k,m=-1)=>`<a class="cv1" href="#/ville/${k}"><div class="haut">${SC(k)}</div><h3>${V[k].n}</h3><span class="qd ${m<0?'':'n'+V[k].m[m]}">${m<0?cap(bons(k)):`${NIV[V[k].m[m]]} ${en(m)}`}</span><p>${V[k].t}</p></a>`;
$('#q-ville').innerHTML='<option value="">Toutes les villes</option>'+[...ORDRE].sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map(k=>`<option value="${k}">${V[k].n}</option>`).join('');
$('#q-mois').innerHTML='<option value="-1">N’importe quand</option>'+MOIS.map((m,i)=>`<option value="${i}">${cap(m)}</option>`).join('');
$('#q-envie').innerHTML='<option value="">Toutes les envies</option>'+['Plage','Culture','Montagne'].map(e=>`<option>${e}</option>`).join('');
let tout=false;$('#b-mois').innerHTML='<button type="button">Toute l’année</button>'+MOIS.map(m=>`<button type="button">${cap(m)}</button>`).join('');$('#b-envies').innerHTML=['Plage','Culture','Montagne'].map(e=>`<button type="button">${e}</button>`).join('');
$('#b-mois').onclick=e=>{const b=e.target.closest('button');if(!b)return;f.mois=$$('#b-mois button').indexOf(b)-1;f.ville='';filtrer();$('#b-mois').scrollTo({left:b.offsetLeft-$('#b-mois').clientWidth/2+b.offsetWidth/2,behavior:doux()})};
$('#b-envies').onclick=e=>{const b=e.target.closest('button');if(!b)return;f.envie=f.envie===b.textContent?'':b.textContent;f.ville='';filtrer()};
$('#plus').onclick=()=>{tout=true;filtrer()};
const passe=k=>(!f.ville||k===f.ville)&&(!f.envie||V[k].e.includes(f.envie))&&(f.mois<0||V[k].m[f.mois]!=='0');
function filtrer(){let L=ORDRE.filter(passe);if(f.mois>=0)L.sort((a,b)=>V[b].m[f.mois]-V[a].m[f.mois]);
 $('#rail').innerHTML=L.length?L.map(k=>carteV(k,f.mois)).join(''):`<p class="vide">Aucune ville ne correspond ${f.mois>=0?en(f.mois):''}. Changez de mois ou d’envie, ou <button type="button" id="raz">affichez toutes les villes</button>.</p>`;
 const n=L.length,q=[f.envie&&{Plage:'pour la plage',Culture:'pour la culture',Montagne:'pour la montagne'}[f.envie],f.mois>=0&&en(f.mois)].filter(Boolean).join(' ');
 $('#compte').textContent=n===12?'12 guides de ville':n?`${n} ville${n>1?'s':''} ${q||''}`.trim():'';
 $('#rail').scrollTo({left:0});vivre($('#rail'));carte&&carte.filtrer(MOB.matches?()=>true:passe);const court=n===12&&!tout;$('#rail').classList.toggle('court',court);$('#plus').hidden=!court;
 $$('#b-mois button').forEach((b,i)=>b.setAttribute('aria-pressed',i-1===f.mois));$$('#b-envies button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===f.envie));
 $$('#envies button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===f.envie));$('#q-ville').value=f.ville;$('#q-mois').value=f.mois;$('#q-envie').value=f.envie;$$('#fleches button').forEach(b=>b.hidden=n<2)}
$('#cherche').addEventListener('change',()=>{f.ville=$('#q-ville').value;f.mois=+$('#q-mois').value;f.envie=$('#q-envie').value;filtrer()});
$('#cherche').addEventListener('submit',e=>{e.preventDefault();if(f.ville)location.hash='#/ville/'+f.ville;else $('#villes').scrollIntoView({behavior:REDUIT?'auto':'smooth'})});
$('#rail').addEventListener('click',e=>{if(e.target.id==='raz'){Object.assign(f,{ville:'',mois:-1,envie:''});filtrer()}});
$('#envies').onclick=e=>{const b=e.target.closest('button');if(!b)return;f.envie=f.envie===b.textContent?'':b.textContent;if(sel)choisir(null);filtrer()};
$('#fleches').onclick=e=>{const b=e.target.closest('button');if(b)$('#rail').scrollBy({left:(b.dataset.s)*Math.max(300,$('#rail').clientWidth*.7),behavior:REDUIT?'auto':'smooth'})};
const carteA=(id,c='')=>`<a class="art ${c}" href="#/article/${id}">${SC(A[id].s)}<div><span class="lec">${A[id].l} min de lecture</span><h3>${A[id].t}</h3><p>${A[id].d}</p></div></a>`;
$('#arts').innerHTML=Object.keys(A).map((id,i)=>carteA(id,i?'':'une')).join('');
$('#faq').innerHTML=PREP.map(([q,r],i)=>`<details><summary><h3>${q}</h3></summary><p>${r}</p></details>`).join('');
const faq=()=>$$('#faq details').forEach(d=>{d.open=!MOB.matches;$('summary',d).tabIndex=MOB.matches?0:-1});faq();MOB.addEventListener('change',()=>{faq();choisir(null);filtrer()});
/* mobile : cartes à faire glisser, synchronisées avec la caméra */
const deck=$('#deck');deck.innerHTML=`<div class="dk intro" data-k=""><h1>Le Mexique,<br>ville par ville</h1><p>Glissez ou touchez une ville.</p></div>`+TOUR.map(k=>`<a class="dk" data-k="${k}" href="#/ville/${k}">${SC(k)}<div><h2>${V[k].n}</h2><p>${V[k].t}</p><span>${ico(I.sol)}${cap(bons(k))}</span></div><span class="va">${ico(I.fl)}</span></a>`).join('');
let dt;deck.addEventListener('scroll',()=>{clearTimeout(dt);dt=setTimeout(()=>{const c=deck.scrollLeft+deck.clientWidth/2;let m=1e9,q=null;for(const e of deck.children){const d=Math.abs(e.offsetLeft+e.offsetWidth/2-c);if(d<m){m=d;q=e}}const k=q.dataset.k||null;if(k!==sel&&MOB.matches&&!accueil.hidden)choisir(k,true)},90)},{passive:true});
const versDeck=k=>{const e=$(`.dk[data-k="${k||''}"]`);deck.scrollTo({left:e.offsetLeft-(deck.clientWidth-e.offsetWidth)/2,behavior:doux()})};
const glisse=s=>{const L=[null,...TOUR],i=L.indexOf(sel)+s;if(i>=0&&i<L.length)choisir(L[i])};
$('#visuel').innerHTML=SC('merida');

function choisir(k,deDeck){sel=k;carte&&carte.choisir(k);hero.classList.toggle('zoom',!!k);pas();
 $$('.dk').forEach(e=>e.classList.toggle('actif',e.dataset.k===(k||'')));if(MOB.matches){pan.hidden=true;if(!deDeck)versDeck(k);return}
 if(!k){pan.hidden=true;return}
 const v=V[k];pan.hidden=false;pan.innerHTML=`<button type="button" class="x" aria-label="Fermer la fiche">${ico('<path d="M6 6l12 12M18 6 6 18"/>')}</button><div class="vue">${SC(k)}</div><h2>${v.n}</h2><p>${v.t}</p><dl><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Meilleurs mois</dt><dd>${cap(bons(k))}</dd></div></dl><a class="btn" href="#/ville/${k}">Ouvrir le guide ${de(v.n)}</a>`;
 pan.classList.remove('in');void pan.offsetWidth;pan.classList.add('in');vivre(pan)}
pan.onclick=e=>{if(e.target.closest('.x'))choisir(null)};
const liste=()=>TOUR.filter(passe);
function pas(){const i=TOUR.indexOf(sel);$('#num').innerHTML=i<0?'<b>12</b> villes':`<b>${i+1}</b>/12`;$('#jauge').style.transform=`scaleX(${i<0?0:(i+1)/12})`}
$('#tour').onclick=e=>{const b=e.target.closest('button');if(!b)return;const L=liste().length?liste():TOUR,i=L.indexOf(sel),s=+b.dataset.s;choisir(L[i<0?(s>0?0:L.length-1):(i+s+L.length)%L.length])};
addEventListener('keydown',e=>{if(accueil.hidden)return;if(e.key==='Escape'&&sel)choisir(null)});
/* l'heure de Mexico sur le « o » */
function heure(){const[h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Mexico_City',hour:'2-digit',minute:'2-digit',hour12:false}).format().split(':').map(Number);$$('.ho').forEach(e=>e.style.transform=`rotate(${(h%12)*30+m/2}deg)`);$$('.mi').forEach(e=>e.style.transform=`rotate(${m*6}deg)`)}
heure();setInterval(heure,20000);

/* ---------- Pages ---------- */
const tuiles=L=>`<div class="rail trois">${L.map(k=>carteV(k)).join('')}</div>`;
function pVille(k){const v=V[k],reg=ORDRE.filter(x=>x!==k&&V[x].r===v.r).concat(ORDRE.filter(x=>x!==k&&V[x].r!==v.r)).slice(0,3),ar=Object.keys(A).filter(a=>A[a].v.includes(k));
 return`<article><header class="tetiere"><div class="grand">${SC(k)}</div><h1 tabindex="-1" style="--n:${Math.max(6,v.n.length)}">${v.n}</h1><p>${v.t}</p></header>
 <dl class="faits">${[[I.lieu,'Région',v.r],[I.tps,'Durée conseillée',v.j],[I.av,'Aéroport',v.a],[I.sol,'Meilleurs mois',cap(bons(k))]].map(([i,t,d])=>`<div>${ico(i)}<dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
 <div class="corps"><p class="chapo">${v.i}</p><h2>À faire à ${v.n}</h2><div class="faire">${v.f.map(([a,b])=>`<section><h3>${a}</h3><p>${b}</p></section>`).join('')}</div>
 <aside class="note"><h3>Bon à savoir</h3><p>${v.k}</p></aside><h2>Quand y aller</h2>${CAL(k)}${RESA(k)}
 ${ar.length?`<h2>Articles liés</h2><ul class="lire">${ar.map(a=>`<li><a href="#/article/${a}">${A[a].t}</a></li>`).join('')}</ul>`:''}</div>
 <div class="resabar"><a class="rt" href="#/" aria-label="Retour à la carte">${ico('<path d="m15 5-7 7 7 7"/>')}</a><a href="${LIENS.hotel(v.n)}" ${ext}>${ico(I.lit)}Hôtels</a><a href="${LIENS.activite(v.n)}" ${ext}>${ico(I.bil)}Excursions</a><a href="${LIENS.voiture()}" ${ext}>${ico(I.voi)}Voitures</a><small>Liens affiliés</small></div>
 <nav class="suite" aria-label="Autres villes"><h2>Autres villes</h2>${tuiles(reg)}</nav></article>`}
function pArt(id){const a=A[id];return`<article><header class="tetiere ta"><div class="grand">${SC(a.s)}</div><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p><span class="lec">${a.l} min de lecture</span></header>
 <div class="deux"><nav class="som" aria-label="Sommaire"><h2>Dans cet article</h2><ol>${a.som.map(([i,t])=>`<li><a href="#${i}" data-s="${i}">${t}</a></li>`).join('')}</ol></nav><div class="corps">${a.h()}</div></div>
 <nav class="suite" aria-label="Guides liés"><h2>${a.v.length>1?'Les guides':'Le guide'}</h2>${tuiles(a.v)}</nav></article>`}
let clic=null,ypos=0,avant='';
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s&&s.tagName==='A'){e.preventDefault();document.getElementById(s.dataset.s).scrollIntoView({behavior:REDUIT?'auto':'smooth'});return}
 const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');clic=$('.im',a)||(a.closest('#panneau')?$('.im',pan):null);
 if(h===location.hash||(h==='#/'&&!location.hash)){e.preventDefault();if(sel)choisir(null);const t=h.split('/')[1];(t&&document.getElementById(t)||document.body).scrollIntoView({behavior:REDUIT?'auto':'smooth'})}});
function rendre(){const[,t,id]=location.hash.split('/'),y0=scrollY,aller=()=>{
  if(avant==='accueil')ypos=y0;
  const p=t==='ville'&&V[id]?pVille(id):t==='article'&&A[id]?pArt(id):'';
  if(!p){document.body.dataset.p='accueil';accueil.hidden=false;page.hidden=true;page.innerHTML='';document.title='Ahorita Mexique : le Mexique, ville par ville';carte&&carte.go();avant='accueil';
   if(['villes','articles','preparer'].includes(t))document.getElementById(t).scrollIntoView();else scrollTo(0,ypos);ypos=0;return}
  page.innerHTML=p;document.title=(t==='ville'?`${V[id].n} : que faire, quand partir`:A[id].t)+' | Ahorita Mexique';
  document.body.dataset.p=t;accueil.hidden=true;page.hidden=false;avant='page';scrollTo(0,0);vivre(page);suivre();reserver();$('h1',page).focus({preventScroll:true})};
 if(document.startViewTransition&&!REDUIT&&avant){const c=clic;clic=null;if(c)c.style.viewTransitionName='scene';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';aller();const g=!page.hidden&&$('.grand',page);if(g&&c)g.style.viewTransitionName='scene'});tr.ready.catch(()=>{});tr.finished.finally(()=>$$('.grand').forEach(g=>g.style.viewTransitionName=''))}
 else aller()}
const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vit',e.isIntersecting)),{rootMargin:'40px'});
function vivre(r){$$('.sc',r).forEach(s=>obs.observe(s))}
let so;function suivre(){so&&so.disconnect();const l=$$('.som a',page);if(!l.length)return;so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
/* barre de réservation : entre l’en-tête et le bloc complet */
let ro;function reserver(){ro&&ro.disconnect();const b=$('.resabar',page);if(!b)return;const vu=new Set;ro=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)},{rootMargin:'0px 0px -90px 0px'});[$('.tetiere',page),$('.resa',page),$('footer')].forEach(e=>ro.observe(e))}
/* repère de section dans la barre d’onglets, en-tête qui revient au défilement */
const ong=$$('#onglets a');new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=e.target.classList.contains('hero')?0:['villes','articles','preparer'].indexOf(e.target.id)+1;ong.forEach((a,j)=>a.classList.toggle('ici',i===j))}}),{rootMargin:'-45% 0px -50% 0px'}).observe(hero);
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ong.forEach((a,j)=>a.classList.toggle('ici',['','villes','articles','preparer'][j]===(e.target.id||'')))}),{rootMargin:'-45% 0px -50% 0px'});['villes','articles','preparer'].forEach(i=>sio.observe($('#'+i)));
const tete=$('.tete');addEventListener('scroll',()=>tete.classList.toggle('fixe',scrollY>innerHeight*.9),{passive:true});
$('.dk').classList.add('actif');vivre(accueil);filtrer();pas();addEventListener('hashchange',rendre);rendre();
Carte($('#cv'),$('#pins'),choisir,glisse).then(c=>{carte=c;window.__carte=1;if(!MOB.matches)c.filtrer(passe);if(sel)c.choisir(sel)}).catch(e=>{window.__carte='ERR '+e.message;hero.classList.add('plat');$('#pins').innerHTML=ORDRE.map(k=>`<button type="button" class="puce" data-k="${k}">${V[k].n}</button>`).join('');$('#pins').onclick=e=>{const b=e.target.closest('[data-k]');b&&choisir(b.dataset.k)}});
