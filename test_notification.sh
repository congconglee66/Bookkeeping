#!/bin/bash

# 通知功能测试脚本
# 使用方法: ./test_notification.sh

echo "📱 Bookkeeping 通知功能测试工具"
echo "=================================="
echo ""

# 检查 ADB 是否安装
if ! command -v adb &> /dev/null; then
    echo "❌ 错误：未找到 adb 命令"
    echo "请安装 Android SDK Platform Tools"
    exit 1
fi

# 检查设备连接
DEVICE_COUNT=$(adb devices | grep -v "List" | grep "device" | wc -l)
if [ $DEVICE_COUNT -eq 0 ]; then
    echo "❌ 错误：未检测到连接的设备"
    echo "请确保设备已连接并启用 USB 调试"
    exit 1
fi

echo "✅ 已连接设备"
echo ""

# 菜单
while true; do
    echo "请选择测试操作："
    echo "1) 查看通知日志（实时）"
    echo "2) 查看最近 100 条通知日志"
    echo "3) 模拟设备重启（触发通知恢复）"
    echo "4) 检查应用权限"
    echo "5) 清除所有日志"
    echo "6) 检查已设置的通知"
    echo "0) 退出"
    echo ""
    read -p "请输入选项 (0-6): " choice
    
    case $choice in
        1)
            echo ""
            echo "📊 实时查看通知日志（按 Ctrl+C 停止）"
            echo "=================================="
            adb logcat -c
            adb logcat | grep -E "cc_logNotification|cc_logJSBridge|NotificationReceiver"
            ;;
        2)
            echo ""
            echo "📊 最近 100 条通知日志"
            echo "=================================="
            adb logcat -d | grep -E "cc_logNotification|cc_logJSBridge|NotificationReceiver" | tail -n 100
            echo ""
            ;;
        3)
            echo ""
            echo "🔄 模拟设备重启（触发通知恢复）"
            echo "=================================="
            adb shell am broadcast -a android.intent.action.BOOT_COMPLETED -p com.puzzle.bookkeeping
            echo "✅ 已发送开机广播"
            echo ""
            echo "查看恢复日志："
            sleep 2
            adb logcat -d | grep -E "设备重启|已恢复通知" | tail -n 10
            echo ""
            ;;
        4)
            echo ""
            echo "🔐 检查应用权限"
            echo "=================================="
            echo ""
            echo "📋 通知权限："
            adb shell cmd notification allowed_listeners com.puzzle.bookkeeping
            echo ""
            echo "⏰ 精确闹钟权限（Android 12+）："
            adb shell dumpsys alarm | grep -A 5 "com.puzzle.bookkeeping"
            echo ""
            ;;
        5)
            echo ""
            echo "🗑️ 清除所有日志"
            adb logcat -c
            echo "✅ 日志已清除"
            echo ""
            ;;
        6)
            echo ""
            echo "⏰ 检查已设置的闹钟"
            echo "=================================="
            adb shell dumpsys alarm | grep -A 20 "com.puzzle.bookkeeping" | head -n 30
            echo ""
            ;;
        0)
            echo "👋 退出测试工具"
            exit 0
            ;;
        *)
            echo "❌ 无效选项，请重新选择"
            echo ""
            ;;
    esac
done



