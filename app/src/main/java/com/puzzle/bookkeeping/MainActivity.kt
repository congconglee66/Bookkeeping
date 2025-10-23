package com.puzzle.bookkeeping

import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.util.Log
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import java.io.IOException
import android.provider.Settings
import android.view.View
import com.my.tracker.MyTracker
import ru.rustore.sdk.core.tasks.OnCompleteListener
import ru.rustore.sdk.review.RuStoreReviewManager
import ru.rustore.sdk.review.RuStoreReviewManagerFactory
import ru.rustore.sdk.review.model.ReviewInfo

class MainActivity : AppCompatActivity() {
    private  lateinit var mygameWeb: WebView


    private lateinit var vibratorHelper: VibratorHelper

    private lateinit var notificationHelper: NotificationHelper
    private val NOTIFICATION_PERMISSION_CODE = 200


    private var notString = ""

    private var managerReview : RuStoreReviewManager? = null

    private var reviewInfoIns : ReviewInfo? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

//        window.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN)
        setContentView(R.layout.activity_main)

        vibratorHelper = VibratorHelper(this)

        // 初始化通知辅助类
        notificationHelper = NotificationHelper(this)
        setStatusBarColor()

        initGame()

        initReview()

        initAny()
    }

    fun initAny(){
        MyTracker.initTracker("00120867101343603109", application)
        MyTracker.trackLaunchManually(this)
        
        // 检查应用更新
        checkForAppUpdate()
    }
    
    /**
     * 检查应用更新
     */
    private fun checkForAppUpdate() {
        try {
            // 获取当前应用版本号
            val currentVersionCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                packageManager.getPackageInfo(packageName, 0).longVersionCode.toInt()
            } else {
                @Suppress("DEPRECATION")
                packageManager.getPackageInfo(packageName, 0).versionCode
            }
//            val currentVersionCode = 0
            Log.i("UpdateCheck", "📱 当前应用版本: $currentVersionCode")

            // 执行版本检查
            val updateChecker = UpdateChecker(this)
            updateChecker.checkForUpdate(currentVersionCode) { hasUpdate ->
                if (hasUpdate) {
                    Log.i("UpdateCheck", "✅ 检测到新版本")
                } else {
                    Log.i("UpdateCheck", "✅ 当前已是最新版本")
                }
            }
        } catch (e: Exception) {
            Log.e("UpdateCheck", "❌ 检查更新失败: ${e.message}")
            e.printStackTrace()
        }
    }

    /**
     * 设置状态栏颜色为黄色
     */
    private fun setStatusBarColor() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            // 设置状态栏为 #FFD700（金黄色）
            window.statusBarColor = Color.parseColor("#FFD700")

            // 设置状态栏图标为深色（金黄色背景需要深色图标）
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
            }
        }
    }

    fun initReview(){
        managerReview = RuStoreReviewManagerFactory.create(this)
        managerReview!!.requestReviewFlow().addOnCompleteListener(object :
            OnCompleteListener<ReviewInfo> {
            override fun onFailure(throwable: Throwable) {
            }

            override fun onSuccess(result: ReviewInfo) {
                reviewInfoIns = result
            }

        })
    }
    /**
     * 检查通知权限（Android 13+）
     */
    private fun checkNotificationPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            // 使用字符串常量，兼容 compileSdk < 33 的情况
            val POST_NOTIFICATIONS = "android.permission.POST_NOTIFICATIONS"

            if (ContextCompat.checkSelfPermission(
                    this,
                    POST_NOTIFICATIONS
                ) != PackageManager.PERMISSION_GRANTED
            ) {
                // 请求通知权限
                ActivityCompat.requestPermissions(
                    this,
                    arrayOf(POST_NOTIFICATIONS),
                    NOTIFICATION_PERMISSION_CODE
                )
            } else {
                // 已有权限
                checkAlarmPermission()
            }
        } else {
            // Android 13 以下自动授予
            checkAlarmPermission()
        }
    }
    /**
     * 权限请求结果回调
     */
    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        when (requestCode) {
            NOTIFICATION_PERMISSION_CODE -> {
                if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                    // ✅ 通知权限被授予，继续检查闹钟权限并执行演示
                    println("✅ 通知权限已授予")
                    checkAlarmPermission()  // 这里会最终调用 demonstrateNotifications()
                } else {
                    // ❌ 通知权限被拒绝
                    println("❌ 通知权限被拒绝，无法显示通知")
                    onPermissionDenied()
                }
            }
        }
    }
    /**
     * 权限被拒绝时的处理
     */
    private fun onPermissionDenied() {
        // 可以显示一个对话框或提示，告诉用户为什么需要这个权限
        println("提示：没有通知权限，将无法接收应用通知")

        // 可选：引导用户去设置中开启权限
        // val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
        // intent.data = Uri.parse("package:$packageName")
        // startActivity(intent)
    }

    /**
     * 检查精确闹钟权限（Android 12+）
     */
    private fun checkAlarmPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            if (!notificationHelper.canScheduleExactAlarms()) {
                // 需要引导用户去设置中授权
                val intent = Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM).apply {
                    data = Uri.parse("package:$packageName")
                }
                startActivity(intent)
            } else {
                // 已有权限，可以使用通知功能
                startNotify()
            }
        } else {
            startNotify()
        }
    }

    @SuppressLint("JavascriptInterface")
    fun initGame(){
        Log.i("cc_log11:","initGame")
        mygameWeb = findViewById(R.id.main_game)
        mygameWeb.settings.domStorageEnabled = true
        mygameWeb.settings.databaseEnabled = true
        mygameWeb.settings.javaScriptEnabled = true
        mygameWeb.settings.allowContentAccess = true
        mygameWeb.settings.allowFileAccess = true
        mygameWeb.settings.allowFileAccessFromFileURLs = true
        mygameWeb.webChromeClient = WebChromeClient()
        mygameWeb.webViewClient = WebViewClient()
        mygameWeb.webViewClient = object : WebViewClient(){
            override fun shouldInterceptRequest(
                view: WebView?,
                request: WebResourceRequest?
            ): WebResourceResponse? {
                var bathUrl = "https://www.book.com/"
                if(request?.url.toString().contains(bathUrl)){

                    try {
                        val localPath = request?.url.toString().substring(bathUrl.length).replace("%20"," ")
                        if(localPath == "Game/favicon.8de18.ico" || localPath == "Game/splash.85cfd.png"){
                            return null
                        }
                        var replacePath = localPath
                        Log.i("cc_log11:",localPath)
                        Log.i("cc_log11:",replacePath)
//
                        var fileExts = localPath.split(".")
                        var fileExt = fileExts[1]
                        val input = assets.open("$replacePath")
                        if(fileExt == "json"){
                            return WebResourceResponse("text/plain","UTF-8",input)
                        }
                        if(localPath.contains(".html")){
                            return WebResourceResponse("text/html","UTF-8",input)
                        }
                        else if(localPath.contains(".css")){
                            return WebResourceResponse("text/css","UTF-8",input)
                        }else if(localPath.contains(".png")){
                            return WebResourceResponse("image/png","UTF-8",input)
                        }else if(localPath.contains(".js")){
                            return WebResourceResponse("application/x-javascript","UTF-8",input)
                        }else if(localPath.contains(".jpg")){
                            return WebResourceResponse("image/jpg","UTF-8",input)
                        }else if(localPath.contains(".jpeg")){
                            return WebResourceResponse("image/jpeg","UTF-8",input)
                        }else if(localPath.contains(".ico")){
                            return WebResourceResponse("image/png","UTF-8",input)
                        }else if(localPath.contains(".mp3")){
                            return WebResourceResponse("audio/x-mpeg","UTF-8",input)
                        }else if(localPath.contains(".json")){
                            return WebResourceResponse("text/plain","UTF-8",input)
                        }else{
                            return WebResourceResponse("text/plain","UTF-8",input)
                        }

                    }catch ( e: IOException){
                        Log.i("cc_log11:", e.toString())
                    }
                }
                return super.shouldInterceptRequest(view, request)
            }


        }
        mygameWeb.addJavascriptInterface(this,"Android_CY")
        mygameWeb.loadUrl("https://www.book.com/book/index.html")
    }


    @JavascriptInterface
    public fun call(requestName:String){
        Log.i("cc_logJSBridge","请求了call:"+requestName)
        runOnUiThread {
            if(requestName == "vib"){
                vibratorHelper.vibrate(30)
            }
            if(requestName.contains("notTime")){
                notString = requestName
                checkNotificationPermission()
            }
            if(requestName == "invite"){
                val url = "https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"
                shareLink(url,"делиться","Порекомендуйте хорошее приложение：")
            }

            if(requestName == "show_comment"){
                showReview()
            }
        }
    }

    fun  showReview(){
        if(reviewInfoIns != null){
            managerReview!!.launchReviewFlow(reviewInfoIns!!).addOnCompleteListener(object :OnCompleteListener<Unit>{
                override fun onFailure(throwable: Throwable) {
                }
                override fun onSuccess(result: Unit) {
                }
            })
        }
    }

    fun shareLink(url: String, title: String = "分享链接", message: String? = null) {
        val text = if (message != null) {
            "$message\n\n$url"
        } else {
            url
        }

        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, text)
            putExtra(Intent.EXTRA_SUBJECT, title)
        }

        val chooser = Intent.createChooser(intent, title)
        this.startActivity(chooser)

        println("🔗 分享链接: $url")
    }

    fun startNotify(){
        if(notString != ""){
            try {
                val info = notString.split("_")
                Log.i("cc_logNotification","📞 收到通知设置请求: $notString")
                Log.i("cc_logNotification","📝 解析结果: 格式=${info[0]}, 小时=${info[1]}, 分钟=${info[2]}, 标题=${info[3]}")
                
                val hour = info[1].toInt()
                val minute = info[2].toInt()
                val title = info[3]
                val content = info[4]
                
                // 验证时间范围
                if (hour !in 0..23 || minute !in 0..59) {
                    Log.e("cc_logNotification","❌ 时间格式错误: hour=$hour, minute=$minute")
                    return
                }
                
                notificationHelper.scheduleDailyNotification(
                    notificationId = 2003,
                    title = title,
                    content = content,
                    hour = hour,
                    minute = minute
                )
                Log.i("cc_logNotification","✅ 通知设置成功 - 时间: $hour:${String.format("%02d", minute)}, 标题: $title")
                
                // 清空 notString，避免重复设置
                notString = ""
            } catch (e: Exception) {
                Log.e("cc_logNotification","❌ 设置通知失败: ${e.message}")
                e.printStackTrace()
            }
        } else {
            Log.w("cc_logNotification","⚠️ notString 为空，跳过通知设置")
        }
    }
}