import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localAppData = process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Local');
const appData = process.env.APPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Roaming');
const tempDir = process.env.TEMP || path.join(localAppData, 'Temp');

// 1. 定位 Antigravity 安装目录
const possibleRoots = [
  path.join(localAppData, 'Programs', 'antigravity'),
  'C:/Program Files/Antigravity',
  'D:/Programs/antigravity'
];
const agyRoot = possibleRoots.find(p => fs.existsSync(path.join(p, 'resources', 'app.asar')));
if (!agyRoot) {
  console.error('未找到 Antigravity 安装目录，请确认已安装客户端。');
  process.exit(1);
}

console.log('定位到客户端目录:', agyRoot);
const resDir = path.join(agyRoot, 'resources');
const origAsar = path.join(resDir, 'app.asar');
const bakAsar = path.join(resDir, 'app.asar.orig.bak');
const newAsar = path.join(resDir, 'app.asar.new');
const workDir = path.join(tempDir, 'agy-skin-pack-work');

// 2. 封禁客户端自动升级
try {
  const appStoragePath = path.join(appData, 'Antigravity', 'app_storage.json');
  let storageObj = {};
  if (fs.existsSync(appStoragePath)) {
    storageObj = JSON.parse(fs.readFileSync(appStoragePath, 'utf-8'));
  }
  storageObj.autoCheckForUpdates = 'false';
  fs.mkdirSync(path.dirname(appStoragePath), { recursive: true });
  fs.writeFileSync(appStoragePath, JSON.stringify(storageObj, null, 2), 'utf-8');

  const updateYml = path.join(resDir, 'app-update.yml');
  if (fs.existsSync(updateYml)) {
    fs.writeFileSync(updateYml, 'provider: generic\nurl: http://127.0.0.1:0/disabled\n', 'utf-8');
  }
  console.log('已锁定自动升级配置。');
} catch (e) {
  console.warn('配置自动升级跳过:', e.message);
}

// 3. 备份原始 app.asar
if (!fs.existsSync(bakAsar)) {
  fs.copyFileSync(origAsar, bakAsar);
  console.log('已备份原始核心包至:', bakAsar);
}

// 4. 解包 app.asar
if (fs.existsSync(workDir)) {
  fs.rmSync(workDir, { recursive: true, force: true });
}
console.log('正在解包 app.asar...');
execSync(`npx --yes @electron/asar extract "${origAsar}" "${workDir}"`, { stdio: 'inherit' });

// 5. 注入皮肤代码到 dist/preload.js
const preloadFile = path.join(workDir, 'dist', 'preload.js');
if (!fs.existsSync(preloadFile)) {
  console.error('解包目录中未找到 dist/preload.js');
  process.exit(1);
}

let preloadContent = fs.readFileSync(preloadFile, 'utf-8');
const skinPayload = fs.readFileSync(path.join(__dirname, '..', 'assets', 'skin_payload.js'), 'utf-8');

const regex = /\/\/ === ANTIGRAVITY SHINCHAN SKIN START ===[\s\S]*?\/\/ === ANTIGRAVITY SHINCHAN SKIN END ===/;
if (regex.test(preloadContent)) {
  preloadContent = preloadContent.replace(regex, skinPayload);
} else {
  preloadContent += '\n' + skinPayload + '\n';
}
fs.writeFileSync(preloadFile, preloadContent, 'utf-8');

// 禁用 updater.js 里的自动检查
const updaterFile = path.join(workDir, 'dist', 'updater.js');
if (fs.existsSync(updaterFile)) {
  let uCode = fs.readFileSync(updaterFile, 'utf-8');
  uCode = uCode.replace(/checkForUpdates\s*\([^)]*\)\s*\{/g, 'checkForUpdates() { return Promise.resolve(null); ');
  fs.writeFileSync(updaterFile, uCode, 'utf-8');
}

// 6. 重新打包为 app.asar.new
console.log('正在重新打包核心包...');
execSync(`npx --yes @electron/asar pack "${workDir}" "${newAsar}" --unpack-dir "node_modules/chrome-devtools-mcp"`, { stdio: 'inherit' });
console.log('核心包生成完毕:', newAsar);
