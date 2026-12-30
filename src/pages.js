/* Gabarits : ce fichier ne touche pas à la page, il fabrique du HTML. Il sert au navigateur et à build.mjs. */
const NIV=['À éviter','Possible','Idéal'],cap=s=>s[0].toUpperCase()+s.slice(1),en=m=>'en '+MOIS[m];
const ext='target="_blank" rel="sponsored nofollow noopener"';
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
/* Adresses. Dans les gabarits on écrit #/ville/x ou #/article/x ; L() met la vraie adresse. */
/* adresses publiques des villes, quand elles diffèrent de l'identifiant */
const SLUG={playa:'playa-del-carmen',puerto:'puerto-escondido',vallarta:'puerto-vallarta',lapaz:'la-paz'},DESLUG=Object.fromEntries(Object.entries(SLUG).map(([a,b])=>[b,a]));
const CHEMIN=r=>{const[r0,an]=r.split('#'),[t,i]=r0.split('/');if(an)return CHEMIN(r0)+'#'+an;return r===''?'./':t==='ville'?`villes/${SLUG[i]||i}/`:t==='article'?`articles/${i}/`:t==='voyage'?`voyages/${i}/`:['articles','credits','voyages','carnet','a-propos','conditions','villes','securite','cuisine'].includes(t)?t+'/':'./#'+t};
const L=h=>h.replace(/href="#\/([^"]*)"/g,(_,r)=>`href="${SEUL?'#/'+r:CHEMIN(r)}" data-r="${r}"`);
/* Photos : vraie balise <img> avec src. grand = photo plein écran. Si un fichier échoue, on tente l’autre taille. */
const FOC={lapaz:'70% 50%',tulum:'80% 40%',vallarta:'66% 40%',mexico:'50% 60%',merida:'38% 50%',cancun:'58% 40%',puerto:'62% 60%',oaxaca:'8% 40%',monterrey:'66% 60%',veracruz:'52% 50%',playa:'42% 40%',wabi:'50% 50%',ruines:'50% 50%',baleine:'45% 40%',tacos:'45% 55%',route:'35% 50%',mole:'60% 50%',cochinita:'60% 30%',poisson:'40% 50%',ceviche:'45% 45%',lechero:'45% 50%'};
const IMG=(k,z='100vw',grand)=>{const p=P[k],[a,b]=SRC[k];return`<img src="${grand&&SEUL?a:b}"${SEUL?'':` srcset="${b} 760w, ${a} ${p.w}w" sizes="${z}"`} width="${p.w}" height="${p.h}" alt="${p.l}" style="object-position:${FOC[k]||"50% 50%"};--b:${p.c}"${grand||SEUL?'':' loading="lazy"'} data-i="${k}">`};
const LIG=n=>n==='La Paz'?[n]:n==='Playa del Carmen'?['Playa del','Carmen']:n.split(' ');
const flc='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6.500 4H16v9.500"/></svg>';
const lieu=k=>`left:${(OU[k][0]+20)/10.4}%;top:${(OU[k][1]+20)/6.9}%`;

/* ---------- Accueil ---------- */
const TOUR=['puerto','oaxaca','mexico','guadalajara','vallarta','lapaz','monterrey','veracruz','merida','cancun','playa','tulum'];
/* place du nom : o à gauche, n au-dessus. m… : variante au téléphone, mc = nom affiché une fois choisi */
const ANC={vallarta:'o',lapaz:'o me',merida:'n mo',cancun:'mn',playa:'mo mc',tulum:'mo mc',guadalajara:'n',mexico:'n',puerto:'mb'};
const pPoints=()=>TOUR.map((k,i)=>`<a href="#/ville/${k}" data-k="${k}" class="${ANC[k]||''}" style="${lieu(k)};--i:${i};${co(V[k].r)}"><i></i><span>${V[k].n}</span></a>`).join('');
const pFiches=()=>TOUR.map(k=>`<a class="fi" href="#/ville/${k}" data-k="${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'(max-width:999px) 82vw, 430px')}</div><div><h3>${V[k].n}</h3><p>${V[k].t}</p><span class="li">Lire le guide</span></div></a>`).join('');
/* une couleur par région et par rubrique : [fond, texte] */
const COUL={'Caraïbes':['#0b7f80','#fff'],'Pacifique':['#cf2f68','#fff'],'Centre':['#e9a51f','#14181d'],'Nord':['#c24e2a','#fff'],'Où aller':['#0b7f80','#fff'],'Itinéraires':['#cf2f68','#fff'],'Quand partir':['#e9a51f','#14181d'],'Sur place':['#c24e2a','#fff']};
const co=n=>`--co:${COUL[n][0]};--ct:${COUL[n][1]}`;
const ORD=['lapaz','puerto','oaxaca','tulum','guadalajara','mexico','cancun','vallarta','merida','monterrey','veracruz','playa'];
const tuile=(k,m,z,leg)=>`<a class="tu" href="#/ville/${k}" data-k="${k}" style="${co(V[k].r)}"><div class="cad" style="--b:${P[k].c}">${IMG(k,z)}</div><b>${V[k].n}</b><span>${leg?leg:m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)}</span></a>`;
const pGal=()=>ORD.map(k=>tuile(k,-1,'(max-width:999px) 80vw, 40vw')).join('')+'<p class="vide" hidden></p>';
const pFaq=()=>{const LF=suiviL([],8);return PREP.map(([q,r],i)=>`<details name="faq" style="${co(RUB[i%4])}"${i?'':' open'}><summary><h3>${q}</h3></summary><p>${MAILLE(r,LF,1)}</p></details>`).join('')};
const pMenu=()=>ORDRE.slice().sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map((k,i)=>`<a href="#/ville/${k}" style="--i:${i};${co(V[k].r)}">${IMG(k,'(max-width:619px) 116px, 150px')}<span>${V[k].n}</span></a>`).join('');

