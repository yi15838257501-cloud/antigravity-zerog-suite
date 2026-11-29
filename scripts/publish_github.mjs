import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

// GitHub CLI 官方公开 OAuth Device Flow Client ID（仅申请最小 public_repo 权限，内存态使用，绝不落盘或打印 Token）
const OAUTH_CLIENT_ID = '178c6fc778ccc68e1d6a';
const DEFAULT_REPO_NAME = process.env.ZEROG_GITHUB_REPO || 'antigravity-zerog-suite';
const RELEASE_TAG = 'v3.0.0';
const IGNORE_DIRS = new Set(['.git', 'node_modules', '__pycache__', 'dist_release']);
const IGNORE_FILES = new Set(['.DS_Store', 'Thumbs.db']);

function parseArgs(argv) {
  let repoName = DEFAULT_REPO_NAME;
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--repo' && argv[i + 1]) {
      repoName = argv[++i].trim();
    }
  }
  return { repoName };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function openUrlAndCopyCode(verifyUrl, userCode) {
  if (process.platform === 'win32') {
    try {
      execFileSync('powershell.exe', [
        '-NoProfile',
        '-NonInteractive',
        '-Command',
        'Set-Clipboard -Value $env:GH_DEV_CODE'
      ], { stdio: 'ignore', env: { ...process.env, GH_DEV_CODE: userCode } });
    } catch (_) {}
    try {
      const child = spawn('cmd.exe', ['/c', 'start', '', verifyUrl], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true
      });
      child.unref();
    } catch (_) {}
  }
}

async function authenticateViaDeviceFlow() {
  const existing = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (existing && existing.trim()) {
    return existing.trim();
  }

  const codeRes = await fetch('https://github.com/login/device/code', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'antigravity-zerog-suite-publisher/3.0'
    },
    body: new URLSearchParams({
      client_id: OAUTH_CLIENT_ID,
      scope: 'public_repo'
    }).toString()
  });

  if (!codeRes.ok) {
    throw new Error(`申请 GitHub Device Code 失败 (HTTP ${codeRes.status})`);
  }
  const codeData = await codeRes.json();
  const verifyUrl = codeData.verification_uri || 'https://github.com/login/device';
  const userCode = codeData.user_code;
  const deviceCode = codeData.device_code;
  let intervalSec = Number(codeData.interval || 5);
  const expiresAt = Date.now() + Number(codeData.expires_in || 900) * 1000;

  openUrlAndCopyCode(verifyUrl, userCode);
  console.log(`DEVICE_VERIFY_URL=${verifyUrl}`);
  console.log(`DEVICE_USER_CODE=${userCode}`);
  console.log('[AUTH] 已自动复制 8 位授权码到剪贴板并打开浏览器，请在页面粘贴后点击 Authorize 完成一次登录...');

  while (Date.now() < expiresAt) {
    await sleep((intervalSec + 1) * 1000);
    const pollRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'antigravity-zerog-suite-publisher/3.0'
      },
      body: new URLSearchParams({
        client_id: OAUTH_CLIENT_ID,
        device_code: deviceCode,
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code'
      }).toString()
    });
    const pollData = await pollRes.json();
    if (pollData.access_token) {
      console.log('[AUTH] GitHub 授权成功。');
      return pollData.access_token;
    }
    if (pollData.error === 'slow_down') {
      intervalSec += 5;
      continue;
    }
    if (pollData.error === 'authorization_pending') {
      continue;
    }
    throw new Error(`GitHub 授权中断: ${pollData.error_description || pollData.error}`);
  }
  throw new Error('GitHub 设备码已过期，请重新运行发布脚本。');
}

async function ghApi(token, method, apiPath, bodyObj = null) {
  const url = apiPath.startsWith('https://') ? apiPath : `https://api.github.com${apiPath}`;
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'antigravity-zerog-suite-publisher/3.0'
  };
  let body;
  if (bodyObj !== null) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(bodyObj);
  }
  const res = await fetch(url, { method, headers, body });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch (_) {}
  return { ok: res.ok, status: res.status, data: json, raw: text };
}

function collectRepoFiles(dir, prefix = '') {
  const out = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      out.push(...collectRepoFiles(path.join(dir, entry.name), prefix ? `${prefix}/${entry.name}` : entry.name));
    } else if (entry.isFile()) {
      if (IGNORE_FILES.has(entry.name) || entry.name.endsWith('.log') || entry.name.endsWith('.pyc')) continue;
      out.push({
        relPath: prefix ? `${prefix}/${entry.name}` : entry.name,
        absPath: path.join(dir, entry.name)
      });
    }
  }
  return out;
}

function replaceOwnerPlaceholders(login) {
  for (const rel of ['README.md', 'install.ps1']) {
    const p = path.join(repoRoot, rel);
    if (!fs.existsSync(p)) continue;
    const oldText = fs.readFileSync(p, 'utf8');
    if (oldText.includes('__GITHUB_OWNER__')) {
      fs.writeFileSync(p, oldText.replaceAll('__GITHUB_OWNER__', login), 'utf8');
      console.log(`[PREP] 已回填用户名至 ${rel}`);
    }
  }
}

