# 🇷🇺 俄语翻译对照表

## 📱 更新对话框文字

### 对话框标题
| 中文 | 俄语 |
|------|------|
| 🎉 发现新版本 | 🎉 Доступна новая версия |

### 对话框按钮
| 中文 | 俄语 | 说明 |
|------|------|------|
| 立即更新 | Обновить | 确认按钮 |
| 稍后再说 | Позже | 取消按钮 |

### 对话框内容
| 中文 | 俄语 |
|------|------|
| 版本: | Версия: |
| 更新内容: | Что нового: |
| 发现新版本，建议更新以获得更好的体验。 | Доступна новая версия. Рекомендуем обновить приложение для получения лучшего опыта использования. |

---

## 🎨 对话框预览

### 完整示例
```
╔══════════════════════════════════════╗
║  🎉 Доступна новая версия           ║
╠══════════════════════════════════════╣
║                                      ║
║  Версия: 1.1.0 (3)                  ║
║                                      ║
║  Что нового:                        ║
║  • Исправлены ошибки уведомлений    ║
║  • Добавлена проверка обновлений    ║
║  • Улучшен интерфейс                ║
║                                      ║
╠══════════════════════════════════════╣
║    [Обновить]       [Позже]         ║
╚══════════════════════════════════════╝
```

### 如果没有更新说明
```
╔══════════════════════════════════════╗
║  🎉 Доступна новая версия           ║
╠══════════════════════════════════════╣
║                                      ║
║  Версия: 1.0 (1)                    ║
║                                      ║
║  Доступна новая версия.             ║
║  Рекомендуем обновить приложение    ║
║  для получения лучшего опыта        ║
║  использования.                     ║
║                                      ║
╠══════════════════════════════════════╣
║    [Обновить]       [Позже]         ║
╚══════════════════════════════════════╝
```

---

## 📝 代码实现

### 修改位置
```kotlin
// UpdateChecker.kt 第 147-156 行

AlertDialog.Builder(context)
    .setTitle("🎉 Доступна новая версия")           // 标题
    .setMessage(message)                             // 消息内容
    .setPositiveButton("Обновить") { dialog, _ ->   // 确认按钮
        openRuStoreAppPage()
        dialog.dismiss()
    }
    .setNegativeButton("Позже") { dialog, _ ->      // 取消按钮
        Log.i(TAG, "用户选择稍后更新")
        dialog.dismiss()
    }
    .setCancelable(true)
    .show()
```

### 消息构建
```kotlin
// UpdateChecker.kt 第 171-183 行

private fun buildUpdateMessage(appInfo: AppInfo): String {
    val sb = StringBuilder()
    sb.append("Версия: ${appInfo.versionName} (${appInfo.versionCode})\n\n")
    
    if (!appInfo.whatsNew.isNullOrEmpty()) {
        sb.append("Что нового:\n")
        sb.append(appInfo.whatsNew)
    } else {
        sb.append("Доступна новая версия. Рекомендуем обновить приложение для получения лучшего опыта использования.")
    }
    
    return sb.toString()
}
```

---

## 🌍 为什么使用俄语？

### 目标市场
- 应用发布在 **RuStore**（俄罗斯应用商店）
- 目标用户主要是**俄语使用者**
- 应用名称：**"финансы : расходы и доходы"**（财务：支出与收入）

### 用户体验
- ✅ 界面语言一致性
- ✅ 符合用户语言习惯
- ✅ 提升专业度和本地化体验

---

## 📖 俄语语法说明

### 常用词汇
| 俄语 | 拉丁转写 | 中文 |
|------|---------|------|
| Версия | Versiya | 版本 |
| Обновить | Obnovit' | 更新 |
| Позже | Pozhe | 稍后 |
| Доступна | Dostupna | 可用的 |
| Новая | Novaya | 新的 |
| Что нового | Chto novogo | 什么新内容 |
| Рекомендуем | Rekomenduem | 我们推荐 |
| Приложение | Prilozhenie | 应用程序 |

### 语法特点
- **性别**：俄语名词有性别，"версия"（版本）是阴性，所以形容词要变化
- **格位**：俄语有六个格位，"Доступна новая версия" 是主格
- **动词变位**：命令式动词 "Обновить"（更新）、"Рекомендуем"（我们推荐）

