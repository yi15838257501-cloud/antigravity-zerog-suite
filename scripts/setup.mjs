import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = argv.slice(2);
  let homeDir = '';
  let noI18n = false;
  let noRestart = false;
  let skipAsar = false;
  let uninstall = false;
  let dryRun = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--home' && args[i + 1]) {
      homeDir = path.resolve(args[++i]);
    } else if (a === '--no-i18n') {
      noI18n = true;
    } else if (a === '--no-restart') {
      noRestart = true;
    } else if (a === '--skip-asar') {
      skipAsar = true;
    } else if (a === '--uninstall') {
      uninstall = true;
    } else if (a === '--dry-run') {
      dryRun = true;
    }
  }
  const resolvedHome = homeDir || process.env.USERPROFILE || os.homedir();
  return { homeDir: resolvedHome, noI18n, noRestart, skipAsar, uninstall, dryRun };
}

function getAppDataDirs(homeDir, isCustomHome) {
  const localAppData = (!isCustomHome && process.env.LOCALAPPDATA)
    ? process.env.LOCALAPPDATA
    : path.join(homeDir, 'AppData', 'Local');
  const appData = (!isCustomHome && process.env.APPDATA)
    ? process.env.APPDATA
    : path.join(homeDir, 'AppData', 'Roaming');
  return { localAppData, appData };
}

function runCmd(cmd, args, cwd, extraEnv = {}) {
  console.log('[EXEC]', cmd, args.join(' '));
  execFileSync(cmd, args, {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv }
  });
}

function runCmdBestEffort(cmd, args, cwd, extraEnv = {}) {
  try {
    runCmd(cmd, args, cwd, extraEnv);
    return true;
  } catch (err) {
    console.warn('[WARN] 命令执行提示:', err.message);
    return false;
  }
}

function findPowertoolsNode(appData) {
  const [maj, min] = process.versions.node.split('.').map(Number);
  if (maj > 22 || (maj === 22 && min >= 13)) {
    return process.execPath;
  }
  const agyNodeCmd = path.join(appData, 'Antigravity', 'bin', 'agy-node.cmd');
  if (fs.existsSync(agyNodeCmd)) {
    return agyNodeCmd;
  }
  return process.execPath;
}

function findPythonExe(localAppData) {
  const candidates = [];
  const pyBase = path.join(localAppData, 'Programs', 'Python');
  if (fs.existsSync(pyBase)) {
    for (const d of fs.readdirSync(pyBase).sort().reverse()) {
      const exe = path.join(pyBase, d, 'python.exe');
      if (fs.existsSync(exe)) candidates.push(exe);
    }
  }
  candidates.push('python', 'py');
  for (const cand of candidates) {
    try {
      if (cand.includes(path.sep) && !fs.existsSync(cand)) continue;
      execFileSync(cand, ['--version'], { stdio: 'pipe' });
      return cand;
    } catch (_) {}
  }
  return null;
}

