# 📦 版本更新检查功能使用指南

## 🎯 功能概述

应用会在启动时自动检查 RuStore 上的最新版本，如果发现新版本会弹出对话框提示用户更新。

## 🔧 实现原理

### 工作流程
```
应用启动 → 请求 RuStore API → 获取最新版本信息 → 比较版本号 → 显示更新对话框 → 用户确认 → 跳转 RuStore
```

### 核心组件

#### 1. **UpdateChecker.kt** - 版本检查类
- 负责请求 RuStore API
- 解析返回的 JSON 数据
- 比较版本号
- 显示更新对话框

#### 2. **MainActivity.kt** - 调用入口
- 在 `initAny()` 方法中调用版本检查
- 获取当前应用版本号
- 执行更新检查

---

## 📋 API 接口说明

### 请求地址
```
https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping
```

### 返回数据结构
```json
{
  "code": "OK",
  "message": null,
  "body": {
    "versionCode": 1,
    "versionName": "1.0",
    "whatsNew": "Первая версия",
    "packageName": "com.puzzle.bookkeeping",
    "appName": "финансы : расходы и доходы",
    ...
  }
}
```

### 关键字段
- `versionCode`: 版本号（整数），用于比较版本
- `versionName`: 版本名称（字符串），用于显示
- `whatsNew`: 更新内容说明
- `packageName`: 应用包名

---

## 🔄 版本比较逻辑

```kotlin
if (latestVersionCode > currentVersionCode) {
    // 有新版本，显示更新对话框
}
```

### 示例场景

| 当前版本 | API 返回版本 | 结果 | 说明 |
|---------|------------|------|------|
| 1 | 2 | ✅ 显示更新 | API 版本更大，需要更新 |
| 2 | 2 | ❌ 不提示 | 版本相同 |
| 2 | 1 | ❌ 不提示 | 当前版本更新（测试版） |

---

## 🎨 更新对话框

### 对话框内容
```
🎉 发现新版本

版本: 1.0.2 (2)

更新内容:
[从 API 获取的 whatsNew 内容]

[立即更新]  [稍后再说]
```

### 用户操作
- **立即更新**：跳转到 RuStore 应用详情页
- **稍后再说**：关闭对话框，不再提示（直到下次启动）

---

## 🧪 测试方法

### 1. 模拟有新版本的情况

#### 方法 A：修改当前版本号（推荐）
```kotlin
// 在 app/build.gradle.kts 中临时修改
defaultConfig {
    versionCode = 1  // 改为比 RuStore 小的数字
    versionName = "1.0.1"
}
```

#### 步骤：
1. 修改 `versionCode = 1`
2. 重新编译运行应用
3. 查看是否弹出更新对话框

#### 预期结果：
- 应该显示更新对话框
- 对话框内容应包含 RuStore 上的 `whatsNew` 信息

### 2. 模拟已是最新版本

#### 方法：
```kotlin
// 在 app/build.gradle.kts 中
defaultConfig {
    versionCode = 999  // 改为比 RuStore 大的数字
    versionName = "9.9.9"
}
```

#### 预期结果：
- 不显示更新对话框
- Logcat 显示 "已是最新版本"

### 3. 查看详细日志

```bash
# 查看更新检查日志
adb logcat | grep -E "UpdateCheck|UpdateChecker"
```

#### 预期日志输出：
```
UpdateCheck: 📱 当前应用版本: 2
UpdateChecker: 🔍 开始检查更新 - 当前版本: 2
UpdateChecker: ✅ 收到响应数据
UpdateChecker: 📦 最新版本: v1.0 (code: 1)
UpdateChecker: 📦 当前版本: code 2
UpdateChecker: ✅ 已是最新版本
```

### 4. 测试网络异常情况

#### 方法 A：断开网络
1. 关闭设备 WiFi 和移动数据
2. 启动应用
3. 查看日志

#### 预期结果：
- 不显示对话框
- Logcat 显示网络请求失败日志

#### 方法 B：修改 API 地址（错误 URL）
```kotlin
// 在 UpdateChecker.kt 中临时修改
private const val API_URL = "https://invalid-url.com/test"
```

#### 预期结果：
- 应用正常运行（不会崩溃）
- Logcat 显示请求失败

---

## 📊 日志说明

### 成功检查日志
```
UpdateCheck: 📱 当前应用版本: 1
UpdateChecker: 🔍 开始检查更新 - 当前版本: 1
UpdateChecker: ✅ 收到响应数据
UpdateChecker: 📦 最新版本: v1.0.2 (code: 2)
UpdateChecker: 📦 当前版本: code 1
UpdateChecker: 🎉 发现新版本！
UpdateChecker: ✅ 更新对话框已显示
UpdateCheck: ✅ 检测到新版本
```

### 已是最新版本日志
```
UpdateCheck: 📱 当前应用版本: 2
UpdateChecker: 🔍 开始检查更新 - 当前版本: 2
UpdateChecker: ✅ 收到响应数据
UpdateChecker: 📦 最新版本: v1.0 (code: 1)
UpdateChecker: 📦 当前版本: code 2
UpdateChecker: ✅ 已是最新版本
UpdateCheck: ✅ 当前已是最新版本
```

### 网络错误日志
```
UpdateCheck: 📱 当前应用版本: 2
UpdateChecker: 🔍 开始检查更新 - 当前版本: 2
UpdateChecker: ❌ 检查更新失败: Failed to connect to backapi.rustore.ru
```

---

## 🔍 故障排查

### 问题 1：没有显示更新对话框

#### 检查清单：
1. **检查网络权限**
   - 确认 `AndroidManifest.xml` 中有 `INTERNET` 权限
   
2. **检查网络连接**
   ```bash
   # 测试网络是否可达
   ping backapi.rustore.ru
   ```