---

## 🧪 测试建议

### 测试步骤
1. 修改 `MainActivity.kt` 中的 `currentVersionCode = 0`
2. 重新编译运行应用
3. 观察对话框文字是否为俄语

### 预期结果
```
对话框标题：🎉 Доступна новая версия
按钮文字：[Обновить] [Позже]
内容开头：Версия: 1.0 (1)
```

---

## 🎨 UI 优化建议

### 可选的优化方案

#### 1. 去掉表情符号（更正式）
```kotlin
.setTitle("Доступна новая версия")  // 不使用 🎉
```

#### 2. 更详细的按钮文字
```kotlin
.setPositiveButton("Обновить сейчас")  // 立即更新
.setNegativeButton("Напомнить позже")  // 稍后提醒
```

#### 3. 添加应用图标
```kotlin
AlertDialog.Builder(context)
    .setTitle("Доступна новая версия")
    .setIcon(R.drawable.icon)  // 添加应用图标
    .setMessage(message)
    ...
```

#### 4. 自定义布局（高级）
如果需要更复杂的对话框布局，可以创建自定义布局：
```xml
<!-- res/layout/dialog_update.xml -->
<LinearLayout ...>
    <ImageView android:src="@drawable/icon" />
    <TextView android:text="Доступна новая версия" />
    <TextView android:id="@+id/update_content" />
    <Button android:text="Обновить" />
    <Button android:text="Позже" />
</LinearLayout>
```

---

## 📋 完整翻译清单

### 已翻译
- [x] 对话框标题
- [x] 确认按钮
- [x] 取消按钮
- [x] 版本信息标签
- [x] 更新内容标签
- [x] 默认更新提示文字

### 其他可能需要翻译的地方
- [ ] 日志信息（如果需要）
- [ ] Toast 提示（如果有）
- [ ] 错误提示（如果需要显示给用户）

---

## 🔧 快速修改指南

如果需要修改文字，在 `UpdateChecker.kt` 中查找以下内容：

### 标题
```kotlin
.setTitle("🎉 Доступна новая версия")  // 第 147 行
```

### 按钮
```kotlin
.setPositiveButton("Обновить") { ... }   // 第 149 行
.setNegativeButton("Позже") { ... }      // 第 153 行
```

### 消息内容
```kotlin
sb.append("Версия: ...")           // 第 173 行
sb.append("Что нового:\n")         // 第 176 行
sb.append("Доступна новая версия...") // 第 179 行
```

---

## 🌐 其他语言支持

如果将来需要支持多语言，建议使用 Android 的资源系统：

### 创建字符串资源
```xml
<!-- res/values/strings.xml (默认：英语) -->
<string name="update_title">New Version Available</string>
<string name="update_button_confirm">Update</string>
<string name="update_button_cancel">Later</string>

<!-- res/values-ru/strings.xml (俄语) -->
<string name="update_title">Доступна новая версия</string>
<string name="update_button_confirm">Обновить</string>
<string name="update_button_cancel">Позже</string>

<!-- res/values-zh/strings.xml (中文) -->
<string name="update_title">发现新版本</string>
<string name="update_button_confirm">立即更新</string>
<string name="update_button_cancel">稍后再说</string>
```

### 在代码中使用
```kotlin
.setTitle(context.getString(R.string.update_title))
.setPositiveButton(context.getString(R.string.update_button_confirm)) { ... }
.setNegativeButton(context.getString(R.string.update_button_cancel)) { ... }
```

---

## ✅ 总结

### 修改内容
1. ✅ 对话框标题：**"Доступна новая версия"**
2. ✅ 确认按钮：**"Обновить"**
3. ✅ 取消按钮：**"Позже"**
4. ✅ 版本标签：**"Версия:"**
5. ✅ 更新内容标签：**"Что нового:"**
6. ✅ 默认提示：**"Доступна новая версия..."**

### 修改文件
- `UpdateChecker.kt`（第 147-183 行）

### 效果
- 所有面向用户的文字已改为俄语
- 符合 RuStore 俄语市场的需求
- 提升了应用的本地化体验

🎉 **俄语化完成！**


