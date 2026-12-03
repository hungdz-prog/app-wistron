// 1. Lấy tham số URL
const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'V25093848';
const name = params.get('name') || 'Bùi Văn Thí';

// 2. Hiển thị tên và mã ID
document.getElementById('display-name').textContent = `${name}(${id})`;

// 3. Tạo mã QR
const qrContainer = document.getElementById('qrcode');
new QRCode(qrContainer, {
    text: id + name,
    width: 180,
    height: 180,
    colorDark : "#000000",
    colorLight : "#ffffff",
    correctLevel : QRCode.CorrectLevel.H
});

// 4. Hiển thị thời gian hiện tại
const now = new Date();
const formatted = now.getFullYear() + '-' + 
                  String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                  String(now.getDate()).padStart(2, '0') + ' ' + 
                  String(now.getHours()).padStart(2, '0') + ':' + 
                  String(now.getMinutes()).padStart(2, '0') + ':' + 
                  String(now.getSeconds()).padStart(2, '0');
document.getElementById('current-date').textContent = formatted;

// 5. Đồng hồ đếm ngược (Bắt đầu từ 1 tiếng 40 phút 29 giây như trong ảnh)
// 1 tiếng = 3600s, 40 phút = 2400s, 29s => Tổng = 6029 giây
let timeLeft = 6029; 
const timerEl = document.getElementById('timer');

setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
    }
    const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
    const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    
    timerEl.textContent = `${h}:${m}:${s}`;
}, 1000);
// Hiển thị ngay lập tức không cần đợi 1s
timerEl.textContent = `01:40:29`;
