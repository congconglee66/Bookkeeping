package com.puzzle.bookkeeping

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

/**
 * 设备重启广播接收器
 * 用于在设备重启后恢复所有已设置的通知
 */
class BootReceiver : BroadcastReceiver() {
    
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            Log.i("cc_logNotification", "🔄 设备重启完成，开始恢复通知...")
            
            try {
                val notificationHelper = NotificationHelper(context)
                notificationHelper.restoreAllNotifications()
                Log.i("cc_logNotification", "✅ 通知恢复完成")
            } catch (e: Exception) {
                Log.e("cc_logNotification", "❌ 恢复通知失败: ${e.message}")
                e.printStackTrace()
            }
        }
    }
}



