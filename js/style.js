// ==============================
// 日夜模式图标切换
// ==============================

const themeBtn = document.getElementById("themeBtn");
const icon = themeBtn.querySelector("i");

// 初始化主题
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    themeBtn.title = "切换浅色模式";
}

// 点击切换主题
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        this.title = "切换浅色模式";

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        this.title = "切换深色模式";

        localStorage.setItem("theme", "light");
    }
});

// ==============================
// 返回顶部按钮
// ==============================

const topBtn=document.getElementById("topBtn");

topBtn.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:"smooth"});
});