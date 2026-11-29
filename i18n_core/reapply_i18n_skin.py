# -*- coding: utf-8 -*-
"""
反重力工作台全版本自适应纯中文汉化 + 思考过程实时中译 + 蜡笔小新毛玻璃皮肤固化引擎 (v3.0)
特性：
1. 动态绑定当前 package.json 版本号备份原包（app.asar.bak_<ver>），绝不跨版本混用旧底包导致降级
2. 完整保留官方自动更新（不触碰 updater.js / app-update.yml / autoCheckForUpdates）
3. 同步注入 dist/i18n-injector.js (v5.0)、dist/preload.js (__agI18nBridge + 皮肤)、dist/ipcHandlers.js (i18n:translate-batch 纯中文翻译通道)、dist/main.js (plugin:// 钩子)、dist/tray.js、dist/menu.js
4. 全模块容错替换 + 独立 node --check 语法校验 + SHA256 integrity 重算
5. 支持 --check 严格校验所有 v5.0 模块齐全（齐全返回 0，缺失返回 2）
"""
import datetime
import glob
import hashlib
import json
import os
import shutil
import struct
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

RESOURCES_DIR = os.path.expandvars(r"%LOCALAPPDATA%\Programs\antigravity\resources")
TARGET_ASAR = os.path.join(RESOURCES_DIR, "app.asar")
NEW_ASAR = os.path.join(RESOURCES_DIR, "app.asar.new")
CONFIG_INJECTOR = os.path.join(os.path.expanduser("~"), ".gemini", "config", "i18n-injector.js")
SKIN_PAYLOAD_PATH = os.path.join(os.path.expanduser("~"), ".gemini", "config", "plugins", "shinchan-glass-theme", "assets", "skin_payload.js")
AUTO_PATCH_DIR = os.path.join(os.path.expanduser("~"), ".gemini", "config", "auto-patch")
LOG_FILE = os.path.join(AUTO_PATCH_DIR, "auto_patch.log")
NODE_EXE = r"C:\Program Files\nodejs\node.exe"
if not os.path.exists(NODE_EXE):
    NODE_EXE = "node"

os.makedirs(AUTO_PATCH_DIR, exist_ok=True)

EXTRA_DICT = {
    "Weekly limit": "每周限额",
    "5h limit": "5 小时限额",
    "5-hour limit": "5 小时限额",
    "Claude and GPT models": "克劳德与通用大模型",
    "View Usage": "查看用量",
    "Usage": "用量",
    "Unavailable": "不可用",
    "Notice": "提示",
}

