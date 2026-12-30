/* ---------- Fiche d'un plat ----------
   Chaque plat a son adresse : cuisine/#plat-<nom>. La fiche n'est pas une page à part : 80 pages de deux lignes nuiraient au référencement. */
let ficheO=null,aOuvrir='';
const dlgF=document.createElement('dialog');dlgF.id='fiche';dlgF.setAttribute('aria-labelledby','fp-t');document.body.append(dlgF);
const adresseF=h=>{if(!SEUL&&ici==='cuisine')history.replaceState(history.state,'',new URL(CHEMIN('cuisine'),RACINE)+h)};
function fiche(id,sens=0){const i=FICHES.findIndex(f=>f.id===id);if(i<0)return;ficheO=FICHES[i];dlgF.innerHTML=versHTML(pFiche(i));$('.fp-g',dlgF).setAttribute('aria-pressed',goutes.includes(id));$('.fp',dlgF).dataset.sens=sens;
 if(!dlgF.open){dlgF.showModal();document.documentElement.style.overflow='hidden'}dlgF.scrollTop=0;adresseF('#plat-'+id);poserIA(dlgF);$('#fp-t').focus({preventScroll:true})}
dlgF.addEventListener('close',()=>{document.documentElement.style.overflow='';adresseF('');const b=ficheO&&$(`.cu-g[data-pl="${ficheO.id}"]`,page);ficheO=null;if(b){b.focus({preventScroll:true});const r=b.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-20)b.scrollIntoView({block:'center'})}});
dlgF.addEventListener('click',e=>{if(e.target===dlgF||e.target.closest('.fp-x,a[data-r]'))dlgF.close()});
dlgF.addEventListener('keydown',e=>{const n=$$('.fp-n button',dlgF);if(e.key==='ArrowLeft')n[0].click();if(e.key==='ArrowRight')n[1].click()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fp]');if(b)fiche(b.dataset.fp,b.closest('.fp-n')?(b===b.parentNode.firstElementChild?-1:1):0)});
/* un lien vers un plat, d'une autre page ou de l'extérieur, ouvre sa fiche */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-vers^="plat-"]');if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey)aOuvrir=a.dataset.vers.slice(5)},true);
const ouvrirF=()=>{const h=SEUL?'':location.hash,id=aOuvrir||(h.startsWith('#plat-')?h.slice(6):'');aOuvrir='';if(ici==='cuisine'&&id)setTimeout(()=>fiche(id),CALME?0:350)};
document.addEventListener('page',ouvrirF);