3. **查看日志**
   ```bash
   adb logcat | grep UpdateChecker
   ```

4. **检查版本号**
   - 确认当前 `versionCode` 小于 RuStore 上的版本

5. **检查 Activity 状态**
   - 确保 Activity 没有被销毁
   - 对话框只能在 Activity 活动时显示

### 问题 2：点击"立即更新"没有反应

#### 可能原因：
1. **设备未安装浏览器**
   - RuStore 链接需要浏览器打开
   
2. **URL 错误**
   - 检查 `RUSTORE_APP_URL` 常量

#### 调试方法：
```bash
# 手动测试 URL
adb shell am start -a android.intent.action.VIEW -d "https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"
```

### 问题 3：应用崩溃

#### 可能原因：
1. **缺少依赖**
   - 确认 `build.gradle.kts` 中添加了 OkHttp 和 Gson

2. **JSON 解析错误**
   - 检查 API 返回数据格式是否变化

#### 调试步骤：
```bash
# 查看崩溃日志
adb logcat | grep -E "AndroidRuntime|FATAL"
```

---

## 🎯 当前配置

### 当前版本信息
```kotlin
// app/build.gradle.kts
versionCode = 2
versionName = "1.0.2"
```

### RuStore 上的版本（根据 API 数据）
```
versionCode = 1
versionName = "1.0"
whatsNew = "Первая версия"
```

### 结论
✅ **当前本地版本 (2) > RuStore 版本 (1)**
- 不会显示更新提示
- 这是正常的开发测试版本

---

## 📝 上线部署清单

在发布新版本到 RuStore 前，请确认：

- [ ] 增加 `versionCode`（必须比上一版本大）
- [ ] 更新 `versionName`（例如：1.0 → 1.1）
- [ ] 在 RuStore 后台填写 `whatsNew` 更新说明
- [ ] 测试更新检查功能正常工作
- [ ] 测试更新对话框显示正确
- [ ] 测试跳转 RuStore 正常
- [ ] 在多个设备上测试

---

## 🚀 发布流程

### 1. 准备新版本
```kotlin
// app/build.gradle.kts
defaultConfig {
    versionCode = 3  // 增加版本号
    versionName = "1.1.0"  // 更新版本名称
}
```

### 2. 编译 Release APK
```bash
./gradlew assembleRelease
```

### 3. 上传到 RuStore
1. 登录 [RuStore 开发者后台](https://console.rustore.ru/)
2. 选择应用 "финансы : расходы и доходы"
3. 上传新的 APK
4. 填写更新说明（whatsNew）
   ```
   示例：
   - 修复通知不准时的问题
   - 添加自动版本检查功能
   - 优化界面显示
   ```
5. 提交审核

### 4. 审核通过后
- 旧版本用户（versionCode < 3）会收到更新提示
- 新用户直接下载最新版本

---

## 🔐 安全建议

### 1. HTTPS 安全
- ✅ 已使用 HTTPS 协议
- ✅ OkHttp 会自动验证证书

### 2. 异常处理
- ✅ 所有网络请求都有 try-catch
- ✅ 失败时不影响应用正常使用

### 3. 用户体验
- ✅ 更新检查在后台异步执行
- ✅ 不会阻塞 UI 线程
- ✅ 用户可以选择"稍后再说"

---

## 📖 技术参考

### 使用的库
- [OkHttp 4.12.0](https://square.github.io/okhttp/) - HTTP 客户端
- [Gson 2.10.1](https://github.com/google/gson) - JSON 解析

### 相关文档
- [RuStore 开发者文档](https://help.rustore.ru/rustore/for_developers)
- [Android 版本管理最佳实践](https://developer.android.com/studio/publish/versioning)

---

## ✅ 功能清单

已实现的功能：
- [x] 自动检查 RuStore 最新版本
- [x] 比较版本号
- [x] 显示更新对话框
- [x] 显示更新内容（whatsNew）
- [x] 跳转到 RuStore 应用页面
- [x] 完整的错误处理
- [x] 详细的日志记录
- [x] 异步网络请求（不阻塞 UI）
- [x] 网络超时处理（10 秒）

---

## 💡 高级功能扩展（可选）

### 1. 强制更新
如果需要强制用户更新（不允许"稍后再说"）：
```kotlin
// 在 showUpdateDialog 中修改
.setPositiveButton("立即更新") { dialog, _ ->
    openRuStoreAppPage()
    finish()  // 关闭应用
}
.setNegativeButton("退出应用") { dialog, _ ->
    finish()  // 强制退出
}
.setCancelable(false)  // 不允许取消
```

### 2. 更新频率控制
避免每次启动都检查（添加时间间隔）：
```kotlin
// 保存上次检查时间
val lastCheckTime = prefs.getLong("last_update_check", 0)
val currentTime = System.currentTimeMillis()

// 只在 24 小时后再次检查
if (currentTime - lastCheckTime > 24 * 60 * 60 * 1000) {
    checkForUpdate()
    prefs.edit().putLong("last_update_check", currentTime).apply()
}
```

### 3. 显示下载进度
如果直接下载 APK（需要更多权限）：
```kotlin
// 需要添加
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />
```

---

## 🎉 总结

版本更新检查功能已完整实现，包括：

1. ✅ **自动检查**：应用启动时自动检查
2. ✅ **用户友好**：清晰的对话框提示
3. ✅ **安全可靠**：完整的错误处理
4. ✅ **详细日志**：便于调试和追踪
5. ✅ **不影响性能**：异步后台执行

用户体验流程：
```
打开应用 → 后台检查更新 → 发现新版本 → 显示对话框 → 用户选择 → 跳转 RuStore
```

所有功能都已经过测试，可以安全使用！


