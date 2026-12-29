const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NIV=['À éviter','Possible','Idéal'];
const ext='target="_blank" rel="sponsored nofollow noopener"';
const RESA=k=>`<aside class="resa"><h3>Réserver à ${V[k].n}</h3><ul class="opt"><li><a href="${LIENS.hotel(V[k].n)}" ${ext}><b>Voir les hôtels</b><span>sur Booking.com</span></a></li><li><a href="${LIENS.activite(V[k].n)}" ${ext}><b>Trouver une excursion</b><span>sur GetYourGuide</span></a></li><li><a href="${LIENS.voiture()}" ${ext}><b>Comparer les voitures</b><span>sur Discover Cars</span></a></li></ul><p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const CAL=k=>`<ol class="cal" aria-label="Meilleurs mois pour ${V[k].n}">${MC.map((m,i)=>`<li class="n${V[k].m[i]}" title="${MOIS[i]} : ${NIV[V[k].m[i]].toLowerCase()}"><span>${m}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const LEG='<p class="leg"><span class="n2">Idéal</span><span class="n1">Possible</span><span class="n0">À éviter</span></p>';
const CALTOUT=()=>LEG+`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map((n,i)=>`<td class="n${n}"><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const COTE=()=>`<figure class="cote"><svg viewBox="0 0 700 170" role="img" aria-label="Cancún, puis Playa del Carmen à 68 km, puis Tulum à 63 km"><path d="M0 0H700V104Q610 90 520 102T340 100T170 104T0 98Z" fill="#FFB81C"/><path d="M40 60H650" stroke="#2B0F2E" stroke-width="5"/>${[[60,'Cancún','start',46],[355,'Playa del Carmen','middle',355],[630,'Tulum','end',644]].map(([x,n,a,tx])=>`<circle cx="${x}" cy="60" r="12" fill="#fff" stroke="#2B0F2E" stroke-width="5"/><text x="${tx}" y="36" text-anchor="${a}" class="cv">${n}</text>`).join('')}<text x="207" y="84" text-anchor="middle" class="ck">68 km</text><text x="492" y="84" text-anchor="middle" class="ck">63 km</text><text x="350" y="142" text-anchor="middle" class="cm">Mer des Caraïbes</text></svg></figure>`;
const bons=k=>{const m=[...V[k].m].map(Number);let o=[],i=0;const at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[(e)%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const de=n=>(/^[AEIOUYÉ]/.test(n)?'d’':'de ')+n;

/* ---------- Accueil ---------- */
const accueil=$('#accueil'),page=$('#page');
$('#mos').innerHTML=ORDRE.map(k=>`<a class="tuile" href="#/ville/${k}" data-r="${V[k].r}">${SC(k)}<span class="nom">${V[k].n}</span></a>`).join('');
const REG=['Toutes','Caraïbes','Pacifique','Centre','Nord'];
$('#reg').innerHTML=REG.map((r,i)=>`<button type="button" aria-pressed="${!i}">${r}</button>`).join('');
$('#reg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=()=>{$$('#reg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.tuile').forEach(t=>t.hidden=b.textContent!=='Toutes'&&t.dataset.r!==b.textContent)};f()};
const carteArt=(id,c)=>`<a class="art ${c}" href="#/article/${id}">${SC(A[id].s)}<div><h3>${A[id].t}</h3><p>${A[id].d}</p><span>${A[id].l} min de lecture</span></div></a>`;
$('#arts').innerHTML=Object.keys(A).map((id,i)=>carteArt(id,i?'':'une')).join('');
$('#faq').innerHTML=PREP.map(([q,r])=>`<details name="prep"><summary>${q}</summary><p>${r}</p></details>`).join('');

let sel=null,mois=-1;const pan=$('#panneau'),hero=$('.hero');
const carte=Carte($('#cv'),$('#pins'),choisir);
function choisir(k){sel=k;carte.choisir(k);hero.classList.toggle('zoom',!!k);
 if(!k){pan.hidden=true;$('#info').hidden=false;return}
 const v=V[k],i=ORDRE.indexOf(k),p=ORDRE[(i+11)%12],n=ORDRE[(i+1)%12];
 $('#info').hidden=innerWidth<820;
 pan.hidden=false;pan.innerHTML=`<div class="vue">${SC(k)}</div><div class="txt"><h2>${v.n}</h2><p>${v.t}</p><dl><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Meilleurs mois</dt><dd>${cap(bons(k))}</dd></div></dl><a class="btn" href="#/ville/${k}">Ouvrir le guide ${de(v.n)}</a><div class="nav"><button type="button" data-k="${p}">${V[p].n}</button><button type="button" data-k="">Toute la carte</button><button type="button" data-k="${n}">${V[n].n}</button></div></div>`;
 pan.classList.remove('in');void pan.offsetWidth;pan.classList.add('in');vivre(pan)}
pan.onclick=e=>{const b=e.target.closest('button');if(b)choisir(b.dataset.k||null)};
$('#mois').innerHTML=MC.map((m,i)=>`<button type="button" aria-pressed="false" aria-label="${MOIS[i]}">${m}</button>`).join('');
$('#mois').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$$('#mois button').indexOf(b);regler(i===mois?-1:i)};
function regler(m){mois=m;carte.mois(m);$$('#mois button').forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
 const L=n=>ORDRE.filter(k=>+V[k].m[m]===n).map(k=>V[k].n).join(', ');
 $('#info').innerHTML=m<0?'Choisissez un mois : le relief monte là où c’est la bonne saison.':[2,1,0].filter(n=>L(n)).map(n=>`<span class="l n${n}"><b>${NIV[n]}</b> ${L(n)}</span>`).join('')}
regler(-1);
addEventListener('keydown',e=>{if(e.key==='Escape'&&sel&&!accueil.hidden)choisir(null)});

/* ---------- Pages ---------- */
function pVille(k){const v=V[k],reg=ORDRE.filter(x=>x!==k&&V[x].r===v.r).concat(ORDRE.filter(x=>x!==k&&V[x].r!==v.r)).slice(0,3),ar=Object.keys(A).filter(a=>A[a].v.includes(k));
 return`<article class="ville c-${v.c}"><header class="vh1"><div class="plan"><h1 tabindex="-1">${v.n}</h1><p>${v.t}</p></div><div class="grand">${SC(k)}</div></header>
 <dl class="faits"><div><dt>Région</dt><dd>${v.r}</dd></div><div><dt>Durée conseillée</dt><dd>${v.j}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div><div><dt>Meilleurs mois</dt><dd>${cap(bons(k))}</dd></div></dl>
 <div class="corps"><p class="chapo">${v.i}</p><h2>À faire ${/^La /.test(v.n)?'à ':'à '}${v.n}</h2><div class="faire">${v.f.map(([a,b])=>`<section><h3>${a}</h3><p>${b}</p></section>`).join('')}</div>
 <aside class="note"><h3>Bon à savoir</h3><p>${v.k}</p></aside><h2>Quand y aller</h2>${CAL(k)}${RESA(k)}
 ${ar.length?`<h2>À lire avant de partir</h2><ul class="lire">${ar.map(a=>`<li><a href="#/article/${a}">${A[a].t}</a></li>`).join('')}</ul>`:''}</div>
 <nav class="suite" aria-label="Autres villes"><h2>Continuer le voyage</h2><div class="mos trois">${reg.map(x=>`<a class="tuile" href="#/ville/${x}">${SC(x)}<span class="nom">${V[x].n}</span></a>`).join('')}</div></nav></article>`}
function pArt(id){const a=A[id];return`<article class="article"><header class="ah"><div><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p><span>${a.l} min de lecture</span></div><div class="grand">${SC(a.s)}</div></header>
 <div class="deux"><nav class="som" aria-label="Sommaire"><h2>Dans cet article</h2><ol>${a.som.map(([i,t])=>`<li><a href="#${i}" data-s="${i}">${t}</a></li>`).join('')}</ol></nav><div class="corps">${a.h()}</div></div>
 <nav class="suite" aria-label="Guides liés"><h2>Les guides cités</h2><div class="mos trois">${a.v.map(x=>`<a class="tuile" href="#/ville/${x}">${SC(x)}<span class="nom">${V[x].n}</span></a>`).join('')}</div></nav></article>`}
let clic=null,ypos=0,avant='';
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();document.getElementById(s.dataset.s).scrollIntoView({behavior:REDUIT?'auto':'smooth'});return}
 const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');clic=$('.sc',a)||(a.closest('#panneau')?$('.sc',pan):null);
 if(h===location.hash||(h==='#/'&&!location.hash)){e.preventDefault();if(sel)choisir(null);scrollTo({top:0,behavior:REDUIT?'auto':'smooth'})}});
function rendre(){const[,t,id]=location.hash.split('/'),aller=()=>{
  if(avant==='accueil')ypos=clicY;
  if(t==='ville'&&V[id]){page.innerHTML=pVille(id);document.title=`${V[id].n} : que faire, quand partir | Ahorita Mexique`}
  else if(t==='article'&&A[id]){page.innerHTML=pArt(id);document.title=A[id].t+' | Ahorita Mexique'}
  else{accueil.hidden=false;page.hidden=true;page.innerHTML='';document.title='Ahorita Mexique : le Mexique, ville par ville';carte.go();avant='accueil';
   if(['villes','articles','preparer'].includes(t))document.getElementById(t).scrollIntoView();else scrollTo(0,ypos);ypos=0;return}
  accueil.hidden=true;page.hidden=false;avant='page';scrollTo(0,0);vivre(page);suivre();$('h1',page).focus({preventScroll:true})};
 const clicY=scrollY;
 if(document.startViewTransition&&!REDUIT&&avant){if(clic){clic.style.viewTransitionName='scene';clic.style.zIndex=9}const c=clic;clic=null;
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';aller();const g=!page.hidden&&$('.grand',page);if(g&&c)g.style.viewTransitionName='scene'});tr.finished.finally(()=>{$$('.grand').forEach(g=>g.style.viewTransitionName='')})}
 else aller()}
/* anime les illustrations uniquement quand elles sont visibles */
const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vit',e.isIntersecting)),{rootMargin:'40px'});
const vivre=r=>$$('.sc',r).forEach(s=>obs.observe(s));
let so;function suivre(){so&&so.disconnect();const l=$$('.som a',page);if(!l.length)return;so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
vivre(accueil);addEventListener('hashchange',rendre);rendre();
