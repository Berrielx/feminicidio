// Banco de dados estatísticos unificados de todas as regiões brasileiras
const dadosRegioes = {
    sudeste: {
        titulo: "Região Sudeste", mediaDia: "~ 1,5", taxaMaiorUf: "ES (2,0)", volumeMaiorUf: "SP", totalAno: "558",
        estados: ["São Paulo (SP)", "Minas Gerais (MG)", "Rio de Janeiro (RJ)", "Espírito Santo (ES)"],
        valoresTaxa: [1.0, 1.7, 1.3, 2.0], valoresAbs: [221, 184, 111, 42],
        tabela: [
            { uf: "Minas Gerais (MG)", casos: 184, taxa: 1.7, alerta: "Crítico", classe: "status-critico" },
            { uf: "São Paulo (SP)", casos: 221, taxa: 1.0, alerta: "Alto", classe: "status-alto" },
            { uf: "Rio de Janeiro (RJ)", casos: 111, taxa: 1.3, alerta: "Alto", classe: "status-alto" },
            { uf: "Espírito Santo (ES)", casos: 42, taxa: 2.0, alerta: "Crítico", classe: "status-critico" }
        ]
    },
    nordeste: {
        titulo: "Região Nordeste", mediaDia: "~ 1,3", taxaMaiorUf: "CE (1,8)", volumeMaiorUf: "BA", totalAno: "468",
        estados: ["Bahia (BA)", "Ceará (CE)", "Pernambuco (PE)", "Maranhão (MA)", "Paraíba (PB)"],
        valoresTaxa: [1.4, 1.8, 1.6, 1.5, 1.2], valoresAbs: [152, 98, 91, 82, 45],
        tabela: [
            { uf: "Ceará (CE)", casos: 98, taxa: 1.8, alerta: "Crítico", classe: "status-critico" },
            { uf: "Pernambuco (PE)", casos: 91, taxa: 1.6, alerta: "Crítico", classe: "status-critico" },
            { uf: "Bahia (BA)", casos: 152, taxa: 1.4, alerta: "Alto", classe: "status-alto" },
            { uf: "Maranhão (MA)", casos: 82, taxa: 1.5, alerta: "Alto", classe: "status-alto" }
        ]
    },
    norte: {
        titulo: "Região Norte", mediaDia: "~ 0,5", taxaMaiorUf: "RO (2,6)", volumeMaiorUf: "PA", totalAno: "185",
        estados: ["Pará (PA)", "Amazonas (AM)", "Rondônia (RO)", "Acre (AC)"],
        valoresTaxa: [1.3, 1.5, 2.6, 2.4], valoresAbs: [95, 42, 31, 17],
        tabela: [
            { uf: "Rondônia (RO)", casos: 31, taxa: 2.6, alerta: "Crítico", classe: "status-critico" },
            { uf: "Acre (AC)", casos: 17, taxa: 2.4, alerta: "Crítico", classe: "status-critico" },
            { uf: "Amazonas (AM)", casos: 42, taxa: 1.5, alerta: "Alto", classe: "status-alto" },
            { uf: "Pará (PA)", casos: 95, taxa: 1.3, alerta: "Alto", classe: "status-alto" }
        ]
    },
    centroeste: {
        titulo: "Região Centro-Oeste", mediaDia: "~ 0,6", taxaMaiorUf: "MS (2,9)", volumeMaiorUf: "MT", totalAno: "205",
        estados: ["Mato Grosso (MT)", "Goiás (GO)", "Mato Grosso do Sul (MS)", "Distrito Federal (DF)"],
        valoresTaxa: [2.5, 1.4, 2.9, 1.8], valoresAbs: [62, 68, 41, 34],
        tabela: [
            { uf: "Mato Grosso do Sul (MS)", casos: 41, taxa: 2.9, alerta: "Crítico", classe: "status-critico" },
            { uf: "Mato Grosso (MT)", casos: 62, taxa: 2.5, alerta: "Crítico", classe: "status-critico" },
            { uf: "Distrito Federal (DF)", casos: 34, taxa: 1.8, alerta: "Alto", classe: "status-alto" },
            { uf: "Goiás (GO)", casos: 68, taxa: 1.4, alerta: "Alto", classe: "status-alto" }
        ]
    },
    sul: {
        titulo: "Região Sul", mediaDia: "~ 0,8", taxaMaiorUf: "PR (1,4)", volumeMaiorUf: "PR", totalAno: "302",
        estados: ["Paraná (PR)", "Rio Grande do Sul (RS)", "Santa Catarina (SC)"],
        valoresTaxa: [1.4, 1.3, 1.1], valoresAbs: [122, 110, 70],
        tabela: [
            { uf: "Paraná (PR)", casos: 122, taxa: 1.4, alerta: "Alto", classe: "status-alto" },
            { uf: "Rio Grande do Sul (RS)", casos: 110, taxa: 1.3, alerta: "Alto", classe: "status-alto" },
            { uf: "Santa Catarina (SC)", casos: 70, taxa: 1.1, alerta: "Moderado", classe: "status-alto" }
        ]
    }
};

