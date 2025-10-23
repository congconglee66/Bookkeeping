# 🚀 快速参考指南

## 📦 版本自动更新检查 - 快速上手

### 🎯 功能概述
应用启动时自动检查 RuStore 最新版本，有更新时弹出对话框提示用户。

---

## ⚡ 核心代码

### 1. 主要类
```kotlin
UpdateChecker.kt  // 版本检查器
MainActivity.kt   // 调用入口（initAny() 方法）
```

### 2. 关键方法
```kotlin
// MainActivity.kt
private fun checkForAppUpdate() {
    val currentVersionCode = packageManager.getPackageInfo(packageName, 0).versionCode
    val updateChecker = UpdateChecker(this)
    updateChecker.checkForUpdate(currentVersionCode)
}
```

### 3. API 接口
```
GET https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping
```

---

## 🧪 快速测试

### 方法 1: 修改版本号（最简单）
```kotlin
// app/build.gradle.kts
versionCode = 1  // 改为 1（小于 RuStore 的版本）
```

### 方法 2: 查看日志
```bash
adb logcat | grep UpdateCheck
```

### 方法 3: 使用测试脚本
```bash
chmod +x test_update_check.sh
./test_update_check.sh
```

---

## 📊 预期结果

### 有新版本时
```
🎉 发现新版本

版本: 1.0 (1)

更新内容:
Первая версия

[立即更新]  [稍后再说]
```

### 已是最新版本时
- 不显示对话框
- 日志显示: "已是最新版本"

---

## 🔍 日志说明

### 成功日志
```
UpdateCheck: 📱 当前应用版本: 1
UpdateChecker: 🔍 开始检查更新
UpdateChecker: 📦 最新版本: v1.0 (code: 1)
UpdateChecker: 🎉 发现新版本！
```

### 无更新日志
```
UpdateCheck: 📱 当前应用版本: 2
UpdateChecker: 📦 最新版本: v1.0 (code: 1)
UpdateChecker: ✅ 已是最新版本
```

---

## ⚙️ 配置说明

### 当前配置
```kotlin
versionCode = 2       // 当前版本
versionName = "1.0.2" // 版本名称
```

### RuStore 版本
```
versionCode = 1       // RuStore 版本
versionName = "1.0"
```

### 结论
✅ 当前版本(2) > RuStore(1) → 不会提示更新

---

## 🎨 对话框定制

### 修改标题
```kotlin
// UpdateChecker.kt 第 172 行
.setTitle("🎉 发现新版本")  // 修改这里
```

### 修改按钮文字
```kotlin
.setPositiveButton("立即更新") { ... }  // 确认按钮
.setNegativeButton("稍后再说") { ... }  // 取消按钮
```

### 强制更新（不允许取消）
```kotlin
.setCancelable(false)  // 添加这行
.setNegativeButton("退出应用") { dialog, _ ->
    finish()  // 关闭应用
}
```

---

## 🛠️ 故障排查

### 问题: 没有显示更新对话框

#### 检查步骤:
1. ✅ 检查网络连接
2. ✅ 确认 `versionCode` 小于 RuStore 版本
3. ✅ 查看日志: `adb logcat | grep UpdateCheck`
4. ✅ 确认有网络权限

### 问题: API 请求失败

#### 原因:
- 网络连接问题
- API 服务不可用
- 防火墙拦截

#### 解决:
```bash
# 测试 API 可达性
curl https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping
```

---

## 📝 发布新版本流程

### Step 1: 增加版本号
```kotlin
// app/build.gradle.kts
versionCode = 3       // +1
versionName = "1.1.0" // 更新
```

### Step 2: 编译 APK
```bash
./gradlew assembleRelease
```

### Step 3: 上传 RuStore
1. 登录 RuStore 开发者后台
2. 上传 APK
3. 填写更新说明（whatsNew）
4. 提交审核

### Step 4: 验证
- 旧版本用户会收到更新提示
- 新用户直接下载最新版

---

## 🔗 快速链接

| 文档 | 说明 |
|------|------|
| [VERSION_UPDATE_GUIDE.md](./VERSION_UPDATE_GUIDE.md) | 详细使用指南 |
| [README_UPDATES.md](./README_UPDATES.md) | 完整更新说明 |
| [test_update_check.sh](./test_update_check.sh) | 测试脚本 |

---

## 💡 常用命令

```bash
# 查看更新日志
adb logcat | grep UpdateCheck

# 重启应用（触发更新检查）
adb shell am force-stop com.puzzle.bookkeeping
adb shell am start -n com.puzzle.bookkeeping/.MainActivity

# 测试 RuStore 跳转
adb shell am start -a android.intent.action.VIEW \
  -d "https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"

# 查看当前版本
adb shell dumpsys package com.puzzle.bookkeeping | grep versionCode
```

---

## ✅ 功能清单

- [x] 自动检查更新
- [x] 显示更新对话框
- [x] 显示更新内容
- [x] 跳转 RuStore
- [x] 异步后台执行
- [x] 完整错误处理
- [x] 详细日志记录

---

## 🎉 完成！

版本自动更新检查功能已完整实现，可以直接使用。

**需要帮助？** 查看 [VERSION_UPDATE_GUIDE.md](./VERSION_UPDATE_GUIDE.md) 获取详细文档。


