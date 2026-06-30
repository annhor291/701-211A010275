const lamp = document.getElementById('lamp');
let currentAngle = 0;
let isPlaying = true;
let timerId;

// Hàm chạy vòng quay
function startRotation() {
    timerId = setInterval(() => {
        currentAngle -= 1; // Giảm góc để quay theo chiều kim đồng hồ (hoặc += 1 để quay ngược lại)
        lamp.style.transform = `rotateY(${currentAngle}deg)`;
    }, 20); // 20ms tăng tốc độ quay mượt mà (khoảng 50fps)
}

// Bắt đầu quay khi tải trang
startRotation();

// Xử lý sự kiện khi RÊ CHUỘT VÀO (Dừng đèn)
lamp.addEventListener('mouseenter', () => {
    clearInterval(timerId);
});

// Xử lý sự kiện khi RÊ CHUỘT RA (Quay tiếp)
lamp.addEventListener('mouseleave', () => {
    startRotation();
});