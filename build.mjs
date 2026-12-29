/* Fabrique le site à partir de src/. Lancer : node build.mjs
   Avec un chemin en argument, produit aussi un aperçu autonome (tout dans un seul fichier). */
import {readFileSync as lire0,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const SITE='';                     // une fois le domaine en ligne : 'https://ahoritamexique.fr' (sans / à la fin)
const R=dirname(fileURLToPath(import.meta.url)),src=f=>lire0(join(R,'src',f),'utf8'),ecrire=(f,t)=>{const p=join(R,f);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,t)};
const uri=(p,t)=>`data:${t};base64,`+lire0(join(R,p)).toString('base64');
const HORS=['carte','volcan','fumee','silla','nuages'],photos=readdirSync(join(R,'photos')).filter(f=>f.endsWith('.webp')&&!f.endsWith('-m.webp')).map(f=>f.slice(0,-5)).filter(k=>!HORS.includes(k)).sort();
/* logos des partenaires : tout fichier logos/<partenaire>.svg est affiché, sinon le nom seul */
const logos=seul=>`const LOGOS=${JSON.stringify(Object.fromEntries(readdirSync(join(R,'logos')).filter(f=>f.endsWith('.svg')).sort().map(f=>[f.slice(0,-4),seul?uri('logos/'+f,'image/svg+xml'):'logos/'+f])))};\n`;
const DONNEES=['data.js','adresses.js','photos.js','carte.js','voyages.js','articles.js','pages.js'].map(src).join('\n');
const tete=seul=>logos(seul)+photosDe(seul),photosDe=seul=>{if(seul)return`const SEUL=true,CARTE=${JSON.stringify(uri('photos/carte-m.webp','image/webp'))},CARTEG=CARTE,SRC=Object.fromEntries(Object.entries(${JSON.stringify(Object.fromEntries(photos.map(k=>[k,uri(`photos/${k}-m.webp`,'image/webp')])))}).map(([k,v])=>[k,[v,v]]));\n`;const l=n=>seul?uri(`photos/${n}.webp`,'image/webp'):`photos/${n}.webp`;return`const SEUL=${seul},CARTE=${JSON.stringify(l('carte-m'))},CARTEG=${JSON.stringify(l('carte'))},SRC=${JSON.stringify(Object.fromEntries(photos.map(k=>[k,[l(k),l(k+'-m')]])))};\n`};
const gabarits=seul=>new Function(tete(seul)+DONNEES+';return{L,PAGE,ROUTES,FENTES,CHEMIN,pMenu,P,A,T,V,PREP,NOM}')();
const css=seul=>`@font-face{font-family:'Hanken Grotesk';src:url(${seul?uri('src/polices/hanken-grotesk.woff2','font/woff2'):'src/polices/hanken-grotesk.woff2'}) format('woff2');font-weight:100 900;font-display:swap}`+src('style.css').replace('/*NUAGES*/',seul?uri('photos/nuages.webp','image/webp'):'photos/nuages.webp');
const attr=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
function page(r,seul){const G=gabarits(seul),p=PAGEde(G,r),l=n=>seul?uri(`photos/${n}.webp`,'image/webp'):`photos/${n}.webp`;
 const prof=r===''?'':r.includes('/')?'../../':'../',titre=p?p.titre:'Ahorita Mexique : le Mexique, ville par ville',desc=p?p.desc:'Guides de voyage au Mexique, ville par ville : que faire, quand partir et où dormir, de Monterrey à Tulum.';
 let h=src('index.src.html');if(p)h=h.replace(/<!--A-->[\s\S]*<!--\/A-->/,'');
 const url=SITE&&SITE+'/'+G.CHEMIN(r).replace('./',''),meta=seul?'':`<meta property="og:title" content="${attr(titre)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:type" content="${p&&p.type==='article'?'article':'website'}">`+(SITE?`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/photos/${p&&p.photo||'monterrey'}.webp">`:'')
  +(p&&p.type==='article'?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BlogPosting',headline:G.A[r.split('/')[1]].t,description:desc,datePublished:G.A[r.split('/')[1]].p,inLanguage:'fr'})}</script>`:'')+filAriane(G,r);
 const m={'<!--BASE-->':seul?'':`<base href="${prof||'./'}">`,'<!--TITRE-->':titre,'<!--DESC-->':attr(desc),'<!--TYPE-->':p?p.type:'accueil','<!--CACHE-->':p?'':' hidden','<!--PAGE-->':p?p.html():'','<!--A-->':'','<!--/A-->':'',
  '/*FAVICON*/':seul?uri('favicon.svg','image/svg+xml'):'favicon.svg','/*SILLA-M*/':l('silla-m'),'/*SILLA*/':l('silla'),'/*CARTE*/':l('carte-m'),'/*CARTE-SET*/':seul?'':'photos/carte-m.webp 1240w, photos/carte.webp 2496w'};
 for(const[a,b]of Object.entries(m))h=h.replaceAll(a,()=>b);
 const fente=(id,t)=>{h=h.replace(new RegExp(`(<[a-z]+ (?:id|class)="${id}"[^>]*>)(?=</)`),(_,o)=>o+t)};
 fente('vs',G.pMenu());if(!p&&!seul)for(const[k,f]of Object.entries(G.FENTES))fente(k,f());
 h=G.L(h);
 return h.replace('<!--TETE-->',()=>meta+(seul?`<style>${css(true)}</style>`:'<link rel="stylesheet" href="site.css">')).replace('<!--PIED-->',()=>seul?`<script>${tete(true)+DONNEES+'\n'+src('app.js')+'\n'+src('fiesta.js')}</script>`:'<script src="site.js" defer></script>')}
/* données structurées : fil d'Ariane et questions fréquentes */
const ld=o=>`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...o}).replace(/</g,'\\u003c')}</script>`;
function filAriane(G,r){if(r==='')return ld({'@type':'FAQPage',mainEntity:G.PREP.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a.replace(/<[^>]+>/g,'')}}))});
 const[t,i]=r.split('/');if(!i)return'';const n={ville:G.V[i]?.n,article:G.A[i]?.t,voyage:G.T[i]?.t}[t],u=c=>SITE?{item:SITE+'/'+c}:{};
 return ld({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:G.NOM,...u('')},...(t==='ville'?[]:[{'@type':'ListItem',position:2,name:t==='article'?'Articles':'Voyages',...u(t+'s/')}]),{'@type':'ListItem',position:t==='ville'?2:3,name:n,...u(G.CHEMIN(r))}]})}