function buildReleaseZip(files, login, repoName) {
  const stageDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zerog-gh-release-'));
  const pkgFolder = path.join(stageDir, `${repoName}-${RELEASE_TAG}`);
  for (const f of files) {
    const dst = path.join(pkgFolder, ...f.relPath.split('/'));
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(f.absPath, dst);
  }
  const zipPath = path.join(stageDir, `${repoName}-${RELEASE_TAG}.zip`);

  // 优先用 Python zipfile 保证中文批处理文件名完美 UTF-8；无 Python 时回退 PowerShell Compress-Archive
  let packedByPy = false;
  const pyScript = [
    'import os, zipfile, pathlib',
    `root = pathlib.Path(r"${pkgFolder}")`,
    `out = pathlib.Path(r"${zipPath}")`,
    'with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:',
    '    for p in sorted(root.rglob("*")):',
    '        if p.is_file():',
    '            zf.write(p, f"' + `${repoName}-${RELEASE_TAG}` + '/" + p.relative_to(root).as_posix())'
  ].join('\n');

  for (const pyCmd of [
    path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Python', 'Python312', 'python.exe'),
    'python',
    'py'
  ]) {
    try {
      if (pyCmd.includes(path.sep) && !fs.existsSync(pyCmd)) continue;
      execFileSync(pyCmd, ['-c', pyScript], { stdio: 'pipe' });
      if (fs.existsSync(zipPath)) {
        packedByPy = true;
        break;
      }
    } catch (_) {}
  }

  if (!packedByPy) {
    execFileSync('powershell.exe', [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      'Compress-Archive -Path $env:ZG_SRC -DestinationPath $env:ZG_ZIP -Force'
    ], { stdio: 'inherit', env: { ...process.env, ZG_SRC: pkgFolder, ZG_ZIP: zipPath } });
  }

  const buf = fs.readFileSync(zipPath);
  return { stageDir, zipPath, zipName: `${repoName}-${RELEASE_TAG}.zip`, buf };
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= items.length) break;
      results[i] = await fn(items[i], i);
    }
  }
  const workers = [];
  for (let w = 0; w < Math.min(concurrency, items.length); w++) {
    workers.push(worker());
  }
  await Promise.all(workers);
  return results;
}

