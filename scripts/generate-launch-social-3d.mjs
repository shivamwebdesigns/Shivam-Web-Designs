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

const igDir = path.join(rootDir, 'public', 'assets', 'instagram');
const liDir = path.join(rootDir, 'public', 'assets', 'linkedin');
for (const dir of [igDir, liDir]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const LOCK_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const TAG_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`;
const CHECK_SVG = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 10.5 8 14.5 16 6.5"/></svg>`;
const ARROW_SVG = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16"/><path d="M11 5L16 10L11 15"/></svg>`;

function buildIg3dSlideHtml(mode) {
  const isLaunch = mode === 'launch';
  const tiltTransform = isLaunch
    ? 'perspective(1750px) rotateX(10deg) rotateY(-13deg) rotateZ(1.6deg) scale(1.01)'
    : 'perspective(1750px) rotateX(9deg) rotateY(13deg) rotateZ(-1.6deg) scale(1.01)';

  const headline = isLaunch
    ? 'New Domain Live.<br>40% Off Builds'
    : 'Claim Your 40%<br>Launch Giveaway';

  const footerUrl = isLaunch
    ? 'https://shivamwebdesigns.online/'
    : 'https://shivamwebdesigns.online/packages';

  const windowContent = isLaunch
    ? `
      <div class="win-bar">
        <div class="win-dots"><span></span><span></span><span></span></div>
        <div class="win-url">${LOCK_SVG}<span>https://shivamwebdesigns.online/</span></div>
        <div class="win-badge">Live</div>
      </div>

      <div class="win-body launch-body">
        <div class="mini-hero">
          <div class="mini-h1">MAKE YOUR NEXT<br>DIGITAL MOVE.</div>
          <div class="mini-sub">Hand-built monochrome digital flagships engineered for sub-second speed and 100% source code ownership.</div>
          <div class="mini-btns">
            <span class="mini-btn-primary">Start a Project ${ARROW_SVG}</span>
            <span class="mini-btn-ghost">Packages</span>
          </div>
        </div>

        <div class="launch-offer-box">
          <div class="offer-row-top">
            <div>
              <div class="offer-big">40% Off Giveaway</div>
              <div class="offer-desc">Valid on your first website or existing site redesign</div>
            </div>
            <div class="code-pill">${TAG_SVG}<span>NEWDOMAIN</span></div>
          </div>
          <div class="offer-checks">
            <span>${CHECK_SVG} Starter ₹599</span>
            <span>${CHECK_SVG} Growth ₹1,199</span>
            <span>${CHECK_SVG} Pro ₹1,799</span>
          </div>
        </div>
      </div>
    `
    : `
      <div class="win-bar">
        <div class="win-dots"><span></span><span></span><span></span></div>
        <div class="win-url">${LOCK_SVG}<span>shivamwebdesigns.online/packages</span></div>
        <div class="win-badge">40% Off</div>
      </div>

      <div class="win-body cart-body">
        <div class="cart-head">
          <span class="cart-title">Your Orders · Launch Promo</span>
          <span class="cart-tag">NEWDOMAIN Applied</span>
        </div>

        <div class="cart-promo-card">
          <div class="promo-left">
            <span class="promo-icon-box">${CHECK_SVG}</span>
            <div>
              <div class="promo-code-row">
                <strong>NEWDOMAIN</strong>
                <span class="promo-off-pill">40% OFF</span>
              </div>
              <div class="promo-sub">New Domain Launch Offer · Existing or First Build</div>
            </div>
          </div>
          <div class="promo-save">-₹800</div>
        </div>

        <div class="cart-tiers">
          <div class="ct-row">
            <div>
              <div class="ct-name">Starter Package</div>
              <div class="ct-desc">1 scrolling page · 1–2 days delivery</div>
            </div>
            <div class="ct-price"><span class="was">₹999</span><span class="now">₹599</span></div>
          </div>
          <div class="ct-row active">
            <div>
              <div class="ct-name">Growth Package · Selected</div>
              <div class="ct-desc">4–5 sections · custom domain · SEO</div>
            </div>
            <div class="ct-price"><span class="was">₹1,999</span><span class="now">₹1,199</span></div>
          </div>
          <div class="ct-row">
            <div>
              <div class="ct-name">Pro Package</div>
              <div class="ct-desc">Up to 3 Next.js pages · GA4 · 30d support</div>
            </div>
            <div class="ct-price"><span class="was">₹2,999</span><span class="now">₹1,799</span></div>
          </div>
        </div>
      </div>
    `;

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
    justify-content: space-between;
    padding: 58px 72px;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }
  .bg-radial {
    position: absolute;
    inset: 0;
    background: radial-gradient(650px circle at ${isLaunch ? '52% 58%' : '48% 58%'}, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.025) 48%, transparent 74%);
    pointer-events: none;
  }
  .outer-frame {
    position: absolute;
    inset: 28px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 28px;
    pointer-events: none;
  }

  .top-section { position: relative; z-index: 10; }
  .brand-bar {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 24px;
  }
  .logo-img { height: 42px; width: auto; object-fit: contain; filter: brightness(1.1); }
  .brand-title { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; color: #ffffff; }
  .headline {
    font-size: 62px;
    font-weight: 500;
    line-height: 1.07;
    letter-spacing: -0.03em;
    color: #ededed;
  }

  .stage-3d {
    position: relative;
    z-index: 10;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 20px;
  }
  .floor-shadow {
    position: absolute;
    width: 900px;
    height: 105px;
    bottom: 26px;
    left: 50%;
    transform: translateX(-50%);
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.45) 45%, transparent 72%);
    filter: blur(22px);
    pointer-events: none;
  }

  .card-3d-shell {
    position: relative;
    width: 896px;
    transform: ${tiltTransform};
    transform-style: preserve-3d;
    border-radius: 26px;
    background: linear-gradient(155deg, #17171a 0%, #0b0b0c 55%, #070708 100%);
    border: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow:
      ${isLaunch ? '30px' : '-30px'} 42px 88px rgba(0, 0, 0, 0.92),
      ${isLaunch ? '4px' : '-4px'} 6px 0px #28282c,
      ${isLaunch ? '8px' : '-8px'} 12px 0px #1c1c20,
      ${isLaunch ? '12px' : '-12px'} 18px 0px #111114,
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
    overflow: hidden;
  }
  .card-3d-shell::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      ${isLaunch ? '122deg' : '238deg'},
      rgba(255, 255, 255, 0.09) 0%,
      rgba(255, 255, 255, 0.02) 28%,
      transparent 52%
    );
    pointer-events: none;
  }

  .win-bar {
    padding: 20px 26px;
    background: rgba(10, 10, 12, 0.96);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .win-dots { display: flex; align-items: center; gap: 9px; }
  .win-dots span {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 0.75px rgba(0, 0, 0, 0.25);
  }
  .win-dots span:nth-child(1) { background: #ff5f56; }
  .win-dots span:nth-child(2) { background: #ffbd2e; }
  .win-dots span:nth-child(3) { background: #27c93f; }
  .win-url {
    flex: 1;
    max-width: 520px;
    margin: 0 auto;
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 10px;
    padding: 9px 16px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 16px;
    color: #ededed;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .win-badge {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
    font-weight: 600;
    color: #080808;
    background: #ffffff;
    padding: 6px 12px;
    border-radius: 8px;
  }

  .win-body {
    background: #080808;
    padding: 36px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .mini-hero {
    background: #111113;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    padding: 32px;
  }
  .mini-h1 {
    font-size: 42px;
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.03em;
    color: #ffffff;
    margin-bottom: 14px;
  }
  .mini-sub {
    font-size: 18px;
    line-height: 1.5;
    color: #a1a1a6;
    margin-bottom: 22px;
  }
  .mini-btns { display: flex; gap: 12px; }
  .mini-btn-primary {
    background: #ffffff;
    color: #080808;
    padding: 12px 20px;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .mini-btn-ghost {
    background: #19191b;
    color: #ededed;
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 12px 20px;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 500;
  }

  .launch-offer-box {
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 20px;
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .offer-row-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .offer-big { font-size: 32px; font-weight: 500; color: #ffffff; letter-spacing: -0.02em; }
  .offer-desc { font-size: 16px; color: #a1a1a6; margin-top: 6px; }
  .code-pill {
    background: #ffffff;
    color: #080808;
    border-radius: 12px;
    padding: 14px 22px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.04em;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .offer-checks {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.09);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 16px;
    color: #ededed;
  }
  .offer-checks span { display: inline-flex; align-items: center; gap: 7px; }

  .cart-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cart-title { font-size: 20px; font-weight: 500; color: #ffffff; }
  .cart-tag {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 14px;
    color: #ededed;
    background: #19191b;
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 6px 12px;
    border-radius: 8px;
  }

  .cart-promo-card {
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 18px;
    padding: 22px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .promo-left { display: flex; align-items: center; gap: 16px; }
  .promo-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: #232325;
    border: 1px solid rgba(255, 255, 255, 0.14);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    flex-shrink: 0;
  }
  .promo-code-row { display: flex; align-items: center; gap: 10px; }
  .promo-code-row strong { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 22px; color: #ffffff; }
  .promo-off-pill {
    background: #ffffff;
    color: #080808;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
  }
  .promo-sub { font-size: 15px; color: #a1a1a6; margin-top: 4px; }
  .promo-save {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 26px;
    font-weight: 600;
    color: #ffffff;
  }

  .cart-tiers { display: flex; flex-direction: column; gap: 12px; }
  .ct-row {
    background: #111113;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .ct-row.active {
    background: #19191b;
    border-color: rgba(255, 255, 255, 0.28);
  }
  .ct-name { font-size: 19px; font-weight: 500; color: #ffffff; margin-bottom: 4px; }
  .ct-desc { font-size: 15px; color: #a1a1a6; }
  .ct-price {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }
  .ct-price .was { font-size: 16px; color: #85858b; text-decoration: line-through; }
  .ct-price .now { font-size: 26px; font-weight: 600; color: #ffffff; }

  .bottom-footer {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 24px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 14px;
    color: #ededed;
  }
</style>
</head>
<body>
  <div class="bg-radial"></div>
  <div class="outer-frame"></div>

  <div class="top-section">
    <div class="brand-bar">
      ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD">` : ''}
      <span class="brand-title">ShivamWebDesigns</span>
    </div>
    <h1 class="headline">${headline}</h1>
  </div>

  <div class="stage-3d">
    <div class="floor-shadow"></div>
    <div class="card-3d-shell">
      ${windowContent}
    </div>
  </div>

  <div class="bottom-footer">${footerUrl}</div>
</body>
</html>`;
}

function buildLinkedIn3dHtml() {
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
    justify-content: space-between;
    padding: 58px 72px;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }
  .bg-radial {
    position: absolute;
    inset: 0;
    background: radial-gradient(640px circle at 52% 58%, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.025) 48%, transparent 74%);
    pointer-events: none;
  }
  .outer-frame {
    position: absolute;
    inset: 28px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 28px;
    pointer-events: none;
  }

  .top-section { position: relative; z-index: 10; }
  .brand-row { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; }
  .logo-img { height: 42px; width: auto; object-fit: contain; filter: brightness(1.1); }
  .brand-title { font-size: 20px; font-weight: 500; color: #ffffff; letter-spacing: -0.02em; }

  .headline {
    font-size: 58px;
    font-weight: 500;
    line-height: 1.07;
    letter-spacing: -0.03em;
    color: #ededed;
    margin-bottom: 14px;
  }
  .sub {
    font-size: 21px;
    line-height: 1.48;
    color: #a1a1a6;
    max-width: 820px;
  }

  .stage-3d {
    position: relative;
    z-index: 10;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 16px;
  }
  .floor-shadow {
    position: absolute;
    width: 880px;
    height: 100px;
    bottom: 22px;
    left: 50%;
    transform: translateX(-50%);
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.45) 45%, transparent 72%);
    filter: blur(22px);
    pointer-events: none;
  }

  .card-3d-li {
    position: relative;
    width: 896px;
    transform: perspective(1750px) rotateX(10deg) rotateY(-13deg) rotateZ(1.5deg) scale(1.01);
    transform-style: preserve-3d;
    border-radius: 26px;
    background: linear-gradient(155deg, #17171a 0%, #0b0b0c 55%, #070708 100%);
    border: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow:
      30px 42px 88px rgba(0, 0, 0, 0.92),
      4px 6px 0px #28282c,
      8px 12px 0px #1c1c20,
      12px 18px 0px #111114,
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
    overflow: hidden;
  }
  .card-3d-li::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(122deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 28%, transparent 52%);
    pointer-events: none;
  }

  .li-win-top {
    padding: 20px 26px;
    background: rgba(10, 10, 12, 0.96);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .li-dots { display: flex; align-items: center; gap: 9px; }
  .li-dots span {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 0.75px rgba(0, 0, 0, 0.25);
  }
  .li-dots span:nth-child(1) { background: #ff5f56; }
  .li-dots span:nth-child(2) { background: #ffbd2e; }
  .li-dots span:nth-child(3) { background: #27c93f; }

  .li-url-bar {
    flex: 1;
    max-width: 500px;
    margin: 0 auto;
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 10px;
    padding: 9px 16px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 16px;
    color: #ededed;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .li-live-pill {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
    font-weight: 600;
    color: #080808;
    background: #ffffff;
    padding: 6px 12px;
    border-radius: 8px;
  }

  .li-win-body {
    padding: 32px 34px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: #080808;
  }
  .li-hero-strip {
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 18px;
    padding: 26px 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .li-off { font-size: 34px; font-weight: 500; color: #ffffff; letter-spacing: -0.02em; }
  .li-off-sub { font-size: 16px; color: #a1a1a6; margin-top: 6px; }
  .li-tag {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 20px;
    font-weight: 700;
    background: #ffffff;
    color: #080808;
    padding: 13px 20px;
    border-radius: 12px;
    letter-spacing: 0.04em;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .li-tier {
    background: #111113;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 16px;
    padding: 20px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .li-t-name { font-size: 20px; font-weight: 500; color: #ffffff; }
  .li-t-sub { font-size: 15px; color: #a1a1a6; margin-top: 4px; }
  .li-t-pr {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }
  .li-t-was { font-size: 16px; color: #85858b; text-decoration: line-through; }
  .li-t-now { font-size: 26px; font-weight: 600; color: #ffffff; }

  .bottom-footer {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 22px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 14px;
    color: #ededed;
  }
</style>
</head>
<body>
  <div class="bg-radial"></div>
  <div class="outer-frame"></div>

  <div class="top-section">
    <div class="brand-row">
      ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD">` : ''}
      <span class="brand-title">ShivamWebDesigns</span>
    </div>
    <h1 class="headline">We're Live on<br>shivamwebdesigns.online</h1>
    <p class="sub">40% off giveaway on your existing website redesign or first custom website build.</p>
  </div>

  <div class="stage-3d">
    <div class="floor-shadow"></div>
    <div class="card-3d-li">
      <div class="li-win-top">
        <div class="li-dots"><span></span><span></span><span></span></div>
        <div class="li-url-bar">${LOCK_SVG}<span>https://shivamwebdesigns.online/</span></div>
        <div class="li-live-pill">Live</div>
      </div>
      <div class="li-win-body">
        <div class="li-hero-strip">
          <div>
            <div class="li-off">40% Off Giveaway</div>
            <div class="li-off-sub">Hand-coded Next.js · 100% Ownership</div>
          </div>
          <span class="li-tag">${TAG_SVG}<span>NEWDOMAIN</span></span>
        </div>
        <div class="li-tier">
          <div>
            <div class="li-t-name">Starter Package</div>
            <div class="li-t-sub">1 scrolling page · 1–2 days delivery</div>
          </div>
          <div class="li-t-pr"><span class="li-t-was">₹999</span><span class="li-t-now">₹599</span></div>
        </div>
        <div class="li-tier">
          <div>
            <div class="li-t-name">Growth Package</div>
            <div class="li-t-sub">4–5 sections · custom domain · SEO setup</div>
          </div>
          <div class="li-t-pr"><span class="li-t-was">₹1,999</span><span class="li-t-now">₹1,199</span></div>
        </div>
        <div class="li-tier">
          <div>
            <div class="li-t-name">Pro Package</div>
            <div class="li-t-sub">Up to 3 Next.js pages · GA4 · 30d support</div>
          </div>
          <div class="li-t-pr"><span class="li-t-was">₹2,999</span><span class="li-t-now">₹1,799</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="bottom-footer">https://shivamwebdesigns.online/</div>
</body>
</html>`;
}

const jobs = [
  { outPath: path.join(igDir, 'post-8-newdomain-launch-3d.png'), width: 1080, height: 1350, html: buildIg3dSlideHtml('launch') },
  { outPath: path.join(igDir, 'post-9-newdomain-cart-3d.png'), width: 1080, height: 1350, html: buildIg3dSlideHtml('cart') },
  { outPath: path.join(liDir, 'newdomain-40off-launch-3d.png'), width: 1080, height: 1350, html: buildLinkedIn3dHtml() },
];

for (const job of jobs) {
  const temp = path.join(rootDir, `.temp_social_${path.basename(job.outPath)}.html`);
  fs.writeFileSync(temp, job.html);
  execSync(
    `"${chromePath}" --headless --disable-gpu --force-device-scale-factor=2 --screenshot="${job.outPath}" --window-size=${job.width},${job.height} --default-background-color=0f0f10 "${temp}"`
  );
  fs.unlinkSync(temp);
  console.log(`Generated 2x HD 3D asset: ${job.outPath}`);
}