document.addEventListener('DOMContentLoaded', function () {
    const botoesRegiao = document.querySelectorAll('.btn-regiao');
    const btnVoltar = document.getElementById('btn-voltar');
    const telaSelecao = document.getElementById('seletor-regiao');
    const telaDados = document.getElementById('painel-dados');
    
    let chart1 = null;
    let chart2 = null;

    botoesRegiao.forEach(botao => {
        botao.addEventListener('click', function() {
            const regiaoSelecionada = this.getAttribute('data-regiao');
            const dados = dadosRegioes[regiaoSelecionada];

            if (!dados) return; // Proteção caso a região não exista no objeto

            // Altera a visibilidade das telas
            telaSelecao.classList.add('hidden');
            telaDados.classList.remove('hidden');

            // Alimenta os textos dinâmicos (KPIs)
            document.getElementById('titulo-regiao').textContent = `Indicadores de Feminicídio — ${dados.titulo}`;
            document.getElementById('kpi-media').textContent = dados.mediaDia;
            document.getElementById('kpi-taxa-uf').textContent = dados.taxaMaiorUf;
            document.getElementById('kpi-volume-uf').textContent = dados.volumeMaiorUf;
            document.getElementById('kpi-total').textContent = dados.totalAno;

            // Monta a Tabela do Estado de forma limpa
            const tabelaCorpo = document.getElementById('tabela-corpo');
            tabelaCorpo.innerHTML = "";
            dados.tabela.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${item.uf}</strong></td>
                    <td>${item.casos}</td>
                    <td>${item.taxa}</td>
                    <td><span class="status-badge ${item.classe}">${item.alerta}</span></td>
                `;
                tabelaCorpo.appendChild(tr);
            });

            // Renderização Gráfico 1 (Barras Horizontais)
            const ctxTaxa = document.getElementById('chartTaxa').getContext('2d');
            if(chart1) chart1.destroy();
            chart1 = new Chart(ctxTaxa, {
                type: 'bar',
                data: {
                    labels: dados.estados,
                    datasets: [{
                        label: 'Taxa por 100k mulheres',
                        data: dados.valoresTaxa,
                        backgroundColor: '#e53e3e',
                        borderWidth: 1
                    }]
                },
                options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });

            // Renderização Gráfico 2 (Rosca)
            const ctxAbsoluto = document.getElementById('chartAbsoluto').getContext('2d');
            if(chart2) chart2.destroy();
            chart2 = new Chart(ctxAbsoluto, {
                type: 'doughnut',
                data: {
                    labels: dados.estados,
                    datasets: [{
                        data: dados.valoresAbs,
                        backgroundColor: ['#2d3748', '#e53e3e', '#ed8936', '#ecc94b', '#48bb78']
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
            });
        });
    });

    btnVoltar.addEventListener('click', function() {
        telaDados.classList.add('hidden');
        telaSelecao.classList.remove('hidden');
    });

    // Script de Escape Rápido
    const btnEscape = document.getElementById('btn-escape');
    if (btnEscape) {
        btnEscape.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.replace('https://www.redegrais.com.br'); 
        });
    }
});