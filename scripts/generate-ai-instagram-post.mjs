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

const SPARK_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L14.3 9.7L21 12L14.3 14.3L12 21L9.7 14.3L3 12L9.7 9.7L12 3Z"/></svg>`;
const MIC_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.75" width="6" height="11.5" rx="3"/><path d="M5.25 10.75A6.75 6.75 0 0 0 18.75 10.75"/><path d="M12 17.5V21.25"/><path d="M8.75 21.25H15.25"/></svg>`;
const SEND_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 3.5L10.5 13.5"/><path d="M20.5 3.5L14 20.5L10.5 13.5L3.5 10L20.5 3.5Z"/></svg>`;
const CLOSE_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>`;
const ARROW_SVG = `<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H16"/><path d="M11 5L16 10L11 15"/></svg>`;

function buildSlideHtml(slide) {
  const isInterface = slide.type === 'interface';
  const tiltTransform = isInterface
    ? 'perspective(1750px) rotateX(10deg) rotateY(-14deg) rotateZ(1.8deg) scale(1.07)'
    : 'perspective(1750px) rotateX(9deg) rotateY(13deg) rotateZ(-1.8deg) scale(1.07)';

  const deviceBody = isInterface
    ? `
      <div class="chat-feed is-interface">
        <div class="msg-row left">
          <div class="bubble ai">
            Hello! I am ShivamWebDesigns AI. Ask me anything about ShivamWebDesigns—website packages starting at ₹999, modular add-ons, live projects, promo vouchers, or starting your build.
          </div>
          <div class="link-pills">
            <span class="link-pill">View Packages ${ARROW_SVG}</span>
            <span class="link-pill">Start a Project ${ARROW_SVG}</span>
          </div>
        </div>

        <div class="quick-prompts">
          <span class="prompt-chip">Compare packages</span>
          <span class="prompt-chip">What add-ons do you offer?</span>
          <span class="prompt-chip">How do 20% &amp; 10% vouchers work?</span>
          <span class="prompt-chip">Tell me about AnimeSenpai</span>
          <span class="prompt-chip">How do I start a project?</span>
        </div>
      </div>

      <div class="composer-bar">
        <div class="input-mock">Ask about packages, add-ons, or work…</div>
        <div class="btn-mic">${MIC_SVG}</div>
        <div class="btn-send">${SEND_SVG}</div>
      </div>
    `
    : `
      <div class="chat-feed">
        <div class="msg-row right">
          <div class="bubble user">Compare your packages</div>
        </div>

        <div class="msg-row left">
          <div class="bubble ai answer-card">
            <div class="answer-lead">ShivamWebDesigns offers 3 fixed-price packages with zero hidden fees:</div>
            <div class="answer-list">
              <div class="tier-line"><span class="tier-dot"></span><strong>Starter (₹999 · 1–2 days):</strong> 1 scrolling page, mobile-first design, free subdomain, 7d support.</div>
              <div class="tier-line"><span class="tier-dot"></span><strong>Growth (₹1,999 · 3–5 days · Popular):</strong> 4–5 sections, custom domain, inquiry alerts, basic SEO, 15d support.</div>
              <div class="tier-line"><span class="tier-dot"></span><strong>Pro (₹2,999 · 5–7 days):</strong> Up to 3 Next.js pages, 100/100 CWV tuning, GA4, sitemap, free subdomain setup, 30d support.</div>
            </div>
          </div>
          <div class="link-pills">
            <span class="link-pill active-pill">Compare Packages ${ARROW_SVG}</span>
            <span class="link-pill">Start a Project ${ARROW_SVG}</span>
          </div>
        </div>
      </div>

      <div class="composer-bar">
        <div class="input-mock">Ask about add-ons, vouchers, or timelines…</div>
        <div class="btn-mic">${MIC_SVG}</div>
        <div class="btn-send">${SEND_SVG}</div>
      </div>
    `;

  const floatingBadges = isInterface
    ? `
      <div class="float-badge float-top-right">
        <span class="pulse-dot"></span>
        <span>CHAT &amp; VOICE READY</span>
      </div>
      <div class="float-badge float-bottom-left">
        <span>WORK-ONLY STUDIO ENGINE</span>
      </div>
    `
    : `
      <div class="float-badge float-top-left">
        <span class="pulse-dot"></span>
        <span>INSTANT PACKAGE ANSWERS</span>
      </div>
      <div class="float-badge float-bottom-right">
        <span>ZERO TEMPLATES · 100% OWNERSHIP</span>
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
    height: 1440px;
    overflow: hidden;
    background: #080808;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 68px 72px;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }

  /* Subtle dark-luxury backdrop + star dots */
  .bg-radial {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(640px circle at ${isInterface ? '53% 57%' : '47% 57%'}, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.025) 48%, transparent 74%);
    pointer-events: none;
  }
  .outer-frame {
    position: absolute;
    inset: 28px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 28px;
    pointer-events: none;
  }

  /* Header */
  .top-section {
    position: relative;
    z-index: 10;
  }
  .brand-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }
  .brand-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .logo-img {
    height: 42px;
    width: auto;
    object-fit: contain;
    filter: brightness(1.1);
  }
  .brand-title {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #ffffff;
  }
  .headline {
    font-size: 62px;
    font-weight: 600;
    line-height: 1.07;
    letter-spacing: -0.035em;
    color: #ffffff;
    max-width: 936px;
  }

  /* 3D Perspective Stage */
  .stage-3d {
    position: relative;
    z-index: 10;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 30px;
    margin: 0;
  }

  .floor-shadow {
    position: absolute;
    width: 920px;
    height: 105px;
    bottom: 34px;
    left: 50%;
    transform: translateX(-50%);
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.45) 45%, transparent 72%);
    filter: blur(22px);
    pointer-events: none;
  }

  .card-3d-shell {
    position: relative;
    width: 900px;
    transform: ${tiltTransform};
    transform-style: preserve-3d;
    border-radius: 28px;
    background: linear-gradient(155deg, #17171a 0%, #0b0b0c 55%, #070708 100%);
    border: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow:
      ${isInterface ? '30px' : '-30px'} 42px 88px rgba(0, 0, 0, 0.92),
      ${isInterface ? '4px' : '-4px'} 6px 0px #28282c,
      ${isInterface ? '8px' : '-8px'} 12px 0px #1c1c20,
      ${isInterface ? '12px' : '-12px'} 18px 0px #111114,
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
    overflow: hidden;
  }

  /* Subtle glossy rim reflection across the 3D glass window */
  .card-3d-shell::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      ${isInterface ? '122deg' : '238deg'},
      rgba(255, 255, 255, 0.09) 0%,
      rgba(255, 255, 255, 0.02) 28%,
      transparent 52%
    );
    pointer-events: none;
  }

  .ui-header {
    padding: 22px 28px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(8, 8, 8, 0.94);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .ui-brand {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .ui-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: #141416;
    border: 1px solid rgba(255, 255, 255, 0.16);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
  }
  .ui-title {
    font-size: 19px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: -0.015em;
  }
  .ui-close {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    color: #9a9a9a;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .chat-feed {
    padding: 34px 34px 36px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 22px;
    background: #080808;
  }
  .chat-feed.is-interface {
    padding: 44px 36px 46px;
    gap: 28px;
  }
  .chat-feed.is-interface .bubble.ai {
    padding: 28px 30px;
    font-size: 22px;
    line-height: 1.58;
  }
  .chat-feed.is-interface .link-pills {
    margin-top: 22px;
  }
  .chat-feed.is-interface .link-pill {
    padding: 13px 20px;
    font-size: 16px;
  }
  .chat-feed.is-interface .quick-prompts {
    gap: 14px;
  }
  .chat-feed.is-interface .prompt-chip {
    padding: 13px 21px;
    font-size: 16px;
  }

  .msg-row {
    display: flex;
    flex-direction: column;
  }
  .msg-row.left { align-items: flex-start; }
  .msg-row.right { align-items: flex-end; }

  .bubble {
    border-radius: 22px;
    padding: 24px 28px;
    font-size: 20.5px;
    line-height: 1.56;
  }
  .bubble.user {
    background: #ffffff;
    color: #080808;
    font-weight: 600;
    border-bottom-right-radius: 6px;
    max-width: 78%;
  }
  .bubble.ai {
    background: #121214;
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #ededed;
    border-bottom-left-radius: 6px;
    max-width: 96%;
  }

  .answer-lead {
    color: #ffffff;
    font-weight: 500;
    margin-bottom: 14px;
  }
  .answer-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    font-size: 18.5px;
    color: #cfcfcf;
  }
  .tier-line {
    position: relative;
    display: block;
    padding-left: 18px;
    line-height: 1.5;
  }
  .tier-line strong {
    color: #ffffff;
    font-weight: 600;
  }
  .tier-dot {
    position: absolute;
    left: 0;
    top: 10px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ffffff;
  }

  .link-pills {
    display: flex;
    gap: 12px;
    margin-top: 18px;
  }
  .link-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 18px;
    border-radius: 12px;
    background: #121214;
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 15.5px;
    font-weight: 500;
    color: #ffffff;
  }
  .link-pill.active-pill {
    border-color: rgba(255, 255, 255, 0.35);
    background: #19191c;
  }

  .quick-prompts {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 2px;
  }
  .prompt-chip {
    padding: 12px 19px;
    border-radius: 9999px;
    background: #111113;
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 15.5px;
    color: #d4d4d4;
  }

  .composer-bar {
    padding: 20px 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    background: #080808;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .input-mock {
    flex: 1;
    height: 56px;
    border-radius: 14px;
    background: #121214;
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 0 20px;
    display: flex;
    align-items: center;
    font-size: 16.5px;
    color: #777777;
  }
  .btn-mic {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    background: #121214;
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .btn-send {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    background: #ffffff;
    color: #080808;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Floating 3D depth callouts */
  .float-badge {
    position: absolute;
    z-index: 20;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 11px 18px;
    border-radius: 9999px;
    background: rgba(18, 18, 20, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.22);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.75);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    letter-spacing: 0.14em;
    color: #ffffff;
  }
  .float-top-right { top: 26px; right: 20px; }
  .float-bottom-left { bottom: 32px; left: 20px; }
  .float-top-left { top: 26px; left: 20px; }
  .float-bottom-right { bottom: 32px; right: 20px; }

  .pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.85);
  }

  /* Footer */
  .footer-bar {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-top: 26px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .footer-url {
    font-size: 13px;
    color: #ffffff;
    letter-spacing: 0.12em;
  }
  .footer-hint {
    font-size: 12px;
    color: #8a8a8a;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
</style>
</head>
<body>
  <div class="bg-radial"></div>
  <div class="outer-frame"></div>

  <div class="top-section">
    <div class="brand-bar">
      <div class="brand-left">
        ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" class="logo-img" alt="SWD Monogram">` : ''}
        <span class="brand-title">ShivamWebDesigns</span>
      </div>
    </div>

    <h1 class="headline">${slide.headline}</h1>
  </div>

  <div class="stage-3d">
    <div class="floor-shadow"></div>
    <div class="card-3d-shell">
      <div class="ui-header">
        <div class="ui-brand">
          <div class="ui-icon-box">${SPARK_SVG}</div>
          <div class="ui-title">ShivamWebDesigns AI</div>
        </div>
        <div class="ui-close">${CLOSE_SVG}</div>
      </div>
      ${deviceBody}
    </div>
  </div>

  <div class="footer-bar">
    <div class="footer-url">shivamwebdesigns.devs.li</div>
  </div>
