/* ---------- Méga menu ----------
   Au survol, au clavier (flèche bas) ou au premier appui sur une tablette. Sans lui, les liens mènent aux mêmes pages. */
{const mg=document.createElement('div');mg.id='mega';mg.hidden=true;mg.innerHTML='<div class="mg-s"></div>';tete.after(mg);const sc=mg.firstChild,voile=document.createElement('div');voile.id='mg-voile';mg.after(voile);
let ouvert='',t1,t2,ferm,bloque=0;const liens=$$('#tete nav a').filter(a=>MEGA[a.dataset.r]);
const photo=(k,p)=>{const z=$('.mg-ph',p);if(!z||z.dataset.k===k)return;z.dataset.k=k;const i=document.createElement('img');i.alt='';i.src=SRC[k][0];i.style.objectPosition=FOC[k]||"50% 50%";const pose=()=>{if(z.dataset.k!==k)return;z.append(i);if(!CALME)i.animate([{opacity:0,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.75,.15,1)'});setTimeout(()=>{while(z.children.length>1&&z.lastChild===i)z.firstChild.remove()},640)};i.decode?i.decode().then(pose,pose):i.onload=pose};
const trajet=(x,p)=>{const L=villesV(x),s=$('.mg-carte svg',p);if(s.dataset.x===x)return;s.dataset.x=x;s.innerHTML=`<g class="mg-tr">${LIGNES(L)}</g>`+L.map((k,i)=>{const[a,b]=pt(k),[g,dx,dy]={merida:[-1,16,6],cancun:[-1,-16,-16],playa:[-1,17,6],tulum:[-1,-14,32]}[k]||[1,17,6];return`<g class="mg-pt" style="--i:${i}"><circle cx="${a}" cy="${b}" r="7"/><text x="${a+g*dx}" y="${b+dy}" text-anchor="${g<0?'end':'start'}">${k==='playa'?'Playa':V[k].n}</text></g>`}).join('')};
const DEB={villes:p=>{photo(PAGE(ici||'')?.type==='ville'?ici.split('/')[1]:'oaxaca',p)},voyages:p=>trajet(tours[0],p),cuisine:p=>photo('mole',p),articles:p=>photo(A[ids[0]].s,p),securite:()=>{}};
function ouvre(r,foc){clearTimeout(t2);if(ferm){ferm.cancel();ferm=null}const a=liens.find(l=>l.dataset.r===r);liens.forEach(l=>{l.setAttribute('aria-expanded',l===a);l.classList.toggle('mg-ici',l===a)});
 let p=$(`[data-m=${r}]`,sc);if(!p){p=document.createElement('section');p.dataset.m=r;p.className='mg-p';p.setAttribute('aria-label',a.textContent);p.innerHTML=versHTML(MEGA[r]());sc.append(p);DEB[r](p)}
 const av=ouvert;$$('.mg-p',sc).forEach(x=>x.hidden=x!==p);
 if(!av){mg.hidden=false;document.body.classList.add('mg');if(!CALME)mg.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:460,easing:'cubic-bezier(.2,.75,.15,1)'})}
 else if(av!==r&&!CALME){const d=liens.findIndex(l=>l.dataset.r===r)>liens.findIndex(l=>l.dataset.r===av)?1:-1;$('.mg-c',p).animate([{opacity:0,transform:`translateX(${d*26}px)`},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.75,.15,1)'})}
 ouvert=r;if(foc)$('a',p).focus()}
function ferme2(net){clearTimeout(t1);clearTimeout(t2);if(!ouvert)return;ouvert='';liens.forEach(l=>{l.setAttribute('aria-expanded','false');l.classList.remove('mg-ici')});document.body.classList.remove('mg');
 if(net||CALME){mg.hidden=true;return}ferm=mg.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:280,easing:'cubic-bezier(.6,0,.7,.2)',fill:'forwards'});ferm.onfinish=()=>{mg.hidden=true;ferm.cancel();ferm=null}}
liens.forEach(a=>{a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','mega');let doigt=false,etait=false;
 a.addEventListener('pointerdown',e=>{doigt=e.pointerType!=='mouse';etait=ouvert===a.dataset.r});a.addEventListener('pointerleave',()=>clearTimeout(t1));
 a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||Date.now()<bloque)return;clearTimeout(t1);clearTimeout(t2);t1=setTimeout(()=>ouvre(a.dataset.r),ouvert?70:130)});
 a.addEventListener('click',e=>{clearTimeout(t1);if(!doigt)bloque=Date.now()+1200;if(doigt&&!etait){e.preventDefault();e.stopPropagation();ouvre(a.dataset.r)}});
 a.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();ouvre(a.dataset.r,1)}})});
