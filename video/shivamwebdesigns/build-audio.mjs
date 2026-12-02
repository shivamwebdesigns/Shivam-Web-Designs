import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, 'audio');
const RENDERS_DIR = path.join(__dirname, 'renders');
fs.mkdirSync(AUDIO_DIR, { recursive: true });
fs.mkdirSync(RENDERS_DIR, { recursive: true });

const LINES = [
  { id: 'l1', scene: 1, spoken: 'Make your next digital move.', caption: 'Make your next digital move.' },
  { id: 'l2', scene: 1, spoken: 'Most websites look like templates. Yours should feel unmistakable.', caption: 'Most websites look like templates. Yours should feel unmistakable.' },
  { id: 'l3', scene: 2, spoken: 'At Shivam Web Designs, we craft bespoke, sub-second digital flagships in four deliberate steps.', caption: 'At ShivamWebDesigns, we craft bespoke, sub-second digital flagships in four steps.' },
  { id: 'l4', scene: 2, spoken: 'From mapping your edge to full handover, every detail is hand-built for speed and trust.', caption: 'From mapping your edge to handover, every detail is built for speed and trust.' },
  { id: 'l5', scene: 3, spoken: 'Transparent packages start at nine hundred ninety-nine rupees, with ten percent off when you share a review.', caption: 'Packages start at ₹999 — plus 10% off when you share a review.' },
  { id: 'l6', scene: 4, spoken: 'Your next move starts at shivamwebdesigns dot devs dot l i.', caption: 'Your next move starts at shivamwebdesigns.devs.li' },
];

const GAP = 0.28;
let cursor = 0.35; // 0.35s intro breath
const captions = [];
const concatParts = [];

// Generate intro silence
const introWav = path.join(AUDIO_DIR, 'intro_sil.wav');
execFileSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(cursor), introWav], { stdio: 'ignore' });
concatParts.push(introWav);

const gapWav = path.join(AUDIO_DIR, 'gap_sil.wav');
execFileSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(GAP), gapWav], { stdio: 'ignore' });

for (let i = 0; i < LINES.length; i++) {
  const item = LINES[i];
  const aiffPath = path.join(AUDIO_DIR, `${item.id}.aiff`);
  const wavPath = path.join(AUDIO_DIR, `${item.id}.wav`);

  execFileSync('say', ['-v', 'Daniel', '-r', '182', '-o', aiffPath, item.spoken]);
  execFileSync('ffmpeg', [
    '-y', '-i', aiffPath,
    '-ar', '44100', '-ac', '1',
    '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-45dB,highpass=f=85,acompressor=threshold=-18dB:ratio=3:attack=5:release=60,loudnorm=I=-16:TP=-1.5:LRA=7',
    wavPath,
  ], { stdio: 'ignore' });

  const durStr = execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', wavPath,
  ], { encoding: 'utf8' }).trim();
  const dur = parseFloat(durStr);

  const start = Math.round(cursor * 1000) / 1000;
  const end = Math.round((cursor + dur) * 1000) / 1000;
  captions.push({ id: item.id, scene: item.scene, start, end, text: item.caption });

  concatParts.push(wavPath);
  cursor += dur;
  if (i < LINES.length - 1) {
    concatParts.push(gapWav);
    cursor += GAP;
  }
}

// Outro tail silence
const outroWav = path.join(AUDIO_DIR, 'outro_sil.wav');
execFileSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.9', outroWav], { stdio: 'ignore' });
concatParts.push(outroWav);
cursor += 0.9;

const totalDuration = Math.ceil(cursor * 30) / 30;

// Concat voice track
const listFile = path.join(AUDIO_DIR, 'concat.txt');
fs.writeFileSync(listFile, concatParts.map((p) => `file '${p}'`).join('\n'));
const voiceWav = path.join(AUDIO_DIR, 'voice.wav');
execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c:a', 'pcm_s16le', voiceWav], { stdio: 'ignore' });

// Synthesize subtle dark ambient synth bed (soft low pad + gentle pulse)
const bedWav = path.join(AUDIO_DIR, 'bed.wav');
execFileSync('ffmpeg', [
  '-y', '-f', 'lavfi',
  '-i', `aevalsrc=0.055*sin(2*PI*110*t)+0.035*sin(2*PI*164.81*t)+0.025*sin(2*PI*220*t)*(0.5+0.5*sin(2*PI*1.2*t)):s=44100:d=${totalDuration}`,
  '-af', `lowpass=f=480,afade=t=in:st=0:d=0.6,afade=t=out:st=${Math.max(0, totalDuration - 1.0)}:d=1.0`,
  bedWav,
], { stdio: 'ignore' });

// Mix clear vocals + subtle ambient bed
const masterWav = path.join(AUDIO_DIR, 'master.wav');
execFileSync('ffmpeg', [
  '-y', '-i', voiceWav, '-i', bedWav,
  '-filter_complex', '[0:a]volume=1.0[v];[1:a]volume=0.35[b];[v][b]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.5:LRA=7[out]',
  '-map', '[out]', '-ar', '44100', '-ac', '2',
  masterWav,
], { stdio: 'ignore' });

// Write SRT subtitles
const toSrtTime = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
};
const srt = captions
  .map((c, idx) => `${idx + 1}\n${toSrtTime(c.start)} --> ${toSrtTime(c.end)}\n${c.text}\n`)
  .join('\n');
fs.writeFileSync(path.join(RENDERS_DIR, 'shivamwebdesigns-reel.srt'), srt);
fs.writeFileSync(path.join(AUDIO_DIR, 'captions.json'), JSON.stringify({ totalDuration, captions }, null, 2));

console.log('Master audio:', masterWav);
console.log('Total duration:', totalDuration, 's');
console.log('Captions:', captions.length);
