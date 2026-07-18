const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const alphabet = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+-/<>[]{}";
const fontSize = 14;
const columns = Math.floor(width / fontSize) + 1;
const rainDrops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 14, 26, 0.06)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#00D4FF';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        if (Math.random() > 0.975) {
            ctx.fillStyle = '#39FF14';
        } else {
            ctx.fillStyle = '#00D4FF';
        }

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}

let matrixInterval = setInterval(drawMatrix, 33);

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const newColumns = Math.floor(width / fontSize) + 1;
    while(rainDrops.length < newColumns) {
        rainDrops.push(Math.floor(Math.random() * -10));
    }
});