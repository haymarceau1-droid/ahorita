const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:859px)'),SURVOL=matchMedia('(hover:hover)').matches;
const NIV=['À éviter','Possible','Idéal'],cap=s=>s[0].toUpperCase()+s.slice(1),de=n=>(/^[AEIOUYÉ]/.test(n)?'d’':'de ')+n;
const ext='target="_blank" rel="sponsored nofollow noopener"';
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
/* photo : IMG(clé, taille affichée). Les adresses viennent de build.py */
const IMG=(k,sizes='100vw',pos='')=>`<img alt="${P[k].l}" width="${P[k].w}" height="${P[k].h}" data-i="${k}" data-z="${sizes}"${pos?` style="object-position:${pos}"`:''}>`;
const FOC={lapaz:'60% 50%',tulum:'78% 40%',vallarta:'62% 40%',mexico:'40% 60%',merida:'45% 50%',cancun:'52% 40%',puerto:'55% 60%',oaxaca:'20% 40%',monterrey:'50% 60%',veracruz:'20% 40%',playa:'30% 40%'};
const poser=(r=document)=>$$('img[data-i]:not([src])',r).forEach(i=>{const s=SRC[i.dataset.i];if(s[1]){i.sizes=i.dataset.z;i.srcset=`${s[1]} ${Math.round(Math.min(860,860*P[i.dataset.i].w/Math.max(P[i.dataset.i].w,P[i.dataset.i].h)))}w, ${s[0]} ${P[i.dataset.i].w}w`}if(!i.style.objectPosition&&FOC[i.dataset.i])i.style.objectPosition=FOC[i.dataset.i];i.src=s[0]});
/* corps du nom : la ligne la plus longue remplit la colonne */
const LIG=n=>n==='La Paz'?[n]:n==='Playa del Carmen'?['Playa del','Carmen']:n.split(' '),nom=n=>LIG(n).join('<br>'),corps=n=>`--n:${Math.max(...LIG(n).map(x=>x.length))};--l:${LIG(n).length}`;
const teinte=(e,k)=>{e.style.setProperty('--c',P[k].c);e.style.setProperty('--t',P[k].t)};

/* ---------- Carte ---------- */
const ANC={cancun:'e h',playa:'e',tulum:'e b',merida:'n',veracruz:'e',puerto:'s',oaxaca:'e',mexico:'n ms',guadalajara:'n',vallarta:'o',lapaz:'o',monterrey:'n'};
const TOUR=['guadalajara','vallarta','lapaz','monterrey','mexico','veracruz','oaxaca','puerto','merida','cancun','playa','tulum'];
const dessin=(k='')=>`<svg viewBox="-4 -4 1008 640" aria-hidden="true">${Object.entries(ETATS).map(([i,d])=>`<path d="${d}" data-e="${i}"${k&&OU[k][2]===i?' class="ici"':''}/>`).join('')}</svg>`;
$('#carte').innerHTML=dessin()+TOUR.map(k=>`<a href="#/ville/${k}" data-k="${k}" class="v ${ANC[k]}" style="left:${(OU[k][0]+4)/10.08}%;top:${(OU[k][1]+4)/6.4}%"><span>${k==='playa'?'Playa<u> del Carmen</u>':V[k].n}</span></a>`).join('');

