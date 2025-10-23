package com.puzzle.bookkeeping

import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.PowerManager
import androidx.core.app.NotificationCompat
/**
 * 通知广播接收器
 * 用于接收定时通知的触发事件
 * 优化版：确保后台和应用关闭时也能显示通知
 */
class NotificationReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        // 唤醒设备（确保屏幕关闭时也能触发）
        wakeUpDevice(context)

        // 从 Intent 中获取通知数据
        val notificationId = intent.getIntExtra(
            NotificationHelper.EXTRA_NOTIFICATION_ID,
            NotificationHelper.NOTIFICATION_ID_DEFAULT
        )
        val title = intent.getStringExtra(NotificationHelper.EXTRA_TITLE) ?: "通知"
        val content = intent.getStringExtra(NotificationHelper.EXTRA_CONTENT) ?: "您有一条新消息"
        val channelId = intent.getStringExtra(NotificationHelper.EXTRA_CHANNEL_ID)
            ?: NotificationHelper.CHANNEL_ID_DEFAULT
        
        // 获取时间信息（用于重新设置下一天的通知）
        val hour = intent.getIntExtra("hour", -1)
        val minute = intent.getIntExtra("minute", -1)

        // 打印日志，方便调试
        val currentTime = java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss", java.util.Locale.getDefault())
            .format(java.util.Date())
        println("🔔 NotificationReceiver 收到广播: $title")
        println("⏰ 触发时间: $currentTime")
        println("📝 通知内容: $content")

        // 显示通知
        showNotification(context, notificationId, title, content, channelId)
        
        // ✅ 重新设置下一天的通知（实现每日重复）
        if (hour != -1 && minute != -1) {
            rescheduleNextDayNotification(context, notificationId, title, content, hour, minute, channelId)
        }
    }
    
    /**
     * 重新设置下一天的通知
     */
    private fun rescheduleNextDayNotification(
        context: Context,
        notificationId: Int,
        title: String,
        content: String,
        hour: Int,
        minute: Int,
        channelId: String
    ) {
        try {
            val notificationHelper = NotificationHelper(context)
            notificationHelper.scheduleDailyNotification(
                notificationId = notificationId,
                title = title,
                content = content,
                hour = hour,
                minute = minute,
                channelId = channelId
            )
            println("✅ 已重新设置下一天的通知: $hour:$minute")
        } catch (e: Exception) {
            println("❌ 重新设置通知失败: ${e.message}")
            e.printStackTrace()
        }
    }

    /**
     * 唤醒设备
     */
    private fun wakeUpDevice(context: Context) {
        try {
            val powerManager = context.getSystemService(Context.POWER_SERVICE) as PowerManager
            val wakeLock = powerManager.newWakeLock(
                PowerManager.PARTIAL_WAKE_LOCK or
                        PowerManager.ACQUIRE_CAUSES_WAKEUP or
                        PowerManager.ON_AFTER_RELEASE,
                "NotificationReceiver:WakeLock"
            )
            wakeLock.acquire(3000) // 保持唤醒 3 秒

            // 自动释放
            wakeLock.release()
        } catch (e: Exception) {
            println("⚠️ 唤醒设备失败: ${e.message}")
        }
    }

    /**
     * 显示通知（增强版）
     * 确保后台和应用关闭时也能显示
     */
    private fun showNotification(
        context: Context,
        notificationId: Int,
        title: String,
        content: String,
        channelId: String
    ) {
        val notificationManager =
            context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        // 创建点击通知时的 Intent（可选：打开应用）
        val clickIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
        val pendingIntent = PendingIntent.getActivity(
            context,
            notificationId,
            clickIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        // 构建通知
        val notification = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(R.drawable.icon)
            .setContentTitle(title)
            .setContentText(content)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_REMINDER)  // 设置类别
            .setAutoCancel(true)
            .setContentIntent(pendingIntent)  // 点击后打开应用
            .setDefaults(NotificationCompat.DEFAULT_ALL)  // 声音、震动、LED
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)  // 锁屏显示
            .setWhen(System.currentTimeMillis())  // 设置时间
            .setShowWhen(true)  // 显示时间
            .setOnlyAlertOnce(false)  // 每次都提醒
            .build()

        try {
            notificationManager.notify(notificationId, notification)
            println("✅ 通知已显示: $title (ID: $notificationId)")
        } catch (e: Exception) {
            println("❌ 显示通知失败: ${e.message}")
        }
    }
}