IPC_TRANSLATE_BLOCK_V5 = r"""
    // === ANTIGRAVITY I18N TRANSLATE IPC START ===
    (() => {
        const _https = require('https');
        const _fsI18n = require('fs');
        const _pathI18n = require('path');
        const _cacheFile = _pathI18n.join(electron_1.app.getPath('userData'), 'i18n-auto-cache-v5.json');
        const _cache = new Map();
        const _inflight = new Map();
        let _saveTimer = null;

        try {
            if (_fsI18n.existsSync(_cacheFile)) {
                const raw = JSON.parse(_fsI18n.readFileSync(_cacheFile, 'utf8'));
                if (raw && typeof raw === 'object') {
                    for (const [k, v] of Object.entries(raw)) {
                        if (typeof v === 'string' && v) _cache.set(k, v);
                    }
                }
            }
        } catch (_) {}

        const _scheduleSave = () => {
            if (_saveTimer) return;
            _saveTimer = setTimeout(() => {
                _saveTimer = null;
                try {
                    if (_cache.size > 10000) {
                        const keys = Array.from(_cache.keys());
                        for (let i = 0; i < keys.length - 8500; i++) _cache.delete(keys[i]);
                    }
                    const obj = Object.fromEntries(_cache.entries());
                    _fsI18n.writeFileSync(_cacheFile, JSON.stringify(obj), 'utf8');
                } catch (_) {}
            }, 1200);
        };

        const _RESIDUAL_EN_MAP = [
            [/\bAntigravity\b/gi, '反重力工作台'],
            [/\bGemini\b/gi, '双子星'],
            [/\bClaude\b/gi, '克劳德'],
            [/\bVS\s*Code\b/gi, '代码编辑器'],
            [/\bGitHub\b/gi, '代码托管平台'],
            [/\bGoogle\s*Drive\b/gi, '谷歌云盘'],
            [/\bGoogle\b/gi, '谷歌'],
            [/\bWindows\b/gi, '微软系统'],
            [/\bPowerShell\b/gi, '系统终端'],
            [/\bPython\b/gi, '脚本语言'],
            [/\bNode\.?js\b/gi, '运行环境'],
            [/\bElectron\b/gi, '桌面框架'],
            [/\bChromium\b/gi, '浏览器内核'],
            [/\bChrome\b/gi, '谷歌浏览器'],
            [/\bEdge\b/gi, '微软浏览器'],
            [/\bPlaywright\b/gi, '浏览器自动化'],
            [/\bPhotoshop\b/gi, '图像处理软件'],
            [/\bActivity\s*Rail\b/gi, '活动导航栏'],
            [/\bDevTools\b/gi, '开发者工具'],
            [/\bShadow\s*DOM\b/gi, '影子文档树'],
            [/\bDOM\b/gi, '页面节点树'],
            [/\bIPC\b/gi, '进程通信'],
            [/\bMCP\b/gi, '扩展协议'],
            [/\bAPI\b/gi, '接口'],
            [/\bSDK\b/gi, '开发包'],
            [/\bCLI\b/gi, '命令行'],
            [/\bUI\b/gi, '界面'],
            [/\bUX\b/gi, '体验'],
            [/\bAI\b/gi, '人工智能'],
            [/\bLLM\b/gi, '大模型'],
            [/\bOCR\b/gi, '文字识别'],
            [/\bSQL\b/gi, '数据库'],
            [/\bURLs?\b/gi, '网址'],
            [/\bHTML\b/gi, '网页'],
            [/\bCSS\b/gi, '样式'],
            [/\bJavaScript\b/gi, '网页脚本'],
            [/\bTypeScript\b/gi, '类型脚本'],
            [/\bJSON\b/gi, '数据格式'],
            [/\bJS\b/gi, '脚本'],
            [/\bPDF\b/gi, '电子文档'],
            [/\bCSV\b/gi, '表格数据'],
            [/\bPPTX?\b/gi, '演示文稿'],
            [/\bExcel\b/gi, '电子表格'],
            [/\bWord\b/gi, '文档'],
            [/\bMarkdown\b/gi, '标记文档'],
            [/\bWSL\b/gi, '微软子系统'],
            [/\bSSH\b/gi, '远程连接'],
            [/\bGit\b/gi, '版本管理'],
            [/\bAuth\b/gi, '身份认证'],
            [/\bTokens?\b/gi, '字数'],
            [/\bBugs?\b/gi, '故障'],
            [/\bSkills?\b/gi, '技能'],
            [/\bHooks?\b/gi, '钩子'],
            [/\bPlugins?\b/gi, '插件'],
            [/\bAgents?\b/gi, '智能体'],
            [/\bSubagents?\b/gi, '子智能体'],
            [/\bModels?\b/gi, '模型'],
            [/\bPrompts?\b/gi, '提示词'],
            [/\bSandbox\b/gi, '沙盒'],
            [/\bSwarm\b/gi, '智能体群'],
            [/\bSidecar\b/gi, '扩展进程'],
            [/\bTurbo\b/gi, '极速'],
            [/\bNeon\b/gi, '霓虹'],
            [/\bHydrogen\b/gi, '氢能'],
            [/\bFlash\b/gi, '闪电'],
            [/\bPro\b/gi, '专业版'],
            [/\bExtra\s*High\b/gi, '超高'],
            [/\bXHigh\b/gi, '超高'],
            [/\bApp\b/gi, '应用'],
            [/\bConfig\b/gi, '配置'],
            [/\bCache\b/gi, '缓存'],
            [/\bLogs?\b/gi, '日志'],
            [/\bScripts?\b/gi, '脚本'],
            [/\bFiles?\b/gi, '文件'],
            [/\bPaths?\b/gi, '路径'],
            [/\bError\b/gi, '错误'],
            [/\bStatus\b/gi, '状态'],
            [/\bVersion\b/gi, '版本'],
            [/\bDefault\b/gi, '默认'],
            [/\bDebug\b/gi, '调试'],
            [/\bTrace\b/gi, '追踪'],
            [/\bSync\b/gi, '同步'],
            [/\bPatch\b/gi, '补丁'],
            [/\bAsar\b/gi, '资源包'],
            [/\bPreload\b/gi, '预加载'],
            [/\bMain\b/gi, '主进程'],
            [/\bTray\b/gi, '托盘'],
            [/\bMenu\b/gi, '菜单'],
            [/\bSettings?\b/gi, '设置'],
            [/\bBrowser\b/gi, '浏览器'],
            [/\bTerminal\b/gi, '终端'],
            [/\bTools?\b/gi, '工具'],
            [/\bCode\b/gi, '代码'],
            [/\bText\b/gi, '文本'],
            [/\bNode\b/gi, '节点'],
            [/\bTest\b/gi, '测试'],
            [/\bCheck\b/gi, '检查'],
            [/\bRun\b/gi, '运行'],
            [/\bRead\b/gi, '读取'],
            [/\bWrite\b/gi, '写入'],
            [/\bEdit\b/gi, '编辑'],
            [/\bSearch\b/gi, '搜索'],
            [/\bUpdate\b/gi, '更新'],
            [/\bDelete\b/gi, '删除'],
            [/\bCreate\b/gi, '创建'],
            [/\bOpen\b/gi, '打开'],
            [/\bClose\b/gi, '关闭'],
            [/\bStart\b/gi, '启动'],
            [/\bStop\b/gi, '停止'],
            [/\bAuto\b/gi, '自动'],
            [/\bCustom\b/gi, '自定义'],
            [/\bManual\b/gi, '手动'],
            [/\bEnable\b/gi, '启用'],
            [/\bDisable\b/gi, '禁用'],
            [/\bHigh\b/gi, '高'],
            [/\bLow\b/gi, '低'],
            [/\bMedium\b/gi, '中'],
            [/\bImage\b/gi, '图像'],
            [/\bSkin\b/gi, '皮肤'],
            [/\bTheme\b/gi, '主题'],
            [/\bWidget\b/gi, '挂件'],
            [/\bDialog\b/gi, '弹窗'],
            [/\bModal\b/gi, '浮窗'],
            [/\bPanel\b/gi, '面板'],
            [/\bTab\b/gi, '标签页'],
            [/\bButton\b/gi, '按钮'],
            [/\bInput\b/gi, '输入'],
            [/\bOutput\b/gi, '输出'],
            [/\bResult\b/gi, '结果'],
            [/\bData\b/gi, '数据'],
            [/\bList\b/gi, '列表'],
            [/\bItem\b/gi, '条目'],
            [/\bTask\b/gi, '任务'],
            [/\bStep\b/gi, '步骤'],
            [/\bTurn\b/gi, '轮次'],
            [/\bUser\b/gi, '用户'],
            [/\bSystem\b/gi, '系统'],
            [/\bProxy\b/gi, '代理'],
            [/\bNetwork\b/gi, '网络'],
            [/\bLocal\b/gi, '本地'],
            [/\bRemote\b/gi, '远程'],
            [/\bServer\b/gi, '服务端'],
            [/\bClient\b/gi, '客户端'],
            [/\bWindow\b/gi, '窗口'],
            [/\bScreen\b/gi, '屏幕'],
            [/\bFocus\b/gi, '焦点'],
            [/\bClick\b/gi, '点击'],
            [/\bScroll\b/gi, '滚动'],
            [/\bCopy\b/gi, '复制'],
            [/\bPaste\b/gi, '粘贴'],
            [/\bSave\b/gi, '保存'],
            [/\bLoad\b/gi, '加载'],
            [/\bFetch\b/gi, '拉取'],
            [/\bBuild\b/gi, '构建'],
            [/\bDeploy\b/gi, '部署'],
            [/\bInstall\b/gi, '安装'],
            [/\bRemove\b/gi, '移除'],
            [/\bAdd\b/gi, '添加'],
            [/\bSet\b/gi, '设置'],
            [/\bGet\b/gi, '获取'],
            [/\bTrue\b/gi, '是'],
            [/\bFalse\b/gi, '否'],
            [/\bNull\b/gi, '空'],
            [/\bNone\b/gi, '无'],
            [/\bOk\b/gi, '正常'],
            [/\bPass\b/gi, '通过'],
            [/\bFail\b/gi, '失败'],
            [/\bWarn\b/gi, '警告'],
            [/\bInfo\b/gi, '信息'],
            [/\bpx\b/g, '像素'],
            [/\bms\b/g, '毫秒'],
            [/\bKB\b/gi, '千字节'],
            [/\bMB\b/gi, '兆字节'],
            [/\bGB\b/gi, '吉字节'],
            [/\bAM\b/g, '上午'],
            [/\bPM\b/g, '下午'],
            [/\bv(\d+\.\d+(?:\.\d+)?)\b/gi, '第$1版'],
        ];

        const _polishZh = (en, zh, pureZh) => {
            if (!zh) return en;
            let res = zh
                .replace(/工作空间/g, '工作区')
                .replace(/沙箱/g, '沙盒')
                .replace(/子代理/g, '子智能体')
                .replace(/代理人|代理商/g, '智能体')
                .replace(/苹果酒/g, '开发环境')
                .replace(/回购协议/g, '代码仓库')
                .replace(/键绑定/g, '快捷键绑定')
                .replace(/边车/g, '扩展进程')
                .replace(/工件|人工制品/g, '产物')
                .replace(/反重力/g, '反重力');
            if (/agent/i.test(en) && !/proxy/i.test(en)) {
                res = res.replace(/代理(?!服务器)/g, '智能体');
            }
            if (pureZh) {
                for (let i = 0; i < _RESIDUAL_EN_MAP.length; i++) {
                    res = res.replace(_RESIDUAL_EN_MAP[i][0], _RESIDUAL_EN_MAP[i][1]);
                }
                // 清理反引号与常见后缀扩展名，让纯中文段落更自然
                res = res
                    .replace(/`/g, '')
                    .replace(/\.json\b/gi, '配置表')
                    .replace(/\.jsonl\b/gi, '记录表')
                    .replace(/\.py\b/gi, '脚本')
                    .replace(/\.mjs\b/gi, '模块脚本')
                    .replace(/\.js\b/gi, '脚本')
                    .replace(/\.ts\b/gi, '源码')
                    .replace(/\.ps1\b/gi, '终端脚本')
                    .replace(/\.md\b/gi, '说明文档')
                    .replace(/\.exe\b/gi, '程序')
                    .replace(/\.asar\b/gi, '资源包')
                    .replace(/\.db\b/gi, '数据库')
                    .replace(/\.log\b/gi, '日志')
                    .replace(/\.png\b/gi, '图片')
                    .replace(/\.jpg\b/gi, '图片')
                    .replace(/\.html\b/gi, '网页')
                    .replace(/\.css\b/gi, '样式表')
                    .replace(/\.txt\b/gi, '文本')
                    .replace(/\.xlsx\b/gi, '表格')
                    .replace(/\.vbs\b/gi, '启动脚本');
            }
            return res.replace(/\s{2,}/g, ' ').trim();
        };

        const _preprocessForPureZh = (str) => {
            // 去掉反引号外壳、将驼峰/下划线/连字符技术标识符拆成可翻译短语，以便谷歌翻译成地道纯中文
            return str
                .replace(/`([^`\n]{1,120})`/g, '$1')
                .replace(/([a-z])([A-Z])/g, '$1 $2')
                .replace(/([A-Za-z])_([A-Za-z])/g, '$1 $2')
                .replace(/--([a-zA-Z0-9-]+)/g, '$1');
        };

        // 首选主引擎：微软必应国内直连（Node https 天然直连国内宽带 IP，零机场 429，复用会话 Token 仅 ~250ms）
        let _bingSession = null;
        let _bingSessionPromise = null;
        const _BING_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0';

        const _httpsDirectReq = (urlStr, options = {}, postBody = null) => new Promise((resolve) => {
            try {
                const u = new URL(urlStr);
                const req = _https.request({
                    hostname: u.hostname,
                    port: u.port || 443,
                    path: u.pathname + u.search,
                    method: options.method || 'GET',
                    headers: options.headers || {},
                    timeout: options.timeout || 8000,
                }, (res) => {
                    let body = '';
                    res.setEncoding('utf8');
                    res.on('data', (c) => { body += c; });
                    res.on('end', () => resolve({ status: res.statusCode || 0, headers: res.headers, body }));
                });
                req.on('timeout', () => { try { req.destroy(); } catch (_) {} resolve(null); });
                req.on('error', () => resolve(null));
                if (postBody) req.write(postBody);
                req.end();
            } catch (_) {
                resolve(null);
            }
        });

        const _ensureBingSession = async (forceRefresh = false) => {
            if (!forceRefresh && _bingSession && Date.now() < _bingSession.expiresAt) {
                return _bingSession;
            }
            if (_bingSessionPromise) return _bingSessionPromise;
            _bingSessionPromise = (async () => {
                const resp = await _httpsDirectReq('https://cn.bing.com/translator', {
                    method: 'GET',
                    headers: { 'User-Agent': _BING_UA, 'Accept-Language': 'zh-CN,zh;q=0.9' },
                    timeout: 8000,
                });
                if (!resp || resp.status !== 200 || !resp.body) return null;
                const igM = resp.body.match(/IG:"([^"]+)"/);
                const pM = resp.body.match(/params_AbusePreventionHelper\s*=\s*\[(\d+),"([^"]+)"/);
                if (!igM || !pM) return null;
                const iidM = resp.body.match(/data-iid="(translator\.\d+)"/);
                const setCookies = resp.headers['set-cookie'] || [];
                const cookieStr = Array.isArray(setCookies)
                    ? setCookies.map((c) => c.split(';')[0]).join('; ')
                    : String(setCookies).split(';')[0];
                _bingSession = {
                    ig: igM[1],
                    key: pM[1],
                    token: pM[2],
                    iid: (iidM ? iidM[1] : 'translator.5028'),
                    seq: 1,
                    cookie: cookieStr,
                    expiresAt: Date.now() + 8 * 60 * 1000,
                };
                return _bingSession;
            })().finally(() => {
                _bingSessionPromise = null;
            });
            return _bingSessionPromise;
        };

        const _bingTranslateRaw = async (queryText) => {
            for (let attempt = 0; attempt < 2; attempt++) {
                const sess = await _ensureBingSession(attempt > 0);
                if (!sess) return null;
                const seq = sess.seq++;
                const url = `https://cn.bing.com/ttranslatev3?isVertical=1&&IG=${encodeURIComponent(sess.ig)}&IID=${encodeURIComponent(sess.iid)}.${seq}`;
                const form = new URLSearchParams({
                    fromLang: 'auto-detect',
                    text: queryText,
                    to: 'zh-Hans',
                    token: sess.token,
                    key: sess.key,
                    tryFetchingGenderDebiasedTranslations: 'true',
                }).toString();
                const resp = await _httpsDirectReq(url, {
                    method: 'POST',
                    headers: {
                        'User-Agent': _BING_UA,
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Content-Length': Buffer.byteLength(form),
                        'Referer': 'https://cn.bing.com/translator',
                        'Origin': 'https://cn.bing.com',
                        'Cookie': sess.cookie,
                    },
                    timeout: 8000,
                }, form);
                if (resp && resp.status === 200 && resp.body) {
                    try {
                        const data = JSON.parse(resp.body);
                        const txt = data?.[0]?.translations?.[0]?.text;
                        if (typeof txt === 'string' && txt.trim()) return txt;
                    } catch (_) {}
                }
                _bingSession = null;
            }
            return null;
        };

        const _parseGoogleResp = (body) => {
            try {
                const parsed = JSON.parse(body);
                const joined = Array.isArray(parsed?.[0])
                    ? parsed[0].map((p) => (p && typeof p[0] === 'string' ? p[0] : '')).join('')
                    : '';
                return joined || null;
            } catch (_) {
                return null;
            }
        };

        const _googleTranslateRaw = async (queryText) => {
            const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=zh-CN&dt=t&q=' + encodeURIComponent(queryText);
            if (electron_1.net && typeof electron_1.net.fetch === 'function') {
                try {
                    const ctrl = new AbortController();
                    const timer = setTimeout(() => ctrl.abort(), 6000);
                    try {
                        const resp = await electron_1.net.fetch(url, {
                            method: 'GET',
                            headers: { 'User-Agent': 'Mozilla/5.0' },
                            signal: ctrl.signal,
                        });
                        if (resp && resp.ok) {
                            const body = await resp.text();
                            const parsed = _parseGoogleResp(body);
                            if (parsed) return parsed;
                        }
                    } finally {
                        clearTimeout(timer);
                    }
                } catch (_) {}
            }
            return null;
        };

        const _httpTranslateRaw = async (queryText) => {
            const bingRes = await _bingTranslateRaw(queryText);
            if (bingRes) return bingRes;
            return _googleTranslateRaw(queryText);
        };

        // 如果首次翻译后仍残留孤立英文词（2字母以上），再对残留英文片段做一次精准补译
        const _secondPassPureZh = async (text) => {
            const remain = text.match(/[A-Za-z][A-Za-z0-9_-]{1,}/g);
            if (!remain || remain.length === 0) return text;
            const uniq = Array.from(new Set(remain)).slice(0, 12);
            const joined = uniq.map((w) => w.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ')).join('\n|||9902|||\n');
            const zhRes = await _httpTranslateRaw(joined);
            if (!zhRes) return text;
            const parts = zhRes.split(/\s*[|｜]{2,3}\s*9902\s*[|｜]{2,3}\s*/);
            if (parts.length !== uniq.length) return text;
            let out = text;
            for (let i = 0; i < uniq.length; i++) {
                const rep = _polishZh(uniq[i], parts[i].trim(), true);
                if (rep && !/[A-Za-z]{2,}/.test(rep)) {
                    const esc = uniq[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    out = out.replace(new RegExp(esc, 'g'), rep);
                }
            }
            return out;
        };

        const _translateOne = async (text, pureZh) => {
            const cacheKey = (pureZh ? 'P:' : 'N:') + text;
            if (_cache.has(cacheKey)) return _cache.get(cacheKey);
            if (_inflight.has(cacheKey)) return _inflight.get(cacheKey);
            const p = (async () => {
                const prepared = pureZh ? _preprocessForPureZh(text) : text;
                const rawZh = await _httpTranslateRaw(prepared);
                if (!rawZh) return text;
                let finalZh = _polishZh(text, rawZh, pureZh);
                if (pureZh && /[A-Za-z]{2,}/.test(finalZh)) {
                    finalZh = await _secondPassPureZh(finalZh);
                }
                if (finalZh && finalZh !== text) {
                    _cache.set(cacheKey, finalZh);
                    _scheduleSave();
                }
                return finalZh || text;
            })().finally(() => {
                _inflight.delete(cacheKey);
            });
            _inflight.set(cacheKey, p);
            return p;
        };

        const _translateList = async (items, pureZh) => {
            const out = new Array(items.length);
            const uncachedIdx = [];
            for (let i = 0; i < items.length; i++) {
                const s = items[i];
                const ck = (pureZh ? 'P:' : 'N:') + s;
                if (typeof s !== 'string' || !s.trim()) {
                    out[i] = s;
                } else if (_cache.has(ck)) {
                    out[i] = _cache.get(ck);
                } else {
                    uncachedIdx.push(i);
                }
            }
            if (uncachedIdx.length === 0) return out;

            const preparedList = uncachedIdx.map((idx) => (pureZh ? _preprocessForPureZh(items[idx]) : items[idx]));
            const sep = '\n|||9901|||\n';
            const combined = preparedList.join(sep);

            if (combined.length <= 1500 && uncachedIdx.length > 1) {
                const rawJoined = await _httpTranslateRaw(combined);
                if (rawJoined) {
                    const parts = rawJoined.split(/\s*[|｜]{2,3}\s*9901\s*[|｜]{2,3}\s*/);
                    if (parts.length === uncachedIdx.length) {
                        await Promise.all(uncachedIdx.map(async (idx, k) => {
                            const src = items[idx];
                            let finalZh = _polishZh(src, parts[k].trim(), pureZh);
                            if (pureZh && /[A-Za-z]{2,}/.test(finalZh)) {
                                finalZh = await _secondPassPureZh(finalZh);
                            }
                            out[idx] = finalZh || src;
                            if (finalZh && finalZh !== src) {
                                _cache.set((pureZh ? 'P:' : 'N:') + src, finalZh);
                            }
                        }));
                        _scheduleSave();
                        return out;
                    }
                }
            }

            await Promise.all(uncachedIdx.map(async (idx) => {
                out[idx] = await _translateOne(items[idx], pureZh);
            }));
            return out;
        };

        electron_1.ipcMain.handle('i18n:translate-batch', async (_event, payload) => {
            let texts = [];
            let pureZh = true;
            if (Array.isArray(payload)) {
                texts = payload;
            } else if (payload && Array.isArray(payload.texts)) {
                texts = payload.texts;
                pureZh = payload.pureZh !== false;
            } else {
                return [];
            }
            const safeList = texts.slice(0, 24).map((t) => (typeof t === 'string' ? t.slice(0, 1400) : ''));
            return _translateList(safeList, pureZh);
        });
    })();
    // === ANTIGRAVITY I18N TRANSLATE IPC END ===
"""


