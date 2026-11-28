
// Si le fichier 3D n'existe pas encore, on garde le dessin et on cache le bouton AR.
const mv=document.querySelector('model-viewer');
if(mv){
  fetch(mv.getAttribute('src'),{method:'HEAD'}).then(r=>{if(!r.ok)throw 0}).catch(()=>{
    mv.removeAttribute('src');document.querySelector('.ar')?.remove();document.querySelector('.hint')?.remove();
    document.querySelector('.pending').hidden=false;
  });
  const b=document.querySelector('.ar');
  mv.addEventListener('load',()=>{ if(mv.canActivateAR){b.style.display='block'} else {document.querySelector('.hint').textContent="À ouvrir sur téléphone"} });
  b.addEventListener('click',()=>mv.activateAR());
  mv.addEventListener('ar-status',e=>{if(e.detail.status==='failed'){document.querySelector('.hint').textContent="AR indisponible sur cet appareil — fais tourner le spécimen avec ton doigt"}});
}
