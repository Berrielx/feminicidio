
for(let i=1;i<=3;i++){const card=document.getElementById(`mito-${i}`), fato=document.getElementById(`fato-${i}`); if(!card||!fato)continue; const toggle=()=>{const hidden=fato.classList.toggle('hidden');card.setAttribute('aria-expanded',String(!hidden));};card.addEventListener('click',toggle);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});}
