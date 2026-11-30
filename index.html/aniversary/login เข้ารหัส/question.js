function submitAnswer() {

    const answer = document.getElementById("answer").value.trim();
    const error = document.getElementById("question-error");

    if (answer === "") {
        error.innerHTML = "ตอบอะไรสักหน่อยสิ 💗";
        return;
    }

    // แสดงเอฟเฟกต์ก่อนเปลี่ยนหน้า
    const transition = document.createElement("div");
    transition.className = "page-transition show";

    transition.innerHTML = `
        <div class="loading-heart">♡</div>
        <p>กำลังเปิดความทรงจำ...</p>
    `;

    document.body.appendChild(transition);

    // เปลี่ยนหน้าเมื่อเอฟเฟกต์แสดงแล้ว
    setTimeout(() => {
        window.location.href = "../ความทรงจำ/story.html";
    }, 900);
}