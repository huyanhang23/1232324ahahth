# PDF 吉他谱滚屏助手 — 手机端 APP 封装说明

## 方式一：手机直接安装独立 PWA 应用（最快，零电脑操作）
1. 在手机上直接打开 `PDF吉他谱滚屏助手_手机APP版.html`（或部署到任意静态空间/GitHub Pages）。
2. **iPhone / iPad (Safari)**：点击底部 **分享按钮 ⬆️** -> **「添加到主屏幕」**，即可生成桌面图标与全屏无边框 APP。
3. **Android (Chrome / Edge / 夸克 / Via)**：点击右上角 **⋮ 菜单** -> **「添加到主屏幕 / 安装应用」**。

## 方式二：云端一键编译生成 Android `.apk` 安装包（无需安装 Android Studio）
1. 在 GitHub 创建一个新仓库，将本压缩包解压后的所有文件上传到仓库根目录。
2. 点击仓库顶部的 **Actions** -> 选择 **Build Android APK** -> 点击 **Run workflow**。
3. 等待约 2 分钟编译完成，直接在页面底部 **Artifacts** 中下载 `PDF吉他谱滚屏助手-Android-APK.zip`，解压后即可在安卓手机安装 `app-debug.apk`。

## 方式三：本地命令行打包 Android APK
```bash
npm install
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
生成的 APK 位于 `android/app/build/outputs/apk/debug/app-debug.apk`。
