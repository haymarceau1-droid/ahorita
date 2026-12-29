/* Gabarits : ce fichier ne touche pas à la page, il fabrique du HTML. Il sert au navigateur et à build.mjs. */
const NIV=['À éviter','Possible','Idéal'],cap=s=>s[0].toUpperCase()+s.slice(1),en=m=>'en '+MOIS[m];
const ext='target="_blank" rel="sponsored nofollow noopener"';
const bons=k=>{const m=[...V[k].m].map(Number),o=[],at=j=>m[(j+12)%12]===2;for(let s=0;s<12;s++)if(at(s)&&!at(s-1)){let e=s;while(at(e+1)&&e<s+11)e++;o.push(e===s?MOIS[s]:e===s+1?`${MOIS[s]} et ${MOIS[e%12]}`:`${MOIS[s]} à ${MOIS[e%12]}`)}return o.join(', ')};
/* Adresses. Dans les gabarits on écrit #/ville/x ou #/article/x ; L() met la vraie adresse. */
const CHEMIN=r=>{const[t,i]=r.split('/');return r===''?'./':t==='ville'?`villes/${i}/`:t==='article'?`articles/${i}/`:t==='articles'||t==='credits'?t+'/':'./#'+t};
const L=h=>h.replace(/href="#\/([^"]*)"/g,(_,r)=>`href="${SEUL?'#/'+r:CHEMIN(r)}" data-r="${r}"`);
/* Photos : vraie balise <img> avec src. grand = photo plein écran. Si un fichier échoue, on tente l’autre taille. */
const FOC={lapaz:'70% 50%',tulum:'80% 40%',vallarta:'66% 40%',mexico:'50% 60%',merida:'38% 50%',cancun:'58% 40%',puerto:'62% 60%',oaxaca:'8% 40%',monterrey:'66% 60%',veracruz:'52% 50%',playa:'42% 40%',wabi:'50% 50%',ruines:'50% 50%',baleine:'45% 40%',tacos:'45% 55%',route:'35% 50%',mole:'60% 50%',cochinita:'60% 30%',poisson:'40% 50%',ceviche:'45% 45%',lechero:'45% 50%'};
const IMG=(k,z='100vw',grand)=>{const p=P[k],[a,b]=SRC[k];return`<img src="${grand&&SEUL?a:b}"${SEUL?'':` srcset="${b} 760w, ${a} ${p.w}w" sizes="${z}"`} width="${p.w}" height="${p.h}" alt="${p.l}" style="object-position:${FOC[k]};--b:${p.c}"${grand||SEUL?'':' loading="lazy"'} data-i="${k}">`};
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
const tuile=(k,m,z)=>`<a class="tu" href="#/ville/${k}" data-k="${k}" style="${co(V[k].r)}"><div class="cad" style="--b:${P[k].c}">${IMG(k,z)}</div><b>${V[k].n}</b><span>${m<0?cap(bons(k)):NIV[V[k].m[m]]+' '+en(m)}</span></a>`;
const pGal=()=>ORD.map(k=>tuile(k,-1,'(max-width:999px) 80vw, 40vw')).join('')+'<p class="vide" hidden></p>';
const pFaq=()=>PREP.map(([q,r],i)=>`<details name="faq" style="${co(RUB[i%4])}"${i?'':' open'}><summary><h3>${q}</h3></summary><p>${r}</p></details>`).join('');
const pMenu=()=>ORDRE.slice().sort((a,b)=>V[a].n.localeCompare(V[b].n,'fr')).map((k,i)=>`<a href="#/ville/${k}" style="--i:${i};${co(V[k].r)}">${V[k].n}</a>`).join('');

