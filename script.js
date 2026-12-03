let qrCodeObj = null;

// Hàm khởi tạo hoặc vẽ lại mã QR
function generateQR(id, name) {
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ""; // Xóa mã QR cũ
    
    qrCodeObj = new QRCode(qrContainer, {
        text: id + name,
        width: 180,
        height: 180,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

// Hàm cập nhật giao diện
function updateUI(id, name) {
    document.getElementById('display-name').textContent = `${name}(${id})`;
    generateQR(id, name);
}

// Lấy dữ liệu khi tải trang
function initApp() {
    const params = new URLSearchParams(window.location.search);
    
    // Ưu tiên 1: Lấy từ URL (nếu có)
    let id = params.get('id');
    let name = params.get('name');

    // Ưu tiên 2: Nếu không có trên URL, lấy từ bộ nhớ điện thoại (Local Storage)
    if (!id || !name) {
        id = localStorage.getItem('app_id') || 'V25093848';
        name = localStorage.getItem('app_name') || 'Bùi Văn Thí';
    }

    updateUI(id, name);
    startTime();
    startTimer();
}

// Xử lý phần Cài đặt
function openSettings() {
    // Điền sẵn thông tin hiện tại vào ô nhập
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

    // Lưu vào bộ nhớ điện thoại
    localStorage.setItem('app_id', newId);
    localStorage.setItem('app_name', newName);

    // Cập nhật lại giao diện
    updateUI(newId, newName);
    closeSettings();
    
    // Xóa các tham số trên URL để tránh bị ghi đè lại khi F5
    window.history.replaceState({}, document.title, window.location.pathname);
}

// Hiển thị thời gian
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

// Đồng hồ đếm ngược
function startTimer() {
    let timeLeft = 6029; 
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `01:40:29`; // Hiển thị ngay lập tức

    setInterval(() => {
        if (timeLeft > 0) timeLeft--;
        const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
        const s = String(timeLeft % 60).padStart(2, '0');
        timerEl.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

// Chạy app khi tải xong
window.onload = initApp;
