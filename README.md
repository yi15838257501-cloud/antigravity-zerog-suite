# Antigravity Zero-G OS v3.0 零重力星野主题与插件一键套件

专为 Windows 版 **Antigravity 2.0 桌面客户端（Electron）** 打造的开源视觉主题与插件协同安装套件，一条命令即可在新电脑完成全套换肤、官方实用插件部署与防冲突中文界面固化。

## 效果预览

| 奇点琥珀 · 黑洞金（Gargantua Gold） | 幽冥切伦科夫 · 深渊蓝（Cherenkov Abyss） |
| :---: | :---: |
| ![奇点琥珀预览](assets/preview-gargantua.png) | ![幽冥切伦科夫预览](assets/preview-cherenkov.png) |

## 核心特性

1. **五套视觉世界秒切（`plugins/zerog-os-theme`）**
   - **奇点琥珀 · 黑洞金**（`gargantua`）：深空黑底配琥珀金光轨与羊皮暖金副色。
   - **霜白圣殿 · 神谕白**（`alabaster`）：磨砂瓷白配深海冷青与深炭绿文字。
   - **幽冥切伦科夫 · 深渊蓝**（`cherenkov`）：深海暗底配电光冷青与量子翠绿双色高能光轨。
   - **蜡笔小新 · 护眼绿**（`shinchan`）：保留浅绿渐变护眼背景、大字号排版与右下角动态小新挂件（`plugins/shinchan-glass-theme`）。
   - **官方原生默认**（`native`）：关闭主题样式与画布特效，保留右下角轻量控制台入口随时切回。
2. **全局深空银河星野特效**
   - 离屏预渲染银河雾带叠加 5,000 颗闪烁微星。
   - 主对话区、欢迎页与侧边栏大面积背景自动半透明打透，让星空铺满整个工作台。
   - 鼠标移动触发 155px 聚光点亮、弹性微引力与近邻星座微连线；点击任意空白处原地绽放 26 颗闪烁星群与脉冲波纹。
   - 点击右下角 **双环陀螺仪图标** 随时开关星座连线、菲涅尔光晕、切换 3 档字号（`14.5 / 15.5 / 16.5`），配置自动本地持久化。
   - 运行时控制台接口：`window.__zerogStarfield.destroy()` 可立即关闭画布；`window.__ZEROG_LOW_POWER = true` 可切换低功耗模式（停止星座连线）。
3. **自动在线协同部署第三方实用插件并防冲突**
   - 安装时自动从官方 GitHub 拉取最新版本的 [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools)（上下文圆环、用量费用看板、会话分支、原位编辑）与 [INK-Q/agy-fast](https://github.com/INK-Q/agy-fast)（本地并发检索、大纲提取与原子多文件编辑 MCP 工具）。
   - 自动预设防冲突隔离：关闭 Powertools 的实验性思考翻译，并在 `i18n_core` 中将 Powertools 与 Zero-G 控制台面板列入排除区，彻底避免两个 DOM 观察器反复互改或破坏统计数值。
   - 皮肤重启脚本与守护脚本自动附加 `--remote-debugging-port=0`，保证客户端重启或更新续补丁后 Powertools 依然正常挂载。

## 一键安装（Windows）

### 方式 A：PowerShell 一行在线安装（推荐）

先安装并启动过一次 Windows 版 Antigravity 桌面端（若系统已装 Node.js >= 20 或启动过客户端自带 `agy-node` 均可），在 PowerShell 运行：

```powershell
irm https://raw.githubusercontent.com/yi15838257501-cloud/antigravity-zerog-suite/main/install.ps1 | iex
```

不启用 `i18n_core` 全量汉化、只装插件与 Zero-G 星野皮肤：

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/yi15838257501-cloud/antigravity-zerog-suite/main/install.ps1))) -NoI18n
```

### 方式 B：下载 Releases 压缩包离线使用

1. 前往 [Releases](https://github.com/yi15838257501-cloud/antigravity-zerog-suite/releases) 下载最新版 `.zip` 压缩包并解压。
2. 双击运行 **【一键安装全套插件与皮肤.bat】**（或运行 **【一键安装插件与皮肤(不含汉化).bat】**）。
3. 脚本会自动完成插件安装、写入防冲突设置、`app.asar` 固化以及平滑重启客户端生效。

### 还原官方默认状态

在仓库目录双击 **【一键卸载并还原官方默认状态.bat】**，或在 PowerShell 运行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1 -Uninstall
```

## 目录结构

- `plugins/zerog-os-theme/`：Zero-G OS v3.0 五合一深空星野主题插件源码与离线 ASAR 固化工具
- `plugins/shinchan-glass-theme/`：蜡笔小新护眼皮肤资源与挂件原始备份
- `i18n_core/`：防冲突纯中文界面补丁与后台自动续补丁守护脚本（可按需跳过）
- `scripts/setup.mjs`：免 `git` 跨机一键安装/更新/卸载主引擎
- `scripts/publish_github.mjs`：免 `git` 一键发布公共仓库与 Release 附件脚本
- `install.ps1` / `*.bat`：Windows 一行命令与双击入口

## 开源致谢与协议

- 协同安装与致谢：[Agy Powertools](https://github.com/WhiteBr1ck/agy-powertools)、[agy-fast](https://github.com/INK-Q/agy-fast)（安装器在用户本地直接从各自原仓库下载官方发行版）。
- 本仓库代码遵循 [MIT License](LICENSE) 开源。
