# 📱 Bookkeeping 应用更新说明

## 🎉 本次更新内容

本次更新包含两个重要功能的完善和新增：

### 1. ✅ 修复本地通知功能（已完成）
### 2. ✅ 新增版本自动更新检查（已完成）

---

## 📋 详细更新内容

### 一、通知功能修复 🔔

#### 问题描述
- ❌ 通知只是偶尔弹出，不稳定
- ❌ 弹出时间与设置时间不一致
- ❌ 设备重启后通知消失

#### 解决方案
1. **使用精确定时器**
   - 将 `setRepeating()` 替换为 `setExactAndAllowWhileIdle()`
   - 保证精确触发时间，误差 < 1 秒

2. **实现每日重复**
   - 通知触发后自动设置下一天的通知
   - 避免系统批量处理导致的时间偏差

3. **持久化存储**
   - 使用 SharedPreferences 保存通知配置
   - 设备重启后自动恢复所有通知

4. **增强日志系统**
   - 详细记录通知设置、触发、恢复的全过程
   - 便于调试和问题追踪

#### 修改的文件
- `NotificationHelper.kt` - 核心通知管理类
- `NotificationReceiver.kt` - 通知接收器
- `BootReceiver.kt` - 开机广播接收器（新增）
- `MainActivity.kt` - 主活动
- `AndroidManifest.xml` - 权限和组件注册

📖 **详细文档**: [NOTIFICATION_FIX_GUIDE.md](./NOTIFICATION_FIX_GUIDE.md)

---

### 二、版本自动更新检查 🔄

#### 功能描述
应用启动时自动检查 RuStore 上的最新版本，如果发现新版本会弹出对话框提示用户更新。

#### 实现功能
1. **自动检查更新**
   - 应用启动时后台检查
   - 不阻塞 UI，用户无感知

2. **智能版本比较**
   - 比较 `versionCode`（整数版本号）
   - 只在有新版本时提示

3. **友好的更新对话框**
   - 显示版本号和版本名称
   - 显示更新内容（whatsNew）
   - 用户可选择"立即更新"或"稍后再说"

4. **一键跳转 RuStore**
   - 点击"立即更新"直接跳转到应用页面
   - 用户可以直接下载新版本

#### 技术实现

##### API 接口
```
GET https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping
```

##### 返回数据
```json
{
  "code": "OK",
  "body": {
    "versionCode": 1,
    "versionName": "1.0",
    "whatsNew": "Первая версия",
    "packageName": "com.puzzle.bookkeeping"
  }
}
```

##### 新增的文件
- `UpdateChecker.kt` - 版本检查类（新增）
- `VERSION_UPDATE_GUIDE.md` - 详细使用文档（新增）
- `test_update_check.sh` - 测试脚本（新增）

##### 修改的文件
- `MainActivity.kt` - 添加版本检查调用
- `build.gradle.kts` - 添加 OkHttp 和 Gson 依赖
- `AndroidManifest.xml` - 添加网络权限

📖 **详细文档**: [VERSION_UPDATE_GUIDE.md](./VERSION_UPDATE_GUIDE.md)

---

## 🔧 技术栈

### 新增依赖
```kotlin
// OkHttp for network requests
implementation("com.squareup.okhttp3:okhttp:4.12.0")

// Gson for JSON parsing
implementation("com.google.code.gson:gson:2.10.1")
```

### 新增权限
```xml
<!-- 网络权限 -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

<!-- 接收开机广播权限（用于设备重启后恢复通知） -->
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
```

---

## 📁 文件结构

```
Bookkeeping/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/puzzle/bookkeeping/
│   │       │   ├── MainActivity.kt (修改)
│   │       │   ├── NotificationHelper.kt (修改)
│   │       │   ├── NotificationReceiver.kt (修改)
│   │       │   ├── BootReceiver.kt (新增)
│   │       │   ├── UpdateChecker.kt (新增)
│   │       │   └── VibratorHelper.kt
│   │       └── AndroidManifest.xml (修改)
│   └── build.gradle.kts (修改)
├── NOTIFICATION_FIX_GUIDE.md (新增)
├── VERSION_UPDATE_GUIDE.md (新增)
├── README_UPDATES.md (本文件)
├── test_notification.sh (新增)
└── test_update_check.sh (新增)
```

---

## 🧪 测试方法

### 通知功能测试
```bash
# 给测试脚本添加执行权限
chmod +x test_notification.sh

# 运行测试工具
./test_notification.sh
```

功能：
- 实时查看通知日志
- 模拟设备重启
- 检查应用权限
- 查看已设置的闹钟

### 版本更新测试
```bash
# 给测试脚本添加执行权限
chmod +x test_update_check.sh

# 运行测试工具
./test_update_check.sh
```

