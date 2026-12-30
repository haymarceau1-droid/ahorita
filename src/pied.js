/* ---------- Pied de page : la carte s'allume selon le mois ----------
   Trois états, tirés des notes de data.js : 2 brille (meilleure période), 1 reste allumé (possible), 0 s'éteint (à éviter). */
(()=>{const S=$('#saison'),F=$$('.feux a').map((a,i)=>[a,V[TOUR[i]]]),MOTN=['zéro','une','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'],maj=t=>t[0].toUpperCase()+t.slice(1);
 const avec=(m,n)=>F.filter(([,v])=>+v.m[m]===n),N=MOIS.map((_,m)=>[1,2].map(n=>avec(m,n).length));
 const dire=m=>{const[p,b]=N[m],reste=`${MOTN[p]} ${b?'autres ':'villes '}restent possibles`;return b>2?`${maj(MOTN[b])} villes sont à leur meilleure période.`:b?`${avec(m,2).map(([,v])=>v.n).join(' et ')} ${b>1?'sont à leur':'est à sa'} meilleure période, ${reste}.`:`Pas de mois idéal, mais ${reste}.`};
 S.innerHTML=`<p class="q">Où aller en <b></b> ?</p><div class="ans" role="group" aria-label="Choisir un mois">${MOIS.map((m,i)=>`<button type="button" data-m="${i}" aria-label="${m}" style="--n:${(N[i][0]+2*N[i][1])/24}"><i></i>${m[0].toUpperCase()}</button>`).join('')}</div><p class="rep" role="status"></p>`;
 const mettre=m=>{$('b',S).textContent=MOIS[m];$('.rep',S).textContent=dire(m);$$('button',S).forEach((b,i)=>b.setAttribute('aria-pressed',i===m));F.forEach(([a,v])=>{a.classList.toggle('pale',+v.m[m]===0);a.classList.toggle('mi',+v.m[m]===1)})};
 S.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)mettre(+b.dataset.m)});mettre(new Date().getMonth())})();
