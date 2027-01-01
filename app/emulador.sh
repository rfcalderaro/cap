# Abre o APK no emulador e guarda telas e registros.
set -x
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb logcat -c
adb shell am start -W -n com.capfutebol.app.teste/com.capfutebol.app.MainActivity
sleep 4; adb exec-out screencap -p > /tmp/tela1.png
sleep 25; adb exec-out screencap -p > /tmp/tela2.png
adb logcat -d | grep -iE 'capacitor|AndroidRuntime|chromium|firebase' | tail -300 > /tmp/log.txt
adb shell pidof com.capfutebol.app.teste
