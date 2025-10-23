# 📱 Bookkeeping - финансы : расходы и доходы

> Умный дневник кошелек - планер расходов и копилка для вашей мечты

一个功能完善的个人财务管理 Android 应用，发布于 RuStore。

## 🌟 功能特性

### 💰 财务管理
- ✅ 记录收入和支出
- ✅ 分类管理（产品、爱好、公用事业等）
- ✅ 账户余额自动计算
- ✅ 支出结构可视化图表
- ✅ 详细的交易历史

### 🔔 智能通知
- ✅ 定时提醒功能
- ✅ 每日重复通知
- ✅ 精确到秒的定时触发
- ✅ 设备重启后自动恢复
- ✅ 省电模式下仍能正常工作

### 🔄 版本管理
- ✅ 自动检查 RuStore 最新版本
- ✅ 智能版本比较
- ✅ 友好的更新提示对话框
- ✅ 一键跳转更新

### 🎨 用户体验
- ✅ 清晰直观的界面
- ✅ 快速记账（两次点击完成）
- ✅ 个性化分类定制
- ✅ 多种颜色和图标选择

## 📱 应用信息

- **应用名称**: финансы : расходы и доходы
- **包名**: com.puzzle.bookkeeping
- **当前版本**: 1.0.2 (versionCode: 2)
- **最小 SDK**: Android 7.0 (API 24)
- **目标 SDK**: Android 13 (API 33)
- **开发者**: Aimi(Hong Kong) International Trade Co., Limited

## 🏪 下载链接

[RuStore 应用页面](https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping)

## 🛠️ 技术栈

### 核心技术
- **Kotlin** - 主要开发语言
- **Android SDK** - 原生 Android 开发
- **WebView** - 混合应用架构

### 主要库
- **OkHttp 4.12.0** - HTTP 网络请求
- **Gson 2.10.1** - JSON 数据解析
- **RuStore Review SDK 1.0.1** - 应用评分
- **MyTracker SDK 3.3.+** - 数据分析

### 架构
- **混合应用架构** (Hybrid App)
- 使用 WebView 加载本地 HTML/JS/CSS 资源
- Native 端提供系统级功能支持

## 📂 项目结构

```
Bookkeeping/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── assets/           # WebView 资源文件
│   │       ├── java/
│   │       │   └── com/puzzle/bookkeeping/
│   │       │       ├── MainActivity.kt           # 主活动
│   │       │       ├── NotificationHelper.kt     # 通知管理
│   │       │       ├── NotificationReceiver.kt   # 通知接收器
│   │       │       ├── BootReceiver.kt          # 开机广播接收器
│   │       │       ├── UpdateChecker.kt         # 版本检查器
│   │       │       └── VibratorHelper.kt        # 震动功能
│   │       ├── res/              # 资源文件
│   │       └── AndroidManifest.xml
│   ├── build.gradle.kts
│   └── proguard-rules.pro
├── gradle/
├── build.gradle.kts
├── settings.gradle.kts
├── README.md                      # 本文件
├── NOTIFICATION_FIX_GUIDE.md      # 通知功能修复指南
├── VERSION_UPDATE_GUIDE.md        # 版本更新功能指南
├── RUSSIAN_TRANSLATION.md         # 俄语翻译对照表
├── QUICK_REFERENCE.md             # 快速参考
├── README_UPDATES.md              # 更新说明
├── UPDATE_SUMMARY.txt             # 更新总结
├── test_notification.sh           # 通知测试脚本
└── test_update_check.sh          # 版本检查测试脚本
```

## 🚀 开始使用

### 环境要求
- Android Studio Arctic Fox 或更高版本
- JDK 8 或更高版本
- Android SDK API 24+
- Gradle 7.0+

### 克隆项目
```bash
git clone https://github.com/YOUR_USERNAME/Bookkeeping.git
cd Bookkeeping
```

### 编译运行
```bash
# 编译 Debug 版本
./gradlew assembleDebug

# 安装到设备
./gradlew installDebug

# 编译 Release 版本
./gradlew assembleRelease
```

## 📖 文档

- [📱 通知功能修复指南](./NOTIFICATION_FIX_GUIDE.md) - 详细的通知功能实现和故障排查
- [🔄 版本更新功能指南](./VERSION_UPDATE_GUIDE.md) - 自动版本检查功能使用说明
- [🇷🇺 俄语翻译对照表](./RUSSIAN_TRANSLATION.md) - 应用中的俄语文字说明
- [⚡ 快速参考手册](./QUICK_REFERENCE.md) - 快速上手指南
- [📋 完整更新说明](./README_UPDATES.md) - 所有功能更新的详细说明

## 🧪 测试

### 运行测试脚本
```bash
# 测试通知功能
chmod +x test_notification.sh
./test_notification.sh

# 测试版本更新检查
chmod +x test_update_check.sh
./test_update_check.sh
```

### 查看日志
```bash
# 查看通知相关日志
adb logcat | grep -E "cc_logNotification|NotificationReceiver"

# 查看版本更新日志
adb logcat | grep -E "UpdateCheck|UpdateChecker"
```

## 🔑 权限说明

### 必需权限
- `INTERNET` - 网络访问（版本检查）
- `ACCESS_NETWORK_STATE` - 网络状态检查
- `VIBRATE` - 震动反馈
- `POST_NOTIFICATIONS` - 通知权限（Android 13+）
- `SCHEDULE_EXACT_ALARM` - 精确闹钟权限（Android 12+）
- `USE_EXACT_ALARM` - 使用闹钟权限（Android 14+）
- `WAKE_LOCK` - 唤醒锁权限
- `RECEIVE_BOOT_COMPLETED` - 接收开机广播

## 🎯 核心功能实现

### 1. 本地通知系统
- 使用 `setExactAndAllowWhileIdle()` 实现精确定时
- 通知触发后自动设置下一天的通知
- SharedPreferences 持久化存储
- 设备重启后自动恢复

### 2. 版本自动更新
- 请求 RuStore API 获取最新版本
- 智能比较 versionCode
- 显示俄语更新对话框
- 一键跳转 RuStore 下载

### 3. JavaScript Bridge
- WebView 与 Native 通信
- 支持震动、通知、分享、评分等功能

## 🐛 故障排查

### 通知不显示
1. 检查通知权限
2. 检查精确闹钟权限
3. 检查电池优化设置
4. 查看日志输出

### 版本检查失败
1. 检查网络连接
2. 确认 API 可访问
3. 查看网络日志

详细的故障排查请参考各个功能指南文档。

## 📄 开源协议

本项目采用 MIT 协议开源。

## 👨‍💻 开发者

**Aimi(Hong Kong) International Trade Co., Limited**

## 🙏 致谢

感谢以下开源项目：
- [OkHttp](https://square.github.io/okhttp/)
- [Gson](https://github.com/google/gson)
- [RuStore SDK](https://help.rustore.ru/rustore/for_developers)

## 📞 联系方式

- RuStore: https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping
- Issues: [GitHub Issues](https://github.com/YOUR_USERNAME/Bookkeeping/issues)

## 🔄 更新日志

### v1.0.2 (2025-10-14)
- ✅ 修复通知不准时的问题
- ✅ 添加自动版本检查功能
- ✅ 优化通知系统
- ✅ 添加设备重启后通知恢复
- ✅ 改进用户界面

### v1.0 (2025-10-13)
- 🎉 首次发布
- ✅ 基础财务管理功能
- ✅ 收支记录
- ✅ 分类管理
- ✅ 图表可视化

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**

