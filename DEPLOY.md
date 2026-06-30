# 部署到 Vercel 指南(方案 B)

## 域名分配

| 域名 | 用途 | DNS 指向 |
|---|---|---|
| `lulufa.space` | **飞牛 NAS**(不变) | AAAA → NAS IPv6 |
| `www.lulufa.space` | **博客**(这次要做的) | CNAME → Vercel |

好处:
- ✅ NAS 访问地址不变,不影响任何已有的 `lulufa.space:5666` 调用
- ✅ 博客走 `www.lulufa.space`,Vercel 自动 HTTPS,速度飞快
- ✅ 别人看到 `lulufa.space` 还是进 NAS,看到 `www.lulufa.space` 是博客

---

## 第一次部署(10-15 分钟)

### 步骤 1:获取 GitHub Token(推送用)

1. 打开 https://github.com/settings/tokens
2. 点 **Generate new token** → **Fine-grained token**
3. Note 写 `lulufa-space-push`
4. Expiration 选 `No expiration` 或者 `90 days`
5. Repository access 选 **Only select repositories** → 选 `lulufa-space`
6. Permissions 里 **Repository permissions** 勾上:
   - **Contents: Read and write**
7. 点 **Generate token**,复制生成的 token(只显示一次!)

> ⚠️ GitHub 现在不支持密码推送,必须用 token。**token 只用一次可以,之后随时吊销。**

### 步骤 2:把代码推到 GitHub

打开终端(Terminal),进入解压后的项目目录:

```bash
cd ~/Desktop/lulufa-space      # 改成你解压的位置
chmod +x push-to-github.sh
./push-to-github.sh "首次提交"
```

脚本会引导你:
- 配置 git 用户名和邮箱(任意填)
- 推送到 https://github.com/lulufa123/lulufa-space

**第一次推送时它会问**:
- Username: `lulufa123`
- Password: **粘贴你的 token**(不是账号密码!)

推送成功后,刷新 https://github.com/lulufa123/lulufa-space 应该能看到所有文件。

### 步骤 3:在 Vercel 部署

1. 打开 https://vercel.com
2. 用 GitHub 登录(点 **Continue with GitHub**)
3. 授权 Vercel 访问 `lulufa123` 账号
4. 点 **Add New → Project**
5. 找到 `lulufa123/lulufa-space`,点 **Import**

**关键配置**:
- Project Name: `lulufa-space` 或随便起
- Framework Preset: **Other**(关键!别选 Hugo 或别的)
- Build Command: **留空**
- Output Directory: **留空**
- 点击 **Deploy**

等 30 秒,会显示一个 `https://lulufa-space-xxx.vercel.app` 的临时地址 —— **能访问说明部署成功!**

### 步骤 4:绑定 `www.lulufa.space` 域名

1. Vercel 项目页面 → **Settings** → **Domains**
2. 输入框填 `www.lulufa.space`,点 **Add**
3. Vercel 会告诉你去 DNS 加 CNAME,指向 `cname.vercel-dns.com`

### 步骤 5:在阿里云 DNS 加 CNAME 记录

1. 打开 https://dns.console.aliyun.com
2. 找到 `lulufa.space` 的解析设置
3. **新增一条**:
   - 主机记录:`www`
   - 记录类型:**CNAME**
   - 记录值:`cname.vercel-dns.com`
   - TTL:`10 分钟`(临时值,后面稳定了可以改长)
4. 保存

### 步骤 6:等 DNS 生效 + 自动 HTTPS

- 国内 DNS 通常 **5-30 分钟** 生效
- Vercel 检测到解析到位后,**自动申请 Let's Encrypt 证书**
- **几分钟后** `https://www.lulufa.space` 就能访问了 🎉

可以这样验证:
```bash
dig www.lulufa.space CNAME +short
# 应该返回 cname.vercel-dns.com.
```

---

## 后续更新

改完代码后,只要:

```bash
git add .
git commit -m "更新说明"
git push
```

Vercel 会**自动检测** GitHub 推送,**几秒内重新部署**。**完全不用再登 Vercel**。

---

## 怎么写新文章

### 1. 复制模板

复制 `posts/hello-world.html` 为 `posts/my-new-post.html`,改里面的标题和正文。

### 2. 在 `js/posts.js` 里登记

```javascript
{
    slug: 'my-new-post',
    title: '我的新文章',
    date: '2026-07-01',
    excerpt: '一句话简介',
    tags: ['生活'],
    cover: null,
},
```

### 3. 推送

`git push`,30 秒后文章就上线了。

完整指南见 `README.md`。

---

## 常见问题

**Q: 部署失败?**
A: Vercel 项目 → Deployments → 看错误日志。99% 是没把 Framework Preset 选成 **Other**。

**Q: 域名解析不生效?**
A: 等 30 分钟;`dig www.lulufa.space CNAME +short` 看返回值。

**Q: HTTPS 证书没自动签?**
A: Vercel 需要 DNS 解析生效后才签。解析对了一般 1-5 分钟内签好。

**Q: 访问 `lulufa.space`(没 www)还能进 NAS 吗?**
A: ✅ 完全不影响,NAS 访问地址还是 `http://lulufa.space:5666`。

**Q: 别人打 `lulufa.space` 看到啥?**
A: 还是 NAS(因为 NAS 的 AAAA 记录在根域上)。想看博客得加 `www.`,或者你以后想统一可以加个跳转,博客那边放个提示"用 www 访问"。

**Q: 我能不能让 `lulufa.space` 自动跳转到 `www.lulufa.space`?**
A: 可以,但这会让 NAS 访问挂掉(因为根域不再指向 NAS)。**不建议**。