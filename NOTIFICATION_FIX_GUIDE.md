# 📱 通知功能修复指南

## 🔧 修复的问题

### 1. ❌ 原有问题
- **通知只是偶尔弹出**：使用了已弃用的 `setRepeating()` 方法，Android 系统会批量处理闹钟导致不准确
- **弹出时间与设置时间不一致**：系统为了省电会延迟或合并闹钟触发
- **设备重启后通知丢失**：没有持久化存储和恢复机制

### 2. ✅ 解决方案

#### a. 使用精确定时器
将 `setRepeating()` 替换为 `setExactAndAllowWhileIdle()`：
- ✅ 保证精确触发时间
- ✅ 允许在省电模式下触发
- ✅ 允许在 Doze 模式下唤醒

#### b. 实现每日重复机制
- 通知触发后，自动设置下一天的通知
- 避免系统批量处理导致的时间偏差

#### c. 持久化存储
- 使用 SharedPreferences 保存通知配置
- 设备重启后自动恢复所有通知

#### d. 增强日志系统
- 详细记录通知设置、触发、恢复的全过程
- 便于调试和问题追踪

---

## 📝 修改的文件

### 1. `NotificationHelper.kt` - 核心通知管理类
**主要修改：**
- `scheduleDailyNotification()` - 使用精确定时器
- `saveNotificationConfig()` - 保存通知配置
- `restoreAllNotifications()` - 恢复所有通知
- 增加详细的日志记录

**关键改进：**
```kotlin
// ❌ 旧代码（不可靠）
alarmManager.setRepeating(
    AlarmManager.RTC_WAKEUP,
    calendar.timeInMillis,
    AlarmManager.INTERVAL_DAY,
    pendingIntent
)

// ✅ 新代码（精确触发）
alarmManager.setExactAndAllowWhileIdle(
    AlarmManager.RTC_WAKEUP,
    calendar.timeInMillis,
    pendingIntent
)
```

### 2. `NotificationReceiver.kt` - 通知接收器
**主要修改：**
- 增加通知触发后的自动重设功能
- 获取并传递时间信息
- 增强日志输出

**工作流程：**
```
收到通知触发 → 显示通知 → 自动设置下一天的通知
```

### 3. `BootReceiver.kt` - 开机广播接收器（新增）
**功能：**
- 监听设备重启
- 自动恢复所有已设置的通知
- 确保通知不会因重启而丢失

### 4. `AndroidManifest.xml` - 权限和组件注册
**新增：**
- `RECEIVE_BOOT_COMPLETED` 权限
- `BootReceiver` 组件注册

### 5. `MainActivity.kt` - 主活动
**主要修改：**
- `startNotify()` 方法增加详细日志
- 增加时间格式验证
- 改进错误处理

---

## 🧪 测试方法

### 1. 基础功能测试

#### 测试步骤：
1. 打开应用
2. 从 WebView 调用设置通知：
   ```javascript
   Android_CY.call("notTime_14_30_测试通知");
   ```
3. 查看 Logcat 日志，确认看到：
   ```
   ✅ 通知已设置 - ID: 2003, 触发时间: 2025-10-13 14:30:00
   ```

#### 验证方法：
- 使用 `adb logcat | grep cc_logNotification` 查看日志
- 等待设定时间，观察通知是否准时弹出

### 2. 时间精确性测试

#### 测试不同时间场景：
```javascript
// 设置未来 1 分钟后的通知
Android_CY.call("notTime_当前小时_当前分钟+1_测试1分钟后");

// 设置当天晚上的通知
Android_CY.call("notTime_20_00_晚上8点通知");

// 设置明天早上的通知（如果当前已过此时间）
Android_CY.call("notTime_8_00_早上8点通知");
```

#### 验证：
- 使用手机系统时钟作为基准
- 记录实际触发时间与设定时间的差异
- **预期：误差 < 1 秒**

### 3. 每日重复测试

#### 测试步骤：
1. 设置一个通知（例如：每天 10:00）
2. 等待第一次触发
3. 查看日志确认自动设置了下一天的通知
4. 第二天 10:00 再次验证

#### 预期日志：
```
🔔 NotificationReceiver 收到广播: 测试通知
⏰ 触发时间: 2025-10-13 10:00:00
✅ 已重新设置下一天的通知: 10:0
✅ 通知已设置 - ID: 2003, 触发时间: 2025-10-14 10:00:00
```

### 4. 设备重启测试

#### 测试步骤：
1. 设置一个通知
2. 重启设备
3. 查看 Logcat 日志

#### 预期日志：
```
🔄 设备重启完成，开始恢复通知...
🔄 已恢复通知 ID: 2003
✅ 通知恢复完成
```

### 5. 省电模式测试

#### 测试步骤：
1. 设置通知
2. 开启手机的省电模式或节能模式
3. 锁定屏幕
4. 等待通知时间

#### 验证：
- 即使在省电模式下，通知也应准时触发
- 使用 `setExactAndAllowWhileIdle()` 确保此功能

---

## 📊 Logcat 日志过滤

