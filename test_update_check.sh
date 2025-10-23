#!/bin/bash

# 版本更新检查测试脚本
# 使用方法: ./test_update_check.sh

echo "📦 版本更新检查测试工具"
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

# 获取当前应用版本
echo "📱 正在获取应用版本信息..."
APP_VERSION=$(adb shell dumpsys package com.puzzle.bookkeeping | grep versionCode | head -n 1)
echo "当前应用版本: $APP_VERSION"
echo ""

# 测试 RuStore API
echo "🌐 测试 RuStore API 连接..."
API_URL="https://backapi.rustore.ru/applicationData/overallInfo/com.puzzle.bookkeeping"

# 使用 curl 测试（如果有的话）
if command -v curl &> /dev/null; then
    echo "请求 URL: $API_URL"
    echo ""
    RESPONSE=$(curl -s "$API_URL")
    
    if [ $? -eq 0 ]; then
        echo "✅ API 响应成功"
        echo ""
        
        # 提取关键信息（如果有 jq 的话）
        if command -v jq &> /dev/null; then
            echo "📦 RuStore 版本信息:"
            echo "$RESPONSE" | jq -r '.body | "版本号: \(.versionCode)\n版本名称: \(.versionName)\n更新内容: \(.whatsNew)"'
        else
            echo "完整响应数据:"
            echo "$RESPONSE" | head -c 500
            echo "..."
            echo ""
            echo "💡 提示: 安装 jq 可以更好地格式化 JSON 输出"
        fi
    else
        echo "❌ API 请求失败"
        exit 1
    fi
else
    echo "⚠️  未安装 curl，跳过 API 测试"
    echo "💡 提示: 安装 curl 可以测试 API 连接"
fi

echo ""
echo "=================================="
echo ""

# 菜单
while true; do
    echo "请选择测试操作："
    echo "1) 查看更新检查日志（实时）"
    echo "2) 查看最近的更新检查日志"
    echo "3) 重启应用（触发更新检查）"
    echo "4) 清除应用数据（测试首次启动）"
    echo "5) 手动测试 RuStore 跳转"
    echo "6) 查看当前版本信息"
    echo "0) 退出"
    echo ""
    read -p "请输入选项 (0-6): " choice
    
    case $choice in
        1)
            echo ""
            echo "📊 实时查看更新检查日志（按 Ctrl+C 停止）"
            echo "=================================="
            adb logcat -c
            adb logcat | grep -E "UpdateCheck|UpdateChecker"
            ;;
        2)
            echo ""
            echo "📊 最近的更新检查日志"
            echo "=================================="
            adb logcat -d | grep -E "UpdateCheck|UpdateChecker" | tail -n 50
            echo ""
            ;;
        3)
            echo ""
            echo "🔄 重启应用..."
            echo "=================================="
            # 停止应用
            adb shell am force-stop com.puzzle.bookkeeping
            sleep 1
            # 启动应用
            adb shell am start -n com.puzzle.bookkeeping/.MainActivity
            echo "✅ 应用已重启"
            echo ""
            echo "查看日志（5 秒后）："
            sleep 5
            adb logcat -d | grep -E "UpdateCheck|UpdateChecker" | tail -n 20
            echo ""
            ;;
        4)
            echo ""
            echo "🗑️ 清除应用数据..."
            echo "=================================="
            read -p "⚠️  确定要清除应用数据吗？(y/N): " confirm
            if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
                adb shell pm clear com.puzzle.bookkeeping
                echo "✅ 应用数据已清除"
                echo ""
                echo "重新启动应用..."
                sleep 1
                adb shell am start -n com.puzzle.bookkeeping/.MainActivity
                echo "✅ 应用已启动"
            else
                echo "❌ 操作已取消"
            fi
            echo ""
            ;;
        5)
            echo ""
            echo "🔗 测试 RuStore 跳转"
            echo "=================================="
            adb shell am start -a android.intent.action.VIEW -d "https://www.rustore.ru/catalog/app/com.puzzle.bookkeeping"
            echo "✅ 已发送跳转命令"
            echo ""
            ;;
        6)
            echo ""
            echo "📱 当前版本信息"
            echo "=================================="
            adb shell dumpsys package com.puzzle.bookkeeping | grep -E "versionCode|versionName" | head -n 2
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


