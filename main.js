// main.js - Filtro por estado, Mitos vs Fatos e Escape Rápido
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Lógica Interativa: Filtro de Canais Locais por Estado
    const selectEstado = document.getElementById('select-estado');
    const outputBox = document.getElementById('regiao-output-box');
    const ufTitulo = document.getElementById('uf-titulo');
    const ufTexto = document.getElementById('uf-texto');

    const dadosUf = {
        "MG": {
            titulo: "Rede Minas Gerais - DEAM BH e Região",
            texto: "Delegacia Especializada de Atendimento à Mulher: Av. Barbacena, 288 - Barro Preto, Belo Horizonte. Telefone Direto: (31) 3330-5752 ou procure a delegacia da Polícia Civil mais próxima da sua comarca."
        },
        "SP": {
            titulo: "Rede São Paulo - DDMs de Plantão 24h",
            texto: "1ª DDM Centro: Rua Bittencourt Rodrigues, 200 - Sé. Telefone: (11) 3241-3328. São Paulo conta com atendimento eletrônico via Delegacia Eletrônica da Polícia Civil para registrar ocorrências."
        },
        "RJ": {
            titulo: "Rede Rio de Janeiro - DEAMs e Ônibus Lilás",
            texto: "DEAM Centro-RJ: Rua Gago Coutinho, 2 - Laranjeiras. Telefone: (21) 2332-9994. Para acolhimento psicossocial urgente na capital, consulte a Casa da Mulher Carioca."
        }
    };

    if (selectEstado) {
        selectEstado.addEventListener('change', function() {
            const valor = this.value;
            console.log(`[FILTRO] Estado selecionado pelo usuário: ${valor}`);
            
            if(valor && dadosUf[valor]) {
                if(ufTitulo) ufTitulo.textContent = dadosUf[valor].titulo;
                if(ufTexto) ufTexto.textContent = dadosUf[valor].texto;
                if(outputBox) outputBox.classList.remove('hidden');
            } else {
                if(outputBox) outputBox.classList.add('hidden');
            }
        });
    }

    // 2. Lógica interna para revelação dos cards de Mitos vs Fatos
    for (let i = 1; i <= 3; i++) {
        const card = document.getElementById('mito-' + i);
        const fato = document.getElementById('fato-' + i);
        
        if (card && fato) {
            card.addEventListener('click', function() {
                if (fato.style.display === 'none' || fato.style.display === '') {
                    fato.style.display = 'block';
                } else {
                    fato.style.display = 'none';
                }
            });
        }
    }

    // 3. Código do Escape Rápido Global (Pressione ESC ou clique no botão)
    const safeUrl = "https://www.youtube.com/";
    
    function executeQuickEscape() {
        window.location.replace(safeUrl);
    }
    
    const escapeButton = document.getElementById("btn-escape");
    if (escapeButton) {
        escapeButton.addEventListener("click", function(e) {
            e.preventDefault();
            executeQuickEscape();
        });
    }
    
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            executeQuickEscape();
        }
    });
});