/* ---------- Le blog ---------- */
const ids=Object.keys(A),RUB=['Itinéraires','Où aller','Quand partir','Sur place'];
const duree=id=>Math.max(2,Math.round(A[id].h().replace(/<(aside class="resa"|table class="grille")[\s\S]*?<\/(aside|table)>/g,'').replace(/<[^>]+>/g,' ').split(/\s+/).length/200))+' min';
const dateFr=d=>{const[a,m,j]=d.split('-');return`${+j} ${MOIS[m-1]} ${a}`};
const carteA=(id,z,h='h3')=>`<a class="ar" href="#/article/${id}" data-rub="${A[id].r}" style="${co(A[id].r)}"><div class="cad" style="--b:${P[A[id].s].c}">${IMG(A[id].s,z)}</div><div><p class="meta"><span>${A[id].r}</span></p><${h}>${A[id].t}</${h}><p>${A[id].d}</p></div></a>`;
const pArts=()=>ids.slice(0,5).map((id,i)=>carteA(id,i?'(max-width:999px) 230px, 34vw':'(max-width:999px) 110vw, 58vw')).join('');
const pBlog=()=>`<div class="blog"><header><h1 tabindex="-1">Articles</h1><div class="rub" role="group" aria-label="Rubriques"><button type="button" aria-pressed="true" data-b="">Tout</button>${RUB.map(r=>`<button type="button" aria-pressed="false" data-b="${r}" style="${co(r)}">${r}</button>`).join('')}</div></header>
 <div class="liste">${ids.map((id,i)=>carteA(id,i?'(max-width:999px) 110vw, 48vw':'(max-width:999px) 130vw, 62vw','h2')).join('')}</div></div>`;
const FIG=k=>`<figure class="dedansfig">${IMG(k,'(max-width:999px) 130vw, 700px')}<figcaption>${P[k].l}. Photo ${P[k].a}, <a href="#/credits">${P[k].li}</a></figcaption></figure>`;

