@echo off
chcp 65001 >nul
title Cap nhat web Nhat Phat len GitHub & Vercel
cd /d "%~dp0"

set "GIT=C:\Program Files\Git\cmd\git.exe"
set "GIT_SSH=C:\Windows\System32\OpenSSH\ssh.exe"

echo ========================================================
echo   DANG KIEM TRA VA DAY CAP NHAT LEN WWW.NHATPHATHORECA.COM
echo ========================================================
echo.

"%GIT%" status --short
echo.

"%GIT%" diff --quiet && "%GIT%" diff --cached --quiet && (
  for /f %%i in ('"%GIT%" ls-files --others --exclude-standard') do goto HAS_CHANGES
  echo [OK] Khong co thay doi moi nao de day len web.
  pause
  exit /b 0
)

:HAS_CHANGES
echo Dang gom file va day len GitHub...
"%GIT%" add -A

for /f "tokens=1-3 delims=/ " %%a in ('date /t') do set "TODAY=%%c-%%b-%%a"
for /f "tokens=1-2 delims=: " %%a in ('time /t') do set "NOW=%%a:%%b"

"%GIT%" commit -m "Cap nhat web %TODAY% %NOW%"
if errorlevel 1 (
  echo [LOI] Khong tao duoc commit. Vui long kiem tra lai!
  pause
  exit /b 1
)

"%GIT%" push origin main
if errorlevel 1 (
  echo.
  echo [LOI] Day len GitHub that bai! Kiem tra lai mang Internet.
  pause
  exit /b 1
)

echo.
echo [THANH CONG] Da day len GitHub!
echo Vercel se tu dong cap nhat https://www.nhatphathoreca.com/vi sau ~30-45 giay.
echo.
pause
