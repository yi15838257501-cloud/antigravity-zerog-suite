import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(__dirname, '..');
const pluginsRoot = path.resolve(pluginRoot, '..');
const configDir = path.resolve(pluginsRoot, '..');

const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');

const zerogPayloadPath = path.join(pluginRoot, 'assets', 'zerog_os_payload.js');
const shinchanDir = path.join(pluginsRoot, 'shinchan-glass-theme');
const shinchanAssetsDir = path.join(shinchanDir, 'assets');
const shinchanPayloadPath = path.join(shinchanAssetsDir, 'skin_payload.js');
const shinchanBakPath = path.join(shinchanAssetsDir, 'skin_payload.shinchan.bak.js');
const selfBakPath = path.join(pluginRoot, 'assets', 'skin_payload.shinchan.bak.js');
const reapplyPyPath = path.join(configDir, 'reapply_i18n_skin.py');

function computeIntegrity(buf, blockSize = 4194304) {
  const fullHash = crypto.createHash('sha256').update(buf).digest('hex');
  const blocks = [];
  if (buf.length === 0) {
    blocks.push(crypto.createHash('sha256').update(Buffer.alloc(0)).digest('hex'));
  } else {
    for (let i = 0; i < buf.length; i += blockSize) {
      blocks.push(crypto.createHash('sha256').update(buf.subarray(i, i + blockSize)).digest('hex'));
    }
  }
  return {
    algorithm: 'SHA256',
    hash: fullHash,
    blockSize,
    blocks
  };
}

function checkJsSyntax(name, codeText) {
  const tmpFile = path.join(os.tmpdir(), `zerog_syntax_${name}_${process.pid}.js`);
  try {
    fs.writeFileSync(tmpFile, codeText, 'utf-8');
    execFileSync(process.execPath, ['--check', tmpFile], { stdio: 'pipe' });
    return true;
  } catch (err) {
    console.error(`[Zero-G Patch] ${name} 语法校验失败:`, err.stderr ? err.stderr.toString('utf-8') : err.message);
    return false;
  } finally {
    try {
      if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
    } catch (_) {}
  }
}

function readAsar(asarPath) {
  const buf = fs.readFileSync(asarPath);
  const payloadSize = buf.readUInt32LE(4);
  const jsonLen = buf.readUInt32LE(12);
  const header = JSON.parse(buf.subarray(16, 16 + jsonLen).toString('utf-8'));
  const baseOffset = 8 + payloadSize;

  const filesData = new Map();
  const packedNodes = [];

  function collect(dirObj, prefix = '') {
    const keys = Object.keys(dirObj).sort();
    for (const k of keys) {
      const node = dirObj[k];
      const rel = prefix ? `${prefix}/${k}` : k;
      if (node.files) {
        collect(node.files, rel);
      } else if (!node.unpacked) {
        const start = baseOffset + Number(node.offset);
        const end = start + Number(node.size);
        filesData.set(rel, Buffer.from(buf.subarray(start, end)));
        packedNodes.push([rel, node]);
      }
    }
  }

  collect(header.files);
  return { header, filesData, packedNodes };
}

function updateAsarEntry(header, filesData, packedNodes, relPath, contentBuf) {
  const parts = relPath.split('/');
  let cur = header.files;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur[parts[i]].files;
  }
  const fname = parts[parts.length - 1];
  if (cur[fname]) {
    const node = cur[fname];
    node.size = contentBuf.length;
    if ('integrity' in node) {
      node.integrity = computeIntegrity(contentBuf);
    }
  } else {
    const node = {
      size: contentBuf.length,
      offset: '0',
      integrity: computeIntegrity(contentBuf)
    };
    cur[fname] = node;
    packedNodes.push([relPath, node]);
  }
  filesData.set(relPath, contentBuf);
}

