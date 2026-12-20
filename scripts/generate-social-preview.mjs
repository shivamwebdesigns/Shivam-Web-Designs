import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const logoPath = path.join(rootDir, 'public', 'assets', 'logo-trimmed.png');
if (!fs.existsSync(logoPath)) {
  console.error('Logo file missing at:', logoPath);
  process.exit(1);
}

const logoBase64 = fs.readFileSync(logoPath).toString('base64');

const cards = [
  {
    title: 'Website Design',
    num: '01',
    desc: 'Modular typographic grids, responsive systems, and bespoke editorial monochrome interfaces.',
    tags: ['Design systems', 'Responsive UI', 'Art direction'],
  },
  {
    title: 'Frontend Engineering',
    num: '02',
    desc: 'Hand-coded Next.js 15, TypeScript, and Tailwind CSS tuned for sub-second Core Web Vitals.',
    tags: ['Next.js 15', 'TypeScript', 'Clean code'],
  },
  {
    title: '3D Digital Card',
    num: '03',
    desc: 'Gyroscope-aware 3D business cards with one-tap vCard 3.0 export and permanent QR routing.',
    tags: ['Spatial 3D', 'vCard 3.0', 'QR sharing'],
  },
  {
    title: 'SEO, AEO & GEO',
    num: '04',
    desc: 'Structured JSON-LD knowledge graphs, Search Console verification, and llms.txt AI indexing.',
    tags: ['JSON-LD', 'llms.txt', '100/100 SEO'],
  },
];

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1280px;
    height: 640px;
    overflow: hidden;
    background-color: #0f0f10;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ededed;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }

  .main-container {
    position: relative;
    width: 1200px;
    height: 564px;
    border-radius: 20px;
    border: 1px solid rgba(237, 237, 237, 0.08);
    background: #141415;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    display: flex;
    padding: 44px 48px;
    gap: 48px;
  }

  .left-col {
    flex: 1.05;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-right: 12px;
  }

  .brand-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .logo-box {
    margin-bottom: 24px;
  }
  .logo-img {
    height: 64px;
    width: auto;
    object-fit: contain;
    mix-blend-mode: screen;
  }
  .studio-name {
    font-size: 40px;
    font-weight: 500;
    letter-spacing: -0.03em;
    color: #ededed;
    line-height: 1.1;
    margin-bottom: 12px;
  }
  .studio-tagline {
    font-size: 18px;
    font-weight: 400;
    color: #ededed;
    margin-bottom: 14px;
  }
  .studio-bio {
    font-size: 14.5px;
    color: #a1a1a6;
    line-height: 1.6;
    max-width: 440px;
  }

  .left-footer {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .meta-line {
    font-size: 13px;
    color: #85858b;
  }

  .domain-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
    font-size: 13px;
    font-weight: 500;
    color: #ededed;
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.14);
    padding: 8px 16px;
    border-radius: 10px;
  }
  .domain-pill svg {
    stroke: #ededed;
  }

  .col-divider {
    width: 1px;
    background: rgba(237, 237, 237, 0.08);
  }

  .right-col {
    flex: 1.35;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    height: 100%;
  }
  .feature-card {
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 14px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .card-title {
    font-size: 18px;
    font-weight: 500;
    letter-spacing: -0.015em;
    color: #ededed;
  }
  .card-num {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
    font-size: 12px;
    color: #85858b;
    font-variant-numeric: tabular-nums;
  }
  .card-desc {
    font-size: 13.5px;
    color: #a1a1a6;
    line-height: 1.55;
    margin-bottom: 16px;
  }
  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .tag {
    font-size: 12px;
    color: #ededed;
    background: #232325;
    border: 1px solid rgba(237, 237, 237, 0.08);
    padding: 4px 10px;
    border-radius: 6px;
  }
</style>
</head>
<body>
  <div class="main-container">
    <div class="left-col">
      <div class="brand-header">
        <div class="logo-box">
          <img class="logo-img" src="data:image/png;base64,${logoBase64}" alt="SWD Monogram">
        </div>
        <h1 class="studio-name">ShivamWebDesigns</h1>
        <p class="studio-tagline">Custom websites built without template bloat</p>
        <p class="studio-bio">
          Independent design and frontend engineering studio building fast digital flagships, 3D interactive cards, and built-in studio AI.
        </p>
      </div>

      <div class="left-footer">
        <div class="meta-line">Packages starting at ₹999 · Worldwide</div>
        <div class="domain-pill">
          <span>shivamwebdesigns.online</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </div>
      </div>
    </div>

    <div class="col-divider"></div>

    <div class="right-col">
      <div class="cards-grid">
        ${cards
          .map(
            (c) => `
          <div class="feature-card">
            <div>
              <div class="card-top">
                <h3 class="card-title">${c.title}</h3>
                <span class="card-num">${c.num}</span>
              </div>
              <p class="card-desc">${c.desc}</p>
            </div>
            <div class="card-tags">
              ${c.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</body>
</html>`;

const tempHtml = path.join(rootDir, '.temp_social_preview.html');
fs.writeFileSync(tempHtml, htmlContent);

const outputPng = path.join(rootDir, 'public', 'assets', 'github-social-preview.png');
const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

console.log('Rendering Unslopped 1280x640 Social Preview...');
execSync(`"${chromePath}" --headless --disable-gpu --force-device-scale-factor=2 --screenshot="${outputPng}" --window-size=1280,640 --default-background-color=0f0f10 "${tempHtml}"`);

fs.unlinkSync(tempHtml);

const targets = [
  path.join(rootDir, 'public', 'assets', 'social-preview.png'),
  path.join(rootDir, 'website', 'assets', 'github-social-preview.png'),
  path.join(rootDir, 'website', 'assets', 'social-preview.png'),
  path.join(rootDir, 'website', 'brand-kit', '1_Banners', 'Shivamwebdesigns_Social_Preview_1280x640.png')
];

for (const target of targets) {
  const dir = path.dirname(target);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(outputPng, target);
  console.log('Mirrored to:', target);
}

console.log('Successfully generated unslopped social preview!');
