import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;
const captionsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'audio', 'captions.json'), 'utf8'));
const DURATION = captionsData.totalDuration;
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const MASTER_AUDIO = path.join(__dirname, 'audio', 'master.wav');
const OUT_MP4 = path.join(__dirname, 'renders', 'shivamwebdesigns-reel.mp4');
const OUT_SHEET = path.join(__dirname, 'qa', 'reel-contact-sheet.png');
const SCENE_URL = 'file://' + path.join(__dirname, 'scenes', 'main', 'index.html');

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(SCENE_URL, { waitUntil: 'load' });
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

  console.log('Rendered Reel:', OUT_MP4);
  console.log('QA Sheet:', OUT_SHEET);
} finally {
  await browser.close();
}