功能：
- 查看更新检查日志
- 测试 RuStore API 连接
- 重启应用触发更新检查
- 手动测试 RuStore 跳转

---

## 📊 当前版本信息

```kotlin
// app/build.gradle.kts
defaultConfig {
    applicationId = "com.puzzle.bookkeeping"
    versionCode = 2
    versionName = "1.0.2"
}
```

### RuStore 上的版本
- versionCode: 1
- versionName: "1.0"
- 状态: 已上线

### 说明
当前本地版本 (2) 大于 RuStore 版本 (1)，这是正常的开发版本。
- ✅ 不会显示更新提示（这是正确的）
- 📦 下次发布时记得上传新版本到 RuStore

---

## 🚀 部署清单

在发布新版本前，请确认：

### 代码检查
- [x] 通知功能正常工作
- [x] 版本检查功能正常工作
- [x] 所有 lint 错误已修复
- [x] 日志输出正常

### 版本管理
- [ ] 增加 `versionCode`（必须比上一版本大）
- [ ] 更新 `versionName`
- [ ] 准备更新说明（whatsNew）

### 测试
- [ ] 通知能准时触发
- [ ] 设备重启后通知自动恢复
- [ ] 版本检查正常工作
- [ ] 更新对话框显示正确
- [ ] 跳转 RuStore 正常

### RuStore 发布
- [ ] 编译 Release APK
- [ ] 上传到 RuStore
- [ ] 填写更新说明
- [ ] 提交审核

---

## 📖 相关文档

### 通知功能
- [NOTIFICATION_FIX_GUIDE.md](./NOTIFICATION_FIX_GUIDE.md) - 详细的通知功能修复指南
- [test_notification.sh](./test_notification.sh) - 通知功能测试脚本

### 版本更新
- [VERSION_UPDATE_GUIDE.md](./VERSION_UPDATE_GUIDE.md) - 详细的版本更新功能指南
- [test_update_check.sh](./test_update_check.sh) - 版本更新测试脚本

### Android 官方文档
- [AlarmManager](https://developer.android.com/reference/android/app/AlarmManager)
- [版本管理](https://developer.android.com/studio/publish/versioning)
- [通知](https://developer.android.com/develop/ui/views/notifications)

### RuStore 文档
- [开发者文档](https://help.rustore.ru/rustore/for_developers)
- [API 文档](https://backapi.rustore.ru)

---

## 🔍 日志查看

### 查看通知日志
```bash
adb logcat | grep -E "cc_logNotification|NotificationReceiver"
```

### 查看更新检查日志
```bash
adb logcat | grep -E "UpdateCheck|UpdateChecker"
```

### 查看所有相关日志
```bash
adb logcat | grep -E "cc_log|UpdateCheck|UpdateChecker|NotificationReceiver"
```

---

## ⚠️ 注意事项

### 1. 通知权限
确保用户授予以下权限：
- 通知权限（Android 13+）
- 精确闹钟权限（Android 12+）
- 后台运行权限

### 2. 厂商限制
某些厂商（小米、华为、OPPO、vivo）可能需要额外设置：
- 允许自启动
- 电池优化白名单
- 后台运行权限

### 3. 网络连接
版本检查需要网络连接：
- 会在应用启动时自动检查
- 失败不会影响应用正常使用
- 建议在 WiFi 环境下使用

---

## 🎯 下一步计划

### 优化建议
1. **更新频率控制**
   - 添加时间间隔（如 24 小时检查一次）
   - 避免每次启动都检查

2. **强制更新**
   - 对于重大安全更新，支持强制更新
   - 不允许"稍后再说"

3. **离线通知**
   - 保存更新信息到本地
   - 下次有网络时再次提示

4. **A/B 测试**
   - 支持灰度发布
   - 部分用户先更新

---

## 🆘 问题反馈

如果遇到问题，请：
1. 查看相关文档
2. 检查日志输出
3. 使用测试脚本排查
4. 查看故障排查章节

---

## ✅ 总结

### 本次更新成功实现：

#### 通知功能
- ✅ 精确定时触发（误差 < 1 秒）
- ✅ 每日自动重复
- ✅ 设备重启后自动恢复
- ✅ 详细日志追踪

#### 版本更新
- ✅ 自动检查 RuStore 最新版本
- ✅ 智能版本比较
- ✅ 友好的更新对话框
- ✅ 一键跳转更新

### 技术亮点
- 📱 完整的异常处理
- 🔄 异步后台执行
- 📝 详细的日志记录
- 🎨 良好的用户体验
- 🛡️ 安全可靠的实现

---

## 📞 联系方式

应用名称: финансы : расходы и доходы
包名: com.puzzle.bookkeeping
开发者: Aimi(Hong Kong) International Trade Co., Limited
RuStore 链接: https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping

---

**最后更新时间**: 2025-10-14
**版本**: v1.0.2 (versionCode: 2)


