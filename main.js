
'use strict';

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

const fonte = 'https://www.gov.br/mj/pt-br/assuntos/noticias/numero-de-feminicidios-cai-no-brasil-nos-primeiros-sete-meses-de-2026/';

document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);

    const fmt = n => n.toLocaleString('pt-BR', {
        maximumFractionDigits: 2
    });

    const aviso =
        'Dados parciais de janeiro a julho de 2026. ' +
        'O detalhamento estadual foi omitido devido ' +
        'à divergência entre os números publicados.';

    const link = () => {
        const a = document.createElement('a');
        a.href = fonte;
        a.textContent = 'Fonte: MJSP / Sinesp';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return a;
    };

    const seletor = $('seletor-regiao');
    const painel = $('painel-dados');

    seletor.querySelector('h2').textContent =
        'Painel Estatístico de Feminicídios — 2026';

    const ps = seletor.querySelectorAll('p');

    if (ps[0]) {
        ps[0].textContent =
            'Brasil: 848 vítimas em 2026, contra 876 ' +
            'no mesmo período de 2025 (redução de 3,2%). ' +
            'Selecione uma região.';
    }

    if (ps[1]) ps[1].textContent = aviso;
    if (ps[2]) ps[2].remove();

    const nota = document.createElement('p');
    nota.textContent = aviso + ' ';
    nota.append(link());

    seletor.insertBefore(
        nota,
        seletor.querySelector('.regioes-grid')
    );

    const notice = painel.querySelector('.notice');

    if (notice) {
        notice.textContent = aviso + ' ';
        notice.append(link());
    }

    const chart1 = $('chartTaxa');
    const chart2 = $('chartAbsoluto');

    chart1.parentElement.querySelector('h3').textContent =
        'Comparação regional — 2025 e 2026';

    chart2.parentElement.querySelector('h3').textContent =
        'Participação da região no total nacional de 2026';

    const tabela = $('tabela-corpo').closest('table');

    tabela.querySelector('thead').innerHTML = `
        <tr>
            <th>Região</th>
            <th>2025</th>
            <th>2026</th>
            <th>Variação</th>
        </tr>
    `;

    const sec = tabela.closest('section');

    if (sec) {
        sec.querySelector('h3').textContent =
            'Comparativo regional';

        const p = sec.querySelector('p');

        if (p) {
            p.textContent =
                'Janeiro a julho de cada ano.';
        }
    }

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

            // Indicadores

            $('kpis').replaceChildren();

            const indicadores = [
                ['Média diária', fmt(total / 212)],
                ['Variação frente a 2025',
                    fmt(variacao) + '%'],
                ['Participação nacional',
                    fmt(pct) + '%'],
                ['Total regional', fmt(total)]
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

            const legend = document.createElement('p');

            legend.textContent =
                nomes[key] + ' — ' + fmt(pct) + '% | ' +
                'Demais regiões — ' + fmt(100 - pct) + '%';

            chart2.append(legend);

            // Tabela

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

            seletor.classList.add('hidden');
            painel.classList.remove('hidden');

        });

    });

    // Botão voltar

    $('btn-voltar').addEventListener('click', () => {

        painel.classList.add('hidden');
        seletor.classList.remove('hidden');

    });

});