const quitte=()=>{clearTimeout(t1);clearTimeout(t2);t2=setTimeout(()=>ferme2(),220)};
tete.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')quitte()});mg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')quitte()});mg.addEventListener('pointerenter',()=>clearTimeout(t2));
/* logo, recherche et carnet ne font pas partie du menu */
$$('.logo,#bc,#bk',tete).forEach(e=>e.addEventListener('pointerenter',quitte));
voile.addEventListener('click',()=>ferme2());mg.addEventListener('focusout',e=>{if(ouvert&&e.relatedTarget&&!mg.contains(e.relatedTarget)&&!tete.contains(e.relatedTarget))ferme2()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ouvert){const a=liens.find(l=>l.dataset.r===ouvert);ferme2();a.focus()}});
document.addEventListener('click',e=>{if(ouvert&&e.target.closest('a[data-r]')&&!(e.metaKey||e.ctrlKey||e.shiftKey)){const a=e.target.closest('a');if(a.dataset.et)etatVu=a.dataset.et;if(!(a.closest('#tete')&&MEGA[a.dataset.r]&&ouvert!==a.dataset.r))ferme2(1)}},true);
MOB.addEventListener('change',()=>ferme2(1));
const vise=e=>{const a=e.target.closest('a');if(!a)return;const p=a.closest('.mg-p');if(a.dataset.ph&&SRC[a.dataset.ph])photo(a.dataset.ph,p);if(a.dataset.dit)$('#mg-dit').textContent=`${a.textContent} : ${a.dataset.dit}.`;if(a.dataset.tr)trajet(a.dataset.tr,p);$$('.mg-et path',p).forEach(x=>x.classList.toggle('on',x.dataset.e===a.dataset.et))};
mg.addEventListener('pointerover',e=>{vise(e);const s=e.target.closest('.mg-et path');if(s)$('#mg-et').textContent=`${ETATS[s.dataset.e][0]} : ${MOTS.fr[PAYS(s.dataset.e,'fr')[0]].toLowerCase()}`});mg.addEventListener('focusin',vise);
mg.addEventListener('click',e=>{const s=e.target.closest('.mg-et path');if(s){ferme2(1);etatVu=s.dataset.e;aller('securite')}})}

/* ---------- Page Sécurité ---------- */
var etatVu='';
function etat(k){const m=$('#se-m');if(!m)return;$$('path',m).forEach(p=>p.classList.toggle('on',p.dataset.e===k));const o=$(`path[data-e=${k}]`,m);o&&o.parentNode.append(o);$('#se-ch').value=k;const z=$('#se-e');if(z.dataset.k!==k){z.dataset.k=k;z.innerHTML=versHTML(panneauE(k));if(!CALME)z.animate([{opacity:.2},{opacity:1}],{duration:260})}}
const secuPrete=()=>{if(!$('.secu',page))return;etat(etatVu||'QR');etatVu='';const j=Math.floor((Date.now()-new Date(RELEVE))/864e5);if(j>60)$('.se-date').insertAdjacentHTML('afterbegin',`<b>Ce relevé a ${Math.floor(j/30)} mois : la situation a pu changer.</b> `)};
document.addEventListener('page',secuPrete);secuPrete();
document.addEventListener('click',e=>{const s=e.target.closest('#se-m path');if(s){etat(s.dataset.e);if(MOB.matches)$('.se-ch').scrollIntoView({behavior:CALME?'auto':'smooth',block:'start'});return}
 const b=e.target.closest('[data-sp]');if(b){const p=b.dataset.sp;$$('[data-sp]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#se-m path').forEach(x=>x.setAttribute('class',clE(x.dataset.e,p)+(x.classList.contains('on')?' on':'')));$('.se-l').innerHTML=legendeE(p);$('.se-s').innerHTML=versHTML(sourceE(p))}});
document.addEventListener('change',e=>{if(e.target.id==='se-ch')etat(e.target.value)});

/* ---------- Page Cuisine : la liste des plats goûtés reste dans le navigateur ---------- */
let goutes=[];try{goutes=JSON.parse(localStorage.getItem('plats')||'[]')}catch{}
const compteG=()=>{const n=$('#cu-n');if(n){const L=$$('.cu-g',page);L.forEach(b=>b.classList.toggle('ok',goutes.includes(b.dataset.pl)));const c=L.filter(b=>goutes.includes(b.dataset.pl)).length;n.textContent=c?`${c} goûté${c>1?'s':''} sur ${NPLATS}`:`${NPLATS} à goûter`}};
document.addEventListener('page',compteG);compteG();
document.addEventListener('click',e=>{const g=e.target.closest('.fp-g');if(g){const i=g.dataset.pl;goutes=goutes.includes(i)?goutes.filter(x=>x!==i):[...goutes,i];try{localStorage.setItem('plats',JSON.stringify(goutes))}catch{}compteG();g.setAttribute('aria-pressed',goutes.includes(i));return}
 const f=e.target.closest('[data-cu]');if(f){const k=f.dataset.cu;$$('[data-cu]').forEach(x=>x.setAttribute('aria-pressed',x===f));$$('.cu-r li[data-t]').forEach(l=>l.hidden=!!k&&!l.dataset.t.split(' ').includes(k));$$('.cu-r[id]').forEach(s=>s.hidden=!$('li:not([hidden])',s))}});
