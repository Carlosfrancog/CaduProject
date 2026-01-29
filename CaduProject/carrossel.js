// Função para buscar todas as imagens da pasta img automaticamente
function buscarImagensCarrossel() {
    // Tenta buscar até 20 imagens (ajuste conforme necessário)
    const imagens = [];
    for (let i = 1; i <= 20; i++) {
        const imgPath = `img/${i}.jpg`;
        const img = new Image();
        img.src = imgPath;
        img.onload = () => {};
        img.onerror = () => {};
        imagens.push(imgPath);
    }
    // Filtra apenas as imagens que realmente existem (carregadas)
    return new Promise((resolve) => {
        let carregadas = 0;
        const existentes = [];
        imagens.forEach((src, idx) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                existentes.push(src);
                carregadas++;
                if (carregadas === imagens.length) resolve(existentes);
            };
            img.onerror = () => {
                carregadas++;
                if (carregadas === imagens.length) resolve(existentes);
            };
        });
    });
}

let carrosselIndex = 0;
let carrosselInterval = null;
let imagensCarrossel = [];
const imagensPadrao = [
    'https://placehold.co/400x300/ffb6d5/fff?text=Layout+1',
    'https://placehold.co/400x300/ffe0ec/ffb6d5?text=Layout+2',
    'https://placehold.co/400x300/fff6e6/e75480?text=Layout+3'
];

function abrirCarrossel() {
    if (!imagensCarrossel.length) imagensCarrossel = imagensPadrao;
    const overlay = document.createElement('div');
    overlay.className = 'carrossel-overlay';
    overlay.innerHTML = `
        <div class="carrossel-content">
            <button class="carrossel-fechar">×</button>
            <img src="${imagensCarrossel[carrosselIndex]}" class="carrossel-img" alt="Momento especial">
            <div class="carrossel-controles">
                <button class="carrossel-anterior">❮</button>
                <span class="carrossel-indice">${carrosselIndex+1} / ${imagensCarrossel.length}</span>
                <button class="carrossel-proximo">❯</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector('.carrossel-fechar').onclick = () => {
        clearInterval(carrosselInterval);
        overlay.remove();
    };
    overlay.querySelector('.carrossel-anterior').onclick = () => mudarCarrossel(-1, overlay);
    overlay.querySelector('.carrossel-proximo').onclick = () => mudarCarrossel(1, overlay);

    // Inicia rotação automática
    carrosselInterval = setInterval(() => mudarCarrossel(1, overlay), 3000);
}

function mudarCarrossel(direcao, overlay) {
    carrosselIndex = (carrosselIndex + direcao + imagensCarrossel.length) % imagensCarrossel.length;
    overlay.querySelector('.carrossel-img').src = imagensCarrossel[carrosselIndex];
    overlay.querySelector('.carrossel-indice').textContent = `${carrosselIndex+1} / ${imagensCarrossel.length}`;
}

// Botão para abrir o carrossel
const btnCarrossel = document.createElement('button');
btnCarrossel.textContent = 'Momentos especiais com você';
btnCarrossel.className = 'btn-carrossel';
document.addEventListener('DOMContentLoaded', async () => {
    imagensCarrossel = await buscarImagensCarrossel();
    // Sempre mostra o botão, mesmo se não houver imagens
    document.querySelector('.container').appendChild(btnCarrossel);
    btnCarrossel.onclick = abrirCarrossel;
});