function writeAsar(outPath, header, filesData, packedNodes) {
  let curOffset = 0;
  for (const [rel, node] of packedNodes) {
    node.offset = String(curOffset);
    curOffset += node.size;
  }

  const newHeaderJson = Buffer.from(JSON.stringify(header), 'utf-8');
  const newJsonLen = newHeaderJson.length;
  const paddingLen = (4 - (newJsonLen % 4)) % 4;
  const paddedJson = Buffer.concat([newHeaderJson, Buffer.alloc(paddingLen, 0)]);
  const newHeaderSize = newJsonLen + 4 + paddingLen;
  const newPayloadSize = newHeaderSize + 4;

  const preHeader = Buffer.alloc(16);
  preHeader.writeUInt32LE(4, 0);
  preHeader.writeUInt32LE(newPayloadSize, 4);
  preHeader.writeUInt32LE(newHeaderSize, 8);
  preHeader.writeUInt32LE(newJsonLen, 12);

  const chunks = [preHeader, paddedJson];
  for (const [rel, node] of packedNodes) {
    const data = filesData.get(rel);
    if (!data || data.length !== node.size) {
      throw new Error(`ASAR 写入校验异常: ${rel}`);
    }
    chunks.push(data);
  }

  fs.writeFileSync(outPath, Buffer.concat(chunks));
}

function findAntigravityRoot() {
  const candidates = [
    path.join(localAppData, 'Programs', 'antigravity'),
    'C:/Program Files/Antigravity',
    'D:/Programs/antigravity'
  ];
  return candidates.find((p) => fs.existsSync(path.join(p, 'resources', 'app.asar')));
}

function findPythonExe() {
  const candidates = [
    path.join(localAppData, 'Programs', 'Python', 'Python312', 'python.exe'),
    path.join(localAppData, 'Programs', 'Python', 'Python311', 'python.exe'),
    path.join(localAppData, 'Programs', 'Python', 'Python313', 'python.exe'),
    'python',
    'py'
  ];
  for (const cmd of candidates) {
    try {
      if (cmd.includes(path.sep) && !fs.existsSync(cmd)) continue;
      execFileSync(cmd, ['--version'], { stdio: 'pipe' });
      return cmd;
    } catch (_) {}
  }
  return null;
}

function syncSkinPayload() {
  if (!fs.existsSync(zerogPayloadPath)) {
    throw new Error('缺少 Zero-G 主题载荷文件: ' + zerogPayloadPath);
  }
  const skinCode = fs.readFileSync(zerogPayloadPath, 'utf-8');
  if (!checkJsSyntax('zerog_os_payload', skinCode)) {
    throw new Error('Zero-G 主题载荷语法校验未通过');
  }

  fs.mkdirSync(shinchanAssetsDir, { recursive: true });
  if (fs.existsSync(shinchanPayloadPath) && !fs.existsSync(shinchanBakPath)) {
    const oldPayload = fs.readFileSync(shinchanPayloadPath, 'utf-8');
    if (!oldPayload.includes('data-zerog-skin') && !oldPayload.includes('__zerogStarfield')) {
      fs.copyFileSync(shinchanPayloadPath, shinchanBakPath);
      console.log('[Zero-G Patch] 已自动备份原蜡笔小新载荷至:', shinchanBakPath);
    } else if (fs.existsSync(selfBakPath)) {
      fs.copyFileSync(selfBakPath, shinchanBakPath);
    }
  } else if (!fs.existsSync(shinchanBakPath) && fs.existsSync(selfBakPath)) {
    fs.copyFileSync(selfBakPath, shinchanBakPath);
  }

  fs.writeFileSync(shinchanPayloadPath, skinCode, 'utf-8');
  console.log('[Zero-G Patch] 已同步主题载荷至:', shinchanPayloadPath);
  return skinCode;
}

function lockAutoUpdate(resDir) {
  try {
    const appStoragePath = path.join(appData, 'Antigravity', 'app_storage.json');
    let storageObj = {};
    if (fs.existsSync(appStoragePath)) {
      try {
        storageObj = JSON.parse(fs.readFileSync(appStoragePath, 'utf-8'));
      } catch (_) {}
    }
    storageObj.autoCheckForUpdates = 'false';
    fs.mkdirSync(path.dirname(appStoragePath), { recursive: true });
    fs.writeFileSync(appStoragePath, JSON.stringify(storageObj, null, 2), 'utf-8');

    const updateYml = path.join(resDir, 'app-update.yml');
    if (fs.existsSync(updateYml)) {
      fs.writeFileSync(updateYml, 'provider: generic\nurl: http://127.0.0.1:0/disabled\n', 'utf-8');
    }
    console.log('[Zero-G Patch] 已锁定防升级配置，避免更新覆盖主题。');
  } catch (err) {
    console.warn('[Zero-G Patch] 防升级配置跳过:', err.message);
  }
}