async function fetchLatestTag(ownerRepo, fallbackTag) {
  try {
    const res = await fetch(`https://github.com/${ownerRepo}/releases/latest`, {
      redirect: 'follow',
      headers: { 'User-Agent': 'antigravity-zerog-suite-setup/3.0' }
    });
    const m = res.url.match(/\/tag\/([^/?#]+)$/);
    if (m && m[1]) return m[1];
  } catch (_) {}
  return fallbackTag;
}

async function downloadBuffer(urls) {
  let lastErr = null;
  for (const url of urls) {
    try {
      console.log('[DOWNLOAD]', url);
      const res = await fetch(url, {
        redirect: 'follow',
        headers: { 'User-Agent': 'antigravity-zerog-suite-setup/3.0' }
      });
      if (res.ok) {
        const ab = await res.arrayBuffer();
        if (ab.byteLength > 1024) {
          return Buffer.from(ab);
        }
      }
      lastErr = new Error(`HTTP ${res.status} for ${url}`);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('下载官方插件包失败');
}

function extractZipWindows(zipPath, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  execFileSync('powershell.exe', [
    '-NoProfile',
    '-NonInteractive',
    '-Command',
    'Expand-Archive -LiteralPath $env:ZG_ZIP -DestinationPath $env:ZG_OUT -Force'
  ], {
    stdio: 'inherit',
    env: { ...process.env, ZG_ZIP: zipPath, ZG_OUT: destDir }
  });
}

function findPluginRootDir(baseDir) {
  if (fs.existsSync(path.join(baseDir, 'plugin.json'))) return baseDir;
  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const sub = path.join(baseDir, entry.name);
      if (fs.existsSync(path.join(sub, 'plugin.json'))) return sub;
    }
  }
  throw new Error('解压包内未找到 plugin.json: ' + baseDir);
}

async function installRemotePlugins(opts, appData, geminiDir, pluginsDir, childEnv) {
  const tmpStage = fs.mkdtempSync(path.join(os.tmpdir(), 'zerog-suite-plugins-'));
  try {
    // 1. 拉取并安装最新版 Agy Powertools
    const ptTag = await fetchLatestTag('WhiteBr1ck/agy-powertools', 'v2.17.0');
    const ptZipBuf = await downloadBuffer([
      `https://github.com/WhiteBr1ck/agy-powertools/releases/download/${ptTag}/agy-powertools-${ptTag}.zip`,
      `https://codeload.github.com/WhiteBr1ck/agy-powertools/zip/refs/tags/${ptTag}`,
      'https://codeload.github.com/WhiteBr1ck/agy-powertools/zip/refs/heads/main'
    ]);
    const ptZip = path.join(tmpStage, 'agy-powertools.zip');
    fs.writeFileSync(ptZip, ptZipBuf);
    const ptExtract = path.join(tmpStage, 'pt_src');
    extractZipWindows(ptZip, ptExtract);
    const ptRoot = findPluginRootDir(ptExtract);

    const ptNode = findPowertoolsNode(appData);
    runCmd(ptNode, [path.join(ptRoot, 'scripts', 'install.mjs'), '--home', opts.homeDir], ptRoot, childEnv);

    const ptSettingsMod = pathToFileURL(path.join(pluginsDir, 'agy-powertools', 'lib', 'settings.mjs')).href;
    const { createSettingsStore } = await import(ptSettingsMod);
    const ptDataDir = path.join(geminiDir, 'antigravity', 'plugin_data', 'agy-powertools');
    fs.mkdirSync(ptDataDir, { recursive: true });
    const store = createSettingsStore(ptDataDir);
    store.set({
      enabled: true,
      language: 'zh-CN',
      betaThinkingTranslate: false
    });
    console.log('[PLUGIN] 已配置 agy-powertools 防冲突预设:', ptDataDir);

    // 2. 拉取并安装最新版 agy-fast
    const afTag = await fetchLatestTag('INK-Q/agy-fast', 'v0.3.2');
    const afZipBuf = await downloadBuffer([
      `https://codeload.github.com/INK-Q/agy-fast/zip/refs/tags/${afTag}`,
      'https://codeload.github.com/INK-Q/agy-fast/zip/refs/heads/main'
    ]);
    const afZip = path.join(tmpStage, 'agy-fast.zip');
    fs.writeFileSync(afZip, afZipBuf);
    const afExtract = path.join(tmpStage, 'af_src');
    extractZipWindows(afZip, afExtract);
    const afRoot = findPluginRootDir(afExtract);

    runCmd(process.execPath, [path.join(afRoot, 'scripts', 'install.mjs'), 'install', '--no-enable'], afRoot, childEnv);
    const afInstalledDir = path.join(pluginsDir, 'agy-fast');
    const afCli = path.join(afInstalledDir, 'scripts', 'install.mjs');

    const localRuleContent = [
      '---',
      'trigger: always_on',
      '---',
      '',
      '# 本地中文运行规范覆盖（优先级高于默认英文示例）',
      '',
      '在使用 `agy-fast_fast` 工具集合（`batch_search`、`apply_edits`、`quick_outline`、`read_slices`、`run_checks`）时，必须继续严格遵守以下本地铁律：',
      '',
      '1. **内部思考 100% 使用简体中文**：任何情况下都不受英文文档、工具名或英文返回值影响而切换成英文思考。',
      '2. **`toolSummary` 必须为 2~5 字简短中文动宾短语**：例如“批量搜索代码”、“查看符号大纲”、“批量修改配置”、“运行并发检查”，严禁填写英文摘要。',
      '3. **最终回答保持纯正简体中文**。',
      ''
    ].join('\n');
    const rulesDir = path.join(afInstalledDir, 'rules');
    fs.mkdirSync(rulesDir, { recursive: true });
    fs.writeFileSync(path.join(rulesDir, 'AGENTS.local.md'), localRuleContent, 'utf8');

    runCmd(process.execPath, [afCli, 'config', '--auto-update', 'notify', '--interval', '24'], afInstalledDir, childEnv);
    runCmd(process.execPath, [afCli, 'doctor'], afInstalledDir, childEnv);
  } finally {
    fs.rmSync(tmpStage, { recursive: true, force: true });
  }
}

function findAntigravityRoot(localAppData) {
  const candidates = [
    path.join(localAppData, 'Programs', 'antigravity'),
    'C:/Program Files/Antigravity',
    'D:/Programs/antigravity'
  ];
  return candidates.find((p) => fs.existsSync(path.join(p, 'resources', 'app.asar')));
}

async function doUninstall(opts) {
  const isCustomHome = Boolean(process.argv.includes('--home'));
  const { localAppData } = getAppDataDirs(opts.homeDir, isCustomHome);
  const geminiDir = path.join(opts.homeDir, '.gemini');
  const pluginsDir = path.join(geminiDir, 'config', 'plugins');

  const ptUninstall = path.join(pluginsDir, 'agy-powertools', 'scripts', 'uninstall.mjs');
  if (fs.existsSync(ptUninstall)) {
    runCmdBestEffort(process.execPath, [ptUninstall, '--home', opts.homeDir, '--keep-settings'], path.dirname(ptUninstall));
  }
  const afInstall = path.join(pluginsDir, 'agy-fast', 'scripts', 'install.mjs');
  if (fs.existsSync(afInstall)) {
    runCmdBestEffort(process.execPath, [afInstall, 'uninstall'], path.dirname(afInstall), {
      USERPROFILE: opts.homeDir,
      HOME: opts.homeDir
    });
  }

  for (const dirName of ['zerog-os-theme', 'shinchan-glass-theme']) {
    const p = path.join(pluginsDir, dirName);
    if (fs.existsSync(p)) {
      fs.rmSync(p, { recursive: true, force: true });
      console.log('[UNINSTALL] 已移除主题目录:', p);
    }
  }

  if (!opts.skipAsar) {
    const agyRoot = findAntigravityRoot(localAppData);
    if (agyRoot) {
      const resDir = path.join(agyRoot, 'resources');
      const targetAsar = path.join(resDir, 'app.asar');
      const newAsar = path.join(resDir, 'app.asar.new');
      const bakCandidates = fs.readdirSync(resDir)
        .filter((f) => f.startsWith('app.asar.bak_') || f === 'app.asar.orig.bak')
        .map((f) => path.join(resDir, f))
        .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);

      if (!opts.noRestart) {
        try {
          execFileSync('taskkill', ['/F', '/IM', 'Antigravity.exe'], { stdio: 'ignore' });
        } catch (_) {}
      }
      if (fs.existsSync(newAsar)) {
        try { fs.unlinkSync(newAsar); } catch (_) {}
      }
      if (bakCandidates.length > 0) {
        fs.copyFileSync(bakCandidates[0], targetAsar);
        console.log('[UNINSTALL] 已还原官方核心包:', bakCandidates[0], '->', targetAsar);
      }
      if (!opts.noRestart) {
        const exe = path.join(agyRoot, 'Antigravity.exe');
        if (fs.existsSync(exe)) {
          const child = spawn(exe, [], { detached: true, stdio: 'ignore', windowsHide: false });
          child.unref();
        }
      }
    }
  }
  console.log('[UNINSTALL] 卸载与还原完成。');
}

async function doInstall(opts) {
  if (opts.dryRun) {
    console.log('[DRY-RUN] setup.mjs 自检通过，当前仓库根目录:', repoRoot);
    return;
  }

  const isCustomHome = Boolean(process.argv.includes('--home'));
  const { localAppData, appData } = getAppDataDirs(opts.homeDir, isCustomHome);
  const geminiDir = path.join(opts.homeDir, '.gemini');
  const configDir = path.join(geminiDir, 'config');
  const pluginsDir = path.join(configDir, 'plugins');
  const autoPatchDir = path.join(configDir, 'auto-patch');
  const childEnv = {
    USERPROFILE: opts.homeDir,
    HOME: opts.homeDir,
    LOCALAPPDATA: localAppData,
    APPDATA: appData
  };

  fs.mkdirSync(pluginsDir, { recursive: true });

  // 1. 部署纯中文汉化模块（除非显式 --no-i18n）
  if (!opts.noI18n) {
    const i18nSrc = path.join(repoRoot, 'i18n_core');
    fs.copyFileSync(path.join(i18nSrc, 'i18n-injector.js'), path.join(configDir, 'i18n-injector.js'));
    fs.copyFileSync(path.join(i18nSrc, 'reapply_i18n_skin.py'), path.join(configDir, 'reapply_i18n_skin.py'));
    fs.mkdirSync(autoPatchDir, { recursive: true });
    const apSrc = path.join(i18nSrc, 'auto-patch');
    for (const f of fs.readdirSync(apSrc)) {
      fs.copyFileSync(path.join(apSrc, f), path.join(autoPatchDir, f));
    }
    console.log('[I18N] 已部署防冲突版 v5.0 中文汉化与守护脚本至:', configDir);
  }

  // 2. 部署本地主题插件（zerog-os-theme 与 shinchan-glass-theme）
  for (const name of ['zerog-os-theme', 'shinchan-glass-theme']) {
    const s = path.join(repoRoot, 'plugins', name);
    const d = path.join(pluginsDir, name);
    if (fs.existsSync(s)) {
      fs.cpSync(s, d, { recursive: true, force: true });
      console.log('[PLUGIN] 已部署内置主题插件:', name);
    }
  }

  // 3. 在线拉取并安装官方最新版本 agy-powertools 与 agy-fast
  await installRemotePlugins(opts, appData, geminiDir, pluginsDir, childEnv);

  // 4. 固化客户端 app.asar.new
  if (!opts.skipAsar) {
    const zerogScriptDir = path.join(pluginsDir, 'zerog-os-theme', 'scripts');
    const reapplyPy = path.join(configDir, 'reapply_i18n_skin.py');
    const pyExe = !opts.noI18n && fs.existsSync(reapplyPy) ? findPythonExe(localAppData) : null;
    if (pyExe) {
      console.log('[ASAR] 使用 Python 打包防冲突汉化 + Zero-G 皮肤核心包...');
      runCmd(pyExe, [reapplyPy], configDir, childEnv);
    } else {
      console.log('[ASAR] 使用纯 Node.js 离线通道打包 Zero-G 皮肤核心包...');
      runCmd(process.execPath, [path.join(zerogScriptDir, 'patch_asar.mjs')], zerogScriptDir, childEnv);
    }
  }

  // 5. 重启客户端生效并拉起后台守护
  if (!opts.noRestart && !opts.skipAsar) {
    const restartPs1 = path.join(pluginsDir, 'zerog-os-theme', 'scripts', 'restart_apply_zerog.ps1');
    if (fs.existsSync(restartPs1)) {
      runCmd('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', restartPs1], repoRoot, childEnv);
    }
    if (!opts.noI18n) {
      const guardianVbs = path.join(autoPatchDir, 'launch_guardian.vbs');
      if (fs.existsSync(guardianVbs)) {
        const gChild = spawn('wscript.exe', ['//B', '//NoLogo', guardianVbs], {
          detached: true,
          stdio: 'ignore',
          windowsHide: true
        });
        gChild.unref();
      }
    }
  }

  console.log('[DONE] Zero-G OS v3.0 与协同插件安装配置完成。');
}

const opts = parseArgs(process.argv);
if (opts.uninstall) {
  await doUninstall(opts);
} else {
  await doInstall(opts);
}
