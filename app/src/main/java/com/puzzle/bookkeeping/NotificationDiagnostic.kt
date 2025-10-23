package com.puzzle.bookkeeping

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.PowerManager
import android.provider.Settings
import android.app.NotificationManager
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.NotificationManagerCompat

/**
 * 定时通知诊断工具
 * 帮助排查定时通知不显示的问题
 */
class NotificationDiagnostic : AppCompatActivity() {

    private lateinit var notificationHelper: NotificationHelper
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        notificationHelper = NotificationHelper(this)
        
        // 运行诊断并显示结果
        runDiagnosticsAndShowResults()
    }
    
    private fun runDiagnosticsAndShowResults() {
        val report = StringBuilder()
        report.appendLine("========== 定时通知诊断报告 ==========\n")
        
        val results = mutableListOf<DiagnosticResult>()
        
        // 1. 检查通知权限
        val hasNotificationPermission = notificationHelper.hasNotificationPermission()
        results.add(DiagnosticResult(
            "通知权限",
            hasNotificationPermission,
            "Android 13+ 必需",
            "请在权限设置中允许通知"
        ))
        report.appendLine("1. 通知权限: ${if (hasNotificationPermission) "✅ 已授予" else "❌ 未授予"}")
        
        // 2. 检查精确闹钟权限
        val canScheduleExactAlarms = notificationHelper.canScheduleExactAlarms()
        results.add(DiagnosticResult(
            "精确闹钟权限",
            canScheduleExactAlarms,
            "Android 12+ 必需",
            "请在设置中允许精确闹钟"
        ))
        report.appendLine("2. 精确闹钟权限: ${if (canScheduleExactAlarms) "✅ 已授予" else "❌ 未授予"}")
        
        // 3. 检查通知总开关
        val notificationsEnabled = NotificationManagerCompat.from(this).areNotificationsEnabled()
        results.add(DiagnosticResult(
            "通知总开关",
            notificationsEnabled,
            "必须开启",
            "在系统设置中开启通知"
        ))
        report.appendLine("3. 通知总开关: ${if (notificationsEnabled) "✅ 已开启" else "❌ 已关闭"}")
        
        // 4. 检查电池优化
        val ignoringBatteryOptimizations = checkBatteryOptimization()
        results.add(DiagnosticResult(
            "电池优化豁免",
            ignoringBatteryOptimizations,
            "强烈建议",
            "在电池设置中取消优化"
        ))
        report.appendLine("4. 电池优化: ${if (ignoringBatteryOptimizations) "✅ 已豁免" else "⚠️ 被优化（可能影响定时）"}")
        
        // 5. 检查通知渠道
        val channelStatus = checkNotificationChannel()
        results.add(DiagnosticResult(
            "通知渠道",
            channelStatus,
            "Android 8.0+ 必需",
            "检查通知渠道设置"
        ))
        report.appendLine("5. 通知渠道: ${if (channelStatus) "✅ 正常" else "❌ 异常"}")
        
        // 6. 检查 Receiver 注册（只能通过尝试来判断）
        report.appendLine("6. 广播接收器: ⚠️ 请确保在 AndroidManifest.xml 中注册")
        
        report.appendLine("\n========== 诊断建议 ==========\n")
        
        val failedResults = results.filter { !it.passed }
        if (failedResults.isEmpty()) {
            report.appendLine("✅ 所有关键检查都通过了！")
            report.appendLine("\n如果定时通知还是不显示，请检查：")
            report.appendLine("• AndroidManifest.xml 中是否注册了 NotificationReceiver")
            report.appendLine("• 是否处于勿扰模式")
            report.appendLine("• 手机厂商是否有额外限制（小米、华为等）")
            report.appendLine("• 尝试运行测试通知（10秒后）")
        } else {
            report.appendLine("❌ 发现以下问题需要解决：\n")
            failedResults.forEach {
                report.appendLine("【${it.name}】")
                report.appendLine("  原因：${it.description}")
                report.appendLine("  解决：${it.solution}\n")
            }
        }
        
        report.appendLine("========== 报告结束 ==========")
        
        // 输出到日志
        println(report.toString())
        
        // 显示对话框
        showDiagnosticDialog(report.toString(), results)
    }
    
    private fun checkBatteryOptimization(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            val powerManager = getSystemService(Context.POWER_SERVICE) as PowerManager
            powerManager.isIgnoringBatteryOptimizations(packageName)
        } else {
            true
        }
    }
    
    private fun checkNotificationChannel(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            val channel = notificationManager.getNotificationChannel(NotificationHelper.CHANNEL_ID_REMINDER)
            channel != null && channel.importance != NotificationManager.IMPORTANCE_NONE
        } else {
            true
        }
    }
    
    private fun showDiagnosticDialog(report: String, results: List<DiagnosticResult>) {
        val failedCount = results.count { !it.passed }
        
        val message = if (failedCount == 0) {
            "所有检查都通过了！✅\n\n如果定时通知还是不显示，建议：\n\n1. 运行10秒测试通知\n2. 检查 AndroidManifest.xml\n3. 查看厂商系统限制"
        } else {
            "发现 $failedCount 个问题 ❌\n\n需要解决这些问题才能正常使用定时通知功能。"
        }
        
        AlertDialog.Builder(this)
            .setTitle("诊断结果")
            .setMessage(message)
            .setPositiveButton("修复问题") { _, _ ->
                showFixOptions(results)
            }
            .setNeutralButton("测试通知") { _, _ ->
                testNotification()
            }
            .setNegativeButton("关闭", null)
            .show()
    }
    
    private fun showFixOptions(results: List<DiagnosticResult>) {
        val failedResults = results.filter { !it.passed }
        
        if (failedResults.isEmpty()) {
            testNotification()
            return
        }
        
        val options = failedResults.map { it.name }.toTypedArray()
        
        AlertDialog.Builder(this)
            .setTitle("选择要修复的问题")
            .setItems(options) { _, which ->
                when (failedResults[which].name) {
                    "通知权限" -> {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                            NotificationPermissionCompat.requestNotificationPermission(this, 100)
                        }
                    }
                    "精确闹钟权限" -> {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                            val intent = Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM)
                            startActivity(intent)
                        }
                    }
                    "通知总开关" -> {
                        val intent = Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                        intent.putExtra(Settings.EXTRA_APP_PACKAGE, packageName)
                        startActivity(intent)
                    }
                    "电池优化豁免" -> {
                        requestIgnoreBatteryOptimizations()
                    }
                    "通知渠道" -> {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                            val intent = Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                            intent.putExtra(Settings.EXTRA_APP_PACKAGE, packageName)
                            intent.putExtra(Settings.EXTRA_CHANNEL_ID, NotificationHelper.CHANNEL_ID_REMINDER)
                            startActivity(intent)
                        }
                    }
                }
            }
            .show()
    }
    
    private fun requestIgnoreBatteryOptimizations() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)
                intent.data = Uri.parse("package:$packageName")
                startActivity(intent)
            } catch (e: Exception) {
                // 某些设备可能不支持，跳转到电池优化列表
                val intent = Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)
                startActivity(intent)
            }
        }
    }
    
    /**
     * 测试通知：10秒后显示
     */
    private fun testNotification() {
        println("🧪 开始测试：设置10秒后的通知...")
        
        notificationHelper.scheduleNotificationAfterDelay(
            notificationId = 9999,
            title = "🧪 测试通知",
            content = "如果你看到这个通知，说明定时功能正常工作！时间：${System.currentTimeMillis()}",
            delayMillis = 10000
        )
        
        AlertDialog.Builder(this)
            .setTitle("测试已启动")
            .setMessage("已设置10秒后的测试通知。\n\n请等待10秒，如果收到通知说明功能正常。\n\n建议保持应用在前台等待。")
            .setPositiveButton("确定", null)
            .show()
    }
    
    data class DiagnosticResult(
        val name: String,
        val passed: Boolean,
        val description: String,
        val solution: String
    )
}

/**
 * 可以在任何 Activity 中调用的快速诊断
 */
fun AppCompatActivity.quickDiagnostic() {
    val notificationHelper = NotificationHelper(this)
    
    println("========== 快速诊断 ==========")
    println("1. 通知权限: ${if (notificationHelper.hasNotificationPermission()) "✅" else "❌"}")
    println("2. 精确闹钟: ${if (notificationHelper.canScheduleExactAlarms()) "✅" else "❌"}")
    println("3. 通知开关: ${if (NotificationManagerCompat.from(this).areNotificationsEnabled()) "✅" else "❌"}")
    
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
        val powerManager = getSystemService(Context.POWER_SERVICE) as PowerManager
        val batteryOptimized = powerManager.isIgnoringBatteryOptimizations(packageName)
        println("4. 电池优化: ${if (batteryOptimized) "✅ 已豁免" else "⚠️ 被优化"}")
    }
    
    println("==============================")
}