function patchAsarStandalone(agyRoot, skinCode) {
  const resDir = path.join(agyRoot, 'resources');
  const origAsar = path.join(resDir, 'app.asar');
  const newAsar = path.join(resDir, 'app.asar.new');
  const origFallbackBak = path.join(resDir, 'app.asar.orig.bak');

  const { header, filesData, packedNodes } = readAsar(origAsar);
  let ver = 'unknown';
  try {
    const pkgBuf = filesData.get('package.json');
    if (pkgBuf) {
      ver = JSON.parse(pkgBuf.toString('utf-8')).version || 'unknown';
    }
  } catch (_) {}

  const preloadBuf = filesData.get('dist/preload.js');
  if (!preloadBuf) {
    throw new Error('ASAR 包内未找到 dist/preload.js');
  }
  let preloadCode = preloadBuf.toString('utf-8');

  const verBak = path.join(resDir, `app.asar.bak_${ver}`);
  const hasPatch = preloadCode.includes('ANTIGRAVITY SHINCHAN SKIN START') || preloadCode.includes('ANTIGRAVITY I18N INLINE START');
  if (!hasPatch) {
    if (!fs.existsSync(verBak)) {
      fs.copyFileSync(origAsar, verBak);
      console.log('[Zero-G Patch] 已备份官方原包:', verBak);
    }
    if (!fs.existsSync(origFallbackBak)) {
      fs.copyFileSync(origAsar, origFallbackBak);
      console.log('[Zero-G Patch] 已备份通用原包:', origFallbackBak);
    }
  }

  lockAutoUpdate(resDir);

  const skinRegex = /\/\/ === ANTIGRAVITY SHINCHAN SKIN START ===[\s\S]*?\/\/ === ANTIGRAVITY SHINCHAN SKIN END ===/;
  if (skinRegex.test(preloadCode)) {
    preloadCode = preloadCode.replace(skinRegex, () => skinCode.trim());
  } else {
    preloadCode = preloadCode.trimEnd() + '\n\n' + skinCode.trim() + '\n';
  }

  if (!checkJsSyntax('preload_patched', preloadCode)) {
    throw new Error('注入后的 dist/preload.js 语法校验失败');
  }

  updateAsarEntry(header, filesData, packedNodes, 'dist/preload.js', Buffer.from(preloadCode, 'utf-8'));

  const updaterBuf = filesData.get('dist/updater.js');
  if (updaterBuf) {
    const uOrig = updaterBuf.toString('utf-8');
    const uPatched = uOrig.replace(/checkForUpdates\s*\([^)]*\)\s*\{/g, 'checkForUpdates() { return Promise.resolve(null); ');
    if (uPatched !== uOrig && checkJsSyntax('updater_patched', uPatched)) {
      updateAsarEntry(header, filesData, packedNodes, 'dist/updater.js', Buffer.from(uPatched, 'utf-8'));
    }
  }

  writeAsar(newAsar, header, filesData, packedNodes);
  const verify = readAsar(newAsar);
  const verifiedPreload = verify.filesData.get('dist/preload.js')?.toString('utf-8') || '';
  if (!verifiedPreload.includes('ANTIGRAVITY SHINCHAN SKIN START') || !verifiedPreload.includes('__zerogStarfield')) {
    throw new Error('app.asar.new 自检未通过');
  }
  console.log(`[Zero-G Patch] 独立通道已生成 v${ver} 主题核心包: ${newAsar} (${fs.statSync(newAsar).size} 字节)`);
}

function main() {
  const skinCode = syncSkinPayload();
  const agyRoot = findAntigravityRoot();
  if (!agyRoot) {
    throw new Error('未找到 Antigravity 客户端安装目录，请确认已安装桌面端。');
  }
  console.log('[Zero-G Patch] 定位到客户端目录:', agyRoot);

  if (fs.existsSync(reapplyPyPath)) {
    const pyExe = findPythonExe();
    if (pyExe) {
      console.log('[Zero-G Patch] 检测到本地汉化固化引擎，优先调用协同打包:', reapplyPyPath);
      execFileSync(pyExe, [reapplyPyPath], { stdio: 'inherit' });
      console.log('[Zero-G Patch] 协同打包完成（完整保留 v5.0 纯中文汉化）。');
      return;
    }
    console.warn('[Zero-G Patch] 检测到汉化引擎但未找到 Python，将使用纯 Node.js 独立通道保留现有补丁并更新皮肤。');
  }

  patchAsarStandalone(agyRoot, skinCode);
}

main();