async function main() {
  const { repoName } = parseArgs(process.argv);
  const token = await authenticateViaDeviceFlow();

  const userRes = await ghApi(token, 'GET', '/user');
  if (!userRes.ok || !userRes.data?.login) {
    throw new Error(`读取 GitHub 用户信息失败 (HTTP ${userRes.status})`);
  }
  const login = userRes.data.login;
  console.log(`[REPO] 当前登录账号: ${login}`);

  replaceOwnerPlaceholders(login);

  // 检查仓库是否存在，不存在则自动创建公共仓库
  let repoRes = await ghApi(token, 'GET', `/repos/${login}/${repoName}`);
  if (repoRes.status === 404) {
    console.log(`[REPO] 正在创建公共仓库 ${login}/${repoName} ...`);
    repoRes = await ghApi(token, 'POST', '/user/repos', {
      name: repoName,
      description: 'Zero-G OS v3.0 零重力深空星野五合一主题 + Antigravity 桌面端插件与防冲突中文汉化一键换机套件',
      private: false,
      auto_init: true
    });
    if (!repoRes.ok) {
      throw new Error(`创建公共仓库失败 (HTTP ${repoRes.status}): ${repoRes.raw}`);
    }
    await sleep(2500);
  } else if (!repoRes.ok) {
    throw new Error(`查询仓库失败 (HTTP ${repoRes.status}): ${repoRes.raw}`);
  } else if (repoRes.data.private) {
    console.log('[REPO] 检测到目标仓库为私有，正在转为公共仓...');
    const visRes = await ghApi(token, 'PATCH', `/repos/${login}/${repoName}`, { private: false });
    if (!visRes.ok) {
      throw new Error(`切换公共可见性失败: ${visRes.raw}`);
    }
  }

  const defaultBranch = repoRes.data.default_branch || 'main';
  let refRes = await ghApi(token, 'GET', `/repos/${login}/${repoName}/git/ref/heads/${defaultBranch}`);
  if (refRes.status === 404 || refRes.status === 409) {
    // 极少数空仓库未完成 auto_init 时，先通过 Contents API 写 README 建立首个 commit
    const readmeBytes = fs.readFileSync(path.join(repoRoot, 'README.md'));
    const initPut = await ghApi(token, 'PUT', `/repos/${login}/${repoName}/contents/README.md`, {
      message: 'chore: initialize repository',
      content: readmeBytes.toString('base64')
    });
    if (!initPut.ok) {
      throw new Error(`初始化空仓库分支失败: ${initPut.raw}`);
    }
    await sleep(1000);
    refRes = await ghApi(token, 'GET', `/repos/${login}/${repoName}/git/ref/heads/${defaultBranch}`);
  }
  if (!refRes.ok || !refRes.data?.object?.sha) {
    throw new Error(`读取分支引用失败 (HTTP ${refRes.status}): ${refRes.raw}`);
  }
  const parentSha = refRes.data.object.sha;

  const files = collectRepoFiles(repoRoot);
  console.log(`[PUSH] 正在上传 ${files.length} 个仓库文件至 ${login}/${repoName} (${defaultBranch})...`);

  const blobs = await runPool(files, 5, async (f) => {
    const contentB64 = fs.readFileSync(f.absPath).toString('base64');
    const bRes = await ghApi(token, 'POST', `/repos/${login}/${repoName}/git/blobs`, {
      content: contentB64,
      encoding: 'base64'
    });
    if (!bRes.ok || !bRes.data?.sha) {
      throw new Error(`上传文件 Blob 失败 (${f.relPath}): HTTP ${bRes.status} ${bRes.raw}`);
    }
    return {
      path: f.relPath,
      mode: f.relPath.endsWith('.sh') ? '100755' : '100644',
      type: 'blob',
      sha: bRes.data.sha
    };
  });

  const treeRes = await ghApi(token, 'POST', `/repos/${login}/${repoName}/git/trees`, {
    tree: blobs
  });
  if (!treeRes.ok || !treeRes.data?.sha) {
    throw new Error(`构建远端 Git Tree 失败: ${treeRes.raw}`);
  }

  const commitRes = await ghApi(token, 'POST', `/repos/${login}/${repoName}/git/commits`, {
    message: 'feat: Zero-G OS v3.0 零重力星野主题与 Antigravity 插件防冲突一键换机套件',
    tree: treeRes.data.sha,
    parents: [parentSha]
  });
  if (!commitRes.ok || !commitRes.data?.sha) {
    throw new Error(`创建远端 Commit 失败: ${commitRes.raw}`);
  }

  const updateRefRes = await ghApi(token, 'PATCH', `/repos/${login}/${repoName}/git/refs/heads/${defaultBranch}`, {
    sha: commitRes.data.sha,
    force: true
  });
  if (!updateRefRes.ok) {
    throw new Error(`更新分支引用失败: ${updateRefRes.raw}`);
  }
  console.log(`[PUSH] 源码树已提交至 ${login}/${repoName} @ ${commitRes.data.sha.slice(0, 7)}`);

  // 发布 Release v3.0.0 与便携 ZIP 附件
  const relPkg = buildReleaseZip(files, login, repoName);
  try {
    let releaseRes = await ghApi(token, 'GET', `/repos/${login}/${repoName}/releases/tags/${RELEASE_TAG}`);
    if (releaseRes.status === 404) {
      releaseRes = await ghApi(token, 'POST', `/repos/${login}/${repoName}/releases`, {
        tag_name: RELEASE_TAG,
        target_commitish: commitRes.data.sha,
        name: `Zero-G OS ${RELEASE_TAG} 全套换机套件`,
        body: '包含 Zero-G OS v3.0 五合一深空星野主题、蜡笔小新护眼绿无缝切换、防冲突 v5.0 纯中文汉化，以及安装时自动在线拉取最新版 Agy Powertools 与 agy-fast 的跨机一键安装器。',
        draft: false,
        prerelease: false
      });
    }
    if (!releaseRes.ok || !releaseRes.data?.upload_url) {
      throw new Error(`创建或读取 Release 失败: ${releaseRes.raw}`);
    }

    const existingAsset = (releaseRes.data.assets || []).find((a) => a.name === relPkg.zipName);
    if (existingAsset) {
      await ghApi(token, 'DELETE', `/repos/${login}/${repoName}/releases/assets/${existingAsset.id}`);
    }

    const uploadBase = releaseRes.data.upload_url.replace(/\{.*$/, '');
    const upRes = await fetch(`${uploadBase}?name=${encodeURIComponent(relPkg.zipName)}`, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/zip',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'antigravity-zerog-suite-publisher/3.0'
      },
      body: relPkg.buf
    });
    const upData = await upRes.json();
    if (!upRes.ok) {
      throw new Error(`上传 Release 附件失败 (HTTP ${upRes.status}): ${JSON.stringify(upData)}`);
    }

    console.log(`PUBLIC_REPO_URL=https://github.com/${login}/${repoName}`);
    console.log(`RELEASE_URL=${releaseRes.data.html_url}`);
    console.log(`ASSET_URL=${upData.browser_download_url}`);
    console.log(`FILE_COUNT=${files.length} COMMIT_SHA=${commitRes.data.sha} ASSET_BYTES=${relPkg.buf.length}`);
  } finally {
    fs.rmSync(relPkg.stageDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[PUBLISH ERROR]', err.message);
  process.exitCode = 1;
});
