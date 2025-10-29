function updateClock() {
    const now = new Date();
    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
    const second = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('hour').textContent = hour;
    document.getElementById('minute').textContent = minute;
    document.getElementById('second').textContent = second;
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

document.getElementById('hour').addEventListener('click', (e) => {
    e.target.style.color = getRandomColor();
});

document.getElementById('minute').addEventListener('click', (e) => {
    e.target.style.color = getRandomColor();
});

document.getElementById('second').addEventListener('click', (e) => {
    e.target.style.color = getRandomColor();
});

setInterval(updateClock, 1000);
updateClock();
