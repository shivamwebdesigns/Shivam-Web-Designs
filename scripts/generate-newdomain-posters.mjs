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

const ARROW_SVG = `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16"/><path d="M11 5L16 10L11 15"/></svg>`;
const TAG_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`;
const CHECK_SVG = `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 10.5 8 14.5 16 6.5"/></svg>`;

function buildFeedGiveawayHtml() {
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
    background: #0f0f10;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ededed;
    display: flex;
    flex-direction: column;
    padding: 56px 72px;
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
    margin-bottom: 26px;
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
  .logo-img { height: 44px; width: auto; object-fit: contain; }
  .brand-name { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; color: #ededed; }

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
    justify-content: space-between;
    gap: 20px;
  }

  .domain-bar {
    background: #141415;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 18px;
    padding: 32px 38px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .domain-label { font-size: 19px; color: #a1a1a6; font-weight: 400; }
  .domain-new {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 21px;
    font-weight: 500;
    color: #ededed;
    background: #232325;
    border: 1px solid rgba(237, 237, 237, 0.14);
    padding: 12px 22px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .voucher-card {
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.1);
    border-radius: 18px;
    padding: 46px 44px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 34px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .voucher-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .offer-num {
    font-size: 104px;
    font-weight: 500;
    line-height: 0.94;
    letter-spacing: -0.04em;
    color: #ededed;
    font-variant-numeric: tabular-nums;
  }
  .offer-meta {
    font-size: 20px;
    color: #a1a1a6;
    margin-top: 14px;
  }
  .code-block {
    background: #ededed;
    color: #0f0f10;
    border-radius: 14px;
    padding: 24px 32px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
  }
  .code-label {
    font-size: 14px;
    color: #525252;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .code-value {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 34px;
    font-weight: 600;
    color: #0f0f10;
    letter-spacing: 0.04em;
  }

  .voucher-divider { height: 1px; background: rgba(237, 237, 237, 0.08); }

  .price-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .price-cell {
    background: #141415;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 14px;
    padding: 26px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }
  .cell-name { font-size: 16px; color: #85858b; }
  .cell-prices { display: flex; align-items: baseline; gap: 10px; }
  .cell-now { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 32px; font-weight: 500; color: #ededed; }
  .cell-was { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 17px; color: #85858b; text-decoration: line-through; }

  .eligibility-strip {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  .elig-pill {
    background: #141415;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 16px;
    padding: 26px 30px;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 19px;
    color: #ededed;
  }
  .elig-icon { color: #a1a1a6; display: inline-flex; flex-shrink: 0; }

  .footer-zone {
    position: relative;
    z-index: 10;
    margin-top: 26px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-top: 20px;
    border-top: 1px solid rgba(237, 237, 237, 0.08);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .footer-url { font-size: 15px; color: #ededed; letter-spacing: 0.02em; }
</style>
</head>
<body>
  <div class="border-frame"></div>

  <div class="header-zone">
    <div class="brand-row">
      <div class="logo-group">
        ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD">` : ''}
        <div class="brand-name">ShivamWebDesigns</div>
      </div>
    </div>
    <h1 class="headline">We Shifted to<br>shivamwebdesigns.online</h1>
    <p class="subheadline">Celebrating our new official home with 40% off your existing website redesign or first custom website build.</p>
  </div>

  <div class="cards-zone">
    <div class="domain-bar">
      <span class="domain-label">New Official Studio Home</span>
      <span class="domain-new"><span>shivamwebdesigns.online</span>${ARROW_SVG}</span>
    </div>

    <div class="voucher-card">
      <div class="voucher-top">
        <div>
          <div class="offer-num">40% Off</div>
          <div class="offer-meta">Launch giveaway across Starter, Growth &amp; Pro</div>
        </div>
        <div class="code-block">
          <span class="code-label">${TAG_SVG}<span>Promo code</span></span>
          <span class="code-value">NEWDOMAIN</span>
        </div>
      </div>

      <div class="voucher-divider"></div>

      <div class="price-strip">
        <div class="price-cell">
          <span class="cell-name">Starter</span>
          <div class="cell-prices">
            <span class="cell-now">₹599</span>
            <span class="cell-was">₹999</span>
          </div>
        </div>
        <div class="price-cell">
          <span class="cell-name">Growth</span>
          <div class="cell-prices">
            <span class="cell-now">₹1,199</span>
            <span class="cell-was">₹1,999</span>
          </div>
        </div>
        <div class="price-cell">
          <span class="cell-name">Pro</span>
          <div class="cell-prices">
            <span class="cell-now">₹1,799</span>
            <span class="cell-was">₹2,999</span>
          </div>
        </div>
      </div>
    </div>

    <div class="eligibility-strip">
      <div class="elig-pill">
        <span class="elig-icon">${CHECK_SVG}</span>
        <span>First Website Build</span>
      </div>
      <div class="elig-pill">
        <span class="elig-icon">${CHECK_SVG}</span>
        <span>Existing Site Redesign</span>
      </div>
    </div>
  </div>

  <div class="footer-zone">
    <div class="footer-url">shivamwebdesigns.online/packages</div>
  </div>
</body>
</html>`;
}

function buildAdPosterHtml() {
  const tiers = [
    {
      label: 'Starter tier · 40% off launch rate',
      name: 'Starter Package',
      scope: '1 scrolling page · responsive mobile design · 1–2 days delivery',
      was: '₹999',
      now: '₹599',
    },
    {
      label: 'Most popular · 40% off launch rate',
      name: 'Growth Package',
      scope: '4–5 custom sections · lead forms · custom domain · SEO setup',
      was: '₹1,999',
      now: '₹1,199',
    },
    {
      label: 'Pro flagship · 40% off launch rate',
      name: 'Pro Package',
      scope: 'Up to 3 Next.js pages · GA4 tracking · Core Web Vitals tuning',
      was: '₹2,999',
      now: '₹1,799',
    },
  ];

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
    background: #0f0f10;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ededed;
    display: flex;
    flex-direction: column;
    padding: 56px 72px;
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
    margin-bottom: 26px;
  }
  .brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
  }
  .logo-group { display: flex; align-items: center; gap: 16px; }
  .logo-img { height: 44px; width: auto; object-fit: contain; }
  .brand-name { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; color: #ededed; }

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
    gap: 18px;
  }
  .card-item {
    flex: 1;
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 18px;
    padding: 28px 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .card-label { font-size: 14px; color: #85858b; margin-bottom: 6px; }
  .tier-name { font-size: 26px; font-weight: 500; color: #ededed; margin-bottom: 6px; letter-spacing: -0.02em; }
  .tier-scope { font-size: 16px; color: #a1a1a6; line-height: 1.45; }
  .tier-price-box {
    display: flex;
    align-items: baseline;
    gap: 12px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .tier-was { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 18px; color: #85858b; text-decoration: line-through; }
  .tier-now { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 38px; font-weight: 500; color: #ededed; }

  .ad-cta-bar {
    background: #ededed;
    color: #0f0f10;
    border-radius: 18px;
    padding: 28px 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .cta-copy { font-size: 23px; font-weight: 600; letter-spacing: -0.02em; }
  .cta-sub { font-size: 16px; color: #525252; margin-top: 4px; }
  .cta-pill {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 22px;
    font-weight: 600;
    background: #0f0f10;
    color: #ededed;
    padding: 16px 28px;
    border-radius: 12px;
    letter-spacing: 0.04em;
  }

  .footer-zone {
    position: relative;
    z-index: 10;
    margin-top: 26px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-top: 20px;
    border-top: 1px solid rgba(237, 237, 237, 0.08);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .footer-url { font-size: 15px; color: #ededed; letter-spacing: 0.02em; }
</style>
</head>
<body>
  <div class="border-frame"></div>

  <div class="header-zone">
    <div class="brand-row">
      <div class="logo-group">
        ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD">` : ''}
        <div class="brand-name">ShivamWebDesigns</div>
      </div>
    </div>
    <h1 class="headline">Bespoke Websites<br>Starting at ₹599</h1>
    <p class="subheadline">Hand-coded Next.js builds with 100% source code ownership. Upgrade your existing website or launch your first flagship.</p>
  </div>

  <div class="cards-zone">
    ${tiers
      .map(
        (t) => `
      <div class="card-item">
        <div>
          <div class="card-label">${t.label}</div>
          <div class="tier-name">${t.name}</div>
          <div class="tier-scope">${t.scope}</div>
        </div>
        <div class="tier-price-box">
          <span class="tier-was">${t.was}</span>
          <span class="tier-now">${t.now}</span>
        </div>
      </div>`
      )
      .join('')}

    <div class="ad-cta-bar">
      <div>
        <div class="cta-copy">Claim 40% Off at Launch</div>
        <div class="cta-sub">Apply code on your existing or first website</div>
      </div>
      <div class="cta-pill">NEWDOMAIN</div>
    </div>
  </div>

  <div class="footer-zone">
    <div class="footer-url">shivamwebdesigns.online</div>
  </div>
</body>
</html>`;
}

function buildStoryPosterHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #0f0f10;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ededed;
    display: flex;
    flex-direction: column;
    padding: 136px 72px 176px;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }
  .border-frame {
    position: absolute;
    inset: 32px;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 32px;
    pointer-events: none;
  }

  .header-zone {
    position: relative;
    z-index: 10;
    margin-bottom: 40px;
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 32px;
  }
  .logo-img { height: 48px; width: auto; object-fit: contain; }
  .brand-title { font-size: 23px; font-weight: 500; letter-spacing: -0.02em; color: #ededed; }

  .headline {
    font-size: 76px;
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -0.035em;
    color: #ededed;
    margin-bottom: 20px;
  }
  .subheadline {
    font-size: 25px;
    line-height: 1.48;
    color: #a1a1a6;
    font-weight: 400;
    max-width: 880px;
  }

  .story-main {
    position: relative;
    z-index: 10;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .domain-pill {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: #141415;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 18px;
    padding: 26px 34px;
  }
  .domain-tag { font-size: 19px; color: #85858b; }
  .new-d {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 22px;
    color: #ededed;
    font-weight: 500;
  }

  .voucher-hero {
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.12);
    border-radius: 20px;
    padding: 40px 42px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .big-40 {
    font-size: 112px;
    font-weight: 500;
    line-height: 0.94;
    letter-spacing: -0.04em;
    color: #ededed;
    font-variant-numeric: tabular-nums;
  }
  .big-sub {
    font-size: 20px;
    color: #a1a1a6;
    margin-top: 14px;
  }
  .code-tile {
    background: #ededed;
    color: #0f0f10;
    border-radius: 16px;
    padding: 26px 34px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .code-tile-label { font-size: 14px; color: #525252; font-weight: 500; }
  .code-tile-code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 32px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .tier-list {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    font-variant-numeric: tabular-nums;
  }
  .story-tier-card {
    flex: 1;
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 18px;
    padding: 28px 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }
  .st-name { color: #ededed; font-weight: 500; font-size: 27px; margin-bottom: 6px; }
  .st-desc { color: #a1a1a6; font-size: 18px; }
  .st-price { display: flex; align-items: baseline; gap: 14px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; flex-shrink: 0; }
  .st-was { font-size: 19px; color: #85858b; text-decoration: line-through; }
  .st-now { font-size: 38px; color: #ededed; font-weight: 500; }

  .story-perks {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .perk-box {
    background: #141415;
    border: 1px solid rgba(237, 237, 237, 0.08);
    border-radius: 16px;
    padding: 24px 26px;
    font-size: 19px;
    color: #ededed;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .story-link-cue {
    position: relative;
    z-index: 10;
    margin-top: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #19191b;
    border: 1px solid rgba(237, 237, 237, 0.14);
    border-radius: 18px;
    padding: 28px 34px;
  }
  .cue-label { font-size: 20px; color: #a1a1a6; }
  .cue-url {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 21px;
    color: #ededed;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
</style>
</head>
<body>
  <div class="border-frame"></div>

  <div class="header-zone">
    <div class="brand-row">
      ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD">` : ''}
      <span class="brand-title">ShivamWebDesigns</span>
    </div>
    <h1 class="headline">New Home.<br>40% Off Builds</h1>
    <p class="subheadline">We shifted to shivamwebdesigns.online — claim 40% off your existing website redesign or first website.</p>
  </div>

  <div class="story-main">
    <div class="domain-pill">
      <span class="domain-tag">Official Studio Domain</span>
      <span class="new-d">shivamwebdesigns.online</span>
    </div>

    <div class="voucher-hero">
      <div>
        <div class="big-40">40% Off</div>
        <div class="big-sub">Existing redesign or first website</div>
      </div>
      <div class="code-tile">
        <span class="code-tile-label">Promo code</span>
        <span class="code-tile-code">NEWDOMAIN</span>
      </div>
    </div>

    <div class="tier-list">
      <div class="story-tier-card">
        <div>
          <div class="st-name">Starter Package</div>
          <div class="st-desc">1 scrolling page · 1–2 days delivery</div>
        </div>
        <div class="st-price"><span class="st-was">₹999</span><span class="st-now">₹599</span></div>
      </div>
      <div class="story-tier-card">
        <div>
          <div class="st-name">Growth Package</div>
          <div class="st-desc">4–5 sections · custom domain · SEO</div>
        </div>
        <div class="st-price"><span class="st-was">₹1,999</span><span class="st-now">₹1,199</span></div>
      </div>
      <div class="story-tier-card">
        <div>
          <div class="st-name">Pro Package</div>
          <div class="st-desc">Up to 3 Next.js pages · GA4 · 30d support</div>
        </div>
        <div class="st-price"><span class="st-was">₹2,999</span><span class="st-now">₹1,799</span></div>
      </div>
    </div>

    <div class="story-perks">
      <div class="perk-box">${CHECK_SVG}<span>100% Source Ownership</span></div>
      <div class="perk-box">${CHECK_SVG}<span>Custom Next.js Code</span></div>
    </div>
  </div>

  <div class="story-link-cue">
    <span class="cue-label">Claim Offer</span>
    <span class="cue-url">shivamwebdesigns.online/packages ${ARROW_SVG}</span>
  </div>
</body>
</html>`;
}

const outputs = [
  { filename: 'post-6-newdomain-giveaway.png', width: 1080, height: 1350, html: buildFeedGiveawayHtml() },
  { filename: 'post-7-website-ad-poster.png', width: 1080, height: 1350, html: buildAdPosterHtml() },
  { filename: 'story-newdomain-40off.png', width: 1080, height: 1920, html: buildStoryPosterHtml() },
];

for (const item of outputs) {
  const tempHtml = path.join(rootDir, `.temp_nd_${item.filename}.html`);
  const outPng = path.join(outDir, item.filename);
  fs.writeFileSync(tempHtml, item.html);
  execSync(
    `"${chromePath}" --headless --disable-gpu --force-device-scale-factor=2 --screenshot="${outPng}" --window-size=${item.width},${item.height} --default-background-color=0f0f10 "${tempHtml}"`
  );
  fs.unlinkSync(tempHtml);
  console.log(`Generated HD poster: ${outPng}`);
}
