const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'UNKNOWN';
const name = params.get('name') || '';

document.getElementById('display-id').textContent = id + '(' + name + ')';
document.getElementById('display-name').textContent = name.trim();

const now = new Date();
const formatted = now.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
});
document.getElementById('current-date').textContent = formatted;

let seconds = 0;
const timerEl = document.getElementById('timer');
setInterval(() => {
    seconds++;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
}, 1000);
