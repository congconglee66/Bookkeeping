package com.puzzle.bookkeeping

import android.content.Context
import android.os.Build
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager

/**
 * 震动辅助类
 * 封装了 Android 设备的震动功能
 */
class VibratorHelper(private val context: Context) {

    private val vibrator: Vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
        // Android 12 及以上版本
        val vibratorManager = context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
        vibratorManager.defaultVibrator
    } else {
        // 旧版本
        @Suppress("DEPRECATION")
        context.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
    }

    /**
     * 检查设备是否支持震动
     */
    fun hasVibrator(): Boolean {
        return vibrator.hasVibrator()
    }

    /**
     * 简单震动
     * @param milliseconds 震动时长（毫秒）
     */
    fun vibrate(milliseconds: Long) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            // Android 8.0 及以上
            vibrator.vibrate(
                VibrationEffect.createOneShot(
                    milliseconds,
                    VibrationEffect.DEFAULT_AMPLITUDE
                )
            )
        } else {
            // 旧版本
            @Suppress("DEPRECATION")
            vibrator.vibrate(milliseconds)
        }
    }

    /**
     * 自定义强度震动
     * @param milliseconds 震动时长（毫秒）
     * @param amplitude 震动强度 (1-255)，255 为最强
     */
    fun vibrateWithAmplitude(milliseconds: Long, amplitude: Int) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val validAmplitude = amplitude.coerceIn(1, 255)
            vibrator.vibrate(
                VibrationEffect.createOneShot(milliseconds, validAmplitude)
            )
        } else {
            // 旧版本不支持自定义强度，使用默认震动
            @Suppress("DEPRECATION")
            vibrator.vibrate(milliseconds)
        }
    }

    /**
     * 震动模式（间隔震动）
     * @param pattern 震动模式数组，例如 [0, 100, 200, 300]
     *                表示：等待0ms -> 震动100ms -> 暂停200ms -> 震动300ms
     * @param repeat 重复次数，-1 表示不重复，0 表示从头重复，其他值表示从指定索引重复
     */
    fun vibratePattern(pattern: LongArray, repeat: Int = -1) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.vibrate(
                VibrationEffect.createWaveform(pattern, repeat)
            )
        } else {
            @Suppress("DEPRECATION")
            vibrator.vibrate(pattern, repeat)
        }
    }

    /**
     * 自定义振幅的震动模式
     * @param timings 时间数组（毫秒）
     * @param amplitudes 对应的振幅数组 (0-255)，0 表示暂停
     * @param repeat 重复索引，-1 表示不重复
     */
    fun vibratePatternWithAmplitudes(
        timings: LongArray,
        amplitudes: IntArray,
        repeat: Int = -1
    ) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            if (timings.size != amplitudes.size) {
                throw IllegalArgumentException("时间和振幅数组长度必须相同")
            }
            vibrator.vibrate(
                VibrationEffect.createWaveform(timings, amplitudes, repeat)
            )
        } else {
            // 旧版本不支持自定义振幅，使用普通模式
            @Suppress("DEPRECATION")
            vibrator.vibrate(timings, repeat)
        }
    }

    /**
     * 预定义震动效果（Android 10+）
     */
    fun vibrateEffect(effectId: Int) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            val effect = VibrationEffect.createPredefined(effectId)
            vibrator.vibrate(effect)
        } else {
            // 降级为简单震动
            vibrate(100)
        }
    }

    /**
     * 点击效果震动
     */
    fun vibrateClick() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            vibrateEffect(VibrationEffect.EFFECT_CLICK)
        } else {
            vibrate(50)
        }
    }

    /**
     * 双击效果震动
     */
    fun vibrateDoubleClick() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            vibrateEffect(VibrationEffect.EFFECT_DOUBLE_CLICK)
        } else {
            vibratePattern(longArrayOf(0, 50, 50, 50), -1)
        }
    }

    /**
     * 重击效果震动
     */
    fun vibrateHeavyClick() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            vibrateEffect(VibrationEffect.EFFECT_HEAVY_CLICK)
        } else {
            vibrate(100)
        }
    }

    /**
     * 滴答效果震动（轻微）
     */
    fun vibrateTick() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            vibrateEffect(VibrationEffect.EFFECT_TICK)
        } else {
            vibrate(10)
        }
    }

    /**
     * 停止震动
     */
    fun cancel() {
        vibrator.cancel()
    }

    /**
     * 检查是否支持振幅控制
     */
    fun hasAmplitudeControl(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.hasAmplitudeControl()
        } else {
            false
        }
    }
}

