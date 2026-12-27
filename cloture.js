/* D-CLIC : décompte et clôture des préinscriptions.
   À charger APRÈS le script principal de index.html. */
(()=>{
/* Fin du 27 décembre 2026, heure de Brazzaville (UTC+1). Pour changer l'échéance, modifiez cette ligne. */
const FIN=Date.parse("2026-12-28T00:00:00+01:00");
let decalage=0,clos=false;
const reste=()=>FIN-(Date.now()+decalage);
const ferme=()=>reste()<=0;

/* bandeau du décompte */
document.head.insertAdjacentHTML("beforeend",`<style>
#cpt{position:relative;z-index:2;text-align:center;padding-top:14px}
#cpt p{margin:0 auto 8px;color:var(--muted);font-size:14px}
#cpt div{display:flex;justify-content:center;gap:8px}
#cpt span{min-width:68px;padding:8px 4px;border-radius:12px;background:var(--surface);border:1px solid var(--line);font-size:12px;color:var(--muted)}
#cpt b{display:block;font-size:26px;line-height:1.2;color:#FFD612;font-variant-numeric:tabular-nums}
</style>`);
document.querySelector(".sub").insertAdjacentHTML("afterend",
 `<div class="wrap" id="cpt" role="timer"><p>Fin des préinscriptions dans</p><div>${["jours","heures","minutes","secondes"].map(u=>`<span><b>00</b>${u}</span>`).join("")}</div></div>`);
const bloc=document.getElementById("cpt"),chiffres=bloc.querySelectorAll("b");

function vFerme(){
 clos=true;bloc.hidden=true;
 document.body.classList.remove("cine");
 $("#step").textContent="";
 app.innerHTML=`<section class="hero"><h1>Préinscriptions terminées</h1>
 <p>Les préinscriptions à la cohorte 3 de D-CLIC sont closes. Merci de votre intérêt.</p>
 <p class="muted">Si votre préinscription a été confirmée à l’écran, l’équipe D-CLIC vous contactera par téléphone ou par email.</p></section>`;
}

/* on protège l'affichage, l'ouverture du formulaire et l'envoi */
const rendre=render,ouvrir=startForm,envoyer=submit;
render=()=>ferme()?vFerme():rendre();
startForm=k=>ferme()?tic():ouvrir(k);
submit=()=>ferme()?tic():envoyer();

function tic(){
 if(!ferme()){
  if(clos){clos=false;bloc.hidden=false;render()}
  const s=Math.floor(reste()/1000);
  [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
   .forEach((v,i)=>chiffres[i].textContent=String(v).padStart(2,"0"));
  return;
 }
 bloc.hidden=true;
 /* on laisse finir un envoi en cours et lire la confirmation */
 if(clos||S.sending||(S.modal&&S.view==="done"))return;
 if(S.modal)closeModal();
 render();window.scrollTo(0,0);
}
tic();setInterval(tic,1000);

/* heure du serveur, au cas où le téléphone est mal réglé */
fetch(location.href,{method:"HEAD",cache:"no-store"}).then(r=>{
 const h=r.headers.get("date");
 if(h){decalage=Date.parse(h)-Date.now();tic()}
}).catch(()=>{});
})();