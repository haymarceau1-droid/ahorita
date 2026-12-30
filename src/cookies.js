/* ---------- Cookies ----------
   Le choix est gardé six mois dans le navigateur, puis redemandé. « Cookies », dans le pied de page, permet d'en changer.
   Outils de mesure : ajouter ici l'adresse de leur script. Rien n'est chargé sans accord. Aucun pour l'instant.
   Quand la liste change, augmenter VERSION : la question est alors reposée à tout le monde. */
const MESURE=[],VERSION=1;
let choixC=null;try{const c=JSON.parse(localStorage.getItem('cookies')||'null');if(c&&c.v===VERSION&&Date.now()-c.d<1555e7)choixC=c.ok}catch{}
const mesurer=()=>MESURE.forEach(u=>{const s=document.createElement('script');s.src=u;s.async=true;document.head.append(s)});
if(choixC)mesurer();
/* le soleil : un biscuit gravé comme une pierre du soleil */
const BISCUIT=(()=>{const T=6.28318,p=(r,a)=>`${(100+r*Math.cos(a)).toFixed(1)} ${(100+r*Math.sin(a)).toFixed(1)}`,tour=(n,f)=>[...Array(n)].map((_,i)=>f(i*T/n)).join('');
 const bord='M'+[...Array(150)].map((_,i)=>p(94+1.3*Math.sin(i*T/150*9)+.9*Math.sin(i*T/150*23+1),i*T/150)).join('L')+'Z';
 return`<svg class="ck-sol" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="ck-g"><stop offset="0" stop-color="#f3bd5b"/><stop offset=".72" stop-color="#e39c36"/><stop offset="1" stop-color="#b9691f"/></radialGradient><mask id="ck-m"><rect width="200" height="200" fill="#fff"/><g class="ck-dents"><circle cx="150" cy="22" r="21"/><circle cx="176" cy="44" r="19"/><circle cx="126" cy="8" r="15"/></g></mask></defs>
 <g mask="url(#ck-m)"><path d="${bord}" fill="url(#ck-g)" stroke="#a65a19" stroke-width="2" stroke-linejoin="round"/><g fill="none" stroke="#a65a19" stroke-width="2.200" opacity=".75"><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="34"/>${tour(8,a=>`<path d="M${p(60,a-.17)}L${p(79,a)}L${p(60,a+.17)}"/>`)}${tour(16,a=>`<path d="M${p(36,a+.2)}L${p(58,a+.2)}"/>`)}</g>
 <g fill="#5a2d14">${tour(8,a=>{const[x,y]=p(70,a+.393).split(' ');return`<circle cx="${x}" cy="${y}" r="5.400"/>`})}${tour(24,a=>{const[x,y]=p(87,a).split(' ');return`<circle cx="${x}" cy="${y}" r="1.700"/>`})}${tour(8,a=>{const[x,y]=p(47,a).split(' ');return`<circle cx="${x}" cy="${y}" r="3.200"/>`})}</g></g></svg>`})();
/* frise à grecques, un motif de 32 × 14 répété */
const FRISE='<svg class="ck-fr" aria-hidden="true"><defs><pattern id="ck-p" width="32" height="14" patternUnits="userSpaceOnUse"><path d="M0 13h5V9h5V5h5V1h12v8h-7V5h3M15 13h17" fill="none" stroke="currentColor" stroke-width="2"/></pattern></defs><rect width="100%" height="14" fill="url(#ck-p)"/></svg>';
function pyramide(){if($('#ck'))return;const e=document.createElement('section');e.id='ck';e.setAttribute('aria-label','Cookies');
 e.innerHTML=versHTML(`${BISCUIT}<div class="ck-e ck-t"><i></i></div><div class="ck-e ck-1"><h2>Un cookie ?</h2></div><div class="ck-e ck-2"><p>Votre carnet et vos dates restent sur cet appareil. Acceptez-vous aussi la mesure des visites ? <a href="#/a-propos" data-vers="donnees">En savoir plus</a></p></div><div class="ck-e ck-3">${FRISE}<div><button type="button" data-ck="0">Refuser</button><i class="ck-m" aria-hidden="true"></i><button type="button" data-ck="1">Accepter</button></div></div>`);
 document.body.append(e);document.body.classList.add('ck-la');
 e.addEventListener('click',v=>{const b=v.target.closest('[data-ck]');if(!b)return;const ok=b.dataset.ck==='1',avant=choixC;choixC=ok;try{localStorage.setItem('cookies',JSON.stringify({v:VERSION,ok,d:Date.now()}))}catch{}
  document.body.classList.remove('ck-la');e.classList.add(ok?'mordu':'couche');$$('button',e).forEach(x=>x.disabled=true);setTimeout(()=>e.classList.add('part'),CALME?0:ok?620:480);setTimeout(()=>e.remove(),CALME?0:1350);
  document.dispatchEvent(new Event('cookies'));if(ok&&!avant)mesurer();else if(!ok&&avant&&MESURE.length)location.reload()})}
if(choixC===null)setTimeout(pyramide,CALME?0:1400);
document.addEventListener('click',e=>{if(e.target.closest('#rk')){pyramide();$('#ck button').focus({preventScroll:true})}});