const PAGEde=(G,r)=>r===''?null:G.PAGE(r);
const G=gabarits(false),routes=G.ROUTES();
ecrire('index.html',page('',false));for(const r of routes)ecrire(G.CHEMIN(r)+'index.html',page(r,false));
for(const x in G.T){const n=G.T[x].et.reduce((a,e)=>a+e[1],0);if(n!==G.T[x].j-1)throw Error(`${x} : ${n} nuits pour ${G.T[x].j} jours`)}
/* page introuvable : Cloudflare Pages sert 404.html pour toute adresse inconnue */
ecrire('404.html',page('credits',false).replace('<base href="../">','<base href="/">').replace(/<title>[^<]*/,'<title>Page introuvable | '+G.NOM).replace('<head>','<head><meta name="robots" content="noindex">').replace('data-p="credits"','data-p="perdu"').replace(/(<div id="page">)[\s\S]*(<\/div><\/main>)/,(_,a,b)=>a+G.L('<div class="blog perdu"><header><h1>Perdu</h1></header><p class="dit">Cette page n’existe pas ou a changé d’adresse.</p><p><a class="tous" href="#/">Revenir à la carte</a></p></div>')+b));
ecrire('site.css',css(false));ecrire('site.js',tete(false)+DONNEES+'\n'+src('app.js')+'\n'+src('fiesta.js'));
if(SITE){ecrire('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...routes].map(r=>`<url><loc>${SITE}/${G.CHEMIN(r).replace('./','')}</loc></url>`).join('')+'</urlset>\n');ecrire('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)}
if(process.argv[2])writeFileSync(process.argv[2],page('',true));
console.log(routes.length+1,'pages');
