'use strict';
(() => { const exit = () => { document.body.replaceChildren(); window.location.replace('https://www.google.com.br/'); }; document.getElementById('btn-escape')?.addEventListener('click', e => {e.preventDefault(); exit();}); document.addEventListener('keydown', e => {if(e.key === 'Escape' && !e.repeat) exit();}); })();
