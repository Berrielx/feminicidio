
'use strict';

const dados = {
    sudeste: [
        ["SP", 270, 1.1],
        ["MG", 177, 1.6],
        ["RJ", 105, 1.2],
        ["ES", 35, 1.7]
    ],

    nordeste: [
        ["BA", 102, 1.3],
        ["CE", 47, 1.0],
        ["PE", 88, 1.8],
        ["MA", 51, 1.4],
        ["PB", 36, 1.7],
        ["AL", 30, 1.8],
        ["PI", 37, 2.1],
        ["RN", 19, 1.1],
        ["SE", 15, 1.3]
    ],

    norte: [
        ["PA", 65, 1.5],
        ["AM", 20, 0.9],
        ["RO", 25, 2.9],
        ["AC", 14, 3.2],
        ["AP", 9, 2.2],
        ["RR", 6, 1.7],
        ["TO", 20, 2.5]
    ],

    centroeste: [
        ["MT", 53, 2.7],
        ["GO", 59, 1.6],
        ["MS", 39, 2.6],
        ["DF", 29, 1.9]
    ],

    sul: [
        ["PR", 87, 1.4],
        ["RS", 80, 1.4],
        ["SC", 53, 1.3]
    ]
};

const nomes = {
    sudeste: "Sudeste",
    nordeste: "Nordeste",
    norte: "Norte",
    centroeste: "Centro-Oeste",
    sul: "Sul"
};

document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);

    const fmt = n => n.toLocaleString('pt-BR', {
        maximumFractionDigits: 2
    });

    // Renderização dos gráficos
    function grafico(id, rows, index, denom, percent) {

        const root = $(id);

        if (!root) return;

        root.replaceChildren();

        for (const row of rows) {

            const line = document.createElement('div');
            line.className = 'bar-row';

            const label = document.createElement('span');

            const proporcao = denom > 0
                ? row[index] / denom * 100
                : 0;

            label.textContent =
                row[0] + ' · ' +
                fmt(percent ? proporcao : row[index]) +
                (percent ? '%' : '');

            const track = document.createElement('div');
            track.className = 'bar-track';

            const bar = document.createElement('div');
            bar.style.width = proporcao + '%';

            track.append(bar);
            line.append(label, track);
            root.append(line);
        }
    }

    // Seleção das regiões
    const botoes = document.querySelectorAll('.btn-regiao');

    botoes.forEach(botao => {

        botao.addEventListener('click', () => {

            const key = botao.dataset.regiao;
            const rows = dados[key];

            if (!rows || !rows.length) return;

            const total = rows.reduce(
                (soma, estado) => soma + estado[1], 0
            );

            const maxTaxa = Math.max(
                ...rows.map(estado => estado[2])
            );

            const maxCasos = Math.max(
                ...rows.map(estado => estado[1])
            );

            // Considera possíveis empates
            const estadosMaiorTaxa = rows
                .filter(estado => estado[2] === maxTaxa)
                .map(estado => estado[0])
                .join(' / ');

            const estadosMaiorVolume = rows
                .filter(estado => estado[1] === maxCasos)
                .map(estado => estado[0])
                .join(' / ');

            // Título da região
            $('titulo-regiao').textContent =
                'Região ' + nomes[key];

            // Indicadores
            $('kpis').replaceChildren();

            const indicadores = [
                [
                    'Média diária',
                    fmt(total / 365)
                ],
                [
                    'Maior taxa',
                    estadosMaiorTaxa + ' · ' + fmt(maxTaxa)
                ],
                [
                    'Maior volume',
                    estadosMaiorVolume + ' · ' + fmt(maxCasos)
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

            // Tabela de estados
            $('tabela-corpo').replaceChildren();

            for (const estado of rows) {

                const tr = document.createElement('tr');

                for (const valor of estado) {

                    const td = document.createElement('td');

                    td.textContent =
                        typeof valor === 'number'
                            ? fmt(valor)
                            : valor;

                    tr.append(td);
                }

                $('tabela-corpo').append(tr);
            }

            // Gráfico de taxas
            grafico(
                'chartTaxa',
                rows,
                2,
                maxTaxa,
                false
            );

            // Gráfico proporcional de casos
            grafico(
                'chartAbsoluto',
                rows,
                1,
                total,
                true
            );

            // Exibir dashboard
            $('seletor-regiao').classList.add('hidden');
            $('painel-dados').classList.remove('hidden');

        });

    });

    // Botão de voltar
    const btnVoltar = $('btn-voltar');

    if (btnVoltar) {

        btnVoltar.addEventListener('click', () => {

            $('painel-dados').classList.add('hidden');
            $('seletor-regiao').classList.remove('hidden');

        });
    }

});
