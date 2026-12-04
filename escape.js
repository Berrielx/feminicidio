// escape.js - Saída rápida. Carregar em TODAS as páginas do site.
(() => {
    'use strict';

    // Use um site neutro, sem login nem recomendações personalizadas.
    const SAFE_URL = 'https://www.google.com.br/';

    const quickExit = () => window.location.replace(SAFE_URL);

    const botao = document.getElementById('btn-escape');
    if (botao) {
        botao.addEventListener('click', (e) => {
            e.preventDefault();
            quickExit();
        });
    }

    // ESC duas vezes seguidas, para não sair sem querer
    let ultimoEsc = 0;
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || e.repeat) return;
        const agora = Date.now();
        if (agora - ultimoEsc < 800) quickExit();
        ultimoEsc = agora;
    });
})();
