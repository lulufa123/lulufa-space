// ====================
// 照片清单
// ====================
// 添加新照片:把图片放到 images/ 文件夹,然后在这里登记
// 字段说明:
//   src: 图片路径,相对根目录
//   caption: 一句话说明(可空)
//   alt: 替代文字(必填,给搜索引擎/读屏软件看)

const PHOTOS = [
    // 例:
    // { src: 'images/sample.jpg', caption: '窗台上的多肉', alt: '一盆绿色多肉植物' },
];

function renderPhotos() {
    const el = document.getElementById('gallery');
    const empty = document.querySelector('.empty-state');
    if (!el) return;

    if (PHOTOS.length === 0) {
        if (empty) empty.style.display = 'block';
        el.style.display = 'none';
        return;
    }

    if (empty) empty.style.display = 'none';
    el.style.display = 'grid';
    el.innerHTML = PHOTOS.map(p => `
        <div class="gallery-item">
            <img src="${p.src}" alt="${escapeHtml(p.alt || '')}" loading="lazy">
            ${p.caption ? `<div class="caption">${escapeHtml(p.caption)}</div>` : ''}
        </div>
    `).join('');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', renderPhotos);