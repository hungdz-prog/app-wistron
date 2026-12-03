let qrCodeObj = null;

function generateQR(id, name) {
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ""; // Xóa mã cũ nếu có
    
    // Kiểm tra xem thư viện QR đã tải chưa, nếu chưa thì đợi
    if (typeof QRCode === 'undefined') {
        setTimeout(() => generateQR(id, name), 500);
        return;
    }

    // Tạo mã QR mới
    qrCodeObj = new QRCode(qrContainer, {
        text: id + name,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

function updateUI(id, name) {
    // Hiển thị tên và ID
    document.getElementById('display-name').textContent = `${name} (${id})`;
    // Vẽ mã QR
    generateQR(id, name);
}

window.onload = function() {
    // 1. Lấy tham số trên URL
    const params = new URLSearchParams(window.location.search);
    let id = params.get('id');
    let name = params.get('name');

    // Nếu không có trên URL thì lấy mặc định
    if (!id) id = localStorage.getItem('app_id') || 'V22050068';
    if (!name) name = localStorage.getItem('app_name') || 'Nguyễn Văn Bác';

    // 2. Cập nhật giao diện (Gọi hàm vẽ QR)
    updateUI(id, name);
    
    // 3. Hiển thị thời gian
    const now = new Date();
    const formatted = now.getFullYear() + '-' + 
                      String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(now.getDate()).padStart(2, '0') + ' ' + 
                      String(now.getHours()).padStart(2, '0') + ':' + 
                      String(now.getMinutes()).padStart(2, '0') + ':' + 
                      String(now.getSeconds()).padStart(2, '0');
    document.getElementById('current-date').textContent = formatted;

    // 4. Đồng hồ đếm ngược
    let timeLeft = 6029; 
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `1:40:29`; 
    setInterval(() => {
        if (timeLeft > 0) timeLeft--;
        const h = Math.floor(timeLeft / 3600);
        const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
        const s = String(timeLeft % 60).padStart(2, '0');
        timerEl.textContent = h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
    }, 1000);
};

// --- CÁC HÀM XỬ LÝ NÚT CÀI ĐẶT ---
function openSettings() {
    document.getElementById('inputId').value = localStorage.getItem('app_id') || 'V22050068';
    document.getElementById('inputName').value = localStorage.getItem('app_name') || 'Nguyễn Văn Bác';
    document.getElementById('settingsModal').style.display = 'flex';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function saveSettings() {
    const newId = document.getElementById('inputId').value.trim();
    const newName = document.getElementById('inputName').value.trim();
    
    if (!newId || !newName) {
        alert("Vui lòng nhập đầy đủ!");
        return;
    }

    localStorage.setItem('app_id', newId);
    localStorage.setItem('app_name', newName);

    updateUI(newId, newName);
    closeSettings();
}
