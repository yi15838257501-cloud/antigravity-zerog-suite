import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appData = process.env.APPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Roaming');
const portFile = path.join(appData, 'Antigravity', 'DevToolsActivePort');

if (!fs.existsSync(portFile)) {
  console.error('未检测到正在运行的 Antigravity 调试端口文件:', portFile);
  process.exit(1);
}

const port = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/)[0];
const skinCode = fs.readFileSync(path.join(__dirname, '..', 'assets', 'skin_payload.js'), 'utf-8');

http.get(`http://127.0.0.1:${port}/json`, (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const list = JSON.parse(d);
    const pages = list.filter(t => t.type === 'page' && t.webSocketDebuggerUrl);
    if (!pages.length) {
      console.error('未找到活动页面窗口');
      process.exit(1);
    }
    let done = 0;
    for (const p of pages) {
      const ws = new WebSocket(p.webSocketDebuggerUrl);
      ws.onopen = () => {
        const expr = `
          (() => {
            const old = document.getElementById('shinchan-antigravity-skin');
            if (old) old.remove();
            const oldStage = document.getElementById('shinchan-stage-root');
            if (oldStage) oldStage.remove();
            const oldWidget = document.getElementById('agy-token-widget');
            if (oldWidget) oldWidget.remove();
          })();
        ` + skinCode;
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: expr } }));
      };
      ws.onmessage = () => {
        console.log('已实时注入窗口:', p.title);
        ws.close();
        if (++done === pages.length) process.exit(0);
      };
    }
  });
});
