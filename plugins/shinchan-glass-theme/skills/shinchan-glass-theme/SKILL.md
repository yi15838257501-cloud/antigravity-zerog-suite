---
name: shinchan-glass-theme
description: 蜡笔小新护眼毛玻璃主题与 Token 速率监控挂件技能。当用户需要安装、刷新、修改或还原蜡笔小新毛玻璃皮肤、调整小新动态挂件、调整字号或检查 Token 挂件时使用此技能。
---

# 蜡笔小新护眼毛玻璃主题技能

本技能用于管理 Antigravity 客户端的「蜡笔小新护眼毛玻璃主题」。

## 包含特性
1. **护眼浅绿黄渐变背景**：全局柔和护眼配色（`#f7fbe8 -> #ebf7de -> #daf0cb`）与顶部三色细彩条。
2. **少女体大字号**：全局优先挂载方正少女体/华康少女体/幼圆/霞鹜文楷，正文字号放大至 16.5px。
3. **全界面毛玻璃（Glassmorphism）**：侧边栏、消息气泡、输入框、思考折叠框（Thought for...）全量应用磨砂透光与白色内高光边框。
4. **右下角动态小新挂件**：4.2 秒周期呼吸微浮与阴影律动，支持鼠标悬停打招呼与点击摇摆回弹。
5. **并排 Token 监控胶囊**：模型选择按钮同款浅绿毛玻璃胶囊，实时显示每秒生成速率（`t/s`）与本轮累计 Token 消耗。

## 常用操作命令

### 1. 向当前活动窗口实时热注入主题（无需重启）
```powershell
node "$env:USERPROFILE/.gemini/config/plugins/shinchan-glass-theme/scripts/inject_live.mjs"
```

### 2. 解包并生成永久固化包 app.asar.new
```powershell
node "$env:USERPROFILE/.gemini/config/plugins/shinchan-glass-theme/scripts/patch_asar.mjs"
```
