package com.puzzle.bookkeeping

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Build
import android.util.Log
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import java.util.Calendar

/**
 * 通知辅助类
 * 封装了 Android 本地通知功能，包括定时通知
 */
class NotificationHelper(private val context: Context) {

    companion object {
        // 通知渠道 ID
        const val CHANNEL_ID_DEFAULT = "default_channel"
        const val CHANNEL_ID_IMPORTANT = "important_channel"
        const val CHANNEL_ID_REMINDER = "reminder_channel"
        
        // 通知 ID
        const val NOTIFICATION_ID_DEFAULT = 1001
        const val NOTIFICATION_ID_REMINDER = 1002
        
        // Intent Extra Keys
        const val EXTRA_NOTIFICATION_ID = "notification_id"
        const val EXTRA_TITLE = "notification_title"
        const val EXTRA_CONTENT = "notification_content"
        const val EXTRA_CHANNEL_ID = "notification_channel_id"
    }

    private val notificationManager: NotificationManager =
        context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    private val alarmManager: AlarmManager =
        context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

    init {
        createNotificationChannels()
    }

    /**
     * 创建通知渠道（Android 8.0+）
     */
    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            // 默认通知渠道
            val defaultChannel = NotificationChannel(
                CHANNEL_ID_DEFAULT,
                "默认通知",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "应用的默认通知"
                enableLights(true)
                lightColor = Color.BLUE
                enableVibration(true)
                vibrationPattern = longArrayOf(0, 200, 100, 200)
            }

            // 重要通知渠道
            val importantChannel = NotificationChannel(
                CHANNEL_ID_IMPORTANT,
                "重要通知",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "重要的通知消息"
                enableLights(true)
                lightColor = Color.RED
                enableVibration(true)
                vibrationPattern = longArrayOf(0, 300, 200, 300)
            }

            // 提醒通知渠道
            val reminderChannel = NotificationChannel(
                CHANNEL_ID_REMINDER,
                "提醒通知",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "定时提醒通知"
                enableLights(true)
                lightColor = Color.GREEN
                enableVibration(true)
            }

