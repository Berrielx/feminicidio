
// painel.js - Questionário de identificação de sinais (página Formulário)
// A saída rápida fica em escape.js (carregar nesta página também).
'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // 1. DADOS E REGRAS
    // =========================================================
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

    const OPCOES = [
        { valor: '0', texto: 'Não' },
        { valor: '1', texto: 'Raramente' },
        { valor: '2', texto: 'Às vezes' },
        { valor: '3', texto: 'Frequentemente' },
        { valor: 'pular', texto: 'Prefiro não responder' }
    ];

    // REGRA PROVISÓRIA: validar com profissional da área e com o formulário oficial (Fonar).
    // Perguntas de gravidade (posição na lista acima): coerção sexual, ameaça,
    // perseguição, agressão física e medo constante. Qualquer resposta diferente
    // de "Não" nelas já aciona o alerta, não importa a soma dos pontos.
    const GRAVES = [4, 9, 13, 14, 19];
    const LIMITE_ALERTA = 12;
    const LIMITE_URGENTE = 28;

    const MENSAGENS = {
        insuficiente: {
            titulo: 'Sem respostas para resumir',
            classe: 'badge-medium',
            texto: 'Não é possível concluir nada. Se precisar de apoio, ligue 180.'
        },
        poucos: {
            titulo: 'Nenhum sinal indicado nas respostas dadas',
            classe: 'badge-low',
            texto: 'Isso não significa que está tudo bem nem que você está em segurança. Se algo te preocupa, converse com alguém de confiança ou ligue para o 180.'
        },
        alerta: {
            titulo: 'Sinais relatados',
            classe: 'badge-medium',
            texto: 'Suas respostas indicam situações que merecem atenção. Procure apoio: o 180 orienta e encaminha, e a Delegacia da Mulher (DEAM) pode registrar a ocorrência e pedir medidas protetivas.'
        },
        urgente: {
            titulo: 'Sinais graves: procure ajuda',
            classe: 'badge-high',
            texto: 'Suas respostas indicam situações graves. Se você estiver em perigo agora, ligue 190. Você também pode ligar para o 180 ou ir a uma Delegacia, de preferência acompanhada de alguém de confiança.'
        }
    };

    const NOTA = 'Este questionário é educativo e não substitui o atendimento de profissionais.';

    // =========================================================
    // 2. PRIVACIDADE: nada é guardado no navegador
    // =========================================================
    // Versões antigas gravavam data e nível de risco em localStorage, legível por
    // qualquer pessoa com acesso ao aparelho. Apaga o que tiver ficado.
    try {
        localStorage.removeItem('historico_simulacoes');
    } catch (_) {
        /* storage bloqueado */
    }

    const secaoHistorico = document.getElementById('historico-consultas');
    if (secaoHistorico) secaoHistorico.remove();

    // =========================================================
    // 3. ELEMENTOS
    // =========================================================
    const quiz = document.querySelector('.quiz-container');
    const target = document.getElementById('questions-target');
    const txtPassoAtual = document.getElementById('current-step-text');
    const txtTotalPassos = document.getElementById('total-steps-text');
    const barraProgresso = document.getElementById('quiz-progress');
    const btnVoltar = document.getElementById('btn-prev-question');
    const btnAvancar = document.getElementById('btn-next-question');
    const dash = document.getElementById('dashboard-section');
    const badge = document.getElementById('risk-result');
    const conselho = document.getElementById('risk-advice');

    const totalPassos = perguntas.length;
    const respostas = new Array(totalPassos).fill(null);
    let perguntaAtual = 0;

    if (txtTotalPassos) txtTotalPassos.textContent = totalPassos;

    const trilho = barraProgresso ? barraProgresso.parentElement : null;

    if (trilho) {
        trilho.setAttribute('role', 'progressbar');
        trilho.setAttribute('aria-valuemin', '0');
        trilho.setAttribute('aria-valuemax', String(totalPassos));
        trilho.setAttribute('aria-label', 'Progresso do questionário');
    }

    // =========================================================
    // 4. PERGUNTAS
    // =========================================================
    function renderizarPergunta(moverFoco = true) {
        target.replaceChildren();

        const campo = document.createElement('fieldset');
        campo.className = 'questao-card animated-fade';
        campo.tabIndex = -1;

        const legenda = document.createElement('legend');
        legenda.className = 'questao-texto';

        const forte = document.createElement('strong');
        forte.textContent = `${perguntaAtual + 1}. ${perguntas[perguntaAtual]}`;
        legenda.appendChild(forte);

        const grupo = document.createElement('div');
        grupo.className = 'alternativas-container';

        OPCOES.forEach((op) => {
            const rotulo = document.createElement('label');
            rotulo.className = 'radio-option';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'q';
            input.value = op.valor;

            if (respostas[perguntaAtual] === op.valor) {
                input.checked = true;
            }

            rotulo.append(input, ` ${op.texto}`);
            grupo.appendChild(rotulo);
        });

        campo.append(legenda, grupo);
        target.appendChild(campo);

        if (txtPassoAtual) {
            txtPassoAtual.textContent = perguntaAtual + 1;
        }

        if (barraProgresso) {
            barraProgresso.style.width = `${((perguntaAtual + 1) / totalPassos) * 100}%`;
        }

        if (trilho) {
            trilho.setAttribute('aria-valuenow', String(perguntaAtual + 1));
            trilho.setAttribute('aria-valuetext', `Pergunta ${perguntaAtual + 1} de ${totalPassos}`);
        }

        btnVoltar.classList.toggle('hidden', perguntaAtual === 0);
        btnAvancar.textContent = perguntaAtual === totalPassos - 1
            ? 'Ver resultado'
            : 'Avançar';

        if (moverFoco) campo.focus();
    }

    function mostrarErro() {
        const campo = target.querySelector('fieldset');
        let erro = campo.querySelector('.erro-campo');

        if (!erro) {
            erro = document.createElement('p');
            erro.className = 'erro-campo';
            erro.setAttribute('role', 'alert');
            campo.appendChild(erro);
        }

        erro.textContent = 'Escolha uma opção para continuar. Se preferir, marque "Prefiro não responder".';
    }

    function avancar() {
        const marcada = document.querySelector('input[name="q"]:checked');

        if (!marcada) {
            mostrarErro();
            return;
        }

        respostas[perguntaAtual] = marcada.value;

        if (perguntaAtual < totalPassos - 1) {
            perguntaAtual++;
            renderizarPergunta();
        } else {
            exibirResultados();
        }
    }

    function voltar() {
        const marcada = document.querySelector('input[name="q"]:checked');

        if (marcada) {
            respostas[perguntaAtual] = marcada.value;
        }

        if (perguntaAtual > 0) {
            perguntaAtual--;
            renderizarPergunta();
        }
    }

    // =========================================================
    // 5. RESULTADO
    // =========================================================
    function calcular() {
        const contagem = [0, 0, 0, 0];
        let score = 0;
        let puladas = 0;

        respostas.forEach((v) => {
            if (v === 'pular') {
                puladas++;
            } else {
                const n = Number(v);
                contagem[n]++;
                score += n;
            }
        });

        const graves = GRAVES.filter((i) => Number(respostas[i]) >= 1).length;

        let nivel = puladas === totalPassos
            ? 'insuficiente'
            : graves >= 1
                ? 'urgente'
                : score > 0
                    ? 'alerta'
                    : 'poucos';

        return { contagem, puladas, nivel };
    }

    function atualizarColuna(idColuna, idValor, porcentagem, cor) {
        const coluna = document.getElementById(idColuna);
        const texto = document.getElementById(idValor);

        if (!coluna || !texto) return;

        coluna.style.height = `${porcentagem}%`;
        coluna.style.backgroundColor = cor;
        texto.textContent = `${porcentagem}%`;
    }

    function criarContatos() {
        const frag = document.createDocumentFragment();

        [['Ligue 180', 'tel:180'], ['Ligue 190 (emergência)', 'tel:190']]
            .forEach(([txt, href], i) => {
                if (i) frag.append(' · ');

                const link = document.createElement('a');
                link.href = href;
                link.textContent = txt;
                frag.appendChild(link);
            });

        return frag;
    }

    function garantirBotaoRefazer() {
        if (document.getElementById('btn-refazer')) return;

        const botao = document.createElement('button');
        botao.type = 'button';
        botao.id = 'btn-refazer';
        botao.className = 'btn-nav btn-back';
        botao.textContent = 'Refazer o questionário';
        botao.addEventListener('click', refazer);

        conselho.parentElement.appendChild(botao);
    }

    function exibirResultados() {
        quiz.classList.add('hidden');
        dash.classList.remove('hidden');

        const { contagem, puladas, nivel } = calcular();
        const respondidas = totalPassos - puladas;
        const pct = (n) => respondidas ? Math.round((n / respondidas) * 100) : 0;
        const [pNao, pRara, pAs, pFreq] = contagem.map(pct);

        // Cores em tons de bege e marrom para combinar com o tema do site.
        atualizarColuna('col-nao', 'val-nao', pNao, '#b69d80');
        atualizarColuna('col-raramente', 'val-raramente', pRara, '#cbb69b');
        atualizarColuna('col-sim', 'val-sim', pAs, '#a88f72');
        atualizarColuna('col-frequentemente', 'val-frequentemente', pFreq, '#80664d');

        const grafico = dash.querySelector('.chart-axis-container');

        if (grafico) {
            grafico.setAttribute('role', 'img');
            grafico.setAttribute(
                'aria-label',
                `Respostas: Não ${pNao}%, Raramente ${pRara}%, Às vezes ${pAs}%, Frequentemente ${pFreq}%.`
            );
        }

        const m = MENSAGENS[nivel];
        badge.textContent = m.titulo;
        badge.className = `result-badge ${m.classe}`;

        const quebra = () => document.createElement('br');
        const nota = document.createElement('small');

        nota.textContent = puladas
            ? `${NOTA} ${puladas} pergunta(s) sem resposta: o resultado considera só as respondidas.`
            : NOTA;

        conselho.replaceChildren(m.texto, quebra(), criarContatos(), quebra(), nota);

        garantirBotaoRefazer();

        const titulo = dash.querySelector('h3');

        if (titulo) {
            titulo.tabIndex = -1;
            titulo.focus();
        }
    }

    function refazer() {
        respostas.fill(null);
        perguntaAtual = 0;
        dash.classList.add('hidden');
        quiz.classList.remove('hidden');
        renderizarPergunta();
    }

    document.getElementById('risk-form').addEventListener('submit', e => e.preventDefault());

    window.addEventListener('pageshow', e => {
        if (e.persisted) refazer();
    });

    btnAvancar.addEventListener('click', avancar);
    btnVoltar.addEventListener('click', voltar);

    // =========================================================
    // 6. SIMULADOR DE DISTÂNCIA (medidas protetivas)
    // =========================================================
    const btnMedidas = document.getElementById('btn-calcular-metros');
    const inputMetros = document.getElementById('input-metros');
    const saidaDistancia = document.getElementById('output-distancia');

    if (btnMedidas && inputMetros && saidaDistancia) {
        saidaDistancia.setAttribute('aria-live', 'polite');

        btnMedidas.addEventListener('click', () => {
            const m = Number(inputMetros.value);

            if (!Number.isFinite(m) || m <= 0) {
                saidaDistancia.textContent = 'Digite uma distância em metros maior que zero.';
                return;
            }

            const um = (n) => n.toLocaleString('pt-BR', {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1
            });

            saidaDistancia.textContent =
                `${m} m equivalem a cerca de ${um(m / 100)} quarteirões (de 100 m) ou ${um(m / 105)} campos de futebol (de 105 m). ` +
                'São comparações aproximadas: vale a distância determinada pelo juiz.';
        });
    }

    // =========================================================
    // 7. INÍCIO
    // =========================================================
    renderizarPergunta(false);
});