/* ---------- Ouverture ---------- */
const une=$('#une'),vues=$('#vues'),fiche=$('#fiche');let cour=null,file=0;
function texte(k){const v=V[k];return`<h2 style="${corps(v.n)}"><a href="#/ville/${k}">${nom(v.n)}</a></h2><p>${v.t}</p><p class="quand">${cap(bons(k))}</p><a class="lien" href="#/ville/${k}">Lire le guide</a>`}
function montrer(k,sens){
 if(k===cour)return;const av=cour,n=++file;cour=k;
 if(!sens)sens=av&&OU[k][0]<OU[av][0]?-1:1;
 teinte(une,k);document.documentElement.style.setProperty('--tete',P[k].c);document.documentElement.style.setProperty('--tete-t',P[k].t);$('meta[name=theme-color]').content=P[k].c;
 $$('#carte .v').forEach(a=>a.classList.toggle('sel',a.dataset.k===k));$$('#carte path').forEach(p=>p.classList.toggle('ici',p.dataset.e===OU[k][2]));
 const f=document.createElement('figure');f.dataset.k=k;f.innerHTML=IMG(k,'(max-width:859px) 100vw, 57vw')+`<figcaption>${P[k].l}</figcaption>`;poser(f);
 const der=vues.lastElementChild;vues.append(f);
 fiche.innerHTML=texte(k);
 if(CALME||!f.animate){$$('figure',vues).forEach(x=>x!==f&&x.remove());return}
 const T={duration:av?950:1300,easing:'cubic-bezier(.72,0,.18,1)',fill:'both'},im=$('img',f);
 f.animate([{clipPath:sens>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],T).finished.then(()=>{$$('figure',vues).forEach(x=>{if(+x.dataset.n<n||x!==f&&!x.dataset.n)x.remove()})}).catch(()=>{});f.dataset.n=n;
 im.animate([{transform:`translateX(${sens*26}%) scale(1.06)`},{transform:'none'}],T);
 if(der)$('img',der).animate([{transform:'none'},{transform:`translateX(${-sens*16}%)`}],T);
 [...fiche.children].forEach((e,i)=>e.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(60%)'},{clipPath:'inset(0 0 -20% 0)',transform:'none'}],{duration:700,delay:(av?180:520)+i*55,easing:'cubic-bezier(.16,.9,.25,1)',fill:'backwards'}))}
const pas=s=>montrer(TOUR[(TOUR.indexOf(cour)+s+12)%12],s);
$('#avant').onclick=()=>pas(-1);$('#apres').onclick=()=>pas(1);
let att;const carte=$('#carte');
if(SURVOL)carte.addEventListener('mousemove',e=>{const r=carte.getBoundingClientRect();let m=1e9,q;for(const k in OU){const d=Math.hypot(OU[k][0]/1000*r.width+r.left-e.clientX,OU[k][1]/632*r.height+r.top-e.clientY);if(d<m){m=d;q=k}}const a=e.target.closest('.v');if(a)q=a.dataset.k;else if(m>38)q=null;clearTimeout(att);if(q&&q!==cour)att=setTimeout(()=>montrer(q),90)});
carte.addEventListener('focusin',e=>{const a=e.target.closest('.v');if(a&&a.matches(':focus-visible'))montrer(a.dataset.k)});
/* au doigt : la ville la plus proche, puis un second appui ouvre le guide */
carte.addEventListener('click',e=>{if(SURVOL)return;const r=carte.getBoundingClientRect();let q=e.target.closest('.v span')?.parentNode.dataset.k;if(!q){let m=48;for(const k in OU){const d=Math.hypot(OU[k][0]/1000*r.width+r.left-e.clientX,OU[k][1]/632*r.height+r.top-e.clientY);if(d<m){m=d;q=k}}}if(!q)return;e.preventDefault();e.stopPropagation();if(q!==cour)montrer(q);else location.hash='#/ville/'+q});
let x0,y0;vues.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
vues.addEventListener('touchend',e=>{const a=e.changedTouches[0].clientX-x0,b=e.changedTouches[0].clientY-y0;if(Math.abs(a)>40&&Math.abs(a)>Math.abs(b)*1.3)pas(a<0?1:-1)},{passive:true});
vues.addEventListener('click',()=>{if(SURVOL)location.hash='#/ville/'+cour});
addEventListener('keydown',e=>{if($('#accueil').hidden||/SELECT|INPUT/.test(e.target.tagName)||scrollY>innerHeight/2)return;if(e.key==='ArrowRight')pas(1);if(e.key==='ArrowLeft')pas(-1)});

/* ---------- Les villes ---------- */
const en=m=>'en '+MOIS[m],ORD=['lapaz','monterrey','oaxaca','cancun','guadalajara','puerto','merida','mexico','tulum','vallarta','veracruz','playa'];
const RAT={lapaz:1.78,monterrey:1.02,oaxaca:1.25,cancun:1.9,guadalajara:2.35,puerto:1.72,merida:1.3,mexico:1.2,tulum:1.67,veracruz:.86,vallarta:1.6,playa:1.1};
const RANGS=[2,2,1,2,2,3];
const tuile=(k,m,z)=>`<a class="tu" href="#/ville/${k}" style="--r:${RAT[k]};view-transition-name:v-${k}"><div class="cad">${IMG(k,z)}</div><p><b>${V[k].n}</b><span>${m<0?bons(k):NIV[V[k].m[m]].toLowerCase()+' '+en(m)}</span></p></a>`;
$('#q-mois').innerHTML='<option value="-1">n’importe quand</option>'+MOIS.map((m,i)=>`<option value="${i}">${en(i)}</option>`).join('');
$('#q-envie').innerHTML='<option value="">un peu de tout</option><option value="Plage">la plage</option><option value="Culture">la culture</option><option value="Montagne">la montagne</option>';
const mes=document.createElement('span');mes.className='mes';$('#phrase').append(mes);
const ajuster=()=>$$('#phrase select').forEach(s=>{mes.textContent=s.selectedOptions[0].textContent;s.style.width=mes.offsetWidth+2+'px'});
function galerie(){const m=+$('#q-mois').value,en2=$('#q-envie').value;
 let L=ORD.filter(k=>(!en2||V[k].e.includes(en2))&&(m<0||V[k].m[m]!=='0'));if(m>=0)L=[...L.filter(k=>V[k].m[m]==='2'),...L.filter(k=>V[k].m[m]==='1')];
 let h='',i=0,j=0;while(i<L.length){let n=RANGS[j++%6];if(L.length-i-n===1&&n<3)n++;const R=L.slice(i,i+n);i+=n;h+=`<div class="rang n${R.length}">${R.map(k=>tuile(k,m,MOB.matches?'100vw':Math.round(100/R.length*1.2)+'vw')).join('')}</div>`}
 $('#gal').innerHTML=h||`<p class="vide">Aucune ville ne convient ${m>=0?en(m):''}. Essayez un autre mois, ou une autre envie.</p>`;poser($('#gal'));
 $('#compte').textContent=L.length===12?'Voici les douze villes.':L.length>1?`${L.length} villes conviennent.`:L.length?'Une ville convient.':'';ajuster()}
const changer=()=>{if(document.startViewTransition&&!CALME)document.startViewTransition(galerie);else galerie()};
$('#phrase').addEventListener('change',changer);

/* ---------- Articles, conseils ---------- */
const ids=Object.keys(A);
$('#arts').innerHTML=ids.map((id,i)=>`<a class="ar" href="#/article/${id}"><div class="cad">${IMG(A[id].s,i?'(max-width:859px) 40vw, 25vw':'(max-width:859px) 100vw, 60vw')}</div><div><h3>${A[id].t}</h3><p>${A[id].d}</p></div></a>`).join('');
$('#wabi').innerHTML=IMG('wabi','(max-width:859px) 100vw, 40vw','60% 50%')+`<figcaption>${P.wabi.l}</figcaption>`;
$('#faq').innerHTML=PREP.map(([q,r])=>`<details><summary><h3>${q}</h3></summary><p>${r}</p></details>`).join('');
const plier=()=>$$('#faq details').forEach(d=>{d.open=!MOB.matches;$('summary',d).tabIndex=MOB.matches?0:-1});plier();MOB.addEventListener('change',()=>{plier();ajuster()});

/* ---------- Blocs des guides ---------- */
const offres=n=>[[LIENS.hotel(n),'Hôtels','Booking.com'],[LIENS.activite(n),'Excursions','GetYourGuide'],[LIENS.voiture(),'Voitures','Discover Cars']];
const RESA=k=>`<aside class="resa" style="--c:${P[k].c};--t:${P[k].t}"><h3>Réserver à ${V[k].n}</h3>${offres(V[k].n).map(([u,a,b])=>`<a href="${u}" ${ext}><b>${a}</b><span>${b}</span></a>`).join('')}<p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const CAL=k=>`<ol class="cal">${MOIS.map((m,i)=>`<li class="n${V[k].m[i]}"><span>${MC[i]}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map(n=>`<td class="n${n}"><i></i><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leg"><span class="n2"><i></i>Idéal</span><span class="n1"><i></i>Possible</span><span class="n0"><i></i>À éviter</span></p>`;
const COTE=()=>`<figure class="cote"><div><b>Cancún</b><i></i><span>68 km</span><i></i><b>Playa del Carmen</b><i></i><span>63 km</span><i></i><b>Tulum</b></div></figure>`;
const autres=L=>`<div class="rang n${L.length} seul">${L.map(k=>tuile(k,-1,'(max-width:859px) 100vw, 40vw').replace(/view-transition-name:[^"]*/,'')).join('')}</div>`;
function pVille(k){const v=V[k],i=TOUR.indexOf(k),sv=[1,2].map(n=>TOUR[(i+n)%12]),ar=ids.filter(a=>A[a].v.includes(k));
 return`<article class="ville" style="--c:${P[k].c};--t:${P[k].t}"><header class="ouv"><div class="ti"><h1 tabindex="-1" style="${corps(v.n)}">${nom(v.n)}</h1><p>${v.t}</p><div class="loc">${dessin(k)}<i style="left:${(OU[k][0]+4)/10.08}%;top:${(OU[k][1]+4)/6.4}%"></i></div></div><figure class="grande">${IMG(k,'(max-width:859px) 100vw, 66vw')}<figcaption>${P[k].l}. Photo ${P[k].a}, <a href="#/credits">${P[k].li}</a></figcaption></figure></header>
 <div class="cols"><dl class="faits"><div><dt>Combien de temps</dt><dd>${v.j}</dd></div><div><dt>Quand</dt><dd>${cap(bons(k))}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div></dl><p class="chapo">${v.i}</p></div>
 <section class="faire"><h2>À faire</h2><div>${v.f.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
 <section class="mois"><h2>Mois par mois</h2><div>${CAL(k)}<p class="savoir">${v.k}</p></div></section>
 ${RESA(k)}
 ${ar.length?`<section class="faire lies"><h2>À lire aussi</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3></a>`).join('')}</div></section>`:''}
 <nav class="barre" aria-label="Réserver">${offres(v.n).map(([u,a])=>`<a href="${u}" ${ext}>${a}</a>`).join('')}<small>Liens affiliés</small></nav>
 <nav class="suite" aria-label="Villes suivantes"><h2>Ensuite</h2>${autres(sv)}</nav></article>`}
function pArt(id){const a=A[id];return`<article class="lire"><header><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p></header><figure class="grande">${IMG(a.s,'100vw')}<figcaption>${P[a.s].l}. Photo ${P[a.s].a}, <a href="#/credits">${P[a.s].li}</a></figcaption></figure>
 <div class="deux"><nav class="som" aria-label="Sommaire"><ol>${a.som.map(([i,t])=>`<li><a href="#${i}" data-s="${i}">${t}</a></li>`).join('')}</ol></nav><div class="corps">${a.h()}</div></div>
 <nav class="suite" aria-label="Guides liés"><h2>${a.v.length>1?'Les guides':'Le guide'}</h2>${autres(a.v)}</nav></article>`}
const pCred=()=>`<article class="lire cred"><header><h1 tabindex="-1">Crédits photo</h1><p>Les photos viennent de Wikimedia Commons. Elles ont été recadrées et leurs couleurs ajustées. Les versions modifiées des photos « BY-SA » restent sous la même licence.</p></header><ul>${Object.values(P).map(p=>{const[,t,v]=p.li.match(/CC (BY(?:-SA)?) ([\d.]+)/);return`<li><b>${p.l}</b><span>${p.a}</span><span><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Original</a> <a href="https://creativecommons.org/licenses/${t.toLowerCase()}/${v}/deed.fr" target="_blank" rel="noopener">${p.li}</a></span></li>`}).join('')}</ul></article>`;

/* ---------- Menu ---------- */
const menu=$('#menu'),bm=$('#bm');$('#menu .vs').innerHTML=ORDRE.slice().sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map(k=>`<a href="#/ville/${k}">${V[k].n}</a>`).join('');
const ouvrir=o=>{menu.hidden=!o;bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';document.body.style.overflow=o?'hidden':'';if(o&&!CALME)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.72,0,.18,1)'})};
bm.onclick=()=>ouvrir(menu.hidden);menu.addEventListener('click',e=>{if(e.target.closest('a'))ouvrir(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){ouvrir(false);bm.focus()}});

/* ---------- Navigation ---------- */
const acc=$('#accueil'),page=$('#page');let clic=null,ypos=0,avant='';
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){e.preventDefault();document.getElementById(s.dataset.s).scrollIntoView({behavior:CALME?'auto':'smooth'});return}
 const a=e.target.closest('a[href^="#/"]');if(!a)return;clic=$('.cad',a)||(a.closest('#une')?vues.lastElementChild:null);
 const h=a.getAttribute('href');if(h===location.hash||(h==='#/'&&!location.hash)){e.preventDefault();const t=h.split('/')[1];(document.getElementById(t)||document.body).scrollIntoView({behavior:CALME?'auto':'smooth'})}});
let so,bo;function suivre(){so&&so.disconnect();bo&&bo.disconnect();const l=$$('.som a',page);
 if(l.length){so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>a.classList.toggle('ici',a.dataset.s===e.target.id))}),{rootMargin:'-15% 0px -70% 0px'});l.forEach(a=>so.observe(document.getElementById(a.dataset.s)))}
 const b=$('.barre',page);if(b){const vu=new Set;bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vu.add(e.target):vu.delete(e.target));b.classList.toggle('la',!vu.size)});[$('.ouv',page),$('.resa',page),$('.suite',page),$('footer')].forEach(e=>bo.observe(e))}}
function rendre(){const[,t,id]=location.hash.split('/'),y=scrollY,p=t==='ville'&&V[id]?pVille(id):t==='article'&&A[id]?pArt(id):t==='credits'?pCred():'';
 const aller=()=>{if(avant==='accueil')ypos=y;$('#tete').classList.remove('blanc');document.body.dataset.p=p?t:'accueil';const R=document.documentElement.style;
  if(!p){acc.hidden=false;page.hidden=true;page.innerHTML='';document.title='Ahorita Mexique : le Mexique, ville par ville';R.setProperty('--tete',P[cour].c);R.setProperty('--tete-t',P[cour].t);ajuster();
   if(['villes','articles','preparer'].includes(t))document.getElementById(t).scrollIntoView();else scrollTo(0,ypos);ypos=0;avant='accueil';return}
  page.innerHTML=p;poser(page);document.title=(t==='ville'?`${V[id].n} : que faire, quand partir`:t==='article'?A[id].t:'Crédits photo')+' | Ahorita Mexique';
  R.setProperty('--tete',t==='ville'?P[id].c:'#fff');R.setProperty('--tete-t',t==='ville'?P[id].t:'#000');
  acc.hidden=true;page.hidden=false;avant='page';scrollTo(0,0);suivre();$('h1',page).focus({preventScroll:true})};
 const c=clic;clic=null;
 if(document.startViewTransition&&!CALME&&avant){const ech=x=>$$('.tu').forEach(t=>{if(x)t.style.viewTransitionName='none'});ech(1);if(c)c.style.viewTransitionName='photo';
  const tr=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';aller();const g=!page.hidden&&$('.grande',page);if(g&&c)g.style.viewTransitionName='photo'});tr.ready.catch(()=>{});tr.finished.finally(()=>{$$('.grande').forEach(g=>g.style.viewTransitionName='');$$('#gal .tu').forEach(t=>t.style.viewTransitionName='v-'+t.hash.split('/')[2])})}
 else aller()}
/* l’en-tête prend la couleur de la ville, puis redevient blanc */
const tete=$('#tete');addEventListener('scroll',()=>{const o=$('.ouv',page)||(!acc.hidden&&une);tete.classList.toggle('blanc',!!o&&o.getBoundingClientRect().bottom<tete.offsetHeight)},{passive:true});
/* l’heure de Mexico */
const heure=()=>{const t=new Intl.DateTimeFormat('fr-FR',{timeZone:'America/Mexico_City',hour:'numeric',minute:'2-digit'}).format(),[h,m]=t.split(':');$('#heure').textContent=`Il est ${+h} h ${m} à Mexico`;$$('.ho').forEach(e=>e.style.transform=`rotate(${(h%12)*30+m/2}deg)`);$$('.mi').forEach(e=>e.style.transform=`rotate(${m*6}deg)`)};
heure();setInterval(heure,15000);
montrer('guadalajara',1);galerie();poser();addEventListener('hashchange',rendre);rendre();
document.fonts.ready.then(ajuster);addEventListener('resize',ajuster);
/* photos voisines prêtes avant le premier survol */
addEventListener('load',()=>setTimeout(()=>TOUR.forEach(k=>{const i=new Image;i.src=MOB.matches&&SRC[k][1]?SRC[k][1]:SRC[k][0]}),1200));
