# 📤 GitHub 上传指南

## 🎯 准备工作

### 1. 配置 Git 用户信息（首次使用 Git 必需）

```bash
# 设置你的用户名（替换为你的 GitHub 用户名）
git config --global user.name "你的GitHub用户名"

# 设置你的邮箱（替换为你的 GitHub 邮箱）
git config --global user.email "your-email@example.com"
```

**示例：**
```bash
git config --global user.name "liwenxuan"
git config --global user.email "liwenxuan@example.com"
```

### 2. 验证配置
```bash
git config --global user.name
git config --global user.email
```

---

## 🚀 上传到 GitHub 的步骤

### 步骤 1: 在 GitHub 上创建仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 `+` 号，选择 `New repository`
3. 填写仓库信息：
   - **Repository name**: `Bookkeeping`（或其他名称）
   - **Description**: `Personal finance management Android app`
   - **Public** / **Private**: 根据需要选择
   - ❌ **不要勾选** "Initialize this repository with a README"（我们已经有了）
4. 点击 `Create repository`

### 步骤 2: 创建本地提交

```bash
# 进入项目目录
cd /Users/liwenxuan/AndroidStudioProjects/Bookkeeping

# 创建初始提交
git commit -m "🎉 Initial commit: Bookkeeping app v1.0.2

Features:
- ✅ Personal finance management app
- ✅ Income and expense tracking
- ✅ Smart notification system
- ✅ Auto version check from RuStore
- ✅ Russian language support

Tech Stack: Kotlin, OkHttp, Gson, RuStore SDK"
```

### 步骤 3: 关联远程仓库

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/Bookkeeping.git

# 或者使用 SSH（如果已配置 SSH 密钥）
git remote add origin git@github.com:YOUR_USERNAME/Bookkeeping.git
```

### 步骤 4: 推送到 GitHub

```bash
# 推送到 main 分支
git push -u origin main

# 如果远程分支是 master，使用：
# git push -u origin master
```

---

## 🔑 配置 SSH 密钥（推荐，避免每次输入密码）

### 1. 生成 SSH 密钥
```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```

按 Enter 键三次（使用默认设置）。

### 2. 复制公钥
```bash
cat ~/.ssh/id_ed25519.pub
```

### 3. 添加到 GitHub
1. 访问 [GitHub SSH 设置](https://github.com/settings/keys)
2. 点击 `New SSH key`
3. 粘贴刚才复制的公钥
4. 点击 `Add SSH key`

### 4. 测试连接
```bash
ssh -T git@github.com
```

---

## 📋 完整命令清单（复制粘贴使用）

```bash
# 1. 配置 Git 用户信息（替换为你的信息）
git config --global user.name "你的GitHub用户名"
git config --global user.email "your-email@example.com"

# 2. 进入项目目录
cd /Users/liwenxuan/AndroidStudioProjects/Bookkeeping

# 3. 创建提交
git commit -m "🎉 Initial commit: Bookkeeping app v1.0.2"

# 4. 添加远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/Bookkeeping.git

# 5. 推送到 GitHub
git push -u origin main
```

---

## 🔧 常见问题

### Q1: 推送时要求输入用户名和密码

**A:** GitHub 已不再支持密码认证，请使用以下方法之一：

#### 方法 1: 使用 Personal Access Token
1. 访问 [GitHub Token 设置](https://github.com/settings/tokens)
2. 点击 `Generate new token (classic)`
3. 勾选 `repo` 权限
4. 生成 token 并复制（只显示一次）
5. 推送时使用 token 作为密码

#### 方法 2: 配置 SSH（推荐）
参考上面的 "配置 SSH 密钥" 部分。

### Q2: fatal: remote origin already exists

**A:** 远程仓库已存在，先删除再添加：
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/Bookkeeping.git
```

### Q3: fatal: refusing to merge unrelated histories

**A:** 如果远程仓库已有内容，使用：
```bash
git pull origin main --allow-unrelated-histories
```

### Q4: 想要修改提交信息

**A:** 如果还没有推送，可以修改最后一次提交：
```bash
git commit --amend -m "新的提交信息"
```

---

## 📁 .gitignore 说明

项目已经包含了完整的 `.gitignore` 文件，以下文件/目录不会被上传：

```
✅ 不上传的文件：
- build/ （编译产物）
- .gradle/ （Gradle 缓存）
- .idea/ （IDE 配置）
- *.apk （APK 文件）
- *.keystore （密钥文件）
- local.properties （本地配置）

✅ 会上传的文件：
- 源代码 (.kt, .xml)
- 配置文件 (build.gradle.kts)
- 资源文件 (res/, assets/)
- 文档 (*.md)
- 测试脚本 (*.sh)
```

---

## 🔄 后续更新流程

当你修改代码后，使用以下命令上传更新：

```bash
# 1. 查看修改的文件
git status

# 2. 添加修改的文件
git add .

# 3. 创建提交
git commit -m "描述你的修改"

# 4. 推送到 GitHub
git push
```

---

## 📖 Git 基础命令参考

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline

# 查看远程仓库
git remote -v

# 拉取最新代码
git pull

# 创建新分支
git checkout -b feature-name

# 切换分支
git checkout main

# 合并分支
git merge feature-name

# 查看差异
git diff

# 撤销修改（未提交）
git checkout -- filename

# 撤销提交（已提交未推送）
git reset HEAD~1
```

---

## 🎨 GitHub 仓库优化建议

### 1. 添加徽章（Badges）
在 README.md 顶部添加：
```markdown
![Platform](https://img.shields.io/badge/platform-Android-green.svg)
![Language](https://img.shields.io/badge/language-Kotlin-blue.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)
```

### 2. 添加 License 文件
```bash
# 创建 MIT License
touch LICENSE
```

### 3. 添加 Issue 模板
创建 `.github/ISSUE_TEMPLATE/bug_report.md`

### 4. 添加 Pull Request 模板
创建 `.github/pull_request_template.md`

---

## 🔒 安全提示

### ⚠️ 不要上传敏感信息：
- ❌ API 密钥
- ❌ 密码
- ❌ Keystore 文件
- ❌ 个人信息
- ❌ 数据库凭证

### ✅ 已通过 .gitignore 保护的文件：
- `*.keystore`
- `local.properties`
- `google-services.json`

---

## 📞 需要帮助？

### 官方资源
- [GitHub 文档](https://docs.github.com/)
- [Git 官方教程](https://git-scm.com/book/zh/v2)
- [GitHub Desktop](https://desktop.github.com/)（图形界面工具）

### 可视化工具
- **GitHub Desktop** - GitHub 官方桌面客户端
- **Sourcetree** - 免费的 Git 客户端
- **GitKraken** - 跨平台 Git 客户端

---

## ✅ 完成检查清单

在上传到 GitHub 前，确认：

- [ ] 已配置 Git 用户名和邮箱
- [ ] 已在 GitHub 创建仓库
- [ ] 已创建本地提交
- [ ] 已添加远程仓库
- [ ] 已成功推送代码
- [ ] 检查 GitHub 上的文件是否完整
- [ ] README.md 显示正常
- [ ] .gitignore 工作正常（没有上传 build/ 等文件）

---

## 🎉 恭喜！

完成上传后，你的项目将在：
```
https://github.com/YOUR_USERNAME/Bookkeeping
```

可以分享这个链接给其他人，或者在简历中展示你的项目！

---

**💡 提示**: 记得替换文档中的 `YOUR_USERNAME` 为你的 GitHub 用户名！


