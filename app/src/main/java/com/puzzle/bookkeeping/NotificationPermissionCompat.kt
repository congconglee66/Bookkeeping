package com.puzzle.bookkeeping

import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat

/**
 * 通知权限兼容类
 * 解决 compileSdk < 33 时 Manifest.permission.POST_NOTIFICATIONS 不存在的问题
 */
object NotificationPermissionCompat {
    
    /**
     * POST_NOTIFICATIONS 权限字符串
     * 使用字符串常量，避免依赖 API 33
     */
    const val POST_NOTIFICATIONS = "android.permission.POST_NOTIFICATIONS"
    
    /**
     * 检查是否有通知权限
     */
    fun hasNotificationPermission(context: Context): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            // Android 13+，需要检查权限
            ContextCompat.checkSelfPermission(
                context,
                POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        } else {
            // Android 13 以下自动授予
            true
        }
    }
    
    /**
     * 请求通知权限
     * @param activity Activity 实例
     * @param requestCode 请求码
     */
    fun requestNotificationPermission(
        activity: android.app.Activity,
        requestCode: Int
    ) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            ActivityCompat.requestPermissions(
                activity,
                arrayOf(POST_NOTIFICATIONS),
                requestCode
            )
        }
    }
}

