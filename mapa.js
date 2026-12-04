
'use strict';

// Fonte: Ministério da Justiça e Segurança Pública (Sinesp).
// Período: janeiro a julho de 2025 e 2026.
// Formato: [Estado, vítimas em 2026, vítimas em 2025].

const dados = {
    sudeste: [
        ["SP", 151, 153],
        ["MG", 79, 93],
        ["RJ", 54, 53],
        ["ES", 18, 18]
    ],

    nordeste: [
        ["BA", 63, 56],
        ["CE", 24, 29],
        ["PE", 45, 57],
        ["MA", 19, 33],
        ["PB", 18, 23],
        ["AL", 12, 14],
        ["PI", 12, 28],
        ["RN", 14, 10],
        ["SE", 13, 7]
    ],

    norte: [
        ["PA", 42, 36],
        ["AM", 13, 9],
        ["RO", 6, 17],
        ["AC", 3, 5],
        ["AP", 9, 6],
        ["RR", 3, 5],
        ["TO", 8, 7]
    ],

    centroeste: [
        ["MT", 26, 32],
        ["GO", 49, 30],
        ["MS", 17, 18],
        ["DF", 11, 16]
    ],

    sul: [
        ["PR", 61, 49],
        ["RS", 46, 46],
        ["SC", 32, 26]
    ]
};

const nomes = {
    sudeste: "Sudeste",
    nordeste: "Nordeste",
    norte: "Norte",
    centroeste: "Centro-Oeste",
    sul: "Sul"
};

// Janeiro a julho de 2026: 212 dias.
const diasPeriodo = 212;

document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);

    const fmt = n => n.toLocaleString('pt-BR', {
        maximumFractionDigits: 2
    });

    function variacao(atual, anterior) {
        if (anterior === 0) return null;
        return ((atual - anterior) / anterior) * 100;
    }

    function formatarVariacao(valor) {
        if (valor === null) return 'Não disponível';

        return (valor > 0 ? '+' : '') +
            fmt(valor) + '%';
    }

    // Gráfico de barras.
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

    // Seleção das regiões.
    const botoes = document.querySelectorAll('.btn-regiao');

    botoes.forEach(botao => {

        botao.addEventListener('click', () => {

            const key = botao.dataset.regiao;
            const rows = dados[key];

            if (!rows || !rows.length) return;

            const total = rows.reduce(
                (soma, estado) => soma + estado[1], 0
            );

            const totalAnterior = rows.reduce(
                (soma, estado) => soma + estado[2], 0
            );

            const maxCasos = Math.max(
                ...rows.map(estado => estado[1])
            );

            const estadosMaiorVolume = rows
                .filter(estado => estado[1] === maxCasos)
                .map(estado => estado[0])
                .join(' / ');

            const percentual = variacao(
                total, totalAnterior
            );

            // Título.
            $('titulo-regiao').textContent =
                'Região ' + nomes[key] + ' — 2026';

            // Indicadores.
            $('kpis').replaceChildren();

            const indicadores = [
                [
                    'Média diária',
                    fmt(total / diasPeriodo)
                ],
                [
                    'Variação em relação a 2025',
                    formatarVariacao(percentual)
                ],
                [
                    'Maior número de vítimas',
                    estadosMaiorVolume + ' · ' + fmt(maxCasos)
                ],
                [
                    'Total regional em 2026',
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

            // Tabela de estados.
            $('tabela-corpo').replaceChildren();

            for (const estado of rows) {

                const tr = document.createElement('tr');

                const valores = [
                    estado[0],
                    estado[1],
                    estado[2],
                    formatarVariacao(
                        variacao(estado[1], estado[2])
                    )
                ];

                for (const valor of valores) {

                    const td = document.createElement('td');

                    td.textContent =
                        typeof valor === 'number'
                            ? fmt(valor)
                            : valor;

                    tr.append(td);
                }

                $('tabela-corpo').append(tr);
            }

            // Número de vítimas por estado.
            grafico(
                'chartTaxa',
                rows,
                1,
                maxCasos,
                false
            );

            // Participação de cada estado no total regional.
            grafico(
                'chartAbsoluto',
                rows,
                1,
                total,
                true
            );

            $('seletor-regiao').classList.add('hidden');
            $('painel-dados').classList.remove('hidden');

        });

    });

    // Botão de voltar.
    const btnVoltar = $('btn-voltar');

    if (btnVoltar) {

        btnVoltar.addEventListener('click', () => {

            $('painel-dados').classList.add('hidden');
            $('seletor-regiao').classList.remove('hidden');

        });
    }

});