/* ---------- Blocs des guides ---------- */
const LOGO=(id,nom='')=>LOGOS[id]?`<i class="marque"><img src="${LOGOS[id]}" alt="${nom}"></i>`:nom;
const offres=n=>[[LIENS.hotel(n),'Hôtels','Booking.com','booking'],[LIENS.activite(n),'Excursions','GetYourGuide','getyourguide'],[LIENS.voiture(),'Voitures','Discover Cars','discovercars']];
const RESA=k=>`<aside class="resa" style="${co(V[k].r)}"><h3>Réserver à ${V[k].n}</h3>${offres(V[k].n).map(([u,a,b,l])=>`<a href="${u}" ${ext}><b>${a}</b><span>${LOGO(l,b)}</span>${flc}</a>`).join('')}<p>Liens affiliés : si vous réservez, nous touchons une commission. Vous payez le même prix.</p></aside>`;
const CAL=k=>`<ol class="cal" style="${co(V[k].r)}">${MOIS.map((m,i)=>`<li class="n${V[k].m[i]}" style="--i:${i}"><span>${MC[i]}</span><em>${NIV[V[k].m[i]]}</em></li>`).join('')}</ol>`;
const CALTOUT=()=>`<div class="tbl"><table class="grille"><thead><tr><th>Ville</th>${MC.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${ORDRE.map(k=>`<tr style="${co(V[k].r)}"><th><a href="#/ville/${k}">${V[k].n}</a></th>${[...V[k].m].map((n,i)=>`<td class="n${n}" style="--i:${i}"><i></i><span class="vh">${NIV[n]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leg"><span class="n2"><i></i>Idéal</span><span class="n1"><i></i>Possible</span><span class="n0"><i></i>À éviter</span></p>`;
const COTE=()=>`<figure class="cote"><div><b>Cancún</b><i></i><span>68 km</span><i></i><b>Playa del Carmen</b><i></i><span>63 km</span><i></i><b>Tulum</b></div></figure>`;
/* un lieu : nom, adresse (vers la carte), description, lien */
const pin='<svg class="pin" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.500S3 10 3 6.300a5 5 0 0 1 10 0C13 10 8 14.500 8 14.500Z"/><circle cx="8" cy="6.300" r="1.700"/></svg>';
const PLAN=(q,t)=>`<a class="plan" href="${LIENS.carte(q)}" target="_blank" rel="noopener">${pin}<span>${t}</span></a>`;
const HOT=k=>`<div class="lieux">${D[k].d.map(([n,o,t,f])=>`<div class="lieu"><h3>${n}</h3>${PLAN(n+', '+V[k].n,o)}<p>${t}</p><a class="res" href="${LIENS.fiche(n,f,V[k].n)}" ${ext}>${LOGO('booking')}Voir sur Booking${flc}</a></div>`).join('')}</div>`;
const TAB=k=>`<div class="lieux">${D[k].m.map(([n,o,t,b])=>`<div class="lieu"><h3>${n}</h3>${PLAN(n+', '+o.split(',')[0]+', '+V[k].n,o)}<p>${t}</p>${b?`<p class="dist">${b}</p>`:''}</div>`).join('')}</div>`;
const pTable=()=>TABLE.map(([p,n,k])=>`<a class="tu" href="#/ville/${k}" data-vers="manger" style="${co(V[k].r)}"><div class="cad" style="--b:${P[p].c}">${IMG(p,'(max-width:999px) 60vw, 22vw')}</div><b>${n}</b><span>${V[k].n}</span></a>`).join('');
const autres=L=>`<div class="autres" style="--q:${Math.max(2,L.length)}">${L.map(k=>tuile(k,-1,'(max-width:999px) 90vw, 45vw')).join('')}</div>`;
function pVille(k){const v=V[k],i=TOUR.indexOf(k),sv=[1,2,3].map(n=>TOUR[(i+n)%12]),ar=ids.filter(a=>A[a].v.includes(k)),L=LIG(v.n);
 return`<article class="ville" data-co style="${co(v.r)}"><header class="ouv" style="--b:${P[k].c}"><figure class="grande">${IMG(k,'(max-width:999px) 200vw, 100vw',1)}</figure><div class="ti"><h1 tabindex="-1" style="--n:${v.n.length};--l:${Math.max(...L.map(x=>x.length))}">${L.join(' <br>')}</h1><p>${v.t}</p></div></header>
 <div class="feuille"><div class="dedans"><dl class="faits"><div><dt>Durée</dt><dd>${v.j}</dd></div><div><dt>Quand</dt><dd>${cap(bons(k))}</dd></div><div><dt>Aéroport</dt><dd>${v.a}</dd></div></dl>
 <nav class="sauts" aria-label="Dans ce guide"><a href="#/ville/${k}#voir" data-s="voir">À faire</a><a href="#/ville/${k}#dormir" data-s="dormir">Dormir</a><a href="#/ville/${k}#manger" data-s="manger">Manger</a><a href="#/ville/${k}#mois" data-s="mois">Quand partir</a></nav>
 <div class="pres"><p class="chapo">${v.i}</p><div class="loc"><img src="${CARTE}" width="1040" height="690" alt="Position de ${v.n} sur la carte"><i style="${lieu(k)}"></i></div></div>
 <section class="faire" id="voir"><h2>À faire</h2><div>${v.f.map(([a,b],i)=>`<div><h3>${a}</h3><div><p>${b}</p>${PLAN(D[k].g[i],'Voir sur la carte')}</div></div>`).join('')}</div></section>
 <section id="dormir"><h2>Où dormir</h2>${HOT(k)}<p class="petit">Liens affiliés. Choix faits sur l’emplacement et les avis en ligne, sans séjour sur place de notre part.</p></section>
 <section id="manger"><h2>Où manger</h2><div class="plat${D[k].p?'':' sans'}">${D[k].p?`<figure><div class="cad" style="--b:${P[D[k].p].c}">${IMG(D[k].p,'(max-width:999px) 100vw, 45vw')}</div></figure>`:''}<div><h3>${D[k].q[0]}</h3><p>${D[k].q[1]}</p></div></div>${TAB(k)}</section>
 <section id="mois"><h2>Mois par mois</h2>${CAL(k)}<p class="savoir">${v.k}</p></section>
 ${RESA(k)}
 ${ar.length?`<section class="faire"><h2>À lire aussi</h2><div>${ar.map(a=>`<a href="#/article/${a}"><h3>${A[a].t}</h3><p>${A[a].d}</p></a>`).join('')}</div></section>`:''}
 <section class="suite"><h2>Ensuite</h2>${autres(sv)}</section><p class="credit">Photo : ${P[k].l}, ${P[k].a}, <a href="#/credits">${P[k].li}</a></p></div></div>
 <nav class="barre" aria-label="Réserver">${offres(v.n).map(([u,a])=>`<a href="${u}" ${ext}>${a}</a>`).join('')}</nav></article>`}
/* le sommaire vient des <h2> du texte */
function pArt(id){const a=A[id],som=[];let n=0;const txt=a.h().replace(/<h2(?: id="[^"]*")?>(.*?)<\/h2>/g,(_,t)=>{som.push(['s'+ ++n,t]);return`<h2 id="s${n}">${t}</h2>`}),i=ids.indexOf(id);
 const sv=[...ids.filter(x=>x!==id&&A[x].r===a.r),...[1,2,3,4,5].map(k=>ids[(i+k)%ids.length])].filter((x,j,t)=>x!==id&&t.indexOf(x)===j).slice(0,3),lis=som.map(([i,t])=>`<li><a href="#/article/${id}#${i}" data-s="${i}">${t}</a></li>`).join('');
 return`<article class="lire" data-co style="${co(a.r)}"><header><p class="fil"><a href="#/articles">Articles</a><a href="#/articles" data-b="${a.r}">${a.r}</a></p><h1 tabindex="-1">${a.t}</h1><p>${a.d}</p><p class="sig"><time datetime="${a.p}">${dateFr(a.p)}</time><span>${duree(id)} de lecture</span><button type="button" class="part">Partager</button></p></header>
 <figure class="grande">${IMG(a.s,'(max-width:999px) 130vw, 100vw',1)}<figcaption>${P[a.s].l}. Photo ${P[a.s].a}, <a href="#/credits">${P[a.s].li}</a></figcaption></figure>
 <div class="deux"><nav class="som" aria-label="Sommaire"><ol>${lis}</ol></nav><div class="corps"><section class="ess"><h3>L’essentiel</h3><ul>${a.e.map(x=>`<li>${x}</li>`).join('')}</ul></section><details class="somm"><summary><h3>Dans cet article</h3></summary><ol>${lis}</ol></details>${txt}
 <aside class="villes"><h3>${a.v.length>1?'Les guides des villes citées':'Le guide de la ville'}</h3>${a.v.map(k=>`<a href="#/ville/${k}"><div class="cad" style="--b:${P[k].c}">${IMG(k,'160px')}</div><b>${V[k].n}</b><span>${V[k].t}</span></a>`).join('')}</aside></div></div>
 <section class="suite"><h2>À lire ensuite</h2><div class="autres" style="--q:3">${sv.map(x=>carteA(x,'(max-width:999px) 90vw, 32vw')).join('')}</div><a class="tous" href="#/articles">Tous les articles</a></section></article>`}
const pCred=()=>`<article class="lire cred"><header><h1 tabindex="-1">Crédits photo</h1><p>Les photos viennent de Wikimedia Commons. Elles ont été recadrées et leurs couleurs retravaillées ; le volcan de l’accueil a été détouré et placé sur un ciel recomposé. Les versions modifiées des photos « BY-SA » restent sous la même licence.</p><p>Les logos Booking.com et GetYourGuide appartiennent à leurs propriétaires. Ils indiquent vers quel site mène un lien.</p></header><ul>${Object.values(P).map(p=>{const[,t,v]=p.li.match(/CC (BY(?:-SA)?) ([\d.]+)/);return`<li><b>${p.l}</b><span>${p.a}</span><span><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Original</a> <a href="https://creativecommons.org/licenses/${t.toLowerCase()}/${v}/deed.fr" target="_blank" rel="noopener">${p.li}</a></span></li>`}).join('')}</ul></article>`;


/* ---------- Une adresse → un titre, une description, une page ---------- */
const NOM='Ahorita Mexique';
function PAGE(r){const[t,id]=r.split('/');
 if(t==='ville'&&V[id])return{type:'ville',titre:`${V[id].n} : que faire, où dormir, où manger | ${NOM}`,desc:V[id].t+' À voir, meilleure période et conseils pratiques.',html:()=>pVille(id),photo:id};
 if(t==='article'&&A[id])return{type:'article',titre:`${A[id].t} | ${NOM}`,desc:A[id].d,html:()=>pArt(id),photo:A[id].s};
 if(t==='articles')return{type:'articles',titre:`Articles et itinéraires au Mexique | ${NOM}`,desc:'Itinéraires, comparatifs, saisons et conseils pratiques pour préparer un voyage au Mexique.',html:pBlog,photo:ids.length&&A[ids[0]].s};
 if(t==='credits')return{type:'credits',titre:`Crédits photo | ${NOM}`,desc:'Auteurs et licences des photos du site.',html:pCred};
 return null}
const ROUTES=()=>['articles',...ids.map(i=>'article/'+i),...ORDRE.map(k=>'ville/'+k),'credits'];
const FENTES={tables:pTable,points:pPoints,fiches:pFiches,arts:pArts,gal:pGal,faq:pFaq,wabi:()=>IMG('wabi','(max-width:999px) 110vw, 50vw')+`<figcaption>${P.wabi.l}</figcaption>`,fin:()=>IMG('veracruz','100vw')};
