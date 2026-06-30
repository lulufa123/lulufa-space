# lulufa 的小站

我的个人博客,生活随笔 + 照片 + 收纳设计师的日常。

🌐 访问:https://www.lulufa.space

> 注:`lulufa.space`(无 www)继续指向家里的 NAS,博客在 `www.lulufa.space` 上。

## 技术栈

- 纯静态 HTML + CSS + JavaScript
- Vercel 托管
- 域名:`www.lulufa.space`(走 Vercel)
- 注:`lulufa.space`(无 www)保留给家里的 NAS 用

无任何框架,无构建步骤,改一行代码 = 部署上线。

## 目录结构

```
.
├── index.html           首页
├── about.html           关于
├── photos.html          照片墙
├── archive.html         归档(全部文章)
├── posts/               所有文章(html)
├── images/              所有图片
├── css/style.css        样式
├── js/
│   ├── main.js          首页脚本
│   ├── posts.js         文章清单 + 渲染
│   └── photos.js        照片清单 + 渲染
├── feed.xml             RSS 订阅源
└── vercel.json          Vercel 配置
```

## 怎么写一篇新文章

### 1. 创建文章 HTML 文件

在 `posts/` 目录下创建一个新文件,比如 `posts/my-new-post.html`。**最简单的方法**:复制一份 `posts/hello-world.html`,改标题、日期和内容。

```html
<h1>我新文章的标题</h1>
<div class="meta">2026 年 7 月 1 日 · 生活</div>

<p>第一段正文...</p>
<p>第二段正文...</p>
```

### 2. 在 `js/posts.js` 里登记

打开 `js/posts.js`,在 `POSTS` 数组里加一条:

```javascript
{
    slug: 'my-new-post',     // 对应文件名,不要写 .html
    title: '我新文章的标题',
    date: '2026-07-01',
    excerpt: '一句话简介,会显示在首页和归档页。',
    tags: ['生活', '日常'],
    cover: null,             // 可选:封面图路径
},
```

### 3. 推到 GitHub

```bash
git add .
git commit -m "新增: 我新文章的标题"
git push
```

Vercel 会自动部署,几秒钟后 `https://lulufa.space` 上就有你的新文章了。

## 怎么添加一张照片

### 1. 把图片放到 `images/` 文件夹

随便起个名字,比如 `images/cat-001.jpg`。

### 2. 在 `js/photos.js` 里登记

```javascript
{ src: 'images/cat-001.jpg', caption: '路上看到的橘猫', alt: '一只橘色猫在晒太阳' },
```

### 3. 推上去

跟文章一样:`git add . && git commit && git push`。

## 本地预览

你可以用 Python 启一个本地服务器,在浏览器看效果:

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000

## 配色 / 字体调整

都在 `css/style.css` 顶部 `:root` 里改:

```css
:root {
    --bg: #fafaf7;       /* 背景色 */
    --text: #2c2c2c;     /* 文字色 */
    --accent: #d97757;   /* 主题色(橙红) */
}
```

## RSS

`feed.xml` 里也维护了文章列表,每次新增文章后顺手同步一下。

## License

CC BY-NC-SA 4.0 —— 注明出处、不要商用、同样方式分享。