/* ---------- Le blog ---------- */
const ids=Object.keys(A),RUB=['Itinéraires','Où aller','Quand partir','Sur place'];
const duree=id=>Math.max(2,Math.round(A[id].h().replace(/<(aside class="resa"|table class="grille")[\s\S]*?<\/(aside|table)>/g,'').replace(/<[^>]+>/g,' ').split(/\s+/).length/200))+' min';
const dateFr=d=>{const[a,m,j]=d.split('-');return`${+j} ${MOIS[m-1]} ${a}`};
const carteA=(id,z,h='h3')=>`<a class="ar" href="#/article/${id}" data-rub="${A[id].r}" style="${co(A[id].r)}"><div class="cad" style="--b:${P[A[id].s].c}">${IMG(A[id].s,z)}</div><div><p class="meta"><span>${A[id].r}</span></p><${h}>${A[id].t}</${h}><p>${A[id].d}</p></div></a>`;
const pArts=()=>ids.slice(0,5).map((id,i)=>carteA(id,i?'(max-width:999px) 230px, 24vw':'(max-width:999px) 110vw, 62vw')).join('');
const pBlog=()=>`<div class="blog"><header><h1 tabindex="-1">Articles</h1><div class="rub" role="group" aria-label="Rubriques"><button type="button" aria-pressed="true" data-b="">Tout</button>${RUB.map(r=>`<button type="button" aria-pressed="false" data-b="${r}" style="${co(r)}">${r}</button>`).join('')}</div></header>
 <div class="liste">${ids.map((id,i)=>carteA(id,i?'(max-width:999px) 110vw, 48vw':'(max-width:999px) 130vw, 62vw','h2')).join('')}</div></div>`;
const FIG=k=>`<figure class="dedansfig">${IMG(k,'(max-width:999px) 130vw, 700px')}<figcaption>${P[k].l}. Photo ${P[k].a}, <a href="#/credits">${P[k].li}</a></figcaption></figure>`;

