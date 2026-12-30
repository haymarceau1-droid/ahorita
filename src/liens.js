/* Maillage interne : la première fois qu'un texte parle d'un sujet traité ailleurs sur le site, le mot devient un lien.
   Un sujet n'est lié qu'une fois par page, jamais vers la page en cours, ni dans un titre, un tableau ou un lien existant.
   Pour ajouter un sujet : [adresse, mots qui le désignent]. Les articles passent avant les villes. */
for(const i in A)A[i].t=A[i].t.replace(/ ([?:!])/g,'\u00a0$1');
const SUJETS=[
['article/sargasses-au-mexique',/sargasses|algues brunes|algues/],
['article/baleines-au-mexique',/requins-baleines|baleines à bosse|baleines/],
['article/jour-des-morts-oaxaca-mexico',/Jour des morts/],
['article/ruines-mayas',/Chichén Itzá|Uxmal|Cobá|sites mayas|ruines de Tulum/],
['cuisine',/tlayudas?|cabrito|chapulines|pozole|tamal(?:es)?/],
['securite',/zones? déconseillées?|la sécurité/],
['article/que-manger-au-mexique',/cochinita pibil|tacos? al pastor|birria|moles?|taquerías/],
['article/louer-une-voiture-au-mexique',/lou(?:er|ez) une voiture|location de voiture|(?:une|la|en) voiture/],
['article/se-deplacer-au-mexique',/minibus collectifs?|(?:bus|cars) ADO|Tren Maya/],
['article/mexico-en-4-jours',/Teotihuacán|Xochimilco|Coyoacán/],
['article/monterrey-en-3-jours',/Cerro de la Silla|parc Fundidora|Cola de Caballo|Chipinque/],
['article/oaxaca-et-puerto-escondido',/autoroute (?:ouverte en(?: février)?|de) 2024|Monte Albán|Hierve el Agua/],
['article/cancun-playa-ou-tulum',/Riviera Maya|côte caraïbe|Caraïbes/],
['article/budget-voyage-mexique',/budget/],
['article/quand-partir-au-mexique',/saison des pluies|haute saison|ouragans?|cyclones?/],
...ORDRE.map(k=>['ville/'+k,new RegExp(V[k].n)])];
const LETTRE=/[\p{L}\d-]/u,HORSL=/^(a|h[1-6]|button|table|figure|summary|em)$/;
/* suivi d'une page : ce qui est déjà lié, et combien de liens on peut encore poser */
const suiviL=(moi,n)=>({deja:new Set(moi),n});
/* seul : le texte est le contenu d'un paragraphe. Sinon on ne touche qu'aux <p> et aux <li>. */
function MAILLE(h,c,seul){for(const[,r]of h.matchAll(/href="#\/([^"#]+)/g))c.deja.add(r);let par=seul?1:0,hors=0,mis=0;
 return h.split(/(<[^>]+>)/).map(x=>{if(x[0]==='<'){const m=x.match(/^<(\/?)([a-z0-9]+)/i);if(!m)return x;const[,f,t]=m,d=f?-1:1;if(HORSL.test(t)||(t==='aside'&&(hors||/resa/.test(x))))hors+=d;else if(t==='p'||t==='li'){par+=d;mis=0}return x}
  if(!par||hors||!x.trim())return x;let o='',i=0;
  while(c.n>0&&mis<2){let b=null;for(const[u,re]of SUJETS){if(c.deja.has(u))continue;const g=new RegExp(re.source,'g');g.lastIndex=i;for(let m;m=g.exec(x);)if(!LETTRE.test(x[m.index-1]||' ')&&!LETTRE.test(x[m.index+m[0].length]||' ')){if(!b||m.index<b.m.index)b={u,m};break}}
   if(!b)break;o+=x.slice(i,b.m.index)+`<a class="ml" href="#/${b.u}">${b.m[0]}</a>`;i=b.m.index+b.m[0].length;c.deja.add(b.u);c.n--;mis++}
  return o+x.slice(i)}).join('')}

/* D'une ville à l'autre : les durées viennent des voyages, dans les deux sens. */
const ROUTE={};{const met=(a,b,m,d)=>{(ROUTE[a]??={})[b]??=[m,d];(ROUTE[b]??={})[a]??=[m,d]};
 for(const t of Object.values(T))t.et.forEach(([k,,,tr],i)=>tr&&met(k,t.et[i+1][0],tr[0],tr[1]));met('cancun','tulum','bus','environ 2 h 30');met('mexico','puerto','avion','environ 1 h 25')}

/* Les régions, pour la page Villes */
const REGIONS=[['Caraïbes','caraibes','Des plages claires, des cénotes et des sites mayas. De Cancún à Mérida, tout se rejoint en bus.'],
['Pacifique','pacifique','Le surf à Puerto Escondido, les baleines à Puerto Vallarta et les plages de La Paz. Les distances sont longues : choisissez une côte, pas les trois.'],
['Centre','centre','Les musées, les marchés et les grandes cuisines du pays. C’est par Mexico que commencent la plupart des premiers voyages.'],
['Nord','nord','Des montagnes au bout des rues et de la viande grillée au feu de bois. Peu de voyageurs français y passent.']];
