package com.example.vibration

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity

/**
 * 后台通知辅助工具
 * 帮助用户完成所有必要的设置以确保后台通知正常工作
 */
class BackgroundNotificationHelper(private val activity: AppCompatActivity) {

    /**
     * 检查并引导用户完成所有必要设置
     */
    fun checkAndRequestAllPermissions() {
        // 1. 检查电池优化
        if (!isIgnoringBatteryOptimizations()) {
            showBatteryOptimizationDialog()
        } else {
            // 2. 显示厂商设置指南
            showVendorSettingGuide()
        }
    }

    /**
     * 检查是否豁免电池优化
     */
    fun isIgnoringBatteryOptimizations(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            val powerManager = activity.getSystemService(Context.POWER_SERVICE) as PowerManager
            powerManager.isIgnoringBatteryOptimizations(activity.packageName)
        } else {
            true
        }
    }

    /**
     * 显示电池优化对话框
     */
    private fun showBatteryOptimizationDialog() {
        AlertDialog.Builder(activity)
            .setTitle("需要电池优化豁免")
            .setMessage("""
                为了确保定时通知能在后台正常工作，需要允许应用不被系统优化。
                
                这不会显著增加电池消耗，只是确保定时任务能准时执行。
            """.trimIndent())
            .setPositiveButton("去设置") { _, _ ->
                requestBatteryOptimizationExemption()
            }
            .setNegativeButton("稍后再说") { _, _ ->
                showVendorSettingGuide()
            }
            .setCancelable(false)
            .show()
    }

    /**
     * 请求电池优化豁免
     */
    fun requestBatteryOptimizationExemption() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)
                intent.data = Uri.parse("package:${activity.packageName}")
                activity.startActivity(intent)
            } catch (e: Exception) {
                // 如果直接请求失败，打开电池优化列表
                try {
                    val intent = Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)
                    activity.startActivity(intent)
                } catch (e2: Exception) {
                    println("无法打开电池优化设置: ${e2.message}")
                }
            }
        }
    }

    /**
     * 显示厂商设置指南
     */
    fun showVendorSettingGuide() {
        val manufacturer = Build.MANUFACTURER.toLowerCase()
        
        val (title, message, canAutoOpen) = when {
            manufacturer.contains("xiaomi") -> Triple(
                "小米设备额外设置",
                """
                为了后台通知正常工作，还需要：
                
                1️⃣ 开启自启动权限
                   • 设置 → 应用设置 → 应用管理 → [本应用]
                   • 开启"自启动"
                
                2️⃣ 取消省电限制
                   • 设置 → 省电与电池 → 应用智能省电
                   • 选择"无限制"
                
                3️⃣ 锁定后台
                   • 在最近任务中下拉锁定本应用
                """.trimIndent(),
                true
            )
            manufacturer.contains("huawei") || manufacturer.contains("honor") -> Triple(
                "华为/荣耀设备额外设置",
                """
                为了后台通知正常工作，还需要：
                
                1️⃣ 加入受保护应用
                   • 设置 → 应用 → 应用启动管理
                   • 找到本应用，选择"手动管理"
                   • 全部打开（自动启动、后台活动、屏幕关闭后继续运行）
                
                2️⃣ 关闭省电模式限制
                   • 设置 → 电池 → 应用耗电管理
                   • 找到本应用，取消限制
                """.trimIndent(),
                true
            )
            manufacturer.contains("oppo") -> Triple(
                "OPPO 设备额外设置",
                """
                为了后台通知正常工作，还需要：
                
                1️⃣ 允许后台运行
                   • 设置 → 应用管理 → [本应用]
                   • 权限 → 后台运行 → 允许
                
                2️⃣ 关闭后台冻结
                   • 设置 → 电池 → 应用耗电管理
                   • 找到本应用，关闭后台冻结
                """.trimIndent(),
                true
            )
            manufacturer.contains("vivo") -> Triple(
                "vivo 设备额外设置",
                """
                为了后台通知正常工作，还需要：
                
                1️⃣ 允许后台运行
                   • 设置 → 更多设置 → 应用管理 → [本应用]
                   • 电池 → 后台高耗电 → 允许
                
                2️⃣ 允许自启动
                   • 设置 → 更多设置 → 应用管理 → [本应用]
                   • 权限 → 自启动 → 允许
                """.trimIndent(),
                true
            )
            manufacturer.contains("samsung") -> Triple(
                "三星设备额外设置",
                """
                为了后台通知正常工作，还需要：
                
                1️⃣ 关闭省电模式限制
                   • 设置 → 应用 → [本应用]
                   • 电池 → 后台使用限制 → 不受限制
                
                2️⃣ 允许休眠应用
                   • 设置 → 电池和设备维护 → 电池
                   • 后台使用限制 → 从未休眠的应用 → 添加本应用
                """.trimIndent(),
                false
            )
            else -> Triple(
                "后台运行提示",
                """
                为了确保定时通知正常工作，请确保：
                
                1️⃣ 应用不被系统自动清理
                2️⃣ 没有被省电模式限制
                3️⃣ 在最近任务中锁定应用
                
                具体设置方法因设备而异，请在系统设置中查找相关选项。
                """.trimIndent(),
                false
            )
        }
        
        val dialog = AlertDialog.Builder(activity)
            .setTitle(title)
            .setMessage(message)
            .setPositiveButton(if (canAutoOpen) "去设置" else "知道了") { _, _ ->
                if (canAutoOpen) {
                    openVendorSettings(manufacturer)
                }
            }
            .setNegativeButton("稍后再说", null)
        
        if (!canAutoOpen) {
            dialog.setNeutralButton("打开应用设置") { _, _ ->
                openAppSettings()
            }
        }
        
        dialog.show()
    }

    /**
     * 打开厂商特定设置
     */
    private fun openVendorSettings(manufacturer: String) {
        when {
            manufacturer.contains("xiaomi") -> openMiuiSettings()
            manufacturer.contains("huawei") || manufacturer.contains("honor") -> openHuaweiSettings()
            manufacturer.contains("oppo") -> openOppoSettings()
            manufacturer.contains("vivo") -> openVivoSettings()
            else -> openAppSettings()
        }
    }

    /**
     * 打开小米自启动设置
     */
    private fun openMiuiSettings() {
        try {
            val intent = Intent()
            intent.setClassName(
                "com.miui.securitycenter",
                "com.miui.permcenter.autostart.AutoStartManagementActivity"
            )
            activity.startActivity(intent)
        } catch (e: Exception) {
            println("无法打开小米设置: ${e.message}")
            openAppSettings()
        }
    }

    /**
     * 打开华为启动管理
     */
    private fun openHuaweiSettings() {
        try {
            val intent = Intent()
            intent.setClassName(
                "com.huawei.systemmanager",
                "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"
            )
            activity.startActivity(intent)
        } catch (e: Exception) {
            println("无法打开华为设置: ${e.message}")
            openAppSettings()
        }
    }

    /**
     * 打开 OPPO 后台管理
     */
    private fun openOppoSettings() {
        try {
            val intent = Intent()
            intent.setClassName(
                "com.coloros.safecenter",
                "com.coloros.safecenter.permission.startup.StartupAppListActivity"
            )
            activity.startActivity(intent)
        } catch (e: Exception) {
            println("无法打开 OPPO 设置: ${e.message}")
            openAppSettings()
        }
    }

    /**
     * 打开 vivo 后台管理
     */
    private fun openVivoSettings() {
        try {
            val intent = Intent()
            intent.setClassName(
                "com.iqoo.secure",
                "com.iqoo.secure.ui.phoneoptimize.BgStartUpManager"
            )
            activity.startActivity(intent)
        } catch (e: Exception) {
            try {
                val intent = Intent()
                intent.setClassName(
                    "com.vivo.permissionmanager",
                    "com.vivo.permissionmanager.activity.BgStartUpManagerActivity"
                )
                activity.startActivity(intent)
            } catch (e2: Exception) {
                println("无法打开 vivo 设置: ${e2.message}")
                openAppSettings()
            }
        }
    }

    /**
     * 打开应用详情设置
     */
    private fun openAppSettings() {
        try {
            val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
            intent.data = Uri.parse("package:${activity.packageName}")
            activity.startActivity(intent)
        } catch (e: Exception) {
            println("无法打开应用设置: ${e.message}")
        }
    }

    /**
     * 显示完整的设置指南对话框
     */
    fun showCompleteGuide() {
        val manufacturer = Build.MANUFACTURER
        val model = Build.MODEL
        val version = Build.VERSION.RELEASE
        
        val guide = """
            设备信息：
            • 品牌：$manufacturer
            • 型号：$model
            • Android 版本：$version
            
            ===== 完整设置指南 =====
            
            ✅ 第 1 步：通知权限
            已在应用启动时请求
            
            ✅ 第 2 步：精确闹钟权限（Android 12+）
            已在应用启动时请求
            
            ⚠️ 第 3 步：电池优化豁免
            状态：${if (isIgnoringBatteryOptimizations()) "✅ 已豁免" else "❌ 需要设置"}
            
            ⚠️ 第 4 步：厂商限制
            请按照对应厂商的指南进行设置
            
            ⚠️ 第 5 步：勿扰模式
            确保未开启勿扰模式，或将本应用设为优先通知
            
            ===== 测试方法 =====
            
            1. 设置一个 10 秒后的测试通知
            2. 立即将应用切到后台
            3. 等待 10 秒
            4. 如果收到通知，说明设置成功
            
            如果还是不显示，请检查：
            • Logcat 是否有日志输出
            • 通知渠道是否被禁用
            • 是否处于勿扰模式
        """.trimIndent()
        
        AlertDialog.Builder(activity)
            .setTitle("后台通知完整设置指南")
            .setMessage(guide)
            .setPositiveButton("电池优化设置") { _, _ ->
                requestBatteryOptimizationExemption()
            }
            .setNeutralButton("厂商设置") { _, _ ->
                showVendorSettingGuide()
            }
            .setNegativeButton("关闭", null)
            .show()
    }
}

/**
 * 在 Activity 中使用的扩展函数
 */
fun AppCompatActivity.setupBackgroundNotification() {
    val helper = BackgroundNotificationHelper(this)
    helper.checkAndRequestAllPermissions()
}

fun AppCompatActivity.showBackgroundNotificationGuide() {
    val helper = BackgroundNotificationHelper(this)
    helper.showCompleteGuide()
}

