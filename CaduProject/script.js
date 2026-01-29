// Animação de corações
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 98 + 'vw';
    heart.style.animationDuration = (4 + Math.random() * 3) + 's';
    document.querySelector('.hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 500);

// Animação de flores
function createFlower() {
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.style.left = Math.random() * 98 + 'vw';
    flower.style.animationDuration = (5 + Math.random() * 4) + 's';
    document.querySelector('.flowers').appendChild(flower);
    setTimeout(() => flower.remove(), 9000);
}
setInterval(createFlower, 1200);

// Mensagem especial ao clicar no vídeo
const video = document.querySelector('video');
if (video) {
    video.addEventListener('play', () => {
        alert('Lais, espero que goste desse presente! Feliz aniversário, meu amor! 💖');
    }, { once: true });
}
