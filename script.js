let qrCodeObj = null;

function generateQR(id, name) {
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ""; 
    qrCodeObj = new QRCode(qrContainer, {
        text: id + name,
        width: 180,
        height: 180,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

function updateUI(id, name) {
    document.getElementById('display-name').textContent = `${name}(${id})`;
    generateQR(id, name);
}

function initApp() {
    const params = new URLSearchParams(window.location.search);
    let id = params.get('id');
    let name = params.get('name');

    if (!id || !name) {
        id = localStorage.getItem('app_id') || 'V25093848';
        name = localStorage.getItem('app_name') || 'Bùi Văn Thí';
    }

    updateUI(id, name);
    startTime();
    startTimer();
}

function openSettings() {
    const currentId = localStorage.getItem('app_id') || 'V25093848';
    const currentName = localStorage.getItem('app_name') || 'Bùi Văn Thí';
    document.getElementById('inputId').value = currentId;
    document.getElementById('inputName').value = currentName;
    document.getElementById('settingsModal').style.display = 'flex';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function saveSettings() {
    const newId = document.getElementById('inputId').value.trim();
    const newName = document.getElementById('inputName').value.trim();
    
    if (newId === "" || newName === "") {
        alert("Vui lòng nhập đầy đủ Mã ID và Tên!");
        return;
    }

    localStorage.setItem('app_id', newId);
    localStorage.setItem('app_name', newName);

    updateUI(newId, newName);
    closeSettings();
    
    window.history.replaceState({}, document.title, window.location.pathname);
}

function startTime() {
    const now = new Date();
    const formatted = now.getFullYear() + '-' + 
                      String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(now.getDate()).padStart(2, '0') + ' ' + 
                      String(now.getHours()).padStart(2, '0') + ':' + 
                      String(now.getMinutes()).padStart(2, '0') + ':' + 
                      String(now.getSeconds()).padStart(2, '0');
    document.getElementById('current-date').textContent = formatted;
}

function startTimer() {
    let timeLeft = 6029; 
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `01:40:29`; 

    setInterval(() => {
        if (timeLeft > 0) timeLeft--;
        const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
        const s = String(timeLeft % 60).padStart(2, '0');
        timerEl.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

window.onload = initApp;
