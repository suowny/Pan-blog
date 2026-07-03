// ==============================
// 获取DOM元素
// ==============================

const nameInput = document.getElementById("nameInput");
const msgInput = document.getElementById("msgInput");
const submitBtn = document.getElementById("submitBtn");
const messageList = document.getElementById("messageList");


// ==============================
// 初始化：读取本地留言
// ==============================

let messages = JSON.parse(localStorage.getItem("messages")) || [];

window.addEventListener("load", renderMessages);


// ==============================
// 提交留言
// ==============================

submitBtn.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const content = msgInput.value.trim();

    // ---------- 输入验证 ----------
    if (content === "") {
        alert("请输入留言内容");
        return;
    }

    // ---------- 创建留言对象 ----------
    const message = {
        name: name === "" ? "匿名" : name,
        content: content,
        time: new Date().toLocaleString()
    };

    // ---------- 保存到数组 ----------
    messages.unshift(message);

    // ---------- 存入 localStorage ----------
    localStorage.setItem("messages", JSON.stringify(messages));

    // ---------- 清空输入框 ----------
    nameInput.value = "";
    msgInput.value = "";

    // ---------- 重新渲染 ----------
    renderMessages();
});


// ==============================
// 渲染留言列表
// ==============================

function renderMessages() {

    messageList.innerHTML = "";

    if (messages.length === 0) {

        messageList.innerHTML = "<p style='color:#999;text-align:center;'>暂无留言</p>";

        return;
    }

    messages.forEach(function (item) {

        const card = document.createElement("div");
        card.className = "message-card";

        card.innerHTML = `
            <h4>${item.name}</h4>
            <p>${item.content}</p>
            <small>${item.time}</small>
        `;

        messageList.appendChild(card);

    });
}