* { margin: 0; padding: 0; box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }

body {
    background-color: #0d1117; /* Nền tối màu xanh đen giống ảnh */
    color: #fff;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

/* Thanh top bar */
.top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    padding-top: 40px; /* Tránh tai thỏ điện thoại */
    position: relative;
}

.back-btn {
    color: #fff;
    cursor: pointer;
}

.user-name {
    color: #f0b041;
    font-size: 16px;
    font-weight: 600;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}

.status-badge {
    background-color: #22c55e;
    color: #fff;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 20px;
    font-weight: bold;
}

/* Vùng chứa chính */
.container {
    flex: 1;
    padding: 0 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* Khung cảnh báo màu cam */
.warning-banner {
    background-color: #f0b041;
    width: 100%;
    border-radius: 8px 8px 0 0;
    padding: 12px 15px;
    text-align: center;
    color: #333;
}

.warn-en {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 4px;
}

.warn-zh {
    font-size: 12px;
}

/* Khung trắng chứa QR */
.qr-card {
    background-color: #fff;
    width: 100%;
    border-radius: 0 0 8px 8px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #333;
}

.time-display {
    font-size: 15px;
    color: #666;
    margin-bottom: 15px;
    font-family: monospace;
}

.qr-container {
    background: #fff;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 15px;
    border: 1px solid #eee;
}

.refresh-btn {
    display: flex;
    align-items: center;
    color: #22c55e;
    font-size: 14px;
    margin-bottom: 8px;
    font-weight: 500;
}

.status-text {
    color: #22c55e;
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 4px;
}

.timer {
    color: #22c55e;
    font-size: 14px;
    font-family: monospace;
    letter-spacing: 1px;
}

/* Cảnh báo dưới cùng */
.footer-warning {
    margin-top: 30px;
    padding: 0 20px;
    font-size: 12px;
    color: #999;
    text-align: center;
    line-height: 1.6;
    margin-bottom: 30px;
}
