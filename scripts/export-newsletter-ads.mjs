#!/usr/bin/env node
/**
 * Newsletter ad units for paid school / P&C slots:
 *   full A4, half A4, quarter A4
 * PNG for paste. PDF (full) for clickable links.
 *
 * Copy-paste into School Bytes / Word. A PNG cannot store a click;
 * print the URLs and wrap the image in HTML if the CMS will hyperlink it.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "guides");
const ASSET_DIR = path.join(ROOT, "marketing", "phase-1-quick-wins", "ad-assets");

const HOME = "https://zpdlearning.com";
const GUIDE = "https://zpdlearning.com/blog/is-tutoring-the-right-fit";
const ENROL = "https://zpdlearning.com/enrol?promo=GROW50";
const DIAGNOSTIC = "https://zpdlearning.com/enrol?plan=trial&promo=GROW50";
const PHONE = "1300 990 443";
const CODE = "GROW50";

const b64 = (rel, mime) => {
  const buf = fs.readFileSync(path.join(ROOT, rel));
  return `data:${mime};base64,${buf.toString("base64")}`;
};

const logo = b64("public/brand/email-logo@2x.png", "image/png");

const qrDataUrl = async (data, size) => {
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=8&data=${encodeURIComponent(data)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`QR fetch ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return `data:image/png;base64,${buf.toString("base64")}`;
};

const sharedCss = `
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    color: #1c1917;
    background: #fff;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; text-decoration: none; }
`;

const brandRow = (kicker) => `
  <div class="top">
    <div class="brand">
      <img src="${logo}" alt="" />
      <span>ZPD Learning</span>
    </div>
    <p class="kicker">${kicker}</p>
  </div>
`;

const fullHtml = (qr) => `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <title>ZPD Learning — How to choose a tutor</title>
  <style>
    ${sharedCss}
    @page { size: A4; margin: 0; }
    body { width: 794px; height: 1123px; }
    .sheet {
      width: 794px;
      height: 1123px;
      padding: 22px 26px 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .head { flex: none; }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 18px;
      letter-spacing: 0.03em;
      color: #0f172a;
    }
    .brand img { width: 40px; height: 40px; display: block; }
    .kicker {
      margin: 0;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: #0f172a;
    }
    h1 {
      margin: 0;
      font-size: 34px;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.1;
      color: #0f172a;
    }
    .panel {
      border-radius: 14px;
      padding: 16px 18px 14px;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .choose { flex: 2; background: #fafaf9; border: 1px solid #e7e5e4; }
    .sell { flex: 2; background: #eff6ff; border: 1px solid #bfdbfe; }
    .offer {
      flex: 1;
      background: #0f172a;
      color: #f8fafc;
      display: grid;
      grid-template-columns: 1fr 118px;
      gap: 12px 16px;
      align-items: center;
    }
    .label {
      margin: 0 0 6px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #1d4ed8;
    }
    .idea {
      margin: 0 0 10px;
      font-size: 15px;
      line-height: 1.4;
      color: #44403c;
    }
    .bands {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 8px;
      margin: 0 0 10px;
    }
    .band {
      background: #fff;
      border: 1px solid #e7e5e4;
      border-radius: 8px;
      padding: 10px 11px;
    }
    .band.mid { border-color: #93c5fd; background: #fff; }
    .band-label {
      margin: 0 0 4px;
      font-size: 12px;
      font-weight: 700;
      color: #1d4ed8;
    }
    .band p { margin: 0; font-size: 12.5px; line-height: 1.35; color: #44403c; }
    .qs {
      margin: 0 0 10px;
      padding-left: 18px;
      font-size: 13.5px;
      line-height: 1.4;
      color: #44403c;
    }
    .qs li { margin: 0 0 4px; }
    .more {
      margin-top: auto;
      font-size: 13px;
      font-weight: 600;
      color: #1d4ed8;
      line-height: 1.35;
    }
    .more span { font-weight: 500; color: #57534e; }
    .sell h2 {
      margin: 0 0 4px;
      font-size: 26px;
      font-weight: 800;
      line-height: 1.15;
      color: #0f172a;
    }
    .sell .vp {
      margin: 0 0 12px;
      font-size: 15px;
      line-height: 1.4;
      color: #1e3a8a;
    }
    .pods {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      flex: 1;
    }
    .pod {
      background: #fff;
      border-radius: 8px;
      padding: 14px 14px 12px;
      border: 1px solid #dbeafe;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .pod strong {
      display: block;
      margin: 0 0 4px;
      font-size: 13.5px;
      color: #0f172a;
    }
    .pod p { margin: 0; font-size: 13px; line-height: 1.35; color: #44403c; }
    .offer h2 {
      margin: 0 0 4px;
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: 20px;
      font-weight: 800;
      color: #fff;
    }
    .offer p { margin: 0 0 6px; font-size: 13.5px; line-height: 1.35; color: #e2e8f0; }
    .code-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 6px 0 8px;
      font-size: 14px;
      color: #e2e8f0;
    }
    .code {
      display: inline-block;
      background: #2563eb;
      color: #fff;
      font-weight: 800;
      font-size: 18px;
      letter-spacing: 0.08em;
      padding: 5px 10px;
      border-radius: 7px;
    }
    .offer .links { margin: 0; font-size: 12px; line-height: 1.45; color: #cbd5e1; }
    .qr { width: 118px; height: 118px; background: #fff; border-radius: 8px; padding: 5px; }
    .qr img { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      ${brandRow(PHONE)}
      <h1>How to choose a tutor</h1>
    </div>

    <section class="panel choose">
      <p class="label">Before you commit to a term</p>
      <p class="idea">Children learn best on work they almost get.</p>
      <p class="idea">Good tutoring stays in the ZPD: the space between independent ability and potential.</p>
      <div class="bands">
        <div class="band">
          <p class="band-label">Too easy</p>
          <p>“This is boring.” Done in minutes. Careless mistakes when it counts.</p>
        </div>
        <div class="band mid">
          <p class="band-label">Just right</p>
          <p>“I need a hint… oh, I see it.” They can repeat it tomorrow.</p>
        </div>
        <div class="band">
          <p class="band-label">Too hard</p>
          <p>“I can’t do this.” Won’t start. You become the nightly tutor.</p>
        </div>
      </div>
      <p class="idea" style="margin-bottom:6px">Ask any tutor these before you pay:</p>
      <ol class="qs">
        <li>How do you know the work isn’t too easy or too hard?</li>
        <li>After five sessions, what can they do independently?</li>
        <li>What’s the plan for the term — not this week’s homework?</li>
        <li>Can we try one hour before I pay for a term?</li>
      </ol>
      <p class="more">Read more → <a href="${GUIDE}"><span>zpdlearning.com/blog/is-tutoring-the-right-fit</span></a></p>
    </section>

    <section class="panel sell">
      <p class="label">Why ZPD Learning</p>
      <h2>Classroom-active teachers who tutor</h2>
      <p class="vp">Current curriculum. A plan for the term. One session before you commit.</p>
      <div class="pods">
        <div class="pod">
          <strong>Still teaching in schools</strong>
          <p>They know this year’s syllabus — not “tutoring since 2012.”</p>
        </div>
        <div class="pod">
          <strong>Diagnostic first</strong>
          <p>One $110 session before anyone asks you to buy a term.</p>
        </div>
        <div class="pod">
          <strong>A plan for the term</strong>
          <p>10 or 20 sessions with a sequence. Not homework rescue every Tuesday.</p>
        </div>
        <div class="pod">
          <strong>Online or in-home</strong>
          <p>Classroom-active teachers, anywhere in Australia. Tutors are WWCC cleared.</p>
        </div>
      </div>
    </section>

    <section class="panel offer">
      <div>
        <p class="label" style="color:#93c5fd">Diagnostic Discovery</p>
        <h2><span class="price">$50</span> off a $110 session</h2>
        <p>Book one hour with a classroom-active teacher. Then choose a term.</p>
        <p class="code-row">Code <span class="code">${CODE}</span> at checkout</p>
        <p class="links"><a href="${DIAGNOSTIC}">zpdlearning.com/enrol</a> &nbsp;·&nbsp; ${PHONE}</p>
      </div>
      <div class="qr"><img src="${qr}" alt="QR to Diagnostic Discovery with GROW50" /></div>
    </section>
  </div>
</body>
</html>`;

const halfHtml = (qr) => `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <title>ZPD Learning — How to choose a tutor (half)</title>
  <style>
    ${sharedCss}
    body { width: 794px; height: 561px; }
    .sheet {
      width: 794px;
      height: 561px;
      padding: 14px 18px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .head { flex: none; }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 15px;
      color: #0f172a;
    }
    .brand img { width: 32px; height: 32px; display: block; }
    .kicker { margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; }
    h1 { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; color: #0f172a; }
    .mid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      min-height: 0;
    }
    .panel {
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .choose { background: #fafaf9; border: 1px solid #e7e5e4; }
    .sell { background: #eff6ff; border: 1px solid #bfdbfe; }
    .label {
      margin: 0 0 4px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #1d4ed8;
    }
    .idea { margin: 0 0 4px; font-size: 12px; line-height: 1.35; color: #44403c; }
    .bands { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; margin: 4px 0 6px; }
    .band {
      background: #fff;
      border: 1px solid #e7e5e4;
      border-radius: 6px;
      padding: 6px 7px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .band.mid { border-color: #93c5fd; }
    .band-label { margin: 0; font-size: 10px; font-weight: 700; color: #1d4ed8; }
    .band p { margin: 0; font-size: 10.5px; line-height: 1.3; color: #44403c; }
    .qs { margin: 0 0 6px; padding-left: 16px; font-size: 11px; line-height: 1.35; color: #44403c; }
    .qs li { margin: 0 0 2px; }
    .more { margin-top: auto; font-size: 11px; font-weight: 600; color: #1d4ed8; }
    .more span { font-weight: 500; color: #57534e; }
    .sell h2 { margin: 0 0 2px; font-size: 16px; font-weight: 800; color: #0f172a; }
    .vp { margin: 0 0 6px; font-size: 12px; line-height: 1.35; color: #1e3a8a; }
    .pods { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; flex: 1; }
    .pod { background: #fff; border: 1px solid #dbeafe; border-radius: 6px; padding: 7px 8px; }
    .pod strong { display: block; margin: 0 0 2px; font-size: 11px; color: #0f172a; }
    .pod p { margin: 0; font-size: 10.5px; line-height: 1.3; color: #44403c; }
    .offer {
      flex: none;
      background: #0f172a;
      color: #f8fafc;
      border-radius: 10px;
      padding: 10px 12px;
      display: grid;
      grid-template-columns: 1fr 88px;
      gap: 10px;
      align-items: center;
    }
    .offer h2 { margin: 0 0 2px; font-size: 16px; font-weight: 800; color: #fff; }
    .offer p { margin: 0 0 4px; font-size: 12px; line-height: 1.3; color: #e2e8f0; }
    .code-row { display: flex; align-items: center; gap: 8px; margin: 4px 0; font-size: 12px; color: #e2e8f0; }
    .code {
      display: inline-block;
      background: #2563eb;
      color: #fff;
      font-weight: 800;
      font-size: 14px;
      letter-spacing: 0.08em;
      padding: 3px 8px;
      border-radius: 6px;
    }
    .offer .links { margin: 0; font-size: 11px; color: #cbd5e1; }
    .qr { width: 88px; height: 88px; background: #fff; border-radius: 6px; padding: 4px; }
    .qr img { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      ${brandRow(PHONE)}
      <h1>How to choose a tutor</h1>
    </div>
    <div class="mid">
      <section class="panel choose">
        <p class="label">Before you commit to a term</p>
        <p class="idea">Children learn best on work they almost get.</p>
        <p class="idea">Good tutoring stays in the ZPD: the space between independent ability and potential.</p>
        <div class="bands">
          <div class="band"><p class="band-label">Too easy</p><p>“This is boring.” Done in minutes.</p></div>
          <div class="band mid"><p class="band-label">Just right</p><p>A hint, then a click.</p></div>
          <div class="band"><p class="band-label">Too hard</p><p>“I can’t do this.” Won’t start.</p></div>
        </div>
        <ol class="qs">
          <li>How do you know the work isn’t too easy or too hard?</li>
          <li>After five sessions, what can they do independently?</li>
          <li>What’s the plan for the term — not this week’s homework?</li>
          <li>Can we try one hour before I pay for a term?</li>
        </ol>
        <p class="more">Read more → <a href="${GUIDE}"><span>zpdlearning.com/blog/is-tutoring-the-right-fit</span></a></p>
      </section>
      <section class="panel sell">
        <p class="label">Why ZPD Learning</p>
        <h2>Classroom-active teachers who tutor</h2>
        <p class="vp">Current curriculum. A plan for the term. One session before you commit.</p>
        <div class="pods">
          <div class="pod"><strong>Still teaching in schools</strong><p>This year’s syllabus — not “tutoring since 2012.”</p></div>
          <div class="pod"><strong>Diagnostic first</strong><p>One $110 session before a term.</p></div>
          <div class="pod"><strong>A plan for the term</strong><p>10 or 20 sessions with a sequence.</p></div>
          <div class="pod"><strong>Online or in-home</strong><p>Anywhere in Australia. WWCC cleared.</p></div>
        </div>
      </section>
    </div>
    <section class="offer">
      <div>
        <p class="label" style="color:#93c5fd;margin:0 0 2px">Diagnostic Discovery</p>
        <h2><span class="price">$50</span> off a $110 session</h2>
        <p>Book one hour with a classroom-active teacher. Then choose a term.</p>
        <p class="code-row">Code <span class="code">${CODE}</span> at checkout</p>
        <p class="links"><a href="${DIAGNOSTIC}">zpdlearning.com/enrol</a> &nbsp;·&nbsp; ${PHONE}</p>
      </div>
      <div class="qr"><img src="${qr}" alt="QR to Diagnostic Discovery with GROW50" /></div>
    </section>
  </div>
</body>
</html>`;

const quarterHtml = (qr) => `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <title>ZPD Learning — How to choose a tutor (quarter)</title>
  <style>
    ${sharedCss}
    body { width: 397px; height: 561px; }
    .sheet {
      width: 397px;
      height: 561px;
      padding: 14px 14px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid #e7e5e4;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 800;
      font-size: 13px;
      color: #0f172a;
    }
    .brand img { width: 26px; height: 26px; display: block; }
    .kicker { margin: 0; font-size: 13px; font-weight: 700; color: #0f172a; }
    h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; color: #0f172a; }
    .choose { background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 10px; padding: 10px 11px; }
    .sell { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 10px 11px; }
    .label {
      margin: 0 0 4px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #1d4ed8;
    }
    .idea { margin: 0 0 4px; font-size: 12px; line-height: 1.35; color: #44403c; }
    .sell h2 { margin: 0 0 3px; font-size: 15px; font-weight: 800; color: #0f172a; }
    .vp { margin: 0; font-size: 12px; line-height: 1.35; color: #1e3a8a; }
    .offer {
      margin-top: auto;
      background: #0f172a;
      color: #f8fafc;
      border-radius: 10px;
      padding: 10px 11px;
    }
    .offer h2 { margin: 0 0 4px; font-size: 16px; font-weight: 800; color: #fff; }
    .offer p { margin: 0 0 6px; font-size: 12px; line-height: 1.35; color: #e2e8f0; }
    .code {
      display: inline-block;
      background: #2563eb;
      color: #fff;
      font-weight: 800;
      font-size: 16px;
      letter-spacing: 0.08em;
      padding: 4px 8px;
      border-radius: 6px;
    }
    .code-row { display: flex; align-items: center; gap: 8px; margin: 6px 0 8px; font-size: 12px; color: #e2e8f0; }
    .foot { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
    .qr { width: 72px; height: 72px; background: #fff; border-radius: 6px; padding: 3px; flex: none; }
    .qr img { width: 100%; height: 100%; display: block; }
    .foot p { margin: 0; font-size: 11px; line-height: 1.35; color: #cbd5e1; }
    .more { margin: 0; font-size: 10.5px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="sheet">
    ${brandRow(PHONE)}
    <h1>How to choose a tutor</h1>
    <section class="choose">
      <p class="label">Before you commit to a term</p>
      <p class="idea">Children learn best on work they almost get.</p>
      <p class="idea">Good tutoring stays in the ZPD: the space between independent ability and potential.</p>
    </section>
    <section class="sell">
      <p class="label">Why ZPD Learning</p>
      <h2>Classroom-active teachers who tutor</h2>
      <p class="vp">Current curriculum. A plan for the term. One session before you commit.</p>
    </section>
    <section class="offer">
      <p class="label" style="color:#93c5fd">Diagnostic Discovery</p>
      <h2><span class="price">$50</span> off a $110 session</h2>
      <p>Book one hour with a classroom-active teacher. Then choose a term.</p>
      <p class="code-row">Code <span class="code">${CODE}</span></p>
      <div class="foot">
        <div class="qr"><img src="${qr}" alt="QR to Diagnostic Discovery with GROW50" /></div>
        <p><a href="${DIAGNOSTIC}">zpdlearning.com/enrol</a><br>${PHONE}<br>
        <span class="more">Read more → zpdlearning.com/blog/is-tutoring-the-right-fit</span></p>
      </div>
    </section>
  </div>
</body>
</html>`;

const writeTmp = (name, html) => {
  const file = path.join(OUT_DIR, name);
  fs.writeFileSync(file, html);
  return file;
};

const shot = async (browser, html, name, width, height) => {
  const page = await browser.newPage();
  const tmp = writeTmp(`_${name}.html`, html);
  await page.goto(`file://${tmp}`, { waitUntil: "networkidle0" });
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  const pngName = `${name}.png`;
  const dest = path.join(OUT_DIR, pngName);
  await page.screenshot({
    path: dest,
    type: "png",
    clip: { x: 0, y: 0, width, height },
  });
  fs.copyFileSync(dest, path.join(ASSET_DIR, pngName));
  fs.unlinkSync(tmp);
  await page.close();
  return dest;
};

const main = async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(ASSET_DIR, { recursive: true });
  const qr = await qrDataUrl(ENROL, 400);
  const qrDiag = await qrDataUrl(DIAGNOSTIC, 400);

  const chrome =
    process.env.PUPPETEER_EXECUTABLE_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chrome,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const fullPath = await shot(browser, fullHtml(qrDiag), "ad-full", 794, 1123);
    const page = await browser.newPage();
    const tmp = writeTmp("_ad-full.html", fullHtml(qrDiag));
    await page.goto(`file://${tmp}`, { waitUntil: "networkidle0" });
    const pdfPath = path.join(OUT_DIR, "ad-full.pdf");
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    fs.copyFileSync(pdfPath, path.join(ASSET_DIR, "ad-full.pdf"));
    fs.unlinkSync(tmp);
    await page.close();

    await shot(browser, halfHtml(qrDiag), "ad-half", 794, 561);
    await shot(browser, quarterHtml(qrDiag), "ad-quarter", 397, 561);
    const guideAssets = path.join(ROOT, "marketing", "phase-1-quick-wins", "guide-assets");
    fs.mkdirSync(guideAssets, { recursive: true });
    for (const name of ["ad-full.png", "ad-full.pdf", "ad-half.png", "ad-quarter.png"]) {
      const src = path.join(OUT_DIR, name);
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(guideAssets, name));
    }
    console.log("wrote", fullPath);
    console.log("HOME", HOME);
    console.log("GUIDE", GUIDE);
    console.log("ENROL", ENROL);
    console.log("DIAGNOSTIC", DIAGNOSTIC);
  } finally {
    await browser.close();
  }
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