### 查看通知相关日志：
```bash
# 查看所有通知日志
adb logcat | grep cc_logNotification

# 查看 JavaScript Bridge 调用日志
adb logcat | grep cc_logJSBridge

# 同时查看两者
adb logcat | grep -E "cc_logNotification|cc_logJSBridge"
```

### 关键日志标识：
- 📞 收到设置请求
- ✅ 设置成功
- ⏰ 时间判断
- 🔔 通知触发
- 🔄 重新设置
- 💾 配置保存
- ❌ 错误信息

---

## 🛠️ 故障排查

### 问题 1：通知没有弹出

#### 可能原因：
1. **没有通知权限**
   - 检查：设置 → 应用 → Bookkeeping → 通知 → 允许通知
   
2. **没有精确闹钟权限（Android 12+）**
   - 检查：设置 → 应用 → Bookkeeping → 闹钟和提醒 → 允许设置闹钟和提醒
   
3. **应用被后台限制**
   - 检查：设置 → 电池 → 应用 → Bookkeeping → 无限制

4. **通知渠道被关闭**
   - 检查：设置 → 应用 → Bookkeeping → 通知 → 提醒通知 → 允许

#### 解决方法：
```bash
# 查看日志确认问题
adb logcat | grep cc_logNotification

# 手动触发测试（在设备上执行）
adb shell am broadcast -a android.intent.action.BOOT_COMPLETED
```

### 问题 2：时间不准确

#### 检查清单：
1. 确认日志中显示的 "触发时间" 是否正确
2. 检查设备的系统时间是否准确
3. 确认是否使用了自动时区

#### 调试代码：
在 `NotificationHelper.kt` 的 `scheduleDailyNotification()` 中查看：
```
⏰ 设置时间未过，安排到今天 2025-10-13 14:30
```

### 问题 3：设备重启后通知消失

#### 检查：
1. 确认 `AndroidManifest.xml` 中已添加：
   ```xml
   <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
   ```

2. 确认 `BootReceiver` 已注册

3. 查看重启后的日志：
   ```bash
   adb logcat | grep "设备重启完成"
   ```

### 问题 4：省电模式下不触发

#### 解决方案：
1. 将应用加入电池优化白名单
2. 代码已使用 `setExactAndAllowWhileIdle()`
3. 某些厂商系统可能需要额外设置（如小米、华为）

---

## 📱 厂商特殊设置

### 小米 MIUI
- 设置 → 应用管理 → Bookkeeping → 省电策略 → 无限制
- 设置 → 应用管理 → Bookkeeping → 自启动 → 允许

### 华为 EMUI
- 设置 → 应用 → 应用启动管理 → Bookkeeping → 手动管理
- 允许自启动、允许后台活动

### OPPO ColorOS
- 设置 → 应用管理 → Bookkeeping → 权限 → 自启动 → 允许
- 设置 → 应用管理 → Bookkeeping → 电池优化 → 不优化

### vivo Funtouch OS
- 设置 → 后台管理 → Bookkeeping → 允许后台高耗电
- 设置 → 更多设置 → 权限管理 → 自启动 → Bookkeeping → 允许

---

## ✅ 验证清单

在部署到生产环境前，请确认：

- [ ] 通知能够准时触发（误差 < 1 秒）
- [ ] 每日重复功能正常工作
- [ ] 设备重启后通知自动恢复
- [ ] 省电模式下通知仍能触发
- [ ] 日志输出完整，便于调试
- [ ] 所有权限已正确配置
- [ ] 在多个 Android 版本上测试（建议：Android 8, 10, 12, 13+）
- [ ] 在不同厂商设备上测试（小米、华为、OPPO、vivo、原生 Android）

---

## 📖 技术参考

### Android AlarmManager 最佳实践
1. Android 4.4+ 后 `setRepeating()` 不再精确
2. Android 6.0+ 引入 Doze 模式，需要使用 `setExactAndAllowWhileIdle()`
3. Android 12+ 需要 `SCHEDULE_EXACT_ALARM` 权限
4. 建议使用一次性精确闹钟 + 手动重设的方式实现重复通知

### 相关文档
- [Android AlarmManager 官方文档](https://developer.android.com/reference/android/app/AlarmManager)
- [Android 通知权限](https://developer.android.com/develop/ui/views/notifications/notification-permission)
- [Android Doze 和应用待机模式](https://developer.android.com/training/monitoring-device-state/doze-standby)

---

## 🎉 总结

本次修复解决了通知不稳定和时间不准确的核心问题：

1. ✅ **精确触发**：使用 `setExactAndAllowWhileIdle()` 替代 `setRepeating()`
2. ✅ **手动重复**：触发后自动设置下一天的通知
3. ✅ **持久化**：使用 SharedPreferences 保存配置
4. ✅ **重启恢复**：监听开机广播自动恢复通知
5. ✅ **详细日志**：方便调试和追踪问题

通知现在应该能够：
- 准时触发（精确到秒）
- 每日自动重复
- 设备重启后自动恢复
- 在省电模式下正常工作



