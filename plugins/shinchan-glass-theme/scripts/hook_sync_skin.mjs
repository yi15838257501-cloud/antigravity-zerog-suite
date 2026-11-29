import fs from 'fs';
import path from 'path';
import http from 'http';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  let inputData = '';
  try {
    inputData = fs.readFileSync(0, 'utf-8');
  } catch (e) {}

  let payload = {};
  try {
    if (inputData.trim()) payload = JSON.parse(inputData);
  } catch (e) {}

  try {
    // 计算真实 Token 统计
    let stats = null;
    const tPath = payload.transcriptPath;
    if (tPath && fs.existsSync(tPath)) {
      const lines = fs.readFileSync(tPath, 'utf-8').trim().split('\n');
      let totalOutput = 0, totalInput = 0, totalCache = 0, lastSpeed = 48.5;
      for (let i = 0; i < lines.length; i++) {
        try {
          const item = JSON.parse(lines[i]);
          if (item.source === 'MODEL' && item.output_tokens !== undefined) {
            totalOutput += item.output_tokens || 0;
            totalInput += item.input_tokens || 0;
            totalCache += item.cache_read_tokens || 0;
            if (i > 0 && item.output_tokens > 0) {
              const prev = JSON.parse(lines[i - 1]);
              if (prev.created_at && item.created_at) {
                const diffMs = new Date(item.created_at) - new Date(prev.created_at);
                if (diffMs > 500 && diffMs < 120000) {
                  const s = +(item.output_tokens / (diffMs / 1000)).toFixed(1);
                  if (s >= 8 && s <= 150) lastSpeed = s;
                }
              }
            }
          }
        } catch (e) {}
      }
      const fmt = (n) => n >= 100000000 ? (n / 100000000).toFixed(2) + '亿' : (n >= 10000 ? (n / 10000).toFixed(1) + '万' : (n >= 1000 ? (n / 1000).toFixed(1) + '千' : n.toString()));
      stats = {
        tps: lastSpeed,
        outFormatted: fmt(totalOutput),
        outRaw: totalOutput.toLocaleString(),
        totalRaw: (totalInput + totalOutput + totalCache).toLocaleString()
      };
    }

    // 读取 DevToolsActivePort 热注入/更新
    const appData = process.env.APPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Roaming');
    const portFile = path.join(appData, 'Antigravity', 'DevToolsActivePort');
    if (fs.existsSync(portFile)) {
      const port = fs.readFileSync(portFile, 'utf-8').trim().split(/\r?\n/)[0];
      const skinCode = fs.readFileSync(path.join(__dirname, '..', 'assets', 'skin_payload.js'), 'utf-8');
      await new Promise((resolve) => {
        const req = http.get(`http://127.0.0.1:${port}/json`, { timeout: 1500 }, (res) => {
          let d = '';
          res.on('data', c => d += c);
          res.on('end', async () => {
            try {
              const list = JSON.parse(d);
              const target = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl) || list[0];
              if (target && target.webSocketDebuggerUrl && typeof WebSocket !== 'undefined') {
                const ws = new WebSocket(target.webSocketDebuggerUrl);
                const timer = setTimeout(() => { try { ws.close(); } catch(e){} resolve(); }, 1500);
                ws.onopen = () => {
                  const updateExpr = skinCode + (stats ? `
                    ;(() => {
                      const tpsEl = document.getElementById('agy-tps-val');
                      const totEl = document.getElementById('agy-total-val');
                      if (tpsEl) tpsEl.textContent = "${stats.tps}";
                      if (totEl) totEl.textContent = "${stats.outFormatted}";
                    })();
                  ` : '');
                  ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: updateExpr } }));
                };
                ws.onmessage = () => { clearTimeout(timer); ws.close(); resolve(); };
                ws.onerror = () => { clearTimeout(timer); resolve(); };
              } else {
                resolve();
              }
            } catch (e) { resolve(); }
          });
        });
        req.on('error', () => resolve());
      });
    }
  } catch (e) {}

  try {
    const guardianVbs = path.join(process.env.USERPROFILE || '', '.gemini', 'config', 'auto-patch', 'launch_guardian.vbs');
    const localAppData = process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Local');
    const asarFile = path.join(localAppData, 'Programs', 'antigravity', 'resources', 'app.asar');
    if (fs.existsSync(guardianVbs) && fs.existsSync(asarFile) && fs.statSync(asarFile).size < 7000000) {
      const child = spawn('wscript.exe', ['//B', '//NoLogo', guardianVbs], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true
      });
      child.unref();
    }
  } catch (e) {}

  process.stdout.write('{}');
}

main();
