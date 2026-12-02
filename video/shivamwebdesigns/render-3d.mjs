import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;
const captionsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'audio', 'captions.json'), 'utf8'));
const DURATION = captionsData.totalDuration;
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const MASTER_AUDIO = path.join(__dirname, 'audio', 'master.wav');
const OUT_MP4 = path.join(__dirname, 'renders', 'shivamwebdesigns-3d-reel.mp4');
const OUT_SHEET = path.join(__dirname, 'qa', '3d-reel-contact-sheet.png');

const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  const filePath = path.join(__dirname, reqPath === '/' ? 'scenes/3d-reel/index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const SCENE_URL = `http://127.0.0.1:${port}/scenes/3d-reel/index.html`;

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--enable-webgl', '--use-angle=swiftshader'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(SCENE_URL, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => typeof window.__setCaptions === 'function');
  await page.evaluate((data) => window.__setCaptions(data), captionsData);

  const ffmpeg = spawn(
    'ffmpeg',
    [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-r', String(FPS),
      '-i', '-',
      '-i', MASTER_AUDIO,
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-crf', '18',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-shortest',
      '-movflags', '+faststart',
      OUT_MP4,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] }
  );

  for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
    const t = frame / FPS;
    await page.evaluate((time) => window.__renderAt(time), t);
    const png = await page.screenshot({ type: 'png' });
    if (!ffmpeg.stdin.write(png)) {
      await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
    }
  }
  ffmpeg.stdin.end();

  await new Promise((resolve, reject) => {
    ffmpeg.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
  });

  const sheetProc = spawn(
    'ffmpeg',
    [
      '-y',
      '-i', OUT_MP4,
      '-vf', 'fps=0.42,scale=270:-1,tile=4x3',
      '-frames:v', '1',
      OUT_SHEET,
    ],
    { stdio: 'inherit' }
  );
  await new Promise((resolve, reject) => {
    sheetProc.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`sheet ffmpeg exited ${code}`))));
  });

  console.log('Rendered 3D Reel:', OUT_MP4);
  console.log('QA Sheet:', OUT_SHEET);
} finally {
  await browser.close();
  server.close();
}
