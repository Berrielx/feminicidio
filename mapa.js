
'use strict';

// Base anterior de janeiro a julho.
// Dados ainda não validados em fonte oficial.

const dados = {
    sudeste: [317, 302],
    nordeste: [257, 220],
    norte: [85, 84],
    centroeste: [96, 103],
    sul: [121, 139]
};

const nomes = {
    sudeste: 'Sudeste',
    nordeste: 'Nordeste',
    norte: 'Norte',
    centroeste: 'Centro-Oeste',
    sul: 'Sul'
};

document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);

    const fmt = n => n.toLocaleString('pt-BR', {
        maximumFractionDigits: 2
    });

    const seletor = $('seletor-regiao');
    const painel = $('painel-dados');

    const chart1 = $('chartTaxa');
    const chart2 = $('chartAbsoluto');

    if (![
        seletor,
        painel,
        chart1,
        chart2,
        $('kpis'),
        $('titulo-regiao'),
        $('tabela-corpo'),
        $('btn-voltar')
    ].every(Boolean)) return;

    // Seleção das regiões

    document.querySelectorAll('.btn-regiao')
        .forEach(botao => {

        botao.addEventListener('click', () => {

            const key = botao.dataset.regiao;

            if (!dados[key]) return;

            const [anterior, total] = dados[key];

            const variacao =
                (total / anterior - 1) * 100;

            const pct = total / 848 * 100;

            $('titulo-regiao').textContent =
                nomes[key] + ' — 2026';

            // Indicadores do dashboard

            $('kpis').replaceChildren();

            const indicadores = [

                [
                    'Média diária',
                    fmt(total / 212)
                ],

                [
                    'Variação frente a 2025',
                    fmt(variacao) + '%'
                ],

                [
                    'Participação nacional',
                    fmt(pct) + '%'
                ],

                [
                    'Total regional',
                    fmt(total)
                ]

            ];

            for (const [label, value] of indicadores) {

                const card = document.createElement('div');

                card.className = 'kpi-card';

                const titulo = document.createElement('div');

                titulo.className = 'kpi-title';
                titulo.textContent = label;

                const valor = document.createElement('div');

                valor.className = 'kpi-value';
                valor.textContent = value;

                card.append(titulo, valor);

                $('kpis').append(card);

            }

            // Gráfico de barras

            chart1.replaceChildren();

            for (const [ano, n] of [
                [2025, anterior],
                [2026, total]
            ]) {

                const line = document.createElement('div');

                line.className = 'bar-row';

                const label = document.createElement('span');

                label.textContent = ano + ' · ' + n;

                const track = document.createElement('div');

                track.className = 'bar-track';

                const bar = document.createElement('div');

                bar.style.width =
                    n / Math.max(anterior, total) * 100 + '%';

                track.append(bar);

                line.append(label, track);

                chart1.append(line);

            }

            // Gráfico circular

            chart2.replaceChildren();

            const circle = document.createElement('div');

            circle.style.cssText = `
                width: min(220px, 100%);
                aspect-ratio: 1;
                border-radius: 50%;
                margin: 20px auto;
                display: grid;
                place-items: center;
                background: conic-gradient(
                    #673ab7 ${pct}%,
                    #e2d7f2 0
                );
            `;

            const center = document.createElement('div');

            center.style.cssText = `
                width: 65%;
                aspect-ratio: 1;
                border-radius: 50%;
                background: white;
                color: #512da8;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            `;

            const strong = document.createElement('strong');

            strong.style.fontSize = '30px';

            strong.textContent = fmt(pct) + '%';

            const small = document.createElement('span');

            small.textContent = total + ' de 848';

            center.append(strong, small);

            circle.append(center);

            chart2.append(circle);

            // Legenda do gráfico circular

            const legend = document.createElement('p');

            legend.textContent =
                nomes[key] + ' — ' + fmt(pct) + '% | ' +
                'Demais regiões — ' + fmt(100 - pct) + '%';

            chart2.append(legend);

            // Tabela de informações

            const tr = document.createElement('tr');

            const valores = [
                nomes[key],
                anterior,
                total,
                fmt(variacao) + '%'
            ];

            for (const valor of valores) {

                const td = document.createElement('td');

                td.textContent = valor;

                tr.append(td);

            }

            $('tabela-corpo').replaceChildren(tr);

            // Exibir dashboard

            seletor.classList.add('hidden');

            painel.classList.remove('hidden');

        });

    });

    // Botão para mudar de região

    $('btn-voltar').addEventListener('click', () => {

        painel.classList.add('hidden');

        seletor.classList.remove('hidden');

    });

});
