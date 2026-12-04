'use strict';

const select = document.getElementById('select-estado');

const nomes = {
    MG: 'Minas Gerais',
    SP: 'São Paulo',
    RJ: 'Rio de Janeiro',
    ES: 'Espírito Santo'
};

select?.addEventListener('change', () => {

    const nome = nomes[select.value];

    document.getElementById('regiao-output-box')
        .classList.toggle('hidden', !nome);

    document.getElementById('uf-titulo')
        .textContent = nome || '';

    document.getElementById('uf-texto')
        .textContent = nome
            ? 'Ligue 180 para localizar a rede de atendimento e a delegacia especializada mais próxima. Em caso de emergência, ligue 190.'
            : '';

});
