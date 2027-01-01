# Abre o APK no emulador, joga o começo e guarda telas e registros.
set -x
P=com.capfutebol.app.teste
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb logcat -c
adb shell am start -W -n $P/com.capfutebol.app.MainActivity
sleep 20; adb exec-out screencap -p > /tmp/tela1.png
adb forward tcp:9222 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r')
node emulador.mjs > /tmp/jogo.txt 2>&1
adb exec-out screencap -p > /tmp/tela2.png
adb shell dumpsys alarm | grep -c "$P" >> /tmp/jogo.txt
adb logcat -d | grep -iE 'capacitor|AndroidRuntime|chromium|firebase|runner|KOTLIN FETCH' | tail -400 > /tmp/log.txt
adb shell pidof $P
