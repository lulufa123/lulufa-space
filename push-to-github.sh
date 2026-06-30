#!/bin/bash
# 一键推送到 GitHub 脚本
# 用法: ./push-to-github.sh "提交信息"

set -e

# 检查 git
if ! command -v git >/dev/null 2>&1; then
    echo "❌ 没装 git,先装一下: brew install git"
    exit 1
fi

# 检查是否已初始化
if [ ! -d .git ]; then
    echo "📦 初始化 git 仓库..."
    git init
    git branch -M main
    git remote add origin https://github.com/lulufa123/lulufa-space.git
fi

# 配置用户(只第一次需要)
if [ -z "$(git config user.name)" ]; then
    echo "⚙️  首次推送需要配置 git 用户信息"
    read -p "你的名字: " git_name
    read -p "你的邮箱: " git_email
    git config user.name "$git_name"
    git config user.email "$git_email"
fi

# 提交信息
MSG="${1:-更新: $(date +%Y-%m-%d)}"

echo "📝 添加文件..."
git add .

echo "💾 提交: $MSG"
git commit -m "$MSG"

echo "🚀 推送到 GitHub..."
git push -u origin main

echo ""
echo "✅ 推送成功!"
echo "🌐 接下来去 vercel.com 部署,几分钟后 lulufa.space 就上线了"
echo ""
echo "📖 完整部署指南:见 README.md 末尾的'部署到 Vercel'章节"