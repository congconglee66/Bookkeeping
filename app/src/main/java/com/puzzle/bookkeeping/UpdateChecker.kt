package com.puzzle.bookkeeping

import android.app.Activity
import android.app.AlertDialog
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.util.Log
import com.google.gson.Gson
import com.google.gson.annotations.SerializedName
import okhttp3.Call
import okhttp3.Callback
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import java.io.IOException
import java.util.concurrent.TimeUnit

/**
 * 版本更新检查器
 * 检查 RuStore 上的最新版本并提示用户更新
 */
class UpdateChecker(private val context: Context) {

    companion object {
        private const val API_URL = "https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping"
        private const val RUSTORE_APP_URL = "https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"
        private const val TAG = "UpdateChecker"
    }

    private val client = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(10, TimeUnit.SECONDS)
        .build()

    private val gson = Gson()
    private val mainHandler = Handler(Looper.getMainLooper())

    /**
     * 检查更新
     * @param currentVersionCode 当前应用的版本号
     * @param onResult 回调函数，返回是否有更新
     */
    fun checkForUpdate(currentVersionCode: Int, onResult: ((hasUpdate: Boolean) -> Unit)? = null) {
        Log.i(TAG, "🔍 开始检查更新 - 当前版本: $currentVersionCode")

        val request = Request.Builder()
            .url(API_URL)
            .get()
            .build()

        client.newCall(request).enqueue(object : Callback {
            override fun onFailure(call: Call, e: IOException) {
                Log.e(TAG, "❌ 检查更新失败: ${e.message}")
                e.printStackTrace()
                mainHandler.post {
                    onResult?.invoke(false)
                }
            }

            override fun onResponse(call: Call, response: Response) {
                try {
                    if (!response.isSuccessful) {
                        Log.e(TAG, "❌ API 请求失败: HTTP ${response.code}")
                        mainHandler.post {
                            onResult?.invoke(false)
                        }
                        return
                    }

                    val responseBody = response.body?.string()
                    if (responseBody.isNullOrEmpty()) {
                        Log.e(TAG, "❌ 响应数据为空")
                        mainHandler.post {
                            onResult?.invoke(false)
                        }
                        return
                    }

                    Log.d(TAG, "✅ 收到响应数据")

                    // 解析 JSON
                    val apiResponse = gson.fromJson(responseBody, ApiResponse::class.java)

                    if (apiResponse.code != "OK" || apiResponse.body == null) {
                        Log.e(TAG, "❌ API 返回错误: ${apiResponse.message}")
                        mainHandler.post {
                            onResult?.invoke(false)
                        }
                        return
                    }

                    val appInfo = apiResponse.body
                    val latestVersionCode = appInfo.versionCode
                    val latestVersionName = appInfo.versionName
                    val whatsNew = appInfo.whatsNew

                    Log.i(TAG, "📦 最新版本: v$latestVersionName (code: $latestVersionCode)")
                    Log.i(TAG, "📦 当前版本: code $currentVersionCode")

                    // 比较版本号（如果远程版本大于当前版本，说明有新版本）
                    if (latestVersionCode > currentVersionCode) {
                        Log.i(TAG, "🎉 发现新版本！")
                        mainHandler.post {
                            showUpdateDialog(appInfo)
                            onResult?.invoke(true)
                        }
                    } else {
                        Log.i(TAG, "✅ 已是最新版本")
                        mainHandler.post {
                            onResult?.invoke(false)
                        }
                    }

                } catch (e: Exception) {
                    Log.e(TAG, "❌ 解析响应数据失败: ${e.message}")
                    e.printStackTrace()
                    mainHandler.post {
                        onResult?.invoke(false)
                    }
                }
            }
        })
    }

    /**
     * 显示更新对话框
     */
    private fun showUpdateDialog(appInfo: AppInfo) {
        if (context !is Activity) {
            Log.e(TAG, "❌ Context 不是 Activity，无法显示对话框")
            return
        }

        if (context.isFinishing || context.isDestroyed) {
            Log.w(TAG, "⚠️ Activity 已结束，跳过显示对话框")
            return
        }

        mainHandler.post {
            try {
                val message = buildUpdateMessage(appInfo)

                AlertDialog.Builder(context)
                    .setTitle("🎉 Доступна новая версия")
                    .setMessage(message)
                    .setPositiveButton("Обновить") { dialog, _ ->
                        openRuStoreAppPage()
                        dialog.dismiss()
                    }
                    .setNegativeButton("Позже") { dialog, _ ->
                        Log.i(TAG, "用户选择稍后更新")
                        dialog.dismiss()
                    }
                    .setCancelable(true)
                    .show()

                Log.i(TAG, "✅ 更新对话框已显示")
            } catch (e: Exception) {
                Log.e(TAG, "❌ 显示对话框失败: ${e.message}")
                e.printStackTrace()
            }
        }
    }

    /**
     * 构建更新消息
     */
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

    /**
     * 打开 RuStore 应用页面
     */
    private fun openRuStoreAppPage() {
        try {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(RUSTORE_APP_URL))
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(intent)
            Log.i(TAG, "🔗 已打开 RuStore 应用页面")
        } catch (e: Exception) {
            Log.e(TAG, "❌ 打开 RuStore 失败: ${e.message}")
            e.printStackTrace()
        }
    }

    /**
     * API 响应数据类
     */
    data class ApiResponse(
        @SerializedName("code")
        val code: String,

        @SerializedName("message")
        val message: String?,

        @SerializedName("body")
        val body: AppInfo?
    )

    /**
     * 应用信息数据类
     */
    data class AppInfo(
        @SerializedName("appId")
        val appId: Long,

        @SerializedName("packageName")
        val packageName: String,

        @SerializedName("appName")
        val appName: String,

        @SerializedName("versionCode")
        val versionCode: Int,

        @SerializedName("versionName")
        val versionName: String,

        @SerializedName("whatsNew")
        val whatsNew: String?,

        @SerializedName("fileSize")
        val fileSize: Long?,

        @SerializedName("downloads")
        val downloads: Int?,

        @SerializedName("fullDescription")
        val fullDescription: String?
    )
}

