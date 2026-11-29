import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appData = process.env.APPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Roaming');
const portFile = path.join(appData, 'Antigravity', 'DevToolsActivePort');

if (!fs.existsSync(portFile)) {
  console.error('未检测到正在运行的 Antigravity 调试端口文件:', portFile);
  console.error('请以带远程调试端口方式重启客户端，或使用 reapply_i18n_skin.py 固化到 app.asar。');
  process.exit(1);
}

const port = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/)[0];
const skinCode = fs.readFileSync(path.join(__dirname, '..', 'assets', 'zerog_os_payload.js'), 'utf-8');

http.get(`http://127.0.0.1:${port}/json`, (res) => {
  let d = '';
  res.on('data', (c) => { d += c; });
  res.on('end', () => {
    const list = JSON.parse(d);
    const pages = list.filter((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (!pages.length) {
      console.error('未找到活动页面窗口');
      process.exit(1);
    }
    let done = 0;
    for (const p of pages) {
      const ws = new WebSocket(p.webSocketDebuggerUrl);
      ws.onopen = () => {
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: skinCode } }));
      };
      ws.onmessage = () => {
        console.log('已实时注入 Zero-G OS v3.0 星空主题至窗口:', p.title);
        ws.close();
        if (++done === pages.length) process.exit(0);
      };
      ws.onerror = (err) => {
        console.error('窗口注入失败:', p.title, err);
        if (++done === pages.length) process.exit(1);
      };
    }
  });
}).on('error', (e) => {
  console.error('连接调试端口失败:', e.message);
  process.exit(1);
});
