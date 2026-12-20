import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const logoPath = path.join(rootDir, 'public', 'assets', 'swd-monogram.png');
const logoBase64 = fs.existsSync(logoPath)
  ? fs.readFileSync(logoPath).toString('base64')
  : '';

const outDir = path.join(rootDir, 'public', 'assets', 'instagram');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const posts = [
  {
    filename: 'post-1-bespoke-flagship.png',
    headline: 'Hand-Built Websites Without Template Bloat',
    subheadline:
      'Why generic 5MB WordPress templates cost you high-ticket clients — and how bespoke Next.js architecture changes everything.',
    cards: [
      {
        label: 'Performance benchmark',
        title: 'Sub-second Core Web Vitals',
        desc: 'Sub-second Largest Contentful Paint with zero Cumulative Layout Shift across mobile 4G connections.',
        metric: '100/100',
        metricLabel: 'Speed score',
      },
      {
        label: 'Engineering craft',
        title: 'Zero third-party bloat',
        desc: 'Hand-crafted semantic HTML5, Tailwind CSS, and pure TypeScript with zero plugin vulnerabilities.',
        metric: '0.000',
        metricLabel: 'CLS drift',
      },
      {
        label: 'Direct workflow',
        title: 'Founder-led delivery',
        desc: 'Work directly with Shivam Purohit from architecture to launch. Zero account managers, zero outsourcing.',
        metric: '1-on-1',
        metricLabel: 'Direct access',
      },
    ],
  },
  {
    filename: 'post-2-spatial-card.png',
    headline: 'Paper Business Cards Are Obsolete',
    subheadline:
      'An interactive 3D spatial identity that responds to physics and saves directly to your client phone.',
    cards: [
      {
        label: '3D physics',
        title: 'Euler spatial geometry',
        desc: 'Hardware-accelerated CSS 3D transforms responding to finger drags and smartphone gyroscope tilt.',
        metric: '60 fps',
        metricLabel: 'Motion loop',
      },
      {
        label: 'Contact flow',
        title: 'One-tap vCard 3.0 import',
        desc: 'Instant native contact saving directly into Apple Contacts and Android Address Book with zero typing.',
        metric: '1-tap',
        metricLabel: 'VCF 3.0',
      },
      {
        label: 'Standalone PWA',
        title: 'Home-screen web clip',
        desc: 'Runs cleanly in iOS Safari standalone mode with safe-area padding, Share Card image, and QR download.',
        metric: '360°',
        metricLabel: 'Full flip',
      },
    ],
  },
  {
    filename: 'post-3-fixed-sprints.png',
    headline: 'Fixed Sprints with Zero Hidden Fees',
    subheadline:
      'Transparent website packages starting at ₹999, engineered for speed and 100% source code ownership.',
    cards: [
      {
        label: 'Starter tier',
        title: 'Starter Package',
        desc: 'Single scrolling digital profile with mobile-first layout, WhatsApp triggers, and 7 days support in 1–2 days.',
        metric: '₹999',
        metricLabel: 'Fixed price',
      },
      {
        label: 'Most popular',
        title: 'Growth Package',
        desc: '4–5 custom sections, custom domain setup, lead inquiry alerts, and basic SEO in 3–5 days.',
        metric: '₹1,999',
        metricLabel: 'One-time',
      },
      {
        label: 'Pro flagship',
        title: 'Pro Package',
        desc: 'Up to 3 Next.js pages, 100/100 CWV tuning, GA4, sitemap setup, free subdomain, and 30 days support.',
        metric: '₹2,999',
        metricLabel: '5–7 days',
      },
    ],
  },
];

function generateHtml(post) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    background-color: #0f0f10;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ededed;
    display: flex;
    flex-direction: column;
    padding: 58px 72px;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }

  .border-frame {
    position: absolute;
    inset: 28px;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 28px;
    pointer-events: none;
  }

  .header-zone {
    position: relative;
    z-index: 10;
    margin-bottom: 28px;
  }
  .brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
  }
  .logo-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .logo-img {
    height: 44px;
    width: auto;
    object-fit: contain;
  }
  .brand-name {
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.02em;
    color: #ededed;
  }

  .headline {
    font-size: 60px;
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.03em;
    color: #ededed;
    margin-bottom: 18px;
    max-width: 920px;
  }
  .subheadline {
    font-size: 22px;
    line-height: 1.48;
    color: #a1a1a6;
    max-width: 860px;
    font-weight: 400;
  }

  .cards-zone {
    position: relative;
    z-index: 10;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .card-item {
    flex: 1;
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 18px;
    padding: 36px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .card-info {
    max-width: 650px;
  }
  .card-label {
    font-size: 15px;
    font-weight: 400;
    color: #85858b;
    margin-bottom: 10px;
  }
  .card-title {
    font-size: 28px;
    font-weight: 500;
    letter-spacing: -0.02em;
    color: #ededed;
    margin-bottom: 10px;
  }
  .card-desc {
    font-size: 17px;
    line-height: 1.5;
    color: #a1a1a6;
  }
  .card-metric-block {
    text-align: right;
    min-width: 170px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .card-metric-num {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
    font-size: 38px;
    font-weight: 500;
    color: #ededed;
    letter-spacing: -0.02em;
  }
  .card-metric-label {
    font-size: 14px;
    font-weight: 400;
    color: #85858b;
    margin-top: 8px;
  }

  .footer-zone {
    position: relative;
    z-index: 10;
    margin-top: 28px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-top: 20px;
    border-top: 1px solid rgba(237, 237, 237, 0.08);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .footer-url {
    font-size: 15px;
    color: #ededed;
    letter-spacing: 0.02em;
  }
</style>
</head>
<body>
  <div class="border-frame"></div>

  <div class="header-zone">
    <div class="brand-row">
      <div class="logo-group">
        ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD Monogram">` : ''}
        <div class="brand-name">ShivamWebDesigns</div>
      </div>
    </div>

    <h1 class="headline">${post.headline}</h1>
    <p class="subheadline">${post.subheadline}</p>
  </div>

  <div class="cards-zone">
    ${post.cards
      .map(
        (c) => `
      <div class="card-item">
        <div class="card-info">
          <div class="card-label">${c.label}</div>
          <div class="card-title">${c.title}</div>
          <div class="card-desc">${c.desc}</div>
        </div>
        <div class="card-metric-block">
          <div class="card-metric-num">${c.metric}</div>
          <div class="card-metric-label">${c.metricLabel}</div>
        </div>
      </div>
    `
      )
      .join('')}
  </div>

  <div class="footer-zone">
    <div class="footer-url">shivamwebdesigns.online</div>
  </div>
</body>
</html>`;
}

console.log('Generating 3 Unslopped Instagram Posts (1080x1350)...');

for (const post of posts) {
  const tempHtml = path.join(rootDir, `.temp_ig_${post.filename}.html`);
  fs.writeFileSync(tempHtml, generateHtml(post));

  const outputPng = path.join(outDir, post.filename);
  console.log(`Rendering ${post.filename}...`);
  execSync(
    `"${chromePath}" --headless --disable-gpu --force-device-scale-factor=2 --screenshot="${outputPng}" --window-size=1080,1350 --default-background-color=0f0f10 "${tempHtml}"`
  );

  fs.unlinkSync(tempHtml);
  console.log(`Saved: ${outputPng}`);
}

console.log('All 3 unslopped Instagram posts saved to public/assets/instagram/');
