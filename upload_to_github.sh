#!/bin/bash

# GitHub 自动上传脚本
# 使用方法: ./upload_to_github.sh

echo "╔══════════════════════════════════════════════════════════════════════════════╗"
echo "║                      📤 GitHub 自动上传工具                                   ║"
echo "╚══════════════════════════════════════════════════════════════════════════════╝"
echo ""

# 检查是否在项目目录
if [ ! -f "app/build.gradle.kts" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

echo "✅ 项目目录检查通过"
echo ""

# 检查 Git 配置
echo "🔍 检查 Git 配置..."
GIT_USER=$(git config --global user.name 2>/dev/null)
GIT_EMAIL=$(git config --global user.email 2>/dev/null)

if [ -z "$GIT_USER" ] || [ -z "$GIT_EMAIL" ]; then
    echo ""
    echo "⚠️  未检测到 Git 用户配置"
    echo ""
    read -p "请输入你的 GitHub 用户名: " USERNAME
    read -p "请输入你的邮箱: " EMAIL
    
    git config --global user.name "$USERNAME"
    git config --global user.email "$EMAIL"
    
    echo ""
    echo "✅ Git 配置已设置:"
    echo "   用户名: $USERNAME"
    echo "   邮箱: $EMAIL"
else
    echo "✅ Git 已配置:"
    echo "   用户名: $GIT_USER"
    echo "   邮箱: $GIT_EMAIL"
fi

echo ""
echo "──────────────────────────────────────────────────────────────────────────────"
echo ""

# 检查 .git 目录
if [ ! -d ".git" ]; then
    echo "📦 初始化 Git 仓库..."
    git init
    echo "✅ Git 仓库已初始化"
else
    echo "✅ Git 仓库已存在"
fi

echo ""

# 添加文件
echo "📝 添加文件到 Git..."
git add .
echo "✅ 文件已添加"

echo ""

# 检查是否有变更
if git diff --staged --quiet; then
    echo "ℹ️  没有新的变更需要提交"
else
    # 创建提交
    echo "💾 创建提交..."
    git commit -m "🎉 Initial commit: Bookkeeping app v1.0.2

Features:
- ✅ Personal finance management app
- ✅ Income and expense tracking  
- ✅ Smart notification system with precise timing
- ✅ Auto version check from RuStore
- ✅ Device reboot notification recovery
- ✅ Russian language support
- ✅ Hybrid app architecture with WebView

Tech Stack:
- Kotlin + Android SDK
- OkHttp for networking
- Gson for JSON parsing
- RuStore SDK integration
- MyTracker analytics

Published on RuStore:
https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"

    echo "✅ 提交创建成功"
fi

echo ""
echo "──────────────────────────────────────────────────────────────────────────────"
echo ""

# 检查远程仓库
REMOTE_EXISTS=$(git remote -v | grep origin)

if [ -z "$REMOTE_EXISTS" ]; then
    echo "🌐 配置远程仓库"
    echo ""
    echo "请先在 GitHub 上创建仓库: https://github.com/new"
    echo ""
    read -p "请输入你的 GitHub 用户名: " GITHUB_USER
    read -p "请输入仓库名称 [Bookkeeping]: " REPO_NAME
    REPO_NAME=${REPO_NAME:-Bookkeeping}
    
    echo ""
    echo "选择连接方式:"
    echo "1) HTTPS (需要 Personal Access Token)"
    echo "2) SSH (需要配置 SSH 密钥)"
    read -p "请选择 (1/2): " CHOICE
    
    if [ "$CHOICE" = "1" ]; then
        REMOTE_URL="https://github.com/$GITHUB_USER/$REPO_NAME.git"
    else
        REMOTE_URL="git@github.com:$GITHUB_USER/$REPO_NAME.git"
    fi
    
    git remote add origin "$REMOTE_URL"
    echo "✅ 远程仓库已添加: $REMOTE_URL"
else
    echo "✅ 远程仓库已配置:"
    git remote -v | head -n 1
fi

echo ""
echo "──────────────────────────────────────────────────────────────────────────────"
echo ""

# 推送到 GitHub
echo "🚀 准备推送到 GitHub..."
echo ""
read -p "确定要推送到 GitHub 吗? (y/N): " CONFIRM

if [ "$CONFIRM" = "y" ] || [ "$CONFIRM" = "Y" ]; then
    echo ""
    echo "📤 正在推送..."
    
    # 尝试推送到 main 分支
    if git push -u origin main 2>/dev/null; then
        echo "✅ 推送成功!"
    # 如果失败，尝试 master 分支
    elif git branch -M main && git push -u origin main 2>/dev/null; then
        echo "✅ 推送成功!"
    else
        echo "❌ 推送失败"
        echo ""
        echo "可能的原因:"
        echo "1. 远程仓库不存在（请先在 GitHub 创建仓库）"
        echo "2. 认证失败（HTTPS 需要 Personal Access Token）"
        echo "3. SSH 密钥未配置"
        echo ""
        echo "📖 详细说明请查看: GITHUB_UPLOAD_GUIDE.md"
        exit 1
    fi
    
    echo ""
    echo "╔══════════════════════════════════════════════════════════════════════════════╗"
    echo "║                          🎉 上传成功!                                        ║"
    echo "╚══════════════════════════════════════════════════════════════════════════════╝"
    echo ""
    
    # 获取仓库 URL
    REPO_URL=$(git remote get-url origin | sed 's/\.git$//' | sed 's/git@github.com:/https:\/\/github.com\//')
    echo "🔗 仓库地址: $REPO_URL"
    echo ""
    echo "你可以访问上面的链接查看你的项目!"
    
else
    echo ""
    echo "❌ 已取消推送"
    echo ""
    echo "💡 提示: 你随时可以使用以下命令手动推送:"
    echo "   git push -u origin main"
fi

echo ""
echo "──────────────────────────────────────────────────────────────────────────────"
echo ""
echo "📖 更多帮助请查看: GITHUB_UPLOAD_GUIDE.md"
echo ""


