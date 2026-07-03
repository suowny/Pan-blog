// ==============================
// 打字机效果
// ==============================

const text = "Pan~";
const typing = document.getElementById("typing");

let index = 0;

function typeWriter() {

    if (index < text.length) {
        typing.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 180);
    }

}

window.onload = function () {
    typeWriter();
};
    
