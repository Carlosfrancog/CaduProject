// Lógica do puzzle: perguntas, presente e explosão
const perguntas = [
    {
        texto: 'Qual o melhor dia do ano?',
        opcoes: [
            'Aniversario da DIVA MASTER! (Lais)',
            'Dia do nascimento da mulher mais linda do mundo (Lais)',
            'Dia do nascimento da Maravilhosa Lais!!'
        ]
    }
    // Adicione mais perguntas aqui se quiser
];

let etapa = 0;
let cliques = 0;
const maxCliques = 19;

function mostrarPergunta() {
    document.getElementById('pergunta1').style.display = '';
    document.getElementById('presenteStep').style.display = 'none';
    document.getElementById('explosaoStep').style.display = 'none';
}

function mostrarPresente() {
    document.getElementById('pergunta1').style.display = 'none';
    document.getElementById('presenteStep').style.display = '';
    document.getElementById('explosaoStep').style.display = 'none';
    cliques = 0;
    const presente = document.getElementById('presente');
    presente.classList.remove('aberto');
    presente.style.transform = 'scale(1)';
    document.getElementById('presenteMsg').textContent = 'Clique para abrir (19x)';
}

function mostrarExplosao() {
    document.getElementById('pergunta1').style.display = 'none';
    document.getElementById('presenteStep').style.display = 'none';
    document.getElementById('explosaoStep').style.display = '';
    explodirCoracoes();
    sessionStorage.setItem('puzzleDone', '1');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1800);
}

// Evento das opções
[...document.querySelectorAll('.puzzle-opc')].forEach(btn => {
    btn.onclick = () => mostrarPresente();
});

// Evento do presente
const presente = document.getElementById('presente');
presente.onclick = () => {
    if (presente.classList.contains('aberto')) return;
    cliques++;
    // Crescimento progressivo e efeito de pulso a cada clique
    let escala = 1 + (cliques / maxCliques) * 1.2;
    presente.style.transition = 'transform 0.18s cubic-bezier(.4,2,.6,1)';
    presente.style.transform = `scale(${escala})`;
    presente.classList.add('pulse-once');
    setTimeout(() => presente.classList.remove('pulse-once'), 180);
    document.getElementById('presenteMsg').textContent = `Clique para abrir (${maxCliques-cliques}x)`;
    if (cliques >= maxCliques) {
        presente.classList.add('aberto');
        setTimeout(mostrarExplosao, 350);
    }
};

// Explosão de corações
function explodirCoracoes() {
    const explosao = document.getElementById('explosao');
    explosao.innerHTML = '';
    // MUITOS corações para cobrir a tela
    const total = 80;
    for (let i = 0; i < total; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-explode';
        const ang = (i / total) * 2 * Math.PI + Math.random()*0.2;
        const raio = 80 + Math.random()*220;
        const x = Math.cos(ang) * raio;
        const y = Math.sin(ang) * raio;
        heart.style.left = `calc(50% + ${x}px)`;
        heart.style.top = `calc(60% + ${y}px)`;
        heart.style.animationDelay = (Math.random()*0.5) + 's';
        explosao.appendChild(heart);
    }
}

// Inicialização
mostrarPergunta();
