import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(__dirname, '..');
const pluginsRoot = path.resolve(pluginRoot, '..');

const selfBackupPath = path.join(pluginRoot, 'assets', 'skin_payload.shinchan.bak.js');
const shinchanBackupPath = path.join(pluginsRoot, 'shinchan-glass-theme', 'assets', 'skin_payload.shinchan.bak.js');
const shinchanAssetsDir = path.join(pluginsRoot, 'shinchan-glass-theme', 'assets');
const shinchanTargetPath = path.join(shinchanAssetsDir, 'skin_payload.js');
const templatePath = path.join(pluginRoot, 'assets', 'zerog_os_template.js');
const starfieldPath = path.join(pluginRoot, 'assets', 'zerog_starfield.js');
const zerogOutputPath = path.join(pluginRoot, 'assets', 'zerog_os_payload.js');

const activeBackupPath = fs.existsSync(selfBackupPath)
  ? selfBackupPath
  : (fs.existsSync(shinchanBackupPath) ? shinchanBackupPath : null);

if (!activeBackupPath) {
  throw new Error('缺少小新原始备份文件，已检查: ' + selfBackupPath + ' 与 ' + shinchanBackupPath);
}
if (!fs.existsSync(templatePath)) {
  throw new Error('缺少 Zero-G 引擎模板文件: ' + templatePath);
}
if (!fs.existsSync(starfieldPath)) {
  throw new Error('缺少 Zero-G 星野引擎文件: ' + starfieldPath);
}

execFileSync(process.execPath, ['--check', starfieldPath], { stdio: 'inherit' });

const bakContent = fs.readFileSync(activeBackupPath, 'utf-8');
const mascotMatch = bakContent.match(/^\s*const\s+MASCOT_IMG\s*=\s*"data:image\/[^"]+";/m);
if (!mascotMatch) {
  throw new Error('未能在备份文件中提取完整的 const MASCOT_IMG 行');
}
const mascotLine = mascotMatch[0].trim();
if (mascotLine.length < 35000) {
  throw new Error('提取到的 MASCOT_IMG 长度异常，仅 ' + mascotLine.length + ' 字符');
}

const tplContent = fs.readFileSync(templatePath, 'utf-8');
const starfieldContent = fs.readFileSync(starfieldPath, 'utf-8').trim();
const placeholder = '/*__MASCOT_IMG_LINE__*/';
const starPlaceholder = '/*__STARFIELD_ENGINE__*/';
if (!tplContent.includes(placeholder)) {
  throw new Error('模板中缺少占位符: ' + placeholder);
}
if (!tplContent.includes(starPlaceholder)) {
  throw new Error('模板中缺少占位符: ' + starPlaceholder);
}

const finalPayload = tplContent
  .replace(placeholder, mascotLine)
  .replace(starPlaceholder, starfieldContent);
if (!finalPayload.startsWith('// === ANTIGRAVITY SHINCHAN SKIN START ===')) {
  throw new Error('生成载荷首行缺少 ANTIGRAVITY SHINCHAN SKIN START 锚点');
}
if (!finalPayload.trimEnd().endsWith('// === ANTIGRAVITY SHINCHAN SKIN END ===')) {
  throw new Error('生成载荷末行缺少 ANTIGRAVITY SHINCHAN SKIN END 锚点');
}

fs.writeFileSync(zerogOutputPath, finalPayload, 'utf-8');
execFileSync(process.execPath, ['--check', zerogOutputPath], { stdio: 'inherit' });

console.log('[Zero-G OS Build] 使用备份源文件:', activeBackupPath);
console.log('[Zero-G OS Build] 已提取完整 MASCOT_IMG (' + mascotLine.length + ' chars)');
console.log('[Zero-G OS Build] 已写入: ' + zerogOutputPath + ' (' + Buffer.byteLength(finalPayload, 'utf-8') + ' bytes)');

if (fs.existsSync(shinchanAssetsDir)) {
  fs.writeFileSync(shinchanTargetPath, finalPayload, 'utf-8');
  execFileSync(process.execPath, ['--check', shinchanTargetPath], { stdio: 'inherit' });
  console.log('[Zero-G OS Build] 已同步: ' + shinchanTargetPath + ' (' + Buffer.byteLength(finalPayload, 'utf-8') + ' bytes)');
}
