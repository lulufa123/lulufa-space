// ====================
// 文章清单
// ====================
// 添加新文章:在下面数组里加一条就行
// 字段说明:
//   slug: 文件名(不带 .html),要放在 posts/ 目录下
//   title: 文章标题
//   date: 发布日期 YYYY-MM-DD
//   excerpt: 卡片摘要(2-3 句话)
//   tags: 标签数组
//   cover: 封面图(可选),相对路径如 'images/xxx.jpg'

const POSTS = [
    {
        slug: 'hello-world',
        title: '你好,这是我的第一篇随笔',
        date: '2026-06-30',
        excerpt: '今天在小站写下了第一篇文章。这里是我的自留地,记录一些日常的小事、做的收纳、和偶尔的随想。',
        tags: ['生活', '开始'],
        cover: null,
    },
    {
        slug: 'first-cooking',
        title: '第一次做番茄牛腩',
        date: '2026-06-30',
        excerpt: '炖了 90 分钟,味道居然还不错。下次试试加点土豆,会更香。',
        tags: ['做饭', '记录'],
        cover: null,
    },
];

// ====================
// 渲染函数
// ====================

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

function renderPostCard(post) {
    const tagsHtml = (post.tags || [])
        .map(t => `<span class="tag">${escapeHtml(t)}</span>`)
        .join('');
    const coverHtml = post.cover
        ? `<img src="${escapeHtml(post.cover)}" alt="" style="width:100%; border-radius:8px; margin-bottom:1rem;">`
        : '';
    return `
        <article class="post-card">
            <a href="posts/${post.slug}.html">
                ${coverHtml}
                <h3>${escapeHtml(post.title)}</h3>
                <div class="meta">${formatDate(post.date)}</div>
                <div class="excerpt">${escapeHtml(post.excerpt)}</div>
                <div class="tags">${tagsHtml}</div>
            </a>
        </article>
    `;
}

function renderLatestPosts(containerId, limit = 5) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
    const latest = sorted.slice(0, limit);
    if (latest.length === 0) {
        el.innerHTML = '<p style="color: var(--muted);">还没有文章</p>';
        return;
    }
    el.innerHTML = latest.map(renderPostCard).join('');
}

function renderAllPosts(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
    if (sorted.length === 0) {
        el.innerHTML = '<p style="color: var(--muted);">还没有文章</p>';
        return;
    }
    el.innerHTML = sorted.map(renderPostCard).join('');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 首页自动加载
document.addEventListener('DOMContentLoaded', () => {
    renderLatestPosts('latestPosts', 5);
});