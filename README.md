# Codex++ 侧栏定制

给 [Codex++](https://github.com/BigPizzaV3/CodexPlusPlus) 换一组线条图标，按需隐藏不常用的入口。连接正常时收起绿点，检查连接、桥接降级或断开时仍能看到提示

![同一侧栏定制前后对比，主页改为立方体，任务面板改为勾选框，拓展改为圆角模块，已连接绿点隐藏](assets/preview.png)

## 从社区安装

1. 打开 Codex++ 管理器，在「拓展」中进入「社区拓展」
2. 搜索 **Codex++ 侧栏定制**，确认仓库为 [yydeclx/codexpp-sidebar-customizer](https://github.com/yydeclx/codexpp-sidebar-customizer)
3. 安装并启用，在本地拓展中打开齿轮设置

如果搜索不到，请先刷新社区列表，或使用下方的 ZIP 安装方式

## 六个独立开关

| 设置 | 初始状态 | 打开后的效果 |
| --- | --- | --- |
| 新版侧栏图标 | 开 | 主页、任务面板、拓展分别使用立方体、勾选框和圆角模块 |
| 隐藏正常连接绿点 | 开 | 正常连接时不显示状态点。检查中或桥接降级时显示黄色，未连接时显示红色 |
| 隐藏 Codex++ 主页入口 | 关 | 隐藏主页按钮及其状态点 |
| 隐藏任务面板入口 | 关 | 隐藏任务面板按钮 |
| 隐藏拓展页入口 | 关 | 隐藏拓展按钮，仍可从管理器调整设置 |
| 隐藏推荐内容页入口 | 关 | 隐藏推荐内容按钮 |

想得到图中的布局，请保留两个默认开启的选项，再打开「隐藏推荐内容页入口」。只想隐藏绿点时，关闭「新版侧栏图标」即可

如果安装了原版「隐藏 Codex++ 侧栏按钮」，建议先停用原版，避免两套隐藏规则同时生效。停用本拓展即可撤销它添加的样式

## 通过 ZIP 安装

从 [最新版本](https://github.com/yydeclx/codexpp-sidebar-customizer/releases/latest) 下载 `hide-codexpp-sidebar-remix-v*.zip`，将压缩包内的文件解压到对应目录

| 系统 | 拓展目录 |
| --- | --- |
| Windows | `%APPDATA%\Codex++\user_scripts\hide-codexpp-sidebar-remix\` |
| macOS / Linux | `~/.config/Codex++/user_scripts/hide-codexpp-sidebar-remix/` |

确认该目录下直接包含 `codexpp.json`、`main.js` 和 `assets/`，然后在管理器中热重载拓展并启用。换电脑时需单独设置开关

## 在 Mac 上使用

优先通过社区安装。手动安装时，可以在 Finder 按 `⌘ ⇧ G`，输入 `~/.config/Codex++/user_scripts/`。如果解压后的文件夹带有版本号，请将文件夹改名为 `hide-codexpp-sidebar-remix` 后放进去，避免同一个拓展加载两次

展开侧栏时，图标跟随系统界面中的按钮大小。收起到图标栏时，图标在按钮内居中，连接异常提示显示在右上角。深浅色随宿主切换，无需额外配置

## 运行方式与兼容性

本拓展仅运行页面脚本 `main.js`，通过样式表调整侧栏外观，不读取会话内容、不发起网络请求，也不改变后端连接状态。状态点跟随 Codex++ 自身的检测结果

已在 Windows 版 Codex++ 验证。macOS 15 的 Apple Silicon 和 Intel 环境均通过了 [Chrome 渲染测试](https://github.com/yydeclx/codexpp-sidebar-customizer/actions/runs/50617994929)，覆盖模拟侧栏的 1× / 2× 显示、中英文、浅深色和两种导航布局。尚未在 Mac 版 Codex++ 客户端及 Linux 实机验证

若 Codex++ 更新后侧栏结构发生变化，可在 [Issues](https://github.com/yydeclx/codexpp-sidebar-customizer/issues) 附上系统版本、Codex++ 版本和已遮挡私人信息的侧栏截图

## 致谢与许可

基于 [YOUIMARK 的「隐藏 Codex++ 侧栏按钮」](https://github.com/YOUIMARK/codexpp-hide-codexpp-sidebar) 二次开发，沿用 [MIT 许可证](LICENSE)，保留原作者版权声明
