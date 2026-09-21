document.addEventListener('DOMContentLoaded', () => {
    console.log("[SISTEMA] Painel unificado carregado com gráficos dinâmicos.");

    // 1. Banco de dados com as 20 perguntas completas
    const perguntas = [
        "O seu parceiro controla ou tenta decidir as roupas que você veste?",
        "Ele demonstra ciúme excessivo de amigos, colegas de trabalho ou familiares?",
        "O seu parceiro costuma checar as mensagens do seu celular ou histórico de navegação sem permissão?",
        "Ele humilha, insulta ou faz piadas depreciativas sobre você em público ou no ambiente privado?",
        "Você se sente pressionada ou forçada a manter relações sexuais quando não tem vontade?",
        "Ele já destruiu ou quebrou objetos seus, como celular, documentos ou roupas durante uma briga?",
        "O parceiro controla os seus gastos ou impede que você acesse seu próprio dinheiro?",
        "Ele desencoraja ou impede você de trabalhar fora ou de continuar os seus estudos?",
        "Você já mudou de comportamento ou evitou dar sua opinião com medo de causar uma reação violenta?",
        "O seu parceiro faz ameaças de se autodestruir ou de ferir você caso o relacionamento termine?",
        "Ele culpa você pelo comportamento explosivo ou agressivo dele?",
        "Ele tenta isolar você fazendo críticas constantes às pessoas que te apoiam?",
        "O parceiro demonstra variações extremas de humor, indo do carinho ao ódio repentinamente?",
        "Ele a persegue ou aparece de surpresa em locais onde você está sem aviso prévio?",
        "O parceiro já empurrou, segurou seu braço com força ou cometeu alguma agressão física direta?",
        "Ele impede que você use métodos contraceptivos ou planeje quando quer ter filhos?",
        "Você se sente constantemente sob vigilância dentro da sua própria residência?",
        "O seu parceiro inventa falsas acusações contra a sua fidelidade ou integridade moral?",
        "Ele faz você se sentir incapaz, dependente ou culpada pelos problemas do casal?",
        "Você sente medo constante das reações do seu parceiro no dia a dia?"
    ];

    let perguntaAtual = 0;
    const totalPassos = perguntas.length;
    const respostasUsuario = new Array(totalPassos).fill(null);

    // Mapeamento de Elementos do DOM
    const target = document.getElementById('questions-target');
    const txtPassoAtual = document.getElementById('current-step-text');
    const txtTotalPassos = document.getElementById('total-steps-text');
    const barraProgresso = document.getElementById('quiz-progress');
    const btnVoltar = document.getElementById('btn-prev-question');
    const btnAvancar = document.getElementById('btn-next-question');

    if (txtTotalPassos) txtTotalPassos.textContent = totalPassos;

    // Função para renderizar a pergunta atual na tela
    function renderizarPergunta() {
        if (!target) return;
        target.innerHTML = '';

        const divQuestao = document.createElement('div');
        divQuestao.className = 'questao-card animated-fade';
        divQuestao.innerHTML = `
            <p class="questao-texto"><strong>${perguntaAtual + 1}. ${perguntas[perguntaAtual]}</strong></p>
            <div class="alternativas-container">
                <label class="radio-option"><input type="radio" name="q" value="0"> Não Presente</label>
                <label class="radio-option"><input type="radio" name="q" value="1"> Raramente</label>
                <label class="radio-option"><input type="radio" name="q" value="2"> Sim / Atos Atuais</label>
                <label class="radio-option"><input type="radio" name="q" value="3"> Frequentemente</label>
            </div>
        `;
        target.appendChild(divQuestao);

        // Atualiza indicadores de progresso
        if (txtPassoAtual) txtPassoAtual.textContent = perguntaAtual + 1;
        if (barraProgresso) {
            const progresso = ((perguntaAtual + 1) / totalPassos) * 100;
            barraProgresso.style.width = `${progresso}%`;
        }

        // Resgata resposta anterior caso o usuário tenha voltado
        if (respostasUsuario[perguntaAtual] !== null) {
            const radio = divQuestao.querySelector(`input[value="${respostasUsuario[perguntaAtual]}"]`);
            if (radio) radio.checked = true;
        }

        // Controla exibição do botão Voltar
        if (perguntaAtual === 0) btnVoltar.classList.add('hidden');
        else btnVoltar.classList.remove('hidden');

        // Altera texto do botão na última pergunta
        if (perguntaAtual === totalPassos - 1) btnAvancar.textContent = "Finalizar e Calcular";
        else btnAvancar.textContent = "Avançar";
    }

    // Gerencia o avanço das perguntas
    function avancarQuiz() {
        const selecionado = document.querySelector('input[name="q"]:checked');
        if (!selecionado) {
            alert("Por favor, selecione uma das alternativas antes de prosseguir.");
            return;
        }

        respostasUsuario[perguntaAtual] = parseInt(selecionado.value);

        if (perguntaAtual < totalPassos - 1) {
            perguntaAtual++;
            renderizarPergunta();
        } else {
            exibirResultadosEGrafico();
        }
    }

    // Processa os dados e plota as informações no gráfico
    function exibirResultadosEGrafico() {
        document.getElementById('risk-form').classList.add('hidden');
        const dashSection = document.getElementById('dashboard-section');
        if (dashSection) dashSection.classList.remove('hidden');

        const contagem = { 0: 0, 1: 0, 2: 0, 3: 0 };
        let scoreTotal = 0;
        
        respostasUsuario.forEach(val => {
            contagem[val]++;
            scoreTotal += val;
        });

        // Cálculos percentuais para o Gráfico
        const pNao = Math.round((contagem[0] / totalPassos) * 100);
        const pRaramente = Math.round((contagem[1] / totalPassos) * 100);
        const pSim = Math.round((contagem[2] / totalPassos) * 100);
        const pFrequente = Math.round((contagem[3] / totalPassos) * 100);

        // Atualização visual das barras do gráfico incorporado
        atualizarColunaGrafico('col-nao', 'val-nao', pNao, '#4a5568');
        atualizarColunaGrafico('col-raramente', 'val-raramente', pRaramente, '#ecc94b');
        atualizarColunaGrafico('col-sim', 'val-sim', pSim, '#ed8936');
        atualizarColunaGrafico('col-frequentemente', 'val-frequentemente', pFrequente, '#e53e3e');

        // Renderização dos Badges de Risco Baseados no Score Acumulado
        const badge = document.getElementById('risk-result');
        const conselho = document.getElementById('risk-advice');

        if (scoreTotal <= 12) {
            badge.textContent = "Risco Baixo / Monitoramento Preventivo";
            badge.className = "result-badge badge-low";
            badge.style.backgroundColor = "#2f855a";
            conselho.textContent = "Os indicadores apontam um ambiente com baixa incidência de comportamentos de controle abusivo direto. Continue acompanhando os conteúdos informativos para fortalecer sua autonomia.";
        } else if (scoreTotal <= 28) {
            badge.textContent = "Risco Moderado / Sinais Críticos Cadastrados";
            badge.className = "result-badge badge-medium";
            badge.style.backgroundColor = "#dd6b20";
            conselho.textContent = "Atenção redobrada. Foram identificados múltiplos fatores esporádicos de intimidação ou restrição de autonomia. Recomendamos buscar orientação preventiva ou ligar de forma sigilosa para o Ligue 180.";
        } else {
            badge.textContent = "Risco Severo Elevado / Alerta de Emergência Urgente";
            badge.className = "result-badge badge-high";
            badge.style.backgroundColor = "#c53030";
            conselho.textContent = "Sinais graves e de alta recorrência estrutural detectados. Há risco iminente à integridade física. Busque auxílio imediato em uma Delegacia da Mulher (DEAM) e acione as autoridades competentes pelos números 180 ou 190.";
        }

        // Armazena e exibe dados no Histórico Local
        salvarNoHistoricoLocal(scoreTotal);
        if (dashSection) dashSection.scrollIntoView({ behavior: 'smooth' });
    }

    function atualizarColunaGrafico(idColuna, idValor, porcentagem, cor) {
        const coluna = document.getElementById(idColuna);
        const texto = document.getElementById(idValor);
        if (coluna && texto) {
            coluna.style.height = `${Math.max(porcentagem, 8)}%`; // Evita que texto suma se der 0%
            coluna.style.backgroundColor = cor;
            texto.textContent = `${porcentagem}%`;
        }
    }

    function salvarNoHistoricoLocal(score) {
        let historico = JSON.parse(localStorage.getItem('historico_simulacoes')) || [];
        let textoStatus = score <= 12 ? "Risco Baixo" : score <= 28 ? "Risco Moderado" : "Risco Severo";
        
        const dataAtual = new Date();
        const dataFormatada = `${dataAtual.getDate().toString().padStart(2, '0')}/${(dataAtual.getMonth()+1).toString().padStart(2, '0')}/${dataAtual.getFullYear()} às ${dataAtual.getHours().toString().padStart(2, '0')}:${dataAtual.getMinutes().toString().padStart(2, '0')}`;
        
        historico.push({ data: dataFormatada, status: textoStatus, pontos: score });
        localStorage.setItem('historico_simulacoes', JSON.stringify(historico));
        atualizarExibicaoHistorico();
    }

    function atualizarExibicaoHistorico() {
        const secaoHist = document.getElementById('historico-consultas');
        const lista = document.getElementById('lista-historico');
        if (!secaoHist || !lista) return;
        
        let historico = JSON.parse(localStorage.getItem('historico_simulacoes')) || [];

        if (historico.length > 0) {
            secaoHist.classList.remove('hidden');
            lista.innerHTML = "";
            historico.forEach(item => {
                const li = document.createElement('li');
                li.style.padding = "0.5rem 0";
                li.style.borderBottom = "1px dashed #ebdada";
                li.style.fontSize = "0.9rem";
                li.innerHTML = `📅 <strong>${item.data}</strong> - Avaliação: <span style="color:var(--cor-primaria); font-weight:700;">${item.status}</span> (${item.pontos} pontos acumulados)`;
                lista.appendChild(li);
            });
        } else {
            secaoHist.classList.add('hidden');
        }
    }

    // Ouvintes de Eventos dos Botões de Navegação do Quiz
    if (btnAvancar) btnAvancar.addEventListener('click', avancarQuiz);
    if (btnVoltar) btnVoltar.addEventListener('click', () => {
        if (perguntaAtual > 0) {
            perguntaAtual--;
            renderizarPergunta();
        }
    });

    // Ouvinte para Limpeza de Histórico
    const btnLimpar = document.getElementById('btn-limpar-historico');
    if (btnLimpar) {
        btnLimpar.addEventListener('click', function() {
            if (confirm("Tem certeza que deseja apagar permanentemente todos os seus registros de simulação locais?")) {
                localStorage.removeItem('historico_simulacoes');
                atualizarExibicaoHistorico();
            }
        });
    }

    // 2. Lógica Interativa: Simulador de Conversão Urbana de Metros
    const btnMedidas = document.getElementById('btn-calcular-metros');
    if (btnMedidas) {
        btnMedidas.addEventListener('click', function() {
            const inputMetros = document.getElementById('input-metros');
            const outputDistancia = document.getElementById('output-distancia');
            const m = parseInt(inputMetros.value);
            
            if (!m || m <= 0) {
                alert("Insira uma distância válida em metros maior que zero.");
                return;
            }
            const quarteiroes = (m / 100).toFixed(1);
            const campos = (m / 105).toFixed(1);
            outputDistancia.innerHTML = `📏 A distância de <strong>${m}m</strong> equivale a aproximadamente <strong>${quarteiroes}</strong> quarteirões urbanos padrão ou a extensão longitudinal de <strong>${campos}</strong> campos de futebol oficiais.`;
        });
    }

    // Execução Inicial
    renderizarPergunta();
    atualizarExibicaoHistorico();
});