</body>
</html>`;
}

const slides = [
  {
    type: 'interface',
    filename: 'post-4-ai-interface-3d.png',
    pill: '01 / 02',
    eyebrow: 'INTRODUCING SHIVAMWEBDESIGNS AI',
    headline: 'Ask About Our Studio.<br>Type or Speak.',
    subtitle: 'Built-in chat & voice assistant trained exclusively on our packages, add-ons, projects, and workflow.',
    footerHint: 'SWIPE FOR LIVE AI ANSWER →',
  },
  {
    type: 'answer',
    filename: 'post-5-ai-answer-3d.png',
    pill: '02 / 02',
    eyebrow: 'INSTANT TRANSPARENT ANSWERS',
    headline: 'Clear Pricing &amp; Scope<br>in Seconds.',
    subtitle: 'Compare Starter (₹999), Growth (₹1,999), and Pro (₹2,999) — or jump straight to your build.',
    footerHint: 'TRY LIVE AT SHIVAMWEBDESIGNS.DEVS.LI',
  },
];

for (const slide of slides) {
  const tempHtml = path.join(rootDir, `.temp_ig_${slide.filename}.html`);
  const outputPng = path.join(outDir, slide.filename);
  fs.writeFileSync(tempHtml, buildSlideHtml(slide));
  execSync(
    `"${chromePath}" --headless --disable-gpu --screenshot="${outputPng}" --window-size=1080,1440 --default-background-color=080808 "${tempHtml}"`
  );
  fs.unlinkSync(tempHtml);
  console.log(`Generated ${outputPng}`);
}
