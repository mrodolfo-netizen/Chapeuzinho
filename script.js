// A ESTRUTURA DA HISTÓRIA (Totalmente baseada no seu fluxograma)
// 'noId': { texto, opcoes, tipo_de_final }
const historia = {
    // INÍCIO (Vermelho)
    'inicio': {
        texto: 'Mamãe pede para Chapeuzinho levar doces para a vovó.',
        opcoes: [
            { texto: 'ELA OBEDECE?', proximoNo: 'obedece' },
            { texto: 'OU DESOBEDECE?', proximoNo: 'desobedece' }
        ]
    },

    // --- CAMINHO DA ESQUERDA (OBEDECE) ---
    // OBEDECE (Verde)
    'obedece': {
        texto: 'Pega a cesta e vai. Entra na floresta.',
        opcoes: [
            { texto: 'Segue o CAMINHO CURTO', proximoNo: 'curto' },
            { texto: 'Segue o caminho LONGO', proximoNo: 'longo' }
        ]
    },
    
    // CAMINHO CURTO (Azul)
    'curto': {
        texto: 'Encontra o lobo logo no início. Grita por ajuda.',
        opcoes: [
            { texto: 'Lenhador vem e salva (Ver desfecho)', proximoNo: 'lenhador-curto' },
        ]
    },
    
    'lenhador-curto': {
        texto: 'Enreuzinho e vovó se abraçam.', // Corrigido para seguir seu texto "Enreuzinho"
        opcoes: [
            { texto: 'Ver Final Feliz', proximoNo: 'final-feliz-curto' },
        ]
    },

    // CAMINHO LONGO (Azul/Roxo)
    'longo': {
        texto: 'Fala com o lobo? (Assume que sim, pois está na sequência)',
        opcoes: [
            { texto: 'O Lenhador vem e salva (Próxima pergunta)', proximoNo: 'lenhador-longo' }
        ]
    },
    
    'lenhador-longo': {
        texto: 'O Lenhador veio e salvou. O Lobo se arrepende?',
        opcoes: [
            { texto: 'Sim, se arrepende.', proximoNo: 'final-feliz-curto' }, // Fazendo o "Sim" ir para o Final Feliz (uma suposição de final)
            { texto: 'Não, ele NÃO se arrepende.', proximoNo: 'nai-ava-ust' } // Fiel ao seu fluxograma
        ]
    },

    // FINAL FELIZ (Azul)
    'final-feliz-curto': {
        texto: 'Final Feliz. Você seguiu o caminho da obediência e da prudência! 🥳',
        opcoes: [], 
        tipo: 'final-feliz'
    },
    
    // FINAL NAI AVA UST (Vermelho)
    'nai-ava-ust': {
        texto: 'NAIAVA UST! Final Trágico. O lobo não se arrependeu e a ameaça permanece. 💔',
        opcoes: [],
        tipo: 'final-tragico'
    },
    
    // --- CAMINHO DA DIREITA (DESOBEDECE) ---
    // DESOBEDECE (Vermelho)
    'desobedece': {
        texto: 'Fica brincando e se atrasa. O lobo encontra ela depois e a segue.',
        opcoes: [
            { texto: 'Chega primeiro a casa.', proximoNo: 'chega-primeiro' }
        ]
    },
    
    'chega-primeiro': {
        texto: 'O lobo chega primeiro. O que aconteceu na casa da vovó?',
        opcoes: [
            { texto: 'e salva a vovó.', proximoNo: 'lnquearo' } // Seguindo o fluxo exato da caixa roxa.
        ]
    },
    
    'lnquearo': {
        texto: 'O LNQUEARO CREGA E CAVOV. (O Lenhador chega)',
        opcoes: [
            { texto: 'Vira amigo da vovó.', proximoNo: 'fim-alternativo' }
        ]
    },
    
    'fim-alternativo': {
        texto: 'FIM ALTERNATIVO! A vovó ganhou um novo amigo, o Lenhador. O final é...',
        opcoes: [
            { texto: 'FIM FELIZ (Verde)', proximoNo: 'final-feliz-alternativo' },
            { texto: 'FIM TRÁGICO (Vermelho)', proximoNo: 'final-tragico-alternativo' }
        ]
    },

    // FINAL ALTERNATIVO FELIZ (Verde)
    'final-feliz-alternativo': {
        texto: 'FIM ALTERNATIVO - FINAL FELIZ! 💚',
        opcoes: [],
        tipo: 'final-feliz'
    },
    
    // FINAL ALTERNATIVO TRÁGICO (Vermelho)
    'final-tragico-alternativo': {
        texto: 'FIM ALTERNATIVO - FINAL TRÁGICO! 💀',
        opcoes: [],
        tipo: 'final-tragico'
    }
};

// Variável de estado
let noAtual = 'inicio';

// Referências aos elementos HTML
const textoHistoria = document.getElementById('texto-historia');
const opcoesContainer = document.getElementById('opcoes-container');
const btnReiniciar = document.getElementById('btn-reiniciar');

// Função principal: exibe o nó atual
function exibirNo(noId) {
    const no = historia[noId];
    
    // 1. Limpa classes e esconde o botão de reiniciar
    textoHistoria.classList.remove('final-feliz', 'final-tragico');
    btnReiniciar.classList.add('oculto');

    // 2. Atualiza o texto
    textoHistoria.textContent = no.texto;
    
    // 3. Limpa botões antigos
    opcoesContainer.innerHTML = '';

    // 4. Se for um final, aplica o estilo e mostra o botão de reiniciar
    if (no.tipo) {
        textoHistoria.classList.add(no.tipo);
        btnReiniciar.classList.remove('oculto');
    }

    // 5. Cria e adiciona os novos botões de opção
    no.opcoes.forEach(opcao => {
        const button = document.createElement('button');
        button.classList.add('opcao-btn');
        button.textContent = opcao.texto;
        
        button.addEventListener('click', () => {
            noAtual = opcao.proximoNo;
            exibirNo(noAtual);
        });
        opcoesContainer.appendChild(button);
    });
}

// Lógica de Reiniciar
function reiniciarJogo() {
    noAtual = 'inicio';
    exibirNo(noAtual);
}

btnReiniciar.addEventListener('click', reiniciarJogo);

// Inicia o jogo
exibirNo(noAtual);