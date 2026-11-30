// ================================
// 🔊 ระบบเสียงของเว็บ
// ไม่ต้องใช้ไฟล์เสียง
// ================================

let audioCtx = null;

// เริ่มระบบเสียง
function startAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

// สร้างเสียง
function playTone(frequency, duration, type = "sine", volume = 0.04) {
    startAudio();

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(
        frequency,
        audioCtx.currentTime
    );

    gainNode.gain.setValueAtTime(
        volume,
        audioCtx.currentTime
    );

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioCtx.currentTime + duration
    );

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}


// ⌨️ เสียงกดปุ่ม
function buttonSound() {
    playTone(700, 0.06, "sine", 0.04);
}


// 💗 เสียงรหัสถูก
function correctSound() {

    playTone(523, 0.15, "sine", 0.04);

    setTimeout(() => {
        playTone(659, 0.15, "sine", 0.04);
    }, 130);

    setTimeout(() => {
        playTone(784, 0.25, "sine", 0.05);
    }, 260);
}


// ❌ เสียงรหัสผิด
function wrongSound() {

    playTone(220, 0.12, "triangle", 0.04);

    setTimeout(() => {
        playTone(170, 0.18, "triangle", 0.04);
    }, 120);
}


// ================================
// 🔐 ตรวจสอบรหัสผ่าน
// ================================

function checkPassword() {

    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (password === "101268") {

        correctSound();

        // สร้างหน้าจอโหลด
        const loading = document.createElement("div");
        loading.className = "page-transition";
        loading.innerHTML = `
            <div class="loading-heart">♡</div>
            <div>กำลังเปิดความทรงจำ...</div>
        `;

        document.body.appendChild(loading);

        // ให้เบราว์เซอร์แสดงหน้าจอก่อนเริ่มเฟด
        requestAnimationFrame(() => {
            loading.classList.add("show");
        });

        // รอเอฟเฟกต์เฟด แล้วเปลี่ยนหน้า
        setTimeout(() => {
            window.location.href = "question.html";
        }, 900);

    } else {

        wrongSound();
        error.innerHTML = "จำไม่ได้หรอไอ้อ้วน ลองใหม่ไม่งั้นเลี้ยงตี๋น้อย";
    }
}
// ⌨️ เสียงตอนพิมพ์รหัส
const passwordInput = document.getElementById("password");

if (passwordInput) {
    passwordInput.addEventListener("input", function () {
        buttonSound();
    });
}