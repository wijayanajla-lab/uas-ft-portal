/**
 * Buat tangkapan layar halaman penuh dari frontend/ memakai Chrome headless.
 * Jalankan: node docs/screenshots/buat-screenshot.js
 *
 * Skrip ini hanya menulis berkas PNG ke docs/screenshots/ dan tidak mengubah frontend/.
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '../..');
const FRONTEND = path.join(ROOT, 'frontend');
const OUT = __dirname;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const SHOTS = [
  { name: 'mobile-360-beranda.png', file: 'index.html', width: 360, height: 800 },
  { name: 'mobile-360-laboratorium-elektro.png', file: 'laboratorium.html', width: 360, height: 800, prodi: 'Teknik Elektro' },
  { name: 'mobile-360-detail-lab.png', file: 'detail-laboratorium.html?lab=lab-komputasi-cerdas-ai', width: 360, height: 800 },
  { name: 'mobile-360-jadwal-lab.png', file: 'jadwal-lab.html', width: 360, height: 800 },
  { name: 'mobile-360-pengumuman.png', file: 'pengumuman.html', width: 360, height: 800 },
  { name: 'desktop-1366-beranda.png', file: 'index.html', width: 1366, height: 768 },
  { name: 'desktop-1366-laboratorium.png', file: 'laboratorium.html', width: 1366, height: 768 },
  { name: 'desktop-1366-detail-lab.png', file: 'detail-laboratorium.html?lab=lab-komputasi-cerdas-ai', width: 1366, height: 768 },
  { name: 'desktop-1366-jadwal-lab.png', file: 'jadwal-lab.html', width: 1366, height: 768 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
      } catch {
        res.writeHead(400).end();
        return;
      }
      if (pathname === '/') pathname = '/index.html';
      const filePath = path.resolve(FRONTEND, '.' + pathname);
      if (!filePath.startsWith(FRONTEND + path.sep) && filePath !== FRONTEND) {
        res.writeHead(403).end();
        return;
      }
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, base: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

async function launchChrome(profileDir) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--no-first-run',
    '--disable-extensions',
    '--disable-background-networking',
    '--remote-debugging-port=0',
    `--user-data-dir=${profileDir}`,
    '--window-size=1366,768',
    'about:blank',
  ];
  const proc = spawn(CHROME, args, { stdio: 'ignore' });
  const portFile = path.join(profileDir, 'DevToolsActivePort');
  let port = null;
  for (let i = 0; i < 100; i++) {
    if (fs.existsSync(portFile)) {
      const firstLine = fs.readFileSync(portFile, 'utf8').split(/\r?\n/)[0].trim();
      if (/^\d+$/.test(firstLine)) {
        port = Number(firstLine);
        break;
      }
    }
    await sleep(150);
  }
  if (!port) {
    proc.kill();
    throw new Error('Chrome tidak membuka port DevTools');
  }
  const ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  return { proc, wsUrl: ver.webSocketDebuggerUrl };
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.listeners = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
    this.ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && this.pending.has(msg.id)) {
        const entry = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        clearTimeout(entry.timer);
        if (msg.error) {
          entry.reject(new Error(`${entry.method}: ${msg.error.message || JSON.stringify(msg.error)}`));
        } else {
          entry.resolve(msg.result);
        }
      } else if (msg.method) {
        for (const fn of this.listeners) fn(msg);
      }
    };
  }
  on(fn) { this.listeners.push(fn); }
  send(method, params = {}, sessionId, timeoutMs = 30000) {
    return this.ready.then(() => new Promise((resolve, reject) => {
      const id = ++this.id;
      const msg = { id, method, params };
      if (sessionId) msg.sessionId = sessionId;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, method, timer });
      this.ws.send(JSON.stringify(msg));
    }));
  }
  close() { this.ws.close(); }
}

async function evalJS(cdp, sessionId, expression, awaitPromise = false) {
  const r = await cdp.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }, sessionId);
  if (r.exceptionDetails) {
    throw new Error(`JS error: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  }
  return r.result.value;
}

async function waitFor(cdp, sessionId, expression, timeoutMs, label) {
  const start = Date.now();
  let last = false;
  while (Date.now() - start < timeoutMs) {
    last = await evalJS(cdp, sessionId, expression);
    if (last) return last;
    await sleep(200);
  }
  throw new Error(`Waktu habis menunggu ${label} (terakhir: ${JSON.stringify(last)})`);
}

const READY_EXPR = `(() => {
  if (document.readyState !== 'complete') return false;
  if (!window.Alpine) return false;
  if (document.querySelectorAll('[x-cloak]').length > 0) return false;
  const header = document.querySelector('header');
  if (!header || getComputedStyle(header).position !== 'sticky') return false;
  if (document.fonts && document.fonts.status !== 'loaded') return false;
  return true;
})()`;

const SCROLL_EXPR = `(async () => {
  const step = 300;
  const fullHeight = () => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  for (let y = 0; y <= fullHeight(); y += step) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 60));
  }
  window.scrollTo(0, fullHeight());
  await new Promise(r => setTimeout(r, 400));
  return true;
})()`;

const LOAD_REMAINING_EXPR = `(async () => {
  for (let pass = 0; pass < 6; pass++) {
    const broken = [...document.images].filter(img => !img.complete || img.naturalWidth === 0);
    if (broken.length === 0) break;
    for (const img of broken) {
      img.scrollIntoView({ block: 'center' });
      await new Promise(resolve => {
        if (img.complete && img.naturalWidth > 0) return resolve();
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 1500);
      });
    }
  }
  window.scrollTo(0, 0);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`;

const IMAGES_EXPR = `(() => ({
  total: document.images.length,
  broken: [...document.images].filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'))
}))()`;

async function capture(cdp, base, shot) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  let inFlight = 0;
  cdp.on((msg) => {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === 'Network.requestWillBeSent') inFlight++;
    else if (msg.method === 'Network.loadingFinished' || msg.method === 'Network.loadingFailed') {
      inFlight = Math.max(0, inFlight - 1);
    }
  });

  try {
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send('Network.enable', {}, sessionId);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: 1,
      mobile: shot.width < 768,
    }, sessionId);

    await cdp.send('Page.navigate', { url: `${base}/${shot.file}` }, sessionId);
    await waitFor(cdp, sessionId, READY_EXPR, 30000, 'muat dokumen, Tailwind, Alpine & font');

    if (shot.prodi) {
      await evalJS(cdp, sessionId, `(() => {
        const sel = document.querySelector('#prodi-filter');
        if (!sel) throw new Error('select #prodi-filter tidak ditemukan');
        sel.value = ${JSON.stringify(shot.prodi)};
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      })()`);
      await waitFor(cdp, sessionId, `(() => {
        const cards = [...document.querySelectorAll('#direktori-lab article')];
        return cards.length === 3 && cards.every(c => c.textContent.includes(${JSON.stringify(shot.prodi)}));
      })()`, 10000, `filter ${shot.prodi}`);
    }

    // Gulir atas -> bawah agar semua gambar lazy-load termuat, lalu muat ulang yang masih tertunda dan kembali ke atas.
    await evalJS(cdp, sessionId, SCROLL_EXPR, true);
    await evalJS(cdp, sessionId, LOAD_REMAINING_EXPR, true);

    // Tunggu seluruh gambar selesai dimuat dan jaringan tenang.
    const imgStart = Date.now();
    let imgInfo;
    while (Date.now() - imgStart < 20000) {
      imgInfo = await evalJS(cdp, sessionId, IMAGES_EXPR);
      if (imgInfo.broken.length === 0 && inFlight === 0) break;
      await sleep(250);
    }
    if (imgInfo.broken.length > 0) {
      throw new Error(`${imgInfo.broken.length} gambar gagal termuat: ${imgInfo.broken.join(', ')}`);
    }
    await sleep(400);

    const info = await evalJS(cdp, sessionId, `(() => ({
      scrollHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
      scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      scrollY: window.scrollY
    }))()`);
    if (info.scrollY !== 0) throw new Error('Halaman tidak kembali ke posisi atas');

    const metrics = await cdp.send('Page.getLayoutMetrics', {}, sessionId);
    const width = shot.width;
    const height = Math.ceil(Math.max(info.scrollHeight, metrics.cssContentSize.height));
    const result = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      fromSurface: true,
      clip: { x: 0, y: 0, width, height, scale: 1 },
    }, sessionId, 60000);

    const buffer = Buffer.from(result.data, 'base64');
    const pngWidth = buffer.readUInt32BE(16);
    const pngHeight = buffer.readUInt32BE(20);
    if (pngWidth !== width || pngHeight < height) {
      throw new Error(`Ukuran PNG tidak sesuai: ${pngWidth}x${pngHeight}, diharapkan ${width}x>=${height}`);
    }
    fs.writeFileSync(path.join(OUT, shot.name), buffer);
    console.log(
      `${shot.name.padEnd(40)} ${pngWidth}x${pngHeight} px  ` +
      `${(buffer.length / 1024).toFixed(1)} KB  (${imgInfo.total} gambar, konten ${Math.round(info.scrollHeight)} px)`
    );
  } finally {
    await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { server, base } = await startServer();
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ft-screenshot-'));
  let chrome;
  try {
    chrome = await launchChrome(profileDir);
    const cdp = new CDP(chrome.wsUrl);
    for (const shot of SHOTS) {
      await capture(cdp, base, shot);
    }
    cdp.close();
    console.log(`\nSelesai: ${SHOTS.length} berkas PNG tersimpan di ${OUT}`);
  } finally {
    if (chrome && !chrome.proc.killed) chrome.proc.kill();
    await sleep(800);
    server.close();
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch { /* profil sementara dapat dibiarkan */ }
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