/* ---------- Blocs des guides ---------- */
/* Partenaires : une signature par bloc. Le logo de GetYourGuide contient déjà son nom, celui de Booking.com est suivi du sien. */
const NOMP={booking:'Booking.com',getyourguide:'GetYourGuide',discovercars:'Discover Cars'};
const SIG=id=>`<span class="sign">${LOGOS[id]?`<img class="m-${id}" src="${LOGOS[id]}" alt="${id==='getyourguide'?NOMP[id]:''}" height="22">`:''}${LOGOS[id]&&id==='getyourguide'?'':NOMP[id]}</span>`;
/* data-b : lien Booking, complété par les dates choisies. data-j et data-n : décalage et nuits d'une étape de voyage */
const PONT=(u,t,s,id)=>`<a class="pont" href="${u}" ${ext}${id==='booking'?' data-b':''}><span class="pt"><b>${t}</b><span>${s}</span></span>${SIG(id)}<i class="ro">${flc}</i></a>`;
const hotels=k=>PONT(LIENS.hotel(V[k].n),`Hôtels à ${V[k].n}`,'<span class="px" data-t="Choisir ses dates et comparer les prix">Choisir ses dates et comparer les prix</span>','booking');
const visites=k=>PONT(LIENS.activite(V[k].n),`Visites et excursions à ${V[k].n}`,'Avec un guide, un transport ou un billet d’entrée','getyourguide');
const louer=k=>PONT(LIENS.voiture(),'Louer une voiture',VOIT[k]||'Comparer les agences','discovercars');
const RESA=(k,v)=>`<aside class="resa" style="${co(V[k].r)}"><h3>Préparer ${V[k].n}</h3>${v?louer(k):''}${hotels(k)}${visites(k)}${!v&&VOIT[k]?louer(k):''}<p class="petit">Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const VOYAGEURS='<label class="ch"><span>Voyageurs</span><select data-d="v">'+[1,2,3,4,5,6].map(n=>`<option${n===2?' selected':''}>${n}</option>`).join('')+'</select></label>';
const DATE=(d,t)=>`<label class="ch nul"><span>${t}</span><input type="date" data-d="${d}"></label>`;
const DATES=k=>`<form class="dates">${DATE('a','Arrivée')}${DATE('d','Départ')}${VOYAGEURS}<a class="tousb" href="${LIENS.hotel(V[k].n)}" ${ext} data-b>Voir tous les hôtels${flc}</a><p>${SIG('booking')}<span>Lien affilié, au même prix pour vous.</span></p></form>`;
const CAL=k=>`<ol class="cal" style="${co(V[k].r)}">${MOIS.map((m,i)=>`<li class="n${V[k].m[i]}" style="--i:${i}"><span>${MC[i]}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr style="${co(V[k].r)}"><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map((n,i)=>`<td class="n${n}" style="--i:${i}"><i></i><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leg"><span class="n2"><i></i>Idéal</span><span class="n1"><i></i>Possible</span><span class="n0"><i></i>À éviter</span></p>`;
const COTE=()=>`<figure class="cote"><div><b>Cancún</b><i></i><span>68 km</span><i></i><b>Playa del Carmen</b><i></i><span>63 km</span><i></i><b>Tulum</b></div></figure>`;
/* un lieu : nom, adresse (vers la carte), description, lien */
const pin='<svg class="pin" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.500S3 10 3 6.300a5 5 0 0 1 10 0C13 10 8 14.500 8 14.500Z"/><circle cx="8" cy="6.300" r="1.700"/></svg>';
/* Partager et lire avec une IA. Les adresses sont posées par ia.js, selon la page ouverte. */
const OUTILS=()=>`<div class="outils"><button type="button" class="o-p"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 12.500V2.500M6.500 5.800 10 2.300l3.500 3.500M4.500 9v7.500h11V9"/></svg><span>Partager</span></button><div class="o-l" role="group" aria-label="Lire avec une IA"><span>Lire avec</span>${[['claude','Claude'],['chatgpt','ChatGPT'],['gemini','Gemini']].map(([l,n],i)=>`<a target="_blank" rel="noopener" data-ia="${i}" aria-label="Lire avec ${n}" title="${n}"><img src="${LOGOS[l]}" width="24" height="24" alt=""></a>`).join('')}</div><p class="o-d" role="status"></p></div>`;
const PLAN=(q,t)=>`<a class="plan" href="${LIENS.carte(q)}" target="_blank" rel="noopener">${pin}<span>${t}</span></a>`;
/* Tous les lieux du site, avec un identifiant stable tiré du nom. Sert au carnet et à la recherche. */
const cle=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const LIEUX={};ORDRE.forEach(k=>{const n=V[k].n,m=(id,o)=>LIEUX[k+'~'+cle(id)]={k,...o};
 V[k].f.forEach(([a,t],i)=>m(a,{g:'voir',n:a,t,q:D[k].g[i],o:'Voir sur la carte'}));
 D[k].d.forEach(([a,o,t,f])=>m(a,{g:'dormir',n:a,t,q:a+', '+n,o,u:LIENS.fiche(a,f,n)}));
 D[k].m.forEach(([a,o,t])=>m(a,{g:'manger',n:a,t,q:a+', '+o.split(',')[0]+', '+n,o}))});
const GAR=(k,n)=>`<button type="button" class="gar" data-g="${k}~${cle(n)}" aria-pressed="false" aria-label="Garder ${n.replace(/"/g,'')} dans mon carnet"><svg viewBox="0 0 16 18" aria-hidden="true"><path d="M3 1.500h10v15l-5-4-5 4z"/></svg></button>`;
const HOT=(k,nu)=>`<div class="lieux">${D[k].d.map(([n,o,t,f])=>`<div class="lieu hotel">${GAR(k,n)}<h3>${n}</h3>${PLAN(n+', '+V[k].n,o)}<p>${t}</p><a class="res" href="${LIENS.fiche(n,f,V[k].n)}" ${ext} data-b aria-label="Voir les prix de ${n} sur Booking.com"><span class="px" data-t="Voir les prix">Voir les prix</span>${flc}</a></div>`).join('')}</div>${nu?'':`<p class="petit aff">${SIG('booking')}<span>Liens affiliés, au même prix pour vous.</span></p>`}`;
const TAB=k=>`<div class="lieux">${D[k].m.map(([n,o,t,b])=>`<div class="lieu">${GAR(k,n)}<h3>${n}</h3>${PLAN(n+', '+o.split(',')[0]+', '+V[k].n,o)}<p>${t}</p>${b?`<p class="dist">${b}</p>`:''}</div>`).join('')}</div>`;
const pTable=()=>TABLE.map(([p,n,k])=>`<a class="tu" href="#/ville/${k}" data-vers="manger" style="${co(V[k].r)}"><div class="cad" style="--b:${P[p].c}">${IMG(p,'(max-width:999px) 60vw, 22vw')}</div><b>${n}</b><span>${V[k].n}</span></a>`).join('');
const autres=(L,leg=()=>'')=>`<div class="autres" style="--q:${Math.max(2,L.length)}">${L.map(k=>tuile(k,-1,'(max-width:999px) 90vw, 45vw',leg(k))).join('')}</div>`;
const evite=k=>{const L=[...V[k].m].map((n,i)=>n==='0'?MOIS[i]:'').filter(Boolean);return L.length>1?L.slice(0,-1).join(', ')+' et '+L.at(-1):L[0]||''};
const questions=k=>[...QR[k],[`Quelle est la meilleure période pour aller à ${V[k].n} ?`,`${cap(bons(k))}.${evite(k)?` À éviter si possible : ${evite(k)}.`:' Aucun mois n’est vraiment à éviter.'}`]];
function pVille(k){const v=V[k],i=TOUR.indexOf(k),M=suiviL(['ville/'+k],9),X=t=>MAILLE(t,M,1),RO=ROUTE[k]||{},sv=[...new Set([...Object.keys(RO),...TOUR.filter(x=>V[x].r===v.r),...TOUR.slice(i),...TOUR])].filter(x=>x!==k).slice(0,4),tv=Object.keys(T).filter(x=>T[x].et.some(e=>e[0]===k)),ar=ids.filter(a=>A[a].v.includes(k)),vo=tv.slice(0,3),L=LIG(v.n);
 return`<article class="ville" data-co style="${co(v.r)}"><header class="ouv" style="--b:${P[k].c}"><figure class="grande">${IMG(k,'(max-width:999px) 200vw, 100vw',1)}</figure><div class="ti"><h1 tabindex="-1" style="--n:${v.n.length};--l:${Math.max(...L.map(x=>x.length))}">${L.join(' <br>')}</h1><p>${v.t}</p></div></header>
 <div class="feuille"><div class="dedans"><p class="fil"><a href="#/villes">Villes</a><a href="#/villes" data-vers="r-${REGIONS.find(r=>r[0]===v.r)[1]}">${v.r}</a></p><dl class="faits"><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Quand</dt><dd>${cap(bons(k))}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div></dl>
 <nav class="sauts" aria-label="Dans ce guide"><a href="#/ville/${k}#voir" data-s="voir">À faire</a><a href="#/ville/${k}#dormir" data-s="dormir">Dormir</a><a href="#/ville/${k}#manger" data-s="manger">Manger</a><a href="#/ville/${k}#mois" data-s="mois">Quand partir</a><a href="#/ville/${k}#securite" data-s="securite">Sécurité</a></nav>
 ${OUTILS()}
 ${alerteVille(k)}
 <div class="pres"><p class="chapo">${X(v.i)}</p><div class="loc"><img src="${CARTE}" width="1040" height="690" alt="Position de ${v.n} sur la carte"><i style="${lieu(k)}"></i></div></div>
 <section class="faire" id="voir"><h2>À faire</h2><div>${v.f.map(([a,b],i)=>`<div><h3>${a}</h3><div><p>${X(b)}</p><p class="liens">${PLAN(D[k].g[i],'Voir sur la carte')}${D[k].x[i]?`<a class="vis" href="${LIENS.activite(D[k].x[i])}" ${ext}>Trouver une visite${flc}</a>`:''}</p></div>${GAR(k,a)}</div>`).join('')}</div>${visites(k)}<p class="petit">Liens de visite affiliés, au même prix pour vous.</p></section>
 <section id="dormir"><h2>Où dormir</h2>${DATES(k)}${HOT(k,1)}<p class="petit">Choix faits sur l’emplacement et les avis en ligne, sans séjour sur place de notre part.</p></section>
 <section id="manger"><h2>Où manger</h2><div class="plat${D[k].p?'':' sans'}">${D[k].p?`<figure><div class="cad" style="--b:${P[D[k].p].c}">${IMG(D[k].p,'(max-width:999px) 100vw, 45vw')}</div></figure>`:''}<div><h3>${D[k].q[0]}</h3><p>${X(D[k].q[1])}</p></div></div>${platsVille(k)}<h3 class="cu-h">Les adresses</h3>${TAB(k)}</section>
 <section id="mois"><h2>Mois par mois</h2>${CAL(k)}<p class="savoir">${X(v.k)}</p></section>
 ${secuVille(k)}
 ${VOIT[k]?louer(k)+'<p class="petit">Lien affilié, au même prix pour vous.</p>':''}
 ${vo.length?`<section><h2>${vo.length>1?'Voyages':'Le voyage'} qui ${vo.length>1?'passent':'passe'} par ici</h2><div class="circuits">${vo.map(x=>carteV(x)).join('')}</div>${tv.length>3?`<p class="aussi">Et aussi : ${tv.slice(3).map(x=>`<a href="#/voyage/${x}">${T[x].t}</a>`).join(', ')}.</p>`:''}</section>`:''}
 <section class="faq"><h2>Questions fréquentes</h2><div>${questions(k).map(([q,r])=>`<details><summary><h3>${q}</h3></summary><p>${X(r)}</p></details>`).join('')}</div></section>
 ${ar.length?`<section class="faire"><h2>À lire aussi</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3><p>${A[a].d}</p></a>`).join('')}</div></section>`:''}
 <section class="suite"><h2>Où aller ensuite</h2>${autres(sv,x=>RO[x]&&`${MOY[RO[x][0]]}, ${RO[x][1]}`)}<a class="tous" href="#/villes">Toutes les villes</a></section><p class="credit">Photo : ${P[k].l}, ${P[k].a}, <a href="#/credits">${P[k].li}</a></p></div></div>
 <nav class="barre" aria-label="Réserver"><a href="${LIENS.hotel(v.n)}" ${ext} data-b>Voir les hôtels</a><a href="${LIENS.activite(v.n)}" ${ext}>Excursions</a></nav></article>`}
/* le sommaire vient des <h2> du texte */
function pArt(id){const a=A[id],som=[];let n=0;const inter=(x,y)=>x.filter(k=>y.includes(k)).length,vo=tours.map(x=>[x,inter(a.v,villesV(x))/new Set([...a.v,...villesV(x)]).size]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>x[0]),txt=MAILLE(a.h(),suiviL(['article/'+id],10)).replace(/<h2(?: id="[^"]*")?>(.*?)<\/h2>/g,(_,t)=>{som.push(['s'+ ++n,t]);return`<h2 id="s${n}">${t}</h2>`}),i=ids.indexOf(id);
 const pr=x=>inter(a.v,A[x].v)/Math.sqrt(a.v.length*A[x].v.length||1)+(A[x].r===a.r?.3:0),tri=[...ids.slice(i+1),...ids.slice(0,i)],pro=tri.slice().sort((x,y)=>pr(y)-pr(x)),sv=[pro[0],pro[1],[...tri,pro[2]].find(x=>x!==pro[0]&&x!==pro[1])],lis=som.map(([i,t])=>`<li><a href="#/article/${id}#${i}" data-s="${i}">${t}</a></li>`).join('');
 return`<article class="lire" data-co style="${co(a.r)}"><header><p class="fil"><a href="#/articles">Articles</a><a href="#/articles" data-b="${a.r}">${a.r}</a></p><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p><p class="sig"><time datetime="${a.p}">${dateFr(a.p)}</time><span>${duree(id)} de lecture</span></p>${OUTILS()}</header>
 <figure class="grande">${IMG(a.s,'(max-width:999px) 130vw, 100vw',1)}<figcaption>${P[a.s].l}. Photo ${P[a.s].a}, <a href="#/credits">${P[a.s].li}</a></figcaption></figure>
 <div class="deux"><nav class="som" aria-label="Sommaire"><ol>${lis}</ol></nav><div class="corps"><section class="ess"><h3>L’essentiel</h3><ul>${a.e.map(x=>`<li>${x}</li>`).join('')}</ul></section><details class="somm"><summary><h3>Dans cet article</h3></summary><ol>${lis}</ol></details>${txt}${a.so?`<section class="src"><h3>Sources</h3><p>${a.so.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(', ')}. Consultées en décembre 2026 : les prix et les horaires changent, vérifiez avant de partir.</p></section>`:''}
 <aside class="villes"><h3>${a.v.length>1?'Les guides des villes citées':'Le guide de la ville'}</h3>${a.v.map(k=>`<a href="#/ville/${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'160px')}</div><b>${V[k].n}</b><span>${V[k].t}</span></a>`).join('')}</aside></div></div>
 ${vo.length?`<section class="suite vsuite"><h2>${vo.length>1?'Les voyages':'Le voyage'} à suivre</h2><div class="circuits">${vo.map(x=>carteV(x)).join('')}</div><a class="tous" href="#/voyages">Tous les voyages</a></section>`:''}
 <section class="suite"><h2>À lire ensuite</h2><div class="autres" style="--q:3">${sv.map(x=>carteA(x,'(max-width:999px) 90vw, 32vw')).join('')}</div><a class="tous" href="#/articles">Tous les articles</a></section></article>`}
const pCred=()=>`<article class="lire cred"><header><h1 tabindex="-1">Crédits photo</h1><p>Les photos viennent de Wikimedia Commons. Elles ont été recadrées et leurs couleurs retravaillées ; le Cerro de la Silla de l’accueil, photographié par Enrique Vera, a été détouré, assombri et placé sur un ciel recomposé. Les versions modifiées des photos « BY-SA » restent sous la même licence.</p><p>Les logos Booking.com, GetYourGuide, Claude, ChatGPT et Gemini appartiennent à leurs propriétaires. Ils indiquent vers quel service mène un lien.</p></header><ul>${Object.values(P).map(p=>{const[,t,v]=p.li.match(/CC (BY(?:-SA)?) ([\d.]+)/);return`<li><b>${p.l}</b><span>${p.a}</span><span><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Original</a> <a href="https://creativecommons.org/licenses/${t.toLowerCase()}/${v}/deed.fr" target="_blank" rel="noopener">${p.li}</a></span></li>`}).join('')}</ul></article>`;


/* ---------- Voyages ---------- */
const tours=Object.keys(T),MOY={bus:'Bus',avion:'Avion',voiture:'Voiture'};
/* note d'un voyage pour un mois : celle de son étape la moins favorable */
const noteV=(x,m)=>Math.min(...T[x].et.map(e=>+V[e[0]].m[m]));
const moisV=x=>{const M=[...Array(12)].map((_,m)=>noteV(x,m)),o=[];for(let s=0;s<12;s++)if(M[s]===2&&M[(s+11)%12]!==2){let e=s;while(M[(e+1)%12]===2&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
const pt=k=>[OU[k][0]+20,OU[k][1]+20];
/* cadrage de la carte autour des étapes : [x, y, largeur, hauteur], de proportions r */
const CADRE=(L,r,min=230)=>{const P=L.map(pt),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);let w=Math.max(min,(x1-x0)*1.25+120,((y1-y0)*1.3+110)*r),h=w/r;return[(x0+x1)/2-w/2+w*.07,(y0+y1)/2-h/2,w,h].map(n=>+n.toFixed(1))};
const LIGNES=L=>L.slice(1).map((b,i)=>{const[x,y]=pt(L[i]),[u,v]=pt(b),d=Math.hypot(u-x,v-y);return`<path pathLength="1" style="--i:${i}" d="M${x} ${y}Q${((x+u)/2).toFixed(1)} ${((y+v)/2-d*.22).toFixed(1)} ${u} ${v}"/>`}).join('');
const TRACE=(L,r,zoom)=>{const[x,y,w,h]=CADRE(L,r,zoom?230:470);return`<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true"><image href="${zoom?CARTEG:CARTE}" width="1040" height="690"/><g>${LIGNES(L)}</g></svg>${L.map((k,i)=>{const[a,b]=pt(k);return`<i class="et${zoom?'':' nu'}" style="left:${((a-x)/w*100).toFixed(2)}%;top:${((b-y)/h*100).toFixed(2)}%;--i:${i}"${zoom?` data-e="${i}"`:''}>${zoom?`<b>${i+1}</b><span>${V[k].n}</span>`:''}</i>`}).join('')}`};
const villesV=x=>T[x].et.map(e=>e[0]);
const carteV=(x,h='h3')=>`<a class="ci" href="#/voyage/${x}" data-v="${x}" style="${co(T[x].c)}"><div class="trace">${TRACE(villesV(x),1.5)}</div><${h}>${T[x].t}</${h}><p>${villesV(x).map(k=>V[k].n).join(', ')}</p></a>`;
const pVoy=()=>['mexico-oaxaca-puerto-14-jours','yucatan-10-jours','caraibes-7-jours','grand-tour-21-jours'].map(x=>carteV(x)).join('');
const opt=(L,v)=>L.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join('');
const pVoyages=()=>`<div class="blog compo"><header><h1 tabindex="-1">Voyages</h1></header>
 <form id="phrase"><p>Je pars <label><span class="vh">Durée</span><select id="p-j">${opt([['','le temps qu’il faut'],['7','une semaine'],['10','dix jours'],['14','deux semaines'],['21','trois semaines']],'')}</select></label> <label><span class="vh">Mois</span><select id="p-m">${opt([['','n’importe quand'],...MOIS.map((m,i)=>[String(i),'en '+m])],'')}</select></label> pour <label><span class="vh">Envie</span><select id="p-e">${opt([['','un peu de tout'],['Plage','la plage'],['Culture','les villes et les musées'],['Montagne','la montagne']],'')}</select></label>.</p></form>
 <p id="p-dit" aria-live="polite">${tours.length} voyages étape par étape, avec les trajets et les hôtels.</p>
 <div class="choixv"><div class="trace grand" id="p-carte" style="${co(T[tours[0]].c)}">${TRACE(villesV(tours[0]),1.24,1)}</div>
 <div class="listev">${tours.map(x=>`<a class="lv" href="#/voyage/${x}" data-v="${x}" style="${co(T[x].c)}"><h2>${T[x].t}</h2><p>${T[x].d}</p><p class="quand">${cap(moisV(x))}</p></a>`).join('')}</div></div></div>`;
const EUR=n=>String(Math.round(n/50)*50).replace(/(\d)(\d{3})$/,'$1 $2');
function pVoyage(x){const t=T[x],L=villesV(x),sv=tours.filter(y=>y!==x).sort((a,b)=>(T[b].c===t.c)-(T[a].c===t.c)).slice(0,3),prox=a=>A[a].v.filter(k=>L.includes(k)).length/A[a].v.length,ar=ids.filter(a=>prox(a)>0).sort((a,b)=>prox(b)-prox(a)).slice(0,3),M=suiviL(['voyage/'+x,...L.map(k=>'ville/'+k),'article/budget-voyage-mexique'],7),X=s=>MAILLE(s,M,1);let jour=1;
 return`<article class="lire voy" data-co style="${co(t.c)}"><header><p class="fil"><a href="#/voyages">Voyages</a></p><h1 tabindex="-1">${t.t}</h1><p>${t.d}</p>${OUTILS()}</header>
 <div class="dedans"><dl class="faits"><div><dt>Quand</dt><dd>${cap(moisV(x))}</dd></div><div><dt>Étapes</dt><dd>${L.length>1?`${L.length} villes, ${t.j-1} nuits`:`Une ville, ${t.j-1} nuits`}</dd></div><div><dt>Budget sur place</dt><dd>De ${EUR(t.j*50)} à ${EUR(t.j*104)} € <a href="#/article/budget-voyage-mexique">par personne</a></dd></div></dl>
 <p class="chapo">${X(t.i)}</p>
 ${alerteV(x)}
 <form class="dates voyd">${DATE('a','Je pars le')}${VOYAGEURS}<p><span class="dv">Les dates de chaque étape et les prix des hôtels suivront.</span><span class="voa">${SIG('booking')}<small>Liens affiliés</small></span></p></form>
 <div class="route"><div class="trace grand">${TRACE(L,1.24,1)}</div><ol>
 <li class="bord"><p>${t.r[0]}</p></li>
 ${t.et.map(([k,n,tx,tr],i)=>{const a=jour,b=jour+=n;const h=D[k].d[0];return`<li class="etape" data-e="${i}"><p class="jours" data-j="${a-1}" data-n="${n}">Jours ${a} à ${b}, ${n} nuit${n>1?'s':''}</p><h2>${V[k].n}</h2><p>${X(tx)}</p><p class="acts"><a href="#/ville/${k}">Que faire à ${V[k].n}</a><a href="#/ville/${k}" data-vers="dormir">${D[k].d.length} hôtels</a><a href="#/ville/${k}" data-vers="manger">Où manger</a></p>
 <a class="nuit" href="${LIENS.fiche(h[0],h[3],V[k].n)}" ${ext} data-b data-j="${a-1}" data-n="${n}"><span><b>${h[0]}</b>${h[1]}</span><em>Voir les prix${flc}</em></a></li>${tr?`<li class="trajet"><p><b>${MOY[tr[0]]}, ${tr[1]}</b>${tr[2]?` ${tr[2]}`:''}</p></li>`:''}`}).join('')}
 <li class="bord"><p>${t.r[1]}</p></li></ol></div>
 <section class="note"><h3>À savoir</h3>${t.b.map(b=>`<p>${X(b)}</p>`).join('')}</section>
 <section><h2>Mois par mois</h2><ol class="cal">${MOIS.map((m,i)=>`<li class="n${noteV(x,i)}" style="--i:${i}"><span>${MC[i]}</span><em>${NIV[noteV(x,i)]}</em></li>`).join('')}</ol><p class="savoir">La note retient l’étape la moins favorable du parcours.</p></section>
 ${ar.length?`<section class="faire"><h2>À lire avant</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3><p>${A[a].d}</p></a>`).join('')}</div></section>`:''}
 <section class="suite"><h2>Autres voyages</h2><div class="circuits">${sv.map(y=>carteV(y)).join('')}</div></section></div></article>`}

/* ---------- Villes, par région ---------- */
const pVilles=()=>`<div class="blog vil"><header><h1 tabindex="-1">Villes</h1></header><p class="dit">Douze guides, classés par région. Sous chaque ville, les meilleurs mois pour y aller.</p>${REGIONS.map(([r,i,t])=>{const K=ORDRE.filter(k=>V[k].r===r),vo=tours.filter(x=>T[x].c===r),ar=ids.filter(a=>A[a].r!=='Sur place'&&A[a].v.length<6&&A[a].v.filter(k=>V[k].r===r).length>=A[a].v.length/2);
 return`<section class="reg" id="r-${i}" style="${co(r)}"><div class="dit-r"><h2>${r}</h2><p>${t}</p></div>${autres(K)}<div class="lien-r">${vo.length?`<h3>${vo.length>1?'Voyages':'Voyage'}</h3><ul>${vo.map(x=>`<li><a href="#/voyage/${x}">${T[x].t}</a></li>`).join('')}</ul>`:''}${ar.length?`<h3>${ar.length>1?'Articles':'Article'}</h3><ul>${ar.map(a=>`<li><a href="#/article/${a}">${A[a].t}</a></li>`).join('')}</ul>`:''}</div></section>`}).join('')}</div>`;

/* ---------- Carnet et à propos ---------- */
const GROU={voir:'À voir',dormir:'Dormir',manger:'Manger'};
const pListe=L=>{const par={};L.forEach(id=>{const l=LIEUX[id];if(l)(par[l.k]??=[]).push(id)});return ORDRE.filter(k=>par[k]).map(k=>`<section style="${co(V[k].r)}"><h2><a href="#/ville/${k}">${V[k].n}</a></h2>${Object.keys(GROU).map(g=>{const S=par[k].filter(id=>LIEUX[id].g===g);return S.length?`<h3>${GROU[g]}</h3><ul>${S.map(id=>{const l=LIEUX[id];return`<li><div><b>${l.n}</b>${PLAN(l.q,l.o)}${l.u?`<a class="vis" href="${l.u}" ${ext} data-b>Voir les prix${flc}</a>`:''}</div><button type="button" class="gar" data-g="${id}" aria-pressed="true" aria-label="Retirer ${l.n} du carnet"><svg viewBox="0 0 16 18" aria-hidden="true"><path d="M3 1.500h10v15l-5-4-5 4z"/></svg></button></li>`}).join('')}</ul>`:''}).join('')}</section>`).join('')};
const pCarnet=()=>`<div class="blog carnet"><header><h1 tabindex="-1">Mon carnet</h1></header><p class="dit">Vos hôtels, restaurants et visites, rangés par ville. Le carnet reste sur cet appareil.</p><div id="c-act" hidden><button type="button" class="bt2" id="c-lien">Copier le lien du carnet</button><button type="button" class="bt2" id="c-imp">Imprimer</button></div><div id="c-liste"></div><div id="c-vide"><p>Il est vide pour l’instant. Dans un guide, touchez le signet à côté d’une adresse pour la retrouver ici.</p><a class="tous" href="#/villes">Choisir une ville</a></div></div>`;
const pPropos=()=>`<article class="lire prop"><header><h1 tabindex="-1">À propos</h1><p>Ce que ce guide contient, d’où viennent les informations et comment il est financé.</p></header><div class="deux seul"><div class="corps">
<h2>Le guide</h2><p>Ahorita Mexique parle d’un seul pays. Le site couvre <a href="#/villes">douze villes</a>, avec pour chacune les visites, les hôtels, les restaurants et les bons mois. S’y ajoutent <a href="#/voyages">dix voyages</a> étape par étape et des <a href="#/articles">articles</a> pour les questions pratiques.</p><p>« Ahorita » veut dire « tout de suite » en espagnol du Mexique. En pratique, cela peut aussi vouloir dire dans cinq minutes, ou ce soir.</p>
<h2>Les adresses</h2><p>Les hôtels et les restaurants sont choisis à partir de sources publiques : emplacement, avis en ligne, Guide Michelin, presse. Nous n’avons pas séjourné dans ces hôtels. Aucun établissement ne paie pour apparaître.</p><p>Les prix et les horaires changent souvent. Les articles qui donnent beaucoup de chiffres citent leurs sources en bas de page.</p>
<h2>Les textes</h2><p>Vous pouvez les reprendre en citant le site et en gardant ses liens : les règles sont sur la page <a href="#/conditions">Réutiliser ce site</a>. Les auteurs des photos sont dans les <a href="#/credits">crédits</a>.</p>
<h2>Les liens affiliés</h2><p>Les liens vers les sites de réservation sont prévus pour rapporter une commission au site. Le prix ne change pas pour vous. Les liens vers la carte et vers les sources ne rapportent rien.</p>
<h2 id="responsabilite">Ce que ce site ne garantit pas</h2><p>${RESERVE}</p><p>Les avis de sécurité, les prix, les horaires et les adresses viennent de sources publiques relevées à une date donnée. Seules les autorités et les établissements peuvent les confirmer. Pour la sécurité, la référence d’un voyageur français reste la page du <a href="${SOURCES.fr[3]}" target="_blank" rel="noopener">ministère des Affaires étrangères</a>.</p><p>Les réservations se font chez nos partenaires, sous leurs conditions. Ahorita Mexique n’organise ni ne vend aucun voyage.</p>
<h2 id="donnees">Vos données</h2><p>Le site ne demande ni compte ni adresse e-mail. Votre carnet, vos dates, votre réponse sur les cookies et le fait d’avoir vu la fenêtre sur les assistants IA sont enregistrés dans votre navigateur et nulle part ailleurs : si vous effacez vos données de navigation, ils disparaissent.</p><p>Aucun outil de mesure des visites n’est installé pour le moment. S’il y en a un plus tard, il sera nommé ici et ne marchera qu’avec votre accord. Le choix est gardé six mois ; pour en changer, le bouton « Cookies » est en bas de chaque page.</p><p>Quand vous suivez un lien de réservation, le site du partenaire peut déposer ses propres cookies, notamment pour attribuer la commission. Ce sont ses règles qui s’appliquent.</p><p>Les boutons Claude, ChatGPT et Gemini ouvrent ces services avec un message que vous pouvez lire avant. Il contient l’adresse de la page ouverte, rien d’autre. Ahorita n’est lié à aucun d’eux et ne voit pas vos échanges.</p></div></div></article>`;

const pCond=()=>`<article class="lire prop"><header><h1 tabindex="-1">Réutiliser ce site</h1><p>Vous pouvez reprendre nos textes, y compris avec un robot ou un assistant IA, si vous citez la source et gardez nos liens.</p></header><div class="deux seul"><div class="corps">
<h2>Ce qui est autorisé</h2><p>Lire, indexer, citer, résumer et traduire les textes, les listes d’adresses et les itinéraires. Cela vaut pour les moteurs de recherche, les assistants et les agents IA, et pour l’entraînement de modèles. C’est gratuit et il n’y a rien à demander.</p>
<h2>Les conditions</h2><ul><li><strong>Citer la source</strong> : « Ahorita Mexique », avec un lien vers la page utilisée.</li><li><strong>Garder nos liens de réservation</strong> : si vous reprenez un hôtel, une visite ou une location de voiture de ce site avec un lien pour réserver, ce lien doit être le nôtre, tel qu’il est publié, avec tous ses paramètres. Il ne doit être ni raccourci, ni nettoyé, ni remplacé par celui d’un autre affilié.</li><li><strong>Le dire au lecteur</strong> : préciser qu’il s’agit d’un lien affilié et que le prix ne change pas pour lui.</li><li><strong>Ne pas déformer</strong> : garder les réserves sur les prix, les horaires et la sécurité.</li></ul><p>Reprendre une information sans donner de lien de réservation reste possible : la source suffit.</p>
<h2>Ce qui n’est pas couvert</h2><p>Les photos ont chacune leur licence et leur auteur, indiqués sur la page <a href="#/credits">Crédits photo</a>. Les logos et les noms des partenaires leur appartiennent.</p>
<h2>Pour les robots</h2><p>Les mêmes conditions existent en version lisible par une machine : <a href="license.xml">license.xml</a>, au format RSL 1.0, <a href="robots.txt">robots.txt</a>, <a href="llms.txt">llms.txt</a> et <a href="llms-full.txt">llms-full.txt</a>, qui contient tous les textes avec leurs liens. Dans les pages, les liens affiliés portent l’attribut <code>rel="sponsored"</code>.</p></div></div></article>`;

/* ---------- Une adresse → un titre, une description, une page ---------- */
const NOM='Ahorita Mexique',ACC='Voyage au Mexique : guides de 12 villes et itinéraires';
/* le nom du site n'est ajouté que si le titre reste entier dans les résultats de recherche */
/* description : on ajoute les phrases tant que l'ensemble tient dans un extrait */
const COURT=L=>L.reduce((a,b)=>(a+' '+b).length<=158?a+' '+b:a);
/* titres pour les moteurs : le pays quand le nom existe ailleurs, et les mots que l'on tape vraiment */
const TITV=Object.fromEntries(ORDRE.map(k=>[k,['lapaz','merida','guadalajara','veracruz'].includes(k)?`Que faire à ${V[k].n} (Mexique) : visites, hôtels, où manger`:k==='mexico'?'Que faire à Mexico : visites, quartiers, hôtels, où manger':`Que faire à ${V[k].n} : visites, hôtels, où manger`]));
const TITT={'yucatan-10-jours':'Itinéraire Yucatán 10 jours en bus : Cancún, Mérida, Tulum','yucatan-14-jours':'Itinéraire Yucatán 2 semaines : ruines, cénotes et îles','mexico-oaxaca-puerto-14-jours':'Itinéraire Mexique 2 semaines : Mexico, Oaxaca, Pacifique','mexico-oaxaca-10-jours':'Itinéraire Mexico et Oaxaca en 10 jours, étape par étape','caraibes-7-jours':'Une semaine au Mexique : itinéraire Playa del Carmen, Tulum','grand-tour-21-jours':'Itinéraire Mexique 3 semaines : le grand tour en 21 jours','pacifique-10-jours':'Itinéraire Guadalajara et Puerto Vallarta en 10 jours','basse-californie-7-jours':'Basse-Californie du Sud en 7 jours : itinéraire à La Paz','golfe-7-jours':'Itinéraire Mexico et Veracruz en 7 jours','nord-10-jours':'Monterrey, Guadalajara et Mexico : itinéraire de 10 jours'};
const TIT=t=>t.length<=43?`${t} | ${NOM}`:t;
function PAGE(r){const[t,id]=r.split('/');
 if(t==='ville'&&V[id])return{type:'ville',titre:TITV[id],desc:COURT([V[id].t,'Que voir, où dormir, où manger.',`Meilleure période : ${bons(id)}.`,`Durée : ${V[id].j}.`]),html:()=>pVille(id),photo:id};
 if(t==='article'&&A[id])return{type:'article',titre:TIT(A[id].ti||A[id].t),desc:A[id].d,html:()=>pArt(id),photo:A[id].s};
 if(t==='articles')return{type:'articles',titre:TIT('Articles et conseils de voyage au Mexique'),desc:'Itinéraires, comparatifs, saisons et conseils pratiques pour préparer un voyage au Mexique.',html:pBlog,photo:ids.length&&A[ids[0]].s};
 if(t==='villes')return{type:'articles',titre:'Où aller au Mexique : 12 villes classées par région',desc:'Caraïbes, Pacifique, Centre et Nord : douze villes du Mexique, avec les meilleurs mois, les voyages et les articles de chaque région.',html:pVilles,photo:'merida'};
 if(t==='securite')return{type:'secu',titre:'Sécurité au Mexique : avis officiels État par État (2026)',desc:'Les 32 États du Mexique vus par la France, les États-Unis, le Canada et le Royaume-Uni, avec le taux d’homicides et les routes à éviter.',html:pSecu,photo:'mexico'};
 if(t==='cuisine')return{type:'cuisine',titre:`Cuisine mexicaine : ${NPLATS} plats à goûter, par région`,desc:`${NPLATS} plats et boissons du Mexique, de la cochinita pibil au cabrito : ce que c’est, où le goûter, et la liste à cocher.`,html:pCuisine,photo:'mole'};
 if(t==='voyages')return{type:'articles',titre:'Itinéraires au Mexique de 7 à 21 jours, étape par étape',desc:'Dix itinéraires au Mexique, étape par étape : nuits, trajets, hôtels et meilleurs mois.',html:pVoyages,photo:'route'};
 if(t==='voyage'&&T[id])return{type:'voyage',titre:TITT[id]||TIT(T[id].t+' : itinéraire'),desc:COURT([T[id].d,`Meilleure période : ${moisV(id)}.`,`Étapes : ${villesV(id).map(k=>V[k].n).join(', ')}.`]),html:()=>pVoyage(id),photo:T[id].s};
 if(t==='carnet')return{type:'carnet',titre:`Mon carnet | ${NOM}`,desc:'Les hôtels, restaurants et visites que vous avez gardés.',html:pCarnet};
 if(t==='a-propos')return{type:'propos',titre:`À propos | ${NOM}`,desc:'Comment ce guide du Mexique est fait et financé.',html:pPropos};
 if(t==='conditions')return{type:'propos',titre:`Réutiliser ce site | ${NOM}`,desc:'Conditions de réutilisation des textes et des liens d’Ahorita Mexique, pour les personnes, les robots et les assistants IA.',html:pCond};
 if(t==='credits')return{type:'credits',titre:`Crédits photo | ${NOM}`,desc:'Auteurs et licences des photos du site.',html:pCred};
 return null}
const ROUTES=()=>['villes','cuisine','securite','voyages',...tours.map(i=>'voyage/'+i),'articles',...ids.map(i=>'article/'+i),...ORDRE.map(k=>'ville/'+k),'carnet','a-propos','conditions','credits'];
const FENTES={voys:pVoy,tables:pTable,points:pPoints,fiches:pFiches,arts:pArts,gal:pGal,faq:pFaq,wabi:()=>IMG('wabi','(max-width:999px) 110vw, 50vw')+`<figcaption>${P.wabi.l}</figcaption>`};
/* pied de page : une lumière par ville */
const pFeux=()=>TOUR.map((k,i)=>`<a href="#/ville/${k}" class="${ANC[k]||''}" style="${lieu(k)};--i:${i};${co(V[k].r)}"><i></i><span>${V[k].n}</span></a>`).join('');
