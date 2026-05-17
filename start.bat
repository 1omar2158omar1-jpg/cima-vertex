@echo off
chcp 65001 >nul
title CimaVe - تشغيل الموقع
color 0A

echo.
echo ========================================
echo    CimaVe - موقع الأفلام والمسلسلات
echo ========================================
echo.
echo جاري تشغيل الموقع...
echo.

REM التحقق من وجود Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [خطأ] Node.js غير مثبت!
    echo يرجى تثبيت Node.js من: https://nodejs.org
    pause
    exit /b 1
)

REM التحقق من وجود npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [خطأ] npm غير متوفر!
    pause
    exit /b 1
)

REM التحقق من تثبيت المكتبات
if not exist "node_modules\" (
    echo.
    echo [تنبيه] المكتبات غير مثبتة!
    echo جاري تثبيت المكتبات...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo [خطأ] فشل تثبيت المكتبات!
        pause
        exit /b 1
    )
)

echo.
echo ✓ جاهز للتشغيل!
echo.
echo الموقع سيعمل على: http://localhost:5173
echo.
echo للإيقاف: اضغط Ctrl+C
echo ========================================
echo.

REM تشغيل الموقع
npm run dev

pause