            // 注册所有渠道
            notificationManager.createNotificationChannel(defaultChannel)
            notificationManager.createNotificationChannel(importantChannel)
            notificationManager.createNotificationChannel(reminderChannel)
        }
    }

    /**
     * 检查通知权限（Android 13+）
     */
    fun hasNotificationPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            ActivityCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        } else {
            // Android 13 以下自动授予
            true
        }
    }

    /**
     * 显示简单通知
     */
    fun showNotification(
        notificationId: Int = NOTIFICATION_ID_DEFAULT,
        title: String,
        content: String,
        channelId: String = CHANNEL_ID_DEFAULT,
        priority: Int = NotificationCompat.PRIORITY_DEFAULT
    ) {
        if (!hasNotificationPermission()) {
            println("没有通知权限")
            return
        }

        val notification = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(android.R.drawable.ic_dialog_info) // 使用系统图标
            .setContentTitle(title)
            .setContentText(content)
            .setPriority(priority)
            .setAutoCancel(true) // 点击后自动取消
            .build()

        notificationManager.notify(notificationId, notification)
    }

    /**
     * 显示带有大文本的通知
     */
    fun showBigTextNotification(
        notificationId: Int = NOTIFICATION_ID_DEFAULT,
        title: String,
        content: String,
        bigText: String,
        channelId: String = CHANNEL_ID_DEFAULT
    ) {
        if (!hasNotificationPermission()) return

        val notification = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(title)
            .setContentText(content)
            .setStyle(
                NotificationCompat.BigTextStyle()
                    .bigText(bigText)
            )
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(notificationId, notification)
    }

    /**
     * 显示进度通知
     */
    fun showProgressNotification(
        notificationId: Int = NOTIFICATION_ID_DEFAULT,
        title: String,
        progress: Int,
        maxProgress: Int = 100,
        channelId: String = CHANNEL_ID_DEFAULT
    ) {
        if (!hasNotificationPermission()) return

        val notification = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(title)
            .setContentText("进度: $progress%")
            .setProgress(maxProgress, progress, false)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setOngoing(true) // 不可手动取消
            .build()

        notificationManager.notify(notificationId, notification)
    }

    /**
     * 取消指定通知
     */
    fun cancelNotification(notificationId: Int) {
        notificationManager.cancel(notificationId)
    }

    /**
     * 取消所有通知
     */
    fun cancelAllNotifications() {
        notificationManager.cancelAll()
    }

    /**
     * 设置定时通知（一次性）
     * @param notificationId 通知 ID
     * @param title 通知标题
     * @param content 通知内容
     * @param triggerTimeMillis 触发时间（毫秒时间戳）
     * @param channelId 通知渠道 ID
     */
    fun scheduleNotification(
        notificationId: Int,
        title: String,
        content: String,
        triggerTimeMillis: Long,
        channelId: String = CHANNEL_ID_REMINDER
    ) {
        val intent = Intent(context, NotificationReceiver::class.java).apply {
            putExtra(EXTRA_NOTIFICATION_ID, notificationId)
            putExtra(EXTRA_TITLE, title)
            putExtra(EXTRA_CONTENT, content)
            putExtra(EXTRA_CHANNEL_ID, channelId)
        }

        val pendingIntent = PendingIntent.getBroadcast(
            context,
            notificationId,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        // 设置精确定时器
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            alarmManager.setExactAndAllowWhileIdle(
                AlarmManager.RTC_WAKEUP,
                triggerTimeMillis,
                pendingIntent
            )
        } else {
            alarmManager.setExact(
                AlarmManager.RTC_WAKEUP,
                triggerTimeMillis,
                pendingIntent
            )
        }
    }

    /**
     * 设置延迟通知
     * @param notificationId 通知 ID
     * @param title 通知标题
     * @param content 通知内容
     * @param delayMillis 延迟时间（毫秒）
     * @param channelId 通知渠道 ID
     */
    fun scheduleNotificationAfterDelay(
        notificationId: Int,
        title: String,
        content: String,
        delayMillis: Long,
        channelId: String = CHANNEL_ID_REMINDER
    ) {
        val triggerTime = System.currentTimeMillis() + delayMillis
        scheduleNotification(notificationId, title, content, triggerTime, channelId)
    }

    /**
     * 设置每日重复通知（优化版）
     * @param notificationId 通知 ID
     * @param title 通知标题
     * @param content 通知内容
     * @param hour 小时 (0-23)
     * @param minute 分钟 (0-59)
     * @param channelId 通知渠道 ID
     */
    fun scheduleDailyNotification(
        notificationId: Int,
        title: String,
        content: String,
        hour: Int,
        minute: Int,
        channelId: String = CHANNEL_ID_REMINDER
    ) {
        // 先取消之前的通知（避免重复）
        cancelScheduledNotification(notificationId)
        
        val currentTime = System.currentTimeMillis()
        val calendar = Calendar.getInstance().apply {
            timeInMillis = currentTime
            set(Calendar.HOUR_OF_DAY, hour)
            set(Calendar.MINUTE, minute)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)

            // 如果设置的时间已过，则从明天开始（使用 < 而不是 <=）
            if (timeInMillis < currentTime) {
                add(Calendar.DAY_OF_YEAR, 1)
                Log.i("cc_logNotification", "⏰ 设置时间已过，安排到明天 ${get(Calendar.YEAR)}-${get(Calendar.MONTH)+1}-${get(Calendar.DAY_OF_MONTH)} $hour:$minute")
            } else {
                Log.i("cc_logNotification", "⏰ 设置时间未过，安排到今天 ${get(Calendar.YEAR)}-${get(Calendar.MONTH)+1}-${get(Calendar.DAY_OF_MONTH)} $hour:$minute")
            }
        }

        val intent = Intent(context, NotificationReceiver::class.java).apply {
            putExtra(EXTRA_NOTIFICATION_ID, notificationId)
            putExtra(EXTRA_TITLE, title)
            putExtra(EXTRA_CONTENT, content)
            putExtra(EXTRA_CHANNEL_ID, channelId)
            // 添加时间信息用于重新设置
            putExtra("hour", hour)
            putExtra("minute", minute)
        }

        val pendingIntent = PendingIntent.getBroadcast(
            context,
            notificationId,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        // ✅ 使用精确定时器（不再使用不可靠的 setRepeating）
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                // Android 12+ 检查精确闹钟权限
                if (canScheduleExactAlarms()) {
                    alarmManager.setExactAndAllowWhileIdle(
                        AlarmManager.RTC_WAKEUP,
                        calendar.timeInMillis,
                        pendingIntent
                    )
                    Log.i("cc_logNotification", "✅ 使用 setExactAndAllowWhileIdle 设置通知")
                } else {
                    Log.e("cc_logNotification", "❌ 没有精确闹钟权限")
                    return
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                // Android 6.0+
                alarmManager.setExactAndAllowWhileIdle(
                    AlarmManager.RTC_WAKEUP,
                    calendar.timeInMillis,
                    pendingIntent
                )
                Log.i("cc_logNotification", "✅ 使用 setExactAndAllowWhileIdle 设置通知")
            } else {
                // Android 6.0 以下
                alarmManager.setExact(
                    AlarmManager.RTC_WAKEUP,
                    calendar.timeInMillis,
                    pendingIntent
                )
                Log.i("cc_logNotification", "✅ 使用 setExact 设置通知")
            }
            
            // 保存通知配置（用于重启后恢复）
            saveNotificationConfig(notificationId, title, content, hour, minute, channelId)
            
            val triggerTime = java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss", java.util.Locale.getDefault())
                .format(calendar.time)
            Log.i("cc_logNotification", "✅ 通知已设置 - ID: $notificationId, 触发时间: $triggerTime")
            
        } catch (e: Exception) {
            Log.e("cc_logNotification", "❌ 设置通知失败: ${e.message}")
            e.printStackTrace()
        }
    }
    
    /**
     * 保存通知配置到 SharedPreferences（用于重启后恢复）
     */
    private fun saveNotificationConfig(
        notificationId: Int,
        title: String,
        content: String,
        hour: Int,
        minute: Int,
        channelId: String
    ) {
        try {
            val prefs = context.getSharedPreferences("notification_prefs", Context.MODE_PRIVATE)
            prefs.edit().apply {
                putString("notification_$notificationId", "$title|$content|$hour|$minute|$channelId")
                apply()
            }
            Log.i("cc_logNotification", "💾 通知配置已保存")
        } catch (e: Exception) {
            Log.e("cc_logNotification", "❌ 保存通知配置失败: ${e.message}")
        }
    }
    
    /**
     * 恢复所有保存的通知（设备重启后调用）
     */
    fun restoreAllNotifications() {
        try {
            val prefs = context.getSharedPreferences("notification_prefs", Context.MODE_PRIVATE)
            val allEntries = prefs.all
            
            for ((key, value) in allEntries) {
                if (key.startsWith("notification_") && value is String) {
                    val notificationId = key.removePrefix("notification_").toIntOrNull() ?: continue
                    val parts = value.split("|")
                    if (parts.size == 5) {
                        val title = parts[0]
                        val content = parts[1]
                        val hour = parts[2].toIntOrNull() ?: continue
                        val minute = parts[3].toIntOrNull() ?: continue
                        val channelId = parts[4]
                        
                        scheduleDailyNotification(notificationId, title, content, hour, minute, channelId)
                        Log.i("cc_logNotification", "🔄 已恢复通知 ID: $notificationId")
                    }
                }
            }
        } catch (e: Exception) {
            Log.e("cc_logNotification", "❌ 恢复通知失败: ${e.message}")
        }
    }

    /**
     * 取消定时通知
     */
    fun cancelScheduledNotification(notificationId: Int) {
        val intent = Intent(context, NotificationReceiver::class.java)
        val pendingIntent = PendingIntent.getBroadcast(
            context,
            notificationId,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        alarmManager.cancel(pendingIntent)
        pendingIntent.cancel()
    }

    /**
     * 检查是否有精确闹钟权限（Android 12+）
     */
    fun canScheduleExactAlarms(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            alarmManager.canScheduleExactAlarms()
        } else {
            true
        }
    }
}

