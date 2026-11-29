---
name: zerog-os-theme
description: Zero-G OS v3.0 零重力桌面多世界主题技能。当用户需要修改、重建、重新打包或重启生效 Antigravity 桌面端的奇点琥珀黑洞金、霜白圣殿神谕白、幽冥切伦科夫深渊蓝或蜡笔小新护眼皮肤时使用。
---

# 零重力桌面主题技能 (Zero-G OS v3.0)

本技能管理 Antigravity Electron 桌面端的多世界视觉与深空星野注入系统，自动兼容 `%USERPROFILE%\.gemini\config\reapply_i18n_skin.py`（若存在）及独立 Node.js 离线 ASAR 重打包机制。

## 核心文件路径
- 构建脚本：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\scripts\build_zerog_payload.mjs`
- 离线/协同固化脚本：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\scripts\patch_asar.mjs`
- 星野背景引擎：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\assets\zerog_starfield.js`
- 主题载荷产物：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\assets\zerog_os_payload.js`
- 小新原始备份：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\assets\skin_payload.shinchan.bak.js`
- 重启生效脚本：`%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\scripts\重启生效Zero-G皮肤.bat`

## 标准构建与固化流程
1. 运行 `node "%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\scripts\build_zerog_payload.mjs"` 从原始备份自动提取 `MASCOT_IMG` 并拼入星野引擎，生成新载荷。
2. 运行 `node "%USERPROFILE%\.gemini\config\plugins\zerog-os-theme\scripts\patch_asar.mjs"` 生成带有新皮肤的 `app.asar.new`（存在汉化脚本时协同注入，否则纯 Node.js 离线注入并校验 SHA256 完整性）。
3. 关闭并重新打开 Antigravity 客户端，或执行 `重启生效Zero-G皮肤.bat` 完成核心包切换生效。
