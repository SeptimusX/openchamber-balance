# 标题栏余额/额度指示（宿主侧补丁）

OpenChamber 的扩展 API 目前没有标题栏插槽，所以标题栏的余额指示以宿主侧脚本实现。

## 效果

在窗口标题栏右侧、上下文用量按钮旁边显示粗体文字 + 余额/额度：

- **Deepseek：**`¥30.91`
- **Kimi：**`5h 0% · 月 76%`
- **Apikey.fan：**`$44.20`

交互：

- 悬停查看完整明细（DeepSeek 充值/赠送余额拆分、Kimi 精确百分比及重置时间等）
- 点击任意一项立即强制刷新
- 页面可见时每 3 分钟自动刷新一次
- 额度达到 70% / 90% 时文字变为警告 / 错误色
- 窄窗口下自动隐藏，避免挤压标题栏

数据来自 `openchamber-balance` 插件的本地服务 `/balances` 接口，脚本不接触额外密钥。

## 文件

- `oc-balance-header.js`：注入到宿主页面中的脚本
- `apply.mjs`：把脚本复制到 OpenChamber 的 `resources/web-dist/assets/`，并在 `web-dist/index.html` 中注入 `<script>` 标签

## 应用

前提：已安装并启用 `openchamber-balance` 插件（0.5.2 及以上），且授予本地服务权限。

```bash
node host-patch/apply.mjs
```

如果 OpenChamber 安装在非默认位置：

```bash
node host-patch/apply.mjs --web-dist "<OpenChamber>/resources/web-dist"
```

或设置环境变量 `OPENCHAMBER_WEB_DIST`。Windows 默认路径为：

```
%LOCALAPPDATA%\Programs\@openchamberelectron\resources\web-dist
```

应用后重新加载 OpenChamber 界面（或重启窗口）生效。

## 卸载

```bash
node host-patch/apply.mjs --uninstall
```

## 注意

- 这是对 OpenChamber 自身安装目录下 `resources/web-dist/index.html` 和 `assets/oc-balance-header.js` 的本地定制；OpenChamber 升级后可能被覆盖，升级后重新运行 `apply.mjs` 即可。
- `apply.mjs` 会根据脚本内容哈希自动更新脚本 URL 的 `?v=` 参数，避免浏览器继续使用旧缓存。
- 只影响当前机器的界面显示，不改变插件服务端逻辑。