def log(msg: str):
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line)
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except Exception:
        pass


def compute_integrity(data: bytes, block_size: int = 4194304) -> dict:
    full_hash = hashlib.sha256(data).hexdigest()
    blocks = []
    if len(data) == 0:
        blocks.append(hashlib.sha256(b"").hexdigest())
    else:
        for i in range(0, len(data), block_size):
            blocks.append(hashlib.sha256(data[i : i + block_size]).hexdigest())
    return {
        "algorithm": "SHA256",
        "hash": full_hash,
        "blockSize": block_size,
        "blocks": blocks,
    }


def check_js_syntax(name: str, text: str) -> bool:
    tmp = os.path.join(AUTO_PATCH_DIR, f"_syntax_check_{name}_{os.getpid()}.js")
    try:
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
        res = subprocess.run(
            [NODE_EXE, "--check", tmp],
            capture_output=True,
            text=True,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        if res.returncode != 0:
            log(f"[WARN] {name} 语法校验未通过: {res.stderr.strip()}")
            return False
        return True
    finally:
        if os.path.exists(tmp):
            try:
                os.remove(tmp)
            except Exception:
                pass


def quick_read_asar_entry(asar_path: str, parts: list[str]) -> bytes | None:
    if not os.path.exists(asar_path):
        return None
    with open(asar_path, "rb") as f:
        f.read(4)
        payload_size = struct.unpack("<I", f.read(4))[0]
        f.read(4)
        json_len = struct.unpack("<I", f.read(4))[0]
        header = json.loads(f.read(json_len).decode("utf-8"))
        base_offset = 8 + payload_size
        node = header.get("files", {})
        for idx, p in enumerate(parts):
            if p not in node:
                return None
            node = node[p]
            if idx < len(parts) - 1:
                node = node.get("files", {})
        if node.get("unpacked"):
            return None
        f.seek(base_offset + int(node["offset"]))
        return f.read(node["size"])


def is_asar_patched(asar_path: str) -> tuple[bool, str]:
    pkg_bytes = quick_read_asar_entry(asar_path, ["package.json"])
    ver = "unknown"
    if pkg_bytes:
        try:
            ver = json.loads(pkg_bytes.decode("utf-8")).get("version", "unknown")
        except Exception:
            pass
    preload_bytes = quick_read_asar_entry(asar_path, ["dist", "preload.js"])
    ipc_bytes = quick_read_asar_entry(asar_path, ["dist", "ipcHandlers.js"])
    main_bytes = quick_read_asar_entry(asar_path, ["dist", "main.js"])
    if not preload_bytes or not ipc_bytes or not main_bytes:
        return False, ver
    ok = (
        b"ANTIGRAVITY I18N INLINE START" in preload_bytes
        and b"ANTIGRAVITY I18N BRIDGE START" in preload_bytes
        and b"ANTIGRAVITY SHINCHAN SKIN START" in preload_bytes
        and b"5.0.0" in preload_bytes
        and b"ANTIGRAVITY I18N TRANSLATE IPC START" in ipc_bytes
        and b"i18n:translate-batch" in ipc_bytes
        and b"ANTIGRAVITY I18N MAIN HOOK" in main_bytes
        and b"plugin://" in main_bytes
    )
    return ok, ver


def update_i18n_injector() -> str:
    with open(CONFIG_INJECTOR, "r", encoding="utf-8") as f:
        src = f.read()

    idx = src.find("const RAW_ZH_CN = ")
    if idx != -1:
        brace_start = src.find("{", idx)
        depth = 0
        in_str = False
        esc = False
        end_idx = -1
        for i in range(brace_start, len(src)):
            ch = src[i]
            if in_str:
                if esc:
                    esc = False
                elif ch == "\\":
                    esc = True
                elif ch == '"':
                    in_str = False
            else:
                if ch == '"':
                    in_str = True
                elif ch == "{":
                    depth += 1
                elif ch == "}":
                    depth -= 1
                    if depth == 0:
                        end_idx = i
                        break
        if end_idx != -1:
            raw_dict = json.loads(src[brace_start : end_idx + 1])
            changed = False
            for k, v in EXTRA_DICT.items():
                if raw_dict.get(k) != v:
                    raw_dict[k] = v
                    changed = True
            if changed:
                new_json = json.dumps(raw_dict, ensure_ascii=False, indent=2)
                candidate = src[:brace_start] + new_json + src[end_idx + 1 :]
                if check_js_syntax("i18n_dict", candidate):
                    src = candidate
                    with open(CONFIG_INJECTOR, "w", encoding="utf-8") as f:
                        f.write(src)

    if not check_js_syntax("i18n_injector", src):
        raise RuntimeError("i18n-injector.js 语法校验失败")
    return src


def update_skin_payload() -> str:
    with open(SKIN_PAYLOAD_PATH, "r", encoding="utf-8") as f:
        skin = f.read()
    if not check_js_syntax("skin_payload", skin):
        raise RuntimeError("skin_payload.js 语法校验失败")
    return skin


def read_asar(path: str):
    with open(path, "rb") as f:
        f.read(4)
        payload_size = struct.unpack("<I", f.read(4))[0]
        header_size = struct.unpack("<I", f.read(4))[0]
        json_len = struct.unpack("<I", f.read(4))[0]
        header = json.loads(f.read(json_len).decode("utf-8"))
        base_offset = 8 + payload_size

        files_data = {}
        packed_nodes = []

        def collect(d, prefix=""):
            for k in sorted(d.keys()):
                v = d[k]
                if "files" in v:
                    collect(v["files"], prefix + "/" + k)
                else:
                    rel = (prefix + "/" + k).lstrip("/")
                    if not v.get("unpacked"):
                        f.seek(base_offset + int(v["offset"]))
                        files_data[rel] = f.read(v["size"])
                        packed_nodes.append((rel, v))

        collect(header["files"])
        return header, files_data, packed_nodes


def update_entry(header, files_data, packed_nodes, rel_path: str, content_bytes: bytes):
    parts = rel_path.split("/")
    cur = header["files"]
    for p in parts[:-1]:
        cur = cur[p]["files"]
    fname = parts[-1]
    if fname in cur:
        node = cur[fname]
        node["size"] = len(content_bytes)
        if "integrity" in node:
            node["integrity"] = compute_integrity(content_bytes)
    else:
        node = {
            "size": len(content_bytes),
            "offset": "0",
            "integrity": compute_integrity(content_bytes),
        }
        cur[fname] = node
        packed_nodes.append((rel_path, node))
    files_data[rel_path] = content_bytes


def is_antigravity_running() -> bool:
    res = subprocess.run(
        ["tasklist", "/FI", "IMAGENAME eq Antigravity.exe", "/NH"],
        capture_output=True,
        text=True,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    return "Antigravity.exe" in (res.stdout or "")


def build_patched_asar(injector_code: str, skin_code: str) -> str:
    if not os.path.exists(TARGET_ASAR):
        raise FileNotFoundError(f"未找到 {TARGET_ASAR}")

    already_patched, cur_ver = is_asar_patched(TARGET_ASAR)
    ver_backup = os.path.join(RESOURCES_DIR, f"app.asar.bak_{cur_ver}")

    # 若还没有当前版本官方原包备份，先核查当前包是否未打旧补丁再备份
    cur_preload = quick_read_asar_entry(TARGET_ASAR, ["dist", "preload.js"]) or b""
    has_any_old_patch = b"ANTIGRAVITY I18N INLINE START" in cur_preload or b"ANTIGRAVITY SHINCHAN SKIN START" in cur_preload
    if not os.path.exists(ver_backup) and not has_any_old_patch:
        shutil.copy2(TARGET_ASAR, ver_backup)
        log(f"[+] 已备份 v{cur_ver} 官方原包 -> {ver_backup}")
        for old_bak in glob.glob(os.path.join(RESOURCES_DIR, "app.asar.bak_*")):
            if os.path.abspath(old_bak) != os.path.abspath(ver_backup):
                try:
                    os.remove(old_bak)
                    log(f"[*] 已清理旧版本备份: {os.path.basename(old_bak)}")
                except Exception:
                    pass

    source_asar = ver_backup if os.path.exists(ver_backup) else TARGET_ASAR
    log(f"[*] 正在构建 v{cur_ver} v5.0 纯中文整合包，使用底包: {os.path.basename(source_asar)}")

    header, files_data, packed_nodes = read_asar(source_asar)

    # 1. 写入 dist/i18n-injector.js
    update_entry(header, files_data, packed_nodes, "dist/i18n-injector.js", injector_code.encode("utf-8"))

    # 2. 更新 dist/preload.js（容错汉化通知 + 暴露 __agI18nBridge + 幂等注入 I18N 与皮肤）
    preload_orig = files_data["dist/preload.js"].decode("utf-8")
    preload_core = preload_orig
    for marker in ("// === ANTIGRAVITY I18N INLINE START ===", "// === ANTIGRAVITY SHINCHAN SKIN START ==="):
        if marker in preload_core:
            preload_core = preload_core[: preload_core.find(marker)].rstrip()

    if "_trNotifPreload" not in preload_core:
        target_p = "const notificationAPI = {\n    send: (options) => electron_1.ipcRenderer.invoke('notification:send', options),"
        if target_p not in preload_core and target_p.replace("\n", "\r\n") in preload_core:
            target_p = target_p.replace("\n", "\r\n")
        if target_p in preload_core:
            repl_p = """const _trNotifPreload = (text) => {
    if (!text || typeof text !== 'string') return text;
    if (text.startsWith('Agent finished: ')) return '任务已完成：' + text.substring(16);
    if (text === 'Agent finished') return '任务已完成';
    if (text.includes('Requesting your permission in Terminal:')) return '终端需要您的授权：';
    if (text.includes('Requesting your permission to open URL:')) return '打开网址需要您的授权：';
    if (text.includes('Requesting your permission:')) return '操作需要您的授权：';
    if (text.includes('The agent has questions for you:')) return '助手有多个问题需要您确认：';
    if (text.includes('The agent has a question for you:')) return '助手有问题需要您确认：';
    if (text.includes('Click to respond to the questions.')) return '点击前往回复助手问题';
    if (text.includes('Click to respond to the question.')) return '点击前往回复助手问题';
    if (text.includes('Action requires your attention')) return '需要您关注并确认';
    if (text.includes('The agent is waiting for your input.')) return '助手正在等待您的输入';
    if (text.startsWith('Command: ')) return '命令：' + text.substring(9);
    if (text.startsWith('URL: ')) return '网址：' + text.substring(5);
    return text;
};
const notificationAPI = {
    send: (options) => {
        if (options) {
            if (options.title) options.title = _trNotifPreload(options.title);
            if (options.body) options.body = _trNotifPreload(options.body);
        }
        return electron_1.ipcRenderer.invoke('notification:send', options);
    },"""
            cand = preload_core.replace(target_p, repl_p, 1)
            if check_js_syntax("preload_notif", cand):
                preload_core = cand

    bridge_start = "// === ANTIGRAVITY I18N BRIDGE START ==="
    bridge_end = "// === ANTIGRAVITY I18N BRIDGE END ==="
    bridge_code = (
        bridge_start + "\n"
        + "try { electron_1.contextBridge.exposeInMainWorld('__agI18nBridge', { translateBatch: (payload) => electron_1.ipcRenderer.invoke('i18n:translate-batch', payload) }); } catch (_eb) {}\n"
        + bridge_end
    )
    if bridge_start in preload_core and bridge_end in preload_core:
        a = preload_core.find(bridge_start)
        b = preload_core.find(bridge_end) + len(bridge_end)
        preload_core = preload_core[:a] + bridge_code + preload_core[b:]
    else:
        anchor = "electron_1.contextBridge.exposeInMainWorld('nativeNotifications', notificationAPI);"
        if anchor in preload_core:
            preload_core = preload_core.replace(anchor, anchor + "\n" + bridge_code, 1)

    i18n_block = (
        "\n\n// === ANTIGRAVITY I18N INLINE START ===\n"
        "try {\n"
        "const __AG_PRELOAD_IPC_INVOKE__ = (ch, ...args) => electron_1.ipcRenderer.invoke(ch, ...args);\n"
        + injector_code
        + "\n} catch (_e) { console.error('[preload i18n error]', _e); }\n"
        "// === ANTIGRAVITY I18N INLINE END ===\n\n"
    )
    new_preload = preload_core.rstrip() + i18n_block + skin_code.strip() + "\n"
    if not check_js_syntax("preload_final", new_preload):
        raise RuntimeError("preload.js 注入后语法校验失败")
    update_entry(header, files_data, packed_nodes, "dist/preload.js", new_preload.encode("utf-8"))

    # 3. 容错更新 dist/ipcHandlers.js（通知/弹窗汉化 + 实时纯中文翻译通道）
    if "dist/ipcHandlers.js" in files_data:
        ipc_orig = files_data["dist/ipcHandlers.js"].decode("utf-8")
        ipc_cand = ipc_orig
        if "_translateNotificationText" not in ipc_cand:
            target_ipc = (
                "        const notification = new electron_1.Notification({\n"
                "            title: remote\n"
                "                ? truncate(remoteTitle ? `${label}: ${remoteTitle}` : label, MAX_NOTIFICATION_TITLE)\n"
                "                : options.title,\n"
                "            body: remote\n"
                "                ? truncate(options?.body, MAX_NOTIFICATION_BODY)\n"
                "                : options.body,\n"
                "            silent: options?.silent ?? false,\n"
                "        });"
            )
            if target_ipc not in ipc_cand and target_ipc.replace("\n", "\r\n") in ipc_cand:
                target_ipc = target_ipc.replace("\n", "\r\n")
            if target_ipc in ipc_cand:
                repl_ipc = """        const _translateNotificationText = (text) => {
            if (!text || typeof text !== 'string') return text;
            if (text.startsWith('Agent finished: ')) return '任务已完成：' + text.substring(16);
            if (text === 'Agent finished') return '任务已完成';
            if (text.includes('Requesting your permission in Terminal:')) return '终端需要您的授权：';
            if (text.includes('Requesting your permission to open URL:')) return '打开网址需要您的授权：';
            if (text.includes('Requesting your permission:')) return '操作需要您的授权：';
            if (text.includes('The agent has questions for you:')) return '助手有多个问题需要您确认：';
            if (text.includes('The agent has a question for you:')) return '助手有问题需要您确认：';
            if (text.includes('Click to respond to the questions.')) return '点击前往回复助手问题';
            if (text.includes('Click to respond to the question.')) return '点击前往回复助手问题';
            if (text.includes('Action requires your attention')) return '需要您关注并确认';
            if (text.includes('The agent is waiting for your input.')) return '助手正在等待您的输入';
            if (text.startsWith('Command: ')) return '命令：' + text.substring(9);
            if (text.startsWith('URL: ')) return '网址：' + text.substring(5);
            return text;
        };
        const notification = new electron_1.Notification({
            title: remote
                ? truncate(remoteTitle ? `${label}: ${_translateNotificationText(remoteTitle)}` : label, MAX_NOTIFICATION_TITLE)
                : _translateNotificationText(options.title),
            body: remote
                ? truncate(_translateNotificationText(options?.body), MAX_NOTIFICATION_BODY)
                : _translateNotificationText(options.body),
            silent: options?.silent ?? false,
        });"""
                ipc_cand = ipc_cand.replace(target_ipc, repl_ipc, 1)

        # 注入或更新 i18n:translate-batch IPC
        tr_start = "// === ANTIGRAVITY I18N TRANSLATE IPC START ==="
        tr_end = "// === ANTIGRAVITY I18N TRANSLATE IPC END ==="
        if tr_start in ipc_cand and tr_end in ipc_cand:
            a = ipc_cand.find(tr_start)
            b = ipc_cand.find(tr_end) + len(tr_end)
            ipc_cand = ipc_cand[:a] + IPC_TRANSLATE_BLOCK_V5.strip() + ipc_cand[b:]
        else:
            anchor_wcv = "    (0, wcvIpcHandlers_1.registerWcvIpcHandlers)(undefined, undefined, storageManager);"
            if anchor_wcv in ipc_cand:
                ipc_cand = ipc_cand.replace(anchor_wcv, IPC_TRANSLATE_BLOCK_V5 + "\n" + anchor_wcv, 1)
            else:
                # 兼容未来版本锚点变化：直接插在 registerIpcHandlers 函数体的 return 前或开头
                anchor_reg = "function registerIpcHandlers(storageManager, deps = {}) {"
                if anchor_reg in ipc_cand:
                    ipc_cand = ipc_cand.replace(anchor_reg, anchor_reg + "\n" + IPC_TRANSLATE_BLOCK_V5, 1)

        ipc_cand = ipc_cand.replace("title: 'Open workspace'", "title: '打开工作区'")
        ipc_cand = ipc_cand.replace("title: 'Open workspaces'", "title: '打开多个工作区'")
        ipc_cand = ipc_cand.replace("electron_1.dialog.showErrorBox('Cannot open folder'", "electron_1.dialog.showErrorBox('无法打开文件夹'")
        ipc_cand = ipc_cand.replace("message: 'Folder is on the Windows filesystem'", "message: '该文件夹位于微软系统文件目录中'")
        if not check_js_syntax("ipcHandlers", ipc_cand):
            raise RuntimeError("ipcHandlers.js 语法校验失败")
        update_entry(header, files_data, packed_nodes, "dist/ipcHandlers.js", ipc_cand.encode("utf-8"))

    # 4. 容错更新 dist/main.js
    if "dist/main.js" in files_data:
        main_orig = files_data["dist/main.js"].decode("utf-8")
        main_core = main_orig
        if "// === ANTIGRAVITY I18N MAIN HOOK ===" in main_core:
            main_core = main_core[: main_core.find("// === ANTIGRAVITY I18N MAIN HOOK ===")].rstrip()

        main_cand = main_core
        main_cand = main_cand.replace("label: 'No agents running'", "label: '暂无运行中的智能体'")
        main_cand = main_cand.replace("label: `Open ${electron_1.app.getName()}`", "label: '打开反重力工作台'")
        main_cand = main_cand.replace("label: 'Quit'", "label: '退出'")
        main_cand = main_cand.replace("label: 'New Window'", "label: '新建窗口'")
        main_cand = main_cand.replace("buttons: ['Cancel', 'Quit']", "buttons: ['取消', '退出']")
        main_cand = main_cand.replace("title: 'Confirm Quit'", "title: '确认退出'")
        main_cand = main_cand.replace("message: 'Are you sure you want to quit?'", "message: '确定要退出吗？'")
        main_cand = main_cand.replace("detail: 'There may be agents or background tasks running.'", "detail: '当前可能仍有智能体或后台任务正在运行。'")
        if not check_js_syntax("main_labels", main_cand):
            main_cand = main_core

        main_hook = """

// === ANTIGRAVITY I18N MAIN HOOK ===
try {
  const { app: _i18nApp } = require('electron');
  const _fs = require('fs');
  const _path = require('path');
  const _i18nFile = _path.join(__dirname, 'i18n-injector.js');
  if (_fs.existsSync(_i18nFile)) {
    const _i18nCode = _fs.readFileSync(_i18nFile, 'utf8');
    const _isLocalUi = (_wc) => {
      try {
        if (!_wc || _wc.isDestroyed()) return false;
        const u = _wc.getURL() || '';
        return (
          u.startsWith('https://127.0.0.1') ||
          u.startsWith('http://127.0.0.1') ||
          u.startsWith('https://localhost') ||
          u.startsWith('http://localhost') ||
          u.startsWith('plugin://') ||
          u.startsWith('file://')
        );
      } catch (_) {
        return false;
      }
    };
    const _inject = (_wc) => {
      if (_isLocalUi(_wc)) {
        _wc.executeJavaScript(_i18nCode).catch(() => {});
      }
    };
    _i18nApp.on('web-contents-created', (_event, _contents) => {
      _contents.on('dom-ready', () => _inject(_contents));
      _contents.on('did-finish-load', () => _inject(_contents));
      _contents.on('did-navigate', () => _inject(_contents));
      _contents.on('did-navigate-in-page', () => _inject(_contents));
    });
  }
} catch (_err) {
  console.error('[i18n main hook error]', _err);
}
// === ANTIGRAVITY I18N MAIN HOOK END ===
"""
        main_final = main_cand.rstrip() + main_hook
        if check_js_syntax("main_final", main_final):
            update_entry(header, files_data, packed_nodes, "dist/main.js", main_final.encode("utf-8"))

    # 5. 容错更新 dist/tray.js
    if "dist/tray.js" in files_data:
        tray_orig = files_data["dist/tray.js"].decode("utf-8")
        old_tray_block = (
            "            countItem.label =\n"
            "                (count > 0 ? `${count}` : 'No') +\n"
            "                    ' agent' +\n"
            "                    (count === 1 ? '' : 's') +\n"
            "                    ' running';"
        )
        if old_tray_block not in tray_orig and old_tray_block.replace("\n", "\r\n") in tray_orig:
            old_tray_block = old_tray_block.replace("\n", "\r\n")
        if old_tray_block in tray_orig:
            tray_cand = tray_orig.replace(
                old_tray_block,
                "            countItem.label = count > 0 ? `${count} 个智能体运行中` : '暂无运行中的智能体';",
                1,
            )
            if check_js_syntax("tray", tray_cand):
                update_entry(header, files_data, packed_nodes, "dist/tray.js", tray_cand.encode("utf-8"))

    # 6. 容错更新 dist/menu.js
    if "dist/menu.js" in files_data:
        menu_orig = files_data["dist/menu.js"].decode("utf-8")
        menu_cand = (
            menu_orig.replace("label: 'New Window'", "label: '新建窗口'")
            .replace("label: 'Docs'", "label: '帮助文档'")
            .replace("label: 'Connect to WSL'", "label: '连接到微软子系统'")
            .replace("label: 'Reopen Locally'", "label: '在本地重新打开'")
        )
        if check_js_syntax("menu", menu_cand):
            update_entry(header, files_data, packed_nodes, "dist/menu.js", menu_cand.encode("utf-8"))

    # 7. 重新打包并写入 app.asar.new
    cur_offset = 0
    for rel, node in packed_nodes:
        node["offset"] = str(cur_offset)
        cur_offset += node["size"]

    new_header_json = json.dumps(header, separators=(",", ":")).encode("utf-8")
    new_json_len = len(new_header_json)
    padding_len = (4 - (new_json_len % 4)) % 4
    padded_json = new_header_json + (b"\x00" * padding_len)
    new_header_size = new_json_len + 4 + padding_len
    new_payload_size = new_header_size + 4

    buf = bytearray()
    buf.extend(struct.pack("<IIII", 4, new_payload_size, new_header_size, new_json_len))
    buf.extend(padded_json)
    for rel, node in packed_nodes:
        data = files_data[rel]
        assert len(data) == node["size"], f"{rel} 大小不一致"
        buf.extend(data)

    with open(NEW_ASAR, "wb") as f:
        f.write(buf)

    ok_new, ver_new = is_asar_patched(NEW_ASAR)
    if not ok_new:
        raise RuntimeError("生成的 app.asar.new 自检未通过")

    log(f"[PASS] v{ver_new} 纯中文 v5.0 整合包已生成: {NEW_ASAR} ({len(buf):,} 字节, {len(packed_nodes)} 个内嵌文件)")

    if not is_antigravity_running():
        os.replace(NEW_ASAR, TARGET_ASAR)
        log(f"[PASS] 客户端未运行，已直接原位替换 {TARGET_ASAR}")
        return TARGET_ASAR

    return NEW_ASAR


def main():
    if "--check" in sys.argv:
        patched, ver = is_asar_patched(TARGET_ASAR)
        print(f"VERSION={ver} PATCHED={patched}")
        sys.exit(0 if patched else 2)

    inj = update_i18n_injector()
    skin = update_skin_payload()
    build_patched_asar(inj, skin)


if __name__ == "__main__":
    main()
