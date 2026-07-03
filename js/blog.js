// ==============================
// 获取页面元素
// ==============================

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const articles = document.querySelectorAll(".article-item");


// ==============================
// 执行筛选
// ==============================

function filterArticles() {
    // 获取搜索关键词
    const keyword = searchInput.value.toLowerCase();
    // 获取分类
    const category = categoryFilter.value;
    // 遍历所有文章
    articles.forEach(article => {
        // 标题
        const title = article.querySelector("h2").textContent.toLowerCase();
        // 摘要
        const summary = article.querySelector("p").textContent.toLowerCase();
        // 分类
        const articleCategory = article.dataset.category;
        // 是否匹配关键词
        const matchKeyword =
            title.includes(keyword) ||
            summary.includes(keyword);
        // 是否匹配分类
        const matchCategory =
            category === "all" ||
            articleCategory === category;
        // 同时满足才显示
        if (matchKeyword && matchCategory) {
            article.style.display = "block";
        } else {
            article.style.display = "none";
        }
    });
}

// ==============================
// 搜索框实时监听
// ==============================

searchInput.addEventListener("input", filterArticles);


// ==============================
// 分类下拉框监听
// ==============================

categoryFilter.addEventListener("change", filterArticles);