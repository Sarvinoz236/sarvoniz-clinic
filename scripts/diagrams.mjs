import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('assets/diagrams');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true
});
const context = await browser.newContext({
  viewport: { width: 1400, height: 900 },
  deviceScaleFactor: 2
});
const page = await context.newPage();

const baseCss = `
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1400px; padding: 44px;
    background: #f4f7f8; color: #142a30;
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .sheet {
    background: #fff; border: 1px solid #dfe9eb; border-radius: 24px;
    padding: 38px 44px 42px; box-shadow: 0 24px 60px rgba(17,44,51,.08);
    min-height: 0; padding-bottom: 64px; position: relative; overflow: hidden;
  }
  .eyebrow { font-size: 13px; font-weight: 700; letter-spacing: 2.2px; text-transform: uppercase; color: #0f766e; margin-bottom: 9px; }
  h1 { margin: 0; font-size: 34px; letter-spacing: -1px; line-height: 1.15; }
  .sub { margin: 8px 0 0; font-size: 15px; color: #6d8187; line-height: 1.5; }
  .badge { display: inline-flex; align-items: center; gap: 7px; padding: 6px 11px; border-radius: 999px; background: #e4f3f0; color: #0a5b55; font-size: 12px; font-weight: 700; }
  .muted { color: #6d8187; }
  .small { font-size: 12px; }
  .box { background: #fff; border: 1px solid #dfe9eb; border-radius: 15px; padding: 16px; box-shadow: 0 8px 20px rgba(17,44,51,.05); }
  .box-title { font-size: 14px; font-weight: 700; }
  .box-sub { margin-top: 4px; font-size: 11.5px; color: #6d8187; line-height: 1.45; }
  .arrow { color: #8bb8b2; font-size: 26px; display: grid; place-items: center; }
  .footer-note { position: absolute; left: 44px; right: 44px; bottom: 20px; display: flex; justify-content: space-between; font-size: 10px; color: #91a1a5; letter-spacing: .5px; text-transform: uppercase; }
`;

async function shot(name, html, height = 900) {
  await page.setViewportSize({ width: 1400, height });
  await page.setContent(`<!DOCTYPE html><html lang="uz"><head><meta charset="utf-8"><style>${baseCss}${html.css || ''}</style></head><body>${html.body}</body></html>`, { waitUntil: 'load' });
  await page.waitForTimeout(120);
  await page.locator('.sheet').screenshot({ path: path.join(outDir, name) });
  console.log('saved', name);
}

/* 1. Arxitektura */
await shot('01-arxitektura.png', {
  css: `
    .arch { margin-top: 32px; display: grid; grid-template-columns: 1fr 42px 1.35fr 42px 1fr; align-items: stretch; }
    .lane { border: 1px dashed #cfe0e1; border-radius: 18px; padding: 14px; background: #fbfdfd; }
    .lane-label { font-size: 10px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #91a1a5; margin-bottom: 10px; }
    .device { text-align: center; padding: 20px 12px; }
    .device-icon { width: 58px; height: 58px; border-radius: 16px; margin: 0 auto 12px; display: grid; place-items: center; background: #e4f3f0; color: #0f766e; font-size: 26px; }
    .app-box { padding: 18px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
    .chip { padding: 5px 8px; border-radius: 7px; background: #f1f7f7; border: 1px solid #e0edec; font-size: 10.5px; color: #29434a; font-weight: 600; }
    .stack { display: flex; flex-direction: column; gap: 12px; }
    .storage { display: flex; flex-direction: column; gap: 12px; }
    .storage .box { background: linear-gradient(145deg,#f7fcfb,#fff); }
    .bottom-flow { margin-top: 28px; border-top: 1px dashed #d7e4e5; padding-top: 22px; display: flex; align-items: center; gap: 10px; }
    .flow-step { flex: 1; border: 1px solid #e0eaeb; border-radius: 11px; padding: 10px 11px; background: #fbfdfd; }
    .flow-step b { display: block; font-size: 11px; }
    .flow-step span { display: block; margin-top: 2px; font-size: 9.5px; color: #7b8e93; }
    .flow-arrow { color: #9abbb6; font-size: 18px; }
    .note { margin-top: 20px; padding: 12px 14px; border-radius: 12px; background: #e4f3f0; color: #0a5b55; font-size: 11.5px; line-height: 1.5; }
    .note b { font-weight: 800; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Tizim dizayni</div>
      <h1>Sarvoniz Clinic arxitekturasi</h1>
      <p class="sub">Yagona HTML fayl, brauzer xotirasi va GitHub Pages asosidagi yengil klinika boshqaruv tizimi.</p>
      <div class="arch">
        <div class="lane">
          <div class="lane-label">Foydalanuvchi</div>
          <div class="box device">
            <div class="device-icon">▣</div>
            <div class="box-title">Brauzer</div>
            <div class="box-sub">Kompyuter va mobil qurilma. Internet faqat dastlabki yuklash uchun kerak.</div>
          </div>
          <div style="margin-top:12px" class="box"><div class="box-title">Rollar</div><div class="box-sub">Administrator · qabulxona · shifokor ko‘rinishi</div></div>
        </div>
        <div class="arrow">→</div>
        <div class="lane" style="border-style:solid;border-color:#b9ddd8;background:#f7fcfb">
          <div class="lane-label">Ilova qatlami</div>
          <div class="box app-box">
            <div class="box-title">Single Page Application</div>
            <div class="box-sub">Barcha sahifalar bitta <b>index.html</b> ichida: dashboard, qabullar, bemorlar, shifokorlar, tashxislar, xizmatlar va hisobotlar.</div>
            <div class="chips"><span class="chip">HTML5</span><span class="chip">CSS3</span><span class="chip">JavaScript (ES6)</span><span class="chip">SVG grafiklar</span></div>
          </div>
          <div class="stack" style="margin-top:12px">
            <div class="box"><div class="box-title">UI holati</div><div class="box-sub">Hash-router, modal oynalar, filtrlar va toast bildirishnomalar.</div></div>
            <div class="box"><div class="box-title">Ma’lumot qatlami</div><div class="box-sub">CRUD funksiyalari, qidiruv, CSV/JSON eksport va import.</div></div>
          </div>
        </div>
        <div class="arrow">→</div>
        <div class="lane">
          <div class="lane-label">Saqlash</div>
          <div class="storage">
            <div class="box"><div class="box-title">LocalStorage</div><div class="box-sub"><b>sarvoniz_clinic_db_v1</b> kaliti ostida bemorlar, qabullar, tashxislar va xizmatlar saqlanadi.</div></div>
            <div class="box"><div class="box-title">JSON zaxira</div><div class="box-sub">Eksport/import orqali ma’lumotni boshqa brauzerga ko‘chirish mumkin.</div></div>
            <div class="box"><div class="box-title">Demo seed</div><div class="box-sub">64 bemor, 10 shifokor, 12 xizmat va 600+ qabul yozuvi.</div></div>
          </div>
        </div>
      </div>
      <div class="bottom-flow">
        <div class="flow-step"><b>GitHub repository</b><span>main + feature branch</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-step"><b>GitHub Actions</b><span>HTML validate + 8 Playwright test</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-step"><b>GitHub Pages</b><span>demo URL</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-step"><b>Foydalanuvchi</b><span>brauzerda ochadi</span></div>
      </div>
      <div class="note"><b>Muhim:</b> tizim server talab qilmaydi. Barcha amallar brauzerda bajariladi, shuning uchun demo GitHub Pages’da ham to‘liq ishlaydi.</div>
      <div class="footer-note"><span>Sarvoniz Clinic · texnik loyiha</span><span>1.0.0</span></div>
    </div>
  `
}, 980);

/* 2. ER model */
await shot('02-er-model.png', {
  css: `
    .canvas { position: relative; height: 710px; margin-top: 24px; }
    .entity { position: absolute; width: 285px; border: 1px solid #dfe9eb; border-radius: 13px; background: #fff; overflow: hidden; box-shadow: 0 10px 24px rgba(17,44,51,.07); }
    .entity-head { padding: 9px 12px; background: #0f766e; color: #fff; font-size: 12px; font-weight: 800; letter-spacing: .4px; }
    .entity-head.blue { background: #3b6fa8; } .entity-head.amber { background: #b37816; } .entity-head.purple { background: #7c5aa6; } .entity-head.dark { background: #29434a; }
    .entity-body { padding: 9px 12px 10px; font-size: 10.5px; line-height: 1.65; color: #29434a; }
    .entity-body b { color: #0a5b55; font-weight: 700; }
    .pk { color: #b37816; font-weight: 700; }
    .fk { color: #3b6fa8; font-weight: 700; }
    .rel { position: absolute; font-size: 10px; font-weight: 700; color: #7b8e93; background: #f4f7f8; padding: 2px 5px; border-radius: 4px; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Ma’lumotlar modeli</div>
      <h1>ER modeli va bog‘lanishlar</h1>
      <p class="sub">Bemor, shifokor, xizmat, qabul va tashxis yozuvlari o‘rtasidagi asosiy bog‘lanishlar.</p>
      <div class="canvas">
        <svg width="1310" height="710" viewBox="0 0 1310 710" style="position:absolute;inset:0" fill="none">
          <defs><marker id="m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#8fb4b0"/></marker></defs>
          <path d="M285 350H500" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
          <path d="M785 350H1000" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
          <path d="M642 175V285" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
          <path d="M642 425V535" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
          <path d="M285 420C360 470 430 555 500 600" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
          <path d="M1000 420C925 470 855 555 785 600" stroke="#8fb4b0" stroke-width="2" marker-end="url(#m)"/>
        </svg>
        <div class="entity" style="left:0;top:270px"><div class="entity-head">BEMOR</div><div class="entity-body"><span class="pk">PK</span> id<br>ism, familiya<br>telefon, tug‘ilgan sana<br>jins, manzil<br>ro‘yxatga olingan sana</div></div>
        <div class="entity" style="left:500px;top:55px"><div class="entity-head blue">QABUL</div><div class="entity-body"><span class="pk">PK</span> id<br><span class="fk">FK</span> patient_id<br><span class="fk">FK</span> doctor_id<br><span class="fk">FK</span> service_id<br>sana, vaqt, holat, izoh</div></div>
        <div class="entity" style="left:1000px;top:270px"><div class="entity-head purple">SHIFOKOR</div><div class="entity-body"><span class="pk">PK</span> id<br>ism, familiya<br>mutaxassislik, tajriba<br>telefon, xona, jadval<br>reyting, holat</div></div>
        <div class="entity" style="left:500px;top:535px"><div class="entity-head amber">TASHXIS</div><div class="entity-body"><span class="pk">PK</span> id<br><span class="fk">FK</span> patient_id<br><span class="fk">FK</span> doctor_id<br>ICD-10, nom, sana<br>holat, izoh</div></div>
        <div class="entity" style="left:500px;top:285px"><div class="entity-head dark">XIZMAT</div><div class="entity-body"><span class="pk">PK</span> id<br>nom, kategoriya<br>narx, davomiylik<br>tavsif, faollik</div></div>
        <div class="rel" style="left:335px;top:330px">1 : N</div>
        <div class="rel" style="left:900px;top:330px">N : 1</div>
        <div class="rel" style="left:655px;top:215px">N : 1</div>
        <div class="rel" style="left:655px;top:470px">1 : N</div>
        <div class="rel" style="left:350px;top:485px">1 : N</div>
        <div class="rel" style="left:875px;top:485px">1 : N</div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · ma’lumotlar modeli</span><span>LocalStorage · JSON</span></div>
    </div>
  `
}, 930);

/* 3. Gantt */
await shot('03-gantt.png', {
  css: `
    .gantt { margin-top: 30px; border: 1px solid #e0eaeb; border-radius: 15px; overflow: hidden; }
    .gantt-head { display: grid; grid-template-columns: 220px repeat(6, 1fr); background: #f7fafb; border-bottom: 1px solid #e0eaeb; }
    .gantt-head div { padding: 11px 12px; font-size: 10.5px; font-weight: 800; color: #7b8e93; letter-spacing: .7px; text-transform: uppercase; border-left: 1px solid #edf2f3; }
    .gantt-head div:first-child { border-left: 0; color: #29434a; }
    .gantt-row { display: grid; grid-template-columns: 220px 1fr; border-bottom: 1px solid #edf2f3; }
    .gantt-row:last-child { border-bottom: 0; }
    .task-label { padding: 14px 12px; font-size: 11.5px; font-weight: 700; color: #29434a; border-right: 1px solid #edf2f3; }
    .task-label span { display: block; font-size: 9.5px; font-weight: 500; color: #91a1a5; margin-top: 2px; }
    .track { position: relative; min-height: 58px; background-image: linear-gradient(to right, transparent calc(100% - 1px), #edf2f3 calc(100% - 1px)); background-size: calc(100% / 6) 100%; }
    .bar { position: absolute; top: 18px; height: 22px; border-radius: 6px; color: #fff; font-size: 9.5px; font-weight: 700; display: flex; align-items: center; padding: 0 8px; white-space: nowrap; box-shadow: 0 3px 8px rgba(17,44,51,.12); }
    .bar.teal { background: linear-gradient(90deg,#15978c,#0f766e); } .bar.blue { background: linear-gradient(90deg,#5488c1,#3b6fa8); } .bar.amber { background: linear-gradient(90deg,#d9a33b,#b37816); } .bar.purple { background: linear-gradient(90deg,#9471bd,#7c5aa6); }
    .milestone { position: absolute; top: 24px; width: 10px; height: 10px; background: #fff; border: 2px solid #0f766e; transform: rotate(45deg); }
    .today { position: absolute; top: 0; bottom: 0; width: 2px; background: #d25c5c; opacity: .75; }
    .legend { display: flex; gap: 16px; margin-top: 16px; font-size: 10.5px; color: #6d8187; }
    .dot { width: 8px; height: 8px; border-radius: 2px; display: inline-block; margin-right: 5px; }
    .sprint-strip { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-top: 20px; }
    .sprint { padding: 9px 12px; border-radius: 9px; background: #f7fafb; border: 1px solid #e7eef0; font-size: 10px; color: #6d8187; }
    .sprint b { color: #29434a; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Rejalashtirish</div>
      <h1>Loyiha Gantt diagrammasi</h1>
      <p class="sub">7 ta laboratoriya va 3 sprint bo‘yicha ish ketma-ketligi (6 hafta).</p>
      <div class="gantt">
        <div class="gantt-head"><div>Bosqich</div><div>1-hafta</div><div>2-hafta</div><div>3-hafta</div><div>4-hafta</div><div>5-hafta</div><div>6-hafta</div></div>
        <div class="gantt-row"><div class="task-label">L1 · Loyiha xartiyasi<span>Repo, README, litsenziya</span></div><div class="track"><div class="bar teal" style="left:1.5%;width:14%">Xartiya + repo</div><div class="milestone" style="left:14%"></div></div></div>
        <div class="gantt-row"><div class="task-label">L2 · User story va poker<span>Backlog, story point</span></div><div class="track"><div class="bar teal" style="left:17%;width:14.5%">US + poker</div></div></div>
        <div class="gantt-row"><div class="task-label">L3 · Sprint va PR<span>Branch, review, merge</span></div><div class="track"><div class="bar blue" style="left:34%;width:14.5%">Sprint 1</div><div class="milestone" style="left:48%"></div></div></div>
        <div class="gantt-row"><div class="task-label">L4 · Gantt va risk<span>Risk registri</span></div><div class="track"><div class="bar blue" style="left:50%;width:14.5%">Risk + reja</div></div></div>
        <div class="gantt-row"><div class="task-label">L5 · Code Review + CI<span>Actions, testlar</span></div><div class="track"><div class="bar amber" style="left:66%;width:14.5%">CI pipeline</div><div class="milestone" style="left:79%"></div></div></div>
        <div class="gantt-row"><div class="task-label">L6 · Retro va burndown<span>Tezlik tahlili</span></div><div class="track"><div class="bar amber" style="left:82%;width:14.5%">Retro</div></div></div>
        <div class="gantt-row"><div class="task-label">L7 · COCOMO + MLOps<span>Himoya va reliz</span></div><div class="track"><div class="bar purple" style="left:83.5%;width:14.5%">COCOMO + MLOps</div><div class="milestone" style="left:98%"></div></div></div>
      </div>
      <div class="legend"><span><span class="dot" style="background:#0f766e"></span>Tayyorgarlik</span><span><span class="dot" style="background:#3b6fa8"></span>Rejalashtirish</span><span><span class="dot" style="background:#b37816"></span>Nazorat</span><span><span class="dot" style="background:#7c5aa6"></span>Yakun</span></div>
      <div class="sprint-strip"><div class="sprint"><b>Sprint 1</b> · 1–2-hafta · bemorlar va qabullar CRUD</div><div class="sprint"><b>Sprint 2</b> · 3–4-hafta · shifokorlar, tashxislar, xizmatlar</div><div class="sprint"><b>Sprint 3</b> · 5–6-hafta · hisobotlar, CI, reliz</div></div>
      <div class="footer-note"><span>Sarvoniz Clinic · 6 haftalik reja</span><span>Gantt</span></div>
    </div>
  `
}, 900);

/* 4. Risk matrix */
await shot('04-risk-matritsa.png', {
  css: `
    .risk-layout { display: grid; grid-template-columns: 54px 1fr; gap: 10px; margin-top: 26px; }
    .y-label { writing-mode: vertical-rl; transform: rotate(180deg); text-align: center; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #7b8e93; }
    .matrix { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }
    .cell { min-height: 102px; border-radius: 9px; padding: 7px; border: 1px solid rgba(255,255,255,.8); position: relative; }
    .cell .num { position: absolute; right: 6px; top: 4px; font-size: 8px; color: rgba(20,42,48,.35); font-weight: 700; }
    .low { background: #e9f6ee; } .med { background: #fcf4df; } .high { background: #fbe8d3; } .extreme { background: #f8dada; }
    .risk { display: block; margin-top: 3px; padding: 4px 5px; border-radius: 5px; background: #fff; box-shadow: 0 2px 5px rgba(17,44,51,.08); font-size: 8px; line-height: 1.25; color: #29434a; font-weight: 600; }
    .risk b { color: #b94444; }
    .x-labels { display: grid; grid-template-columns: repeat(5,1fr); gap: 5px; margin-top: 6px; text-align: center; font-size: 9px; color: #7b8e93; font-weight: 600; }
    .x-title { text-align: center; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #7b8e93; margin-top: 8px; }
    .legend { display: flex; gap: 15px; margin-top: 17px; font-size: 9.5px; color: #6d8187; align-items: center; }
    .sw { width: 13px; height: 9px; border-radius: 2px; display: inline-block; margin-right: 4px; vertical-align: -1px; }
    .risk-list { margin-top: 17px; display: grid; grid-template-columns: repeat(2,1fr); gap: 6px 18px; font-size: 9.5px; color: #6d8187; }
    .risk-list b { color: #29434a; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Risk boshqaruvi</div>
      <h1>Risk matritsasi</h1>
      <p class="sub">Ehtimollik va ta’sir darajasi bo‘yicha 8 ta asosiy risk. Rang qizilga qanchalik yaqin bo‘lsa, birinchi navbatda shu riskga chora ko‘riladi.</p>
      <div class="risk-layout">
        <div class="y-label">Ehtimollik →</div>
        <div>
          <div class="matrix">
            <div class="cell high"><span class="num">5</span></div>
            <div class="cell extreme"><span class="num">10</span></div>
            <div class="cell extreme"><span class="num">15</span></div>
            <div class="cell extreme"><span class="num">20</span><span class="risk"><b>R2</b> Talablar o‘zgarishi</span></div>
            <div class="cell extreme"><span class="num">25</span></div>
            <div class="cell med"><span class="num">4</span><span class="risk"><b>R3</b> LocalStorage limiti</span></div>
            <div class="cell high"><span class="num">8</span></div>
            <div class="cell high"><span class="num">12</span></div>
            <div class="cell extreme"><span class="num">16</span><span class="risk"><b>R4</b> Pages kechikishi</span></div>
            <div class="cell extreme"><span class="num">20</span><span class="risk"><b>R1</b> Ma’lumot yo‘qolishi</span></div>
            <div class="cell low"><span class="num">3</span></div>
            <div class="cell med"><span class="num">6</span></div>
            <div class="cell high"><span class="num">9</span><span class="risk"><b>R5</b> Testlar beqaror</span></div>
            <div class="cell high"><span class="num">12</span><span class="risk"><b>R6</b> Token scope</span></div>
            <div class="cell extreme"><span class="num">15</span></div>
            <div class="cell low"><span class="num">2</span></div>
            <div class="cell med"><span class="num">4</span><span class="risk"><b>R7</b> Brauzer mosligi</span></div>
            <div class="cell med"><span class="num">6</span><span class="risk"><b>R8</b> Vaqt yetishmovchiligi</span></div>
            <div class="cell high"><span class="num">8</span></div>
            <div class="cell high"><span class="num">10</span></div>
            <div class="cell low"><span class="num">1</span></div>
            <div class="cell low"><span class="num">2</span></div>
            <div class="cell low"><span class="num">3</span></div>
            <div class="cell med"><span class="num">4</span></div>
            <div class="cell med"><span class="num">5</span></div>
          </div>
          <div class="x-labels"><span>1 · Juda past</span><span>2 · Past</span><span>3 · O‘rta</span><span>4 · Yuqori</span><span>5 · Juda yuqori</span></div>
          <div class="x-title">Ta’sir →</div>
        </div>
      </div>
      <div class="legend"><span><span class="sw" style="background:#e9f6ee"></span>Past</span><span><span class="sw" style="background:#fcf4df"></span>O‘rta</span><span><span class="sw" style="background:#fbe8d3"></span>Yuqori</span><span><span class="sw" style="background:#f8dada"></span>Kritik</span></div>
      <div class="risk-list">
        <div><b>R1</b> — ma’lumot yo‘qolishi; chora: JSON eksport va import.</div>
        <div><b>R2</b> — talablar o‘zgarishi; chora: sprint review va backlog.</div>
        <div><b>R3</b> — LocalStorage limiti; chora: yozuvlarni siqish va arxivlash.</div>
        <div><b>R4</b> — GitHub Pages kechikishi; chora: 2 kunga zaxira vaqt.</div>
        <div><b>R5</b> — testlar beqarorligi; chora: deterministik seed va 8 test.</div>
        <div><b>R6</b> — token scope; chora: repo + workflow ruxsatlari.</div>
        <div><b>R7</b> — brauzer mosligi; chora: Chrome, Firefox, Edge tekshiruvi.</div>
        <div><b>R8</b> — vaqt yetishmovchiligi; chora: 3 sprintga bo‘lish.</div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · risk registri</span><span>8 risk</span></div>
    </div>
  `
}, 930);

/* 5. Burndown */
await shot('05-burndown.png', {
  css: `
    .chart-wrap { margin-top: 22px; border: 1px solid #e0eaeb; border-radius: 16px; padding: 18px 20px 12px; background: #fff; }
    .chart-legend { display: flex; gap: 18px; font-size: 10.5px; color: #6d8187; margin: 0 0 6px 4px; }
    .kpi-row { display: flex; gap: 10px; margin-top: 14px; }
    .kpi { flex: 1; padding: 10px 12px; border-radius: 10px; background: #f7fafb; border: 1px solid #e7eef0; }
    .kpi span { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: .7px; color: #91a1a5; font-weight: 700; }
    .kpi b { display: block; font-size: 18px; margin-top: 3px; }
    .note { margin-top: 13px; font-size: 10.5px; color: #6d8187; line-height: 1.5; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Sprint tahlili</div>
      <h1>Sprint 3 burndown chart</h1>
      <p class="sub">10 ish kuni, 15 story point. Reja va real qoldiq o‘rtasidagi farq sprint oxirida 0 ga tushdi.</p>
      <div class="chart-wrap">
        <div class="chart-legend"><span><span style="display:inline-block;width:18px;height:2px;background:#91a1a5;border-top:2px dashed #91a1a5;vertical-align:3px;margin-right:6px"></span>Ideal</span><span><span style="display:inline-block;width:18px;height:3px;background:#0f766e;border-radius:2px;vertical-align:3px;margin-right:6px"></span>Real qoldiq</span></div>
        <svg id="burn" width="100%" viewBox="0 0 1240 470"></svg>
      </div>
      <div class="kpi-row"><div class="kpi"><span>Reja bo‘yicha</span><b>15 SP</b></div><div class="kpi"><span>Bajarildi</span><b>15 SP</b></div><div class="kpi"><span>O‘rtacha tezlik</span><b>20 SP/sprint</b></div><div class="kpi"><span>Yakuniy farq</span><b>0 SP</b></div></div>
      <div class="note">3-kun va 7-kunda qoldiq rejadan 1–2 pointga ortdi: CSV formati va mobil menyu tuzatishlari qo‘shildi. Sprint oxirida barcha 15 point yopildi.</div>
      <div class="footer-note"><span>Sarvoniz Clinic · Sprint 3</span><span>Burndown</span></div>
    </div>
    <script>
      const svg = document.getElementById('burn');
      const W=1240,H=470,L=54,R=24,T=20,B=42;
      const iw=W-L-R, ih=H-T-B;
      const ideal=[15,13.5,12,10.5,9,7.5,6,4.5,3,1.5,0];
      const real=[15,14,13,12,11,9,7.5,6,4,2,0];
      const max=15;
      const x=i=>L+(iw*i/(ideal.length-1));
      const y=v=>T+ih-(v/max)*ih;
      let s='';
      for(let i=0;i<=3;i++){const v=max*i/3; const yy=y(v); s+='<line x1="'+L+'" y1="'+yy+'" x2="'+(W-R)+'" y2="'+yy+'" stroke="#edf2f3" stroke-width="1"/>'; s+='<text x="'+(L-10)+'" y="'+(yy+4)+'" text-anchor="end" font-size="10" fill="#91a1a5">'+v+'</text>';}
      for(let i=0;i<ideal.length;i++){s+='<text x="'+x(i)+'" y="'+(H-16)+'" text-anchor="middle" font-size="10" fill="#7b8e93">'+i+'</text>';}
      s+='<text x="'+(W/2)+'" y="'+(H-1)+'" text-anchor="middle" font-size="10" fill="#91a1a5">Ish kuni</text>';
      s+='<polyline points="'+ideal.map((v,i)=>x(i)+','+y(v)).join(' ')+'" fill="none" stroke="#a8b7ba" stroke-width="2" stroke-dasharray="6 5"/>';
      s+='<polyline points="'+real.map((v,i)=>x(i)+','+y(v)).join(' ')+'" fill="none" stroke="#0f766e" stroke-width="3.5" stroke-linejoin="round"/>';
      real.forEach((v,i)=>{s+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4.5" fill="#fff" stroke="#0f766e" stroke-width="3"/>';});
      s+='<text x="'+(x(10)-4)+'" y="'+(y(0)-12)+'" text-anchor="end" font-size="11" font-weight="700" fill="#0f766e">0 SP</text>';
      svg.innerHTML=s;
    </script>
  `
}, 900);

/* 6. COCOMO */
await shot('06-cocomo.png', {
  css: `
    .cocomo { display: grid; grid-template-columns: 1.25fr .75fr; gap: 22px; margin-top: 26px; }
    .bars { display: flex; flex-direction: column; gap: 12px; padding-top: 6px; }
    .bar-row { display: grid; grid-template-columns: 155px 1fr 58px; gap: 10px; align-items: center; }
    .bar-label { font-size: 10.5px; color: #29434a; font-weight: 600; }
    .bar-track { height: 12px; border-radius: 6px; background: #eef3f4; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 6px; background: linear-gradient(90deg,#2aa79b,#0f766e); }
    .bar-val { font-size: 10.5px; color: #6d8187; font-weight: 700; text-align: right; }
    .calc { padding: 16px; border-radius: 14px; background: #f7fafb; border: 1px solid #e7eef0; }
    .calc-line { display: flex; justify-content: space-between; gap: 10px; font-size: 10.5px; color: #6d8187; padding: 7px 0; border-bottom: 1px dashed #dde8ea; }
    .calc-line:last-child { border-bottom: 0; }
    .calc-line b { color: #29434a; }
    .total { margin-top: 12px; padding: 13px; border-radius: 10px; background: #0e343b; color: #fff; }
    .total span { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: 1px; color: #8fb6ba; font-weight: 700; }
    .total b { display: block; font-size: 24px; margin-top: 3px; letter-spacing: -.5px; }
    .formula { margin-top: 18px; padding: 13px 15px; border-radius: 10px; background: #e4f3f0; color: #0a5b55; font-size: 10.5px; line-height: 1.55; }
    .formula code { font-family: Consolas, monospace; font-weight: 700; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Hajm bahosi</div>
      <h1>COCOMO bo‘yicha mehnat sarfi</h1>
      <p class="sub">Basic COCOMO modeli, 3,8 ming satr kod (KLOC) va organic loyiha turi uchun hisob-kitob.</p>
      <div class="cocomo">
        <div>
          <div class="bars">
            <div class="bar-row"><div class="bar-label">Talablarni tahlil qilish</div><div class="bar-track"><div class="bar-fill" style="width:34%"></div></div><div class="bar-val">2,4 oy</div></div>
            <div class="bar-row"><div class="bar-label">Dizayn</div><div class="bar-track"><div class="bar-fill" style="width:44%"></div></div><div class="bar-val">3,1 oy</div></div>
            <div class="bar-row"><div class="bar-label">Kodlash</div><div class="bar-track"><div class="bar-fill" style="width:96%"></div></div><div class="bar-val">6,8 oy</div></div>
            <div class="bar-row"><div class="bar-label">Testlash</div><div class="bar-track"><div class="bar-fill" style="width:38%"></div></div><div class="bar-val">2,7 oy</div></div>
            <div class="bar-row"><div class="bar-label">Joriy etish</div><div class="bar-track"><div class="bar-fill" style="width:17%"></div></div><div class="bar-val">1,2 oy</div></div>
            <div class="bar-row"><div class="bar-label">Hujjatlashtirish</div><div class="bar-track"><div class="bar-fill" style="width:23%"></div></div><div class="bar-val">1,6 oy</div></div>
          </div>
          <div class="formula"><code>Effort = 2.4 × (KLOC)<sup>1.05</sup></code><br>3,8 KLOC uchun: 2.4 × 3,8<sup>1.05</sup> ≈ <b>9,8 odam-oy</b>. Davomiylik 5,9 oy; reja, test va hujjat zaxirasi bilan jami 17,8 odam-oy.</div>
        </div>
        <div class="calc">
          <div class="calc-line"><span>Loyiha turi</span><b>Organic</b></div>
          <div class="calc-line"><span>Kod hajmi</span><b>3,8 KLOC</b></div>
          <div class="calc-line"><span>Asosiy effort</span><b>9,8 odam-oy</b></div>
          <div class="calc-line"><span>Davomiylik</span><b>5,9 oy</b></div>
          <div class="calc-line"><span>Jamoa hajmi</span><b>2 kishi</b></div>
          <div class="total"><span>Umumiy rejalashtirilgan sarf</span><b>17,8 odam-oy</b></div>
        </div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · COCOMO</span><span>Basic model</span></div>
    </div>
  `
}, 820);

/* 7. MLOps */
await shot('07-mlops.png', {
  css: `
    .flow { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-top: 34px; }
    .stage { border: 1px solid #dfe9eb; border-radius: 14px; padding: 14px 12px; background: #fff; position: relative; min-height: 150px; box-shadow: 0 8px 18px rgba(17,44,51,.05); }
    .stage:not(:last-child)::after { content: "→"; position: absolute; right: -15px; top: 63px; color: #8fb4b0; font-size: 18px; z-index: 2; }
    .num { width: 27px; height: 27px; border-radius: 8px; background: #e4f3f0; color: #0f766e; display: grid; place-items: center; font-size: 11px; font-weight: 800; margin-bottom: 10px; }
    .stage b { display: block; font-size: 11px; line-height: 1.3; }
    .stage span { display: block; margin-top: 5px; font-size: 9.5px; color: #6d8187; line-height: 1.45; }
    .loop { margin-top: 14px; border: 1px dashed #a9cdc8; border-radius: 10px; padding: 9px 12px; font-size: 10px; color: #0a5b55; background: #f7fcfb; text-align: center; }
    .use-case { margin-top: 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .uc { border: 1px solid #e0eaeb; border-radius: 12px; padding: 13px 14px; background: #fbfdfd; }
    .uc h3 { margin: 0 0 5px; font-size: 12px; }
    .uc p { margin: 0; font-size: 10.5px; color: #6d8187; line-height: 1.5; }
    .tag { display: inline-block; margin-top: 8px; padding: 4px 7px; border-radius: 6px; background: #e4f3f0; color: #0a5b55; font-size: 9px; font-weight: 700; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Kelajak moduli</div>
      <h1>MLOps hayot sikli</h1>
      <p class="sub">Klinika ma’lumotlari asosida bemorning qabulga kelmasligini (no-show) prognoz qiluvchi model uchun takrorlanuvchi jarayon.</p>
      <div class="flow">
        <div class="stage"><div class="num">01</div><b>Ma’lumot yig‘ish</b><span>Qabullar, bemor profili, tashrif tarixi va bekor qilish sabablari.</span></div>
        <div class="stage"><div class="num">02</div><b>Xususiyatlar</b><span>Yosh, oldingi no-show, qabul vaqti, shifokor va xizmat turi.</span></div>
        <div class="stage"><div class="num">03</div><b>Model o‘qitish</b><span>Logistik regressiya va gradient boosting baseline.</span></div>
        <div class="stage"><div class="num">04</div><b>Baholash</b><span>ROC-AUC, precision, recall va biznes qiymati.</span></div>
        <div class="stage"><div class="num">05</div><b>API / deploy</b><span>Kunlik prognoz, qabulxona panelida ogohlantirish.</span></div>
        <div class="stage"><div class="num">06</div><b>Monitoring</b><span>Data drift, model sifati va qayta o‘qitish jadvali.</span></div>
      </div>
      <div class="loop">↺ Monitoring natijalari yangi ma’lumot sifatida 01-bosqichga qaytadi · har oyda qayta o‘qitish</div>
      <div class="use-case">
        <div class="uc"><h3>Foydalanish holati</h3><p>Qabulxona ertangi tashriflar ro‘yxatini ko‘radi va yuqori riskli bemorlarga SMS eslatma yuboradi.</p><span class="tag">No-show prognozi</span></div>
        <div class="uc"><h3>Nazorat ko‘rsatkichlari</h3><p>Model aniqligi, eslatma yuborilgan bemorlar ulushi va bekor qilingan qabullar dinamikasi.</p><span class="tag">KPI: −20% no-show</span></div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · MLOps rejasi</span><span>6 bosqich</span></div>
    </div>
  `
}, 900);

/* 8. Planning poker */
await shot('08-planning-poker.png', {
  css: `
    .poker { display: grid; grid-template-columns: 1.15fr .85fr; gap: 22px; margin-top: 28px; }
    .story { border: 1px solid #dfe9eb; border-radius: 16px; padding: 20px; background: #fbfdfd; }
    .story-id { display: inline-flex; padding: 4px 8px; border-radius: 6px; background: #e9f1f9; color: #3b6fa8; font-size: 10px; font-weight: 800; }
    .story h2 { margin: 10px 0 6px; font-size: 20px; letter-spacing: -.4px; }
    .story p { margin: 0; color: #6d8187; font-size: 12px; line-height: 1.55; }
    .crit { margin-top: 16px; }
    .crit div { display: flex; gap: 8px; font-size: 10.5px; color: #29434a; padding: 5px 0; border-bottom: 1px dashed #e0eaeb; }
    .crit div:last-child { border-bottom: 0; }
    .crit b { color: #0f766e; }
    .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; }
    .card { height: 82px; border: 1px solid #dfe9eb; border-radius: 10px; display: grid; place-items: center; font-size: 22px; font-weight: 800; color: #29434a; background: #fff; box-shadow: 0 5px 12px rgba(17,44,51,.05); }
    .card.selected { background: #0f766e; color: #fff; border-color: #0f766e; transform: translateY(-3px); box-shadow: 0 10px 22px rgba(15,118,110,.22); }
    .votes { margin-top: 16px; border-top: 1px solid #e0eaeb; padding-top: 12px; }
    .vote { display: flex; align-items: center; justify-content: space-between; font-size: 10.5px; padding: 5px 0; color: #6d8187; }
    .vote b { color: #29434a; }
    .consensus { margin-top: 12px; padding: 12px; border-radius: 10px; background: #e4f3f0; color: #0a5b55; font-size: 11px; font-weight: 700; text-align: center; }
    .consensus span { display: block; font-size: 9px; font-weight: 600; color: #4d8b85; margin-top: 2px; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Baholash sessiyasi</div>
      <h1>Planning Poker</h1>
      <p class="sub">Sprint 1 · US-04 «Qabulni rejalashtirish» uchun jamoa bahosi.</p>
      <div class="poker">
        <div class="story">
          <span class="story-id">US-04 · MUST</span>
          <h2>Qabulni rejalashtirish</h2>
          <p>Qabulxona xodimi bemor, shifokor, xizmat, sana va vaqtni tanlab, yangi qabul yaratishi kerak. Qabul holati ro‘yxatda darhol ko‘rinishi va localStorage’da saqlanishi lozim.</p>
          <div class="crit">
            <div><b>AC-1</b><span>Barcha majburiy maydonlar to‘ldirilmasa, saqlash bloklanadi.</span></div>
            <div><b>AC-2</b><span>Saqlangandan so‘ng qabul «Bugun» filtrida ko‘rinadi.</span></div>
            <div><b>AC-3</b><span>Xizmat narxi va davomiyligi modal oynada ko‘rsatiladi.</span></div>
            <div><b>AC-4</b><span>Qabulni tahrirlash va o‘chirish mumkin.</span></div>
          </div>
        </div>
        <div>
          <div class="cards"><div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">5</div><div class="card selected">5</div><div class="card">8</div><div class="card">13</div><div class="card">?</div></div>
          <div class="votes"><div class="vote"><span>Product Owner</span><b>3</b></div><div class="vote"><span>Developer</span><b>5</b></div><div class="vote"><span>Tester</span><b>5</b></div></div>
          <div class="consensus">Konsensus: 5 story point<span>3 ovoz · 1 raund · 12 daqiqa</span></div>
        </div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · Sprint 1</span><span>Planning Poker</span></div>
    </div>
  `
}, 780);

/* 9. Retro */
await shot('09-retro.png', {
  css: `
    .board { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-top: 28px; }
    .col { border: 1px solid #dfe9eb; border-radius: 15px; padding: 12px; background: #fbfdfd; min-height: 300px; }
    .col-head { display: flex; align-items: center; justify-content: space-between; padding: 4px 4px 10px; }
    .col-head b { font-size: 12px; }
    .count { min-width: 22px; height: 20px; border-radius: 6px; display: inline-grid; place-items: center; font-size: 9px; font-weight: 800; background: #eef3f4; color: #6d8187; }
    .note { padding: 10px 11px; border-radius: 8px; margin-bottom: 8px; font-size: 10.5px; line-height: 1.45; color: #29434a; background: #fff; border-left: 4px solid #9ccdc8; box-shadow: 0 3px 8px rgba(17,44,51,.05); }
    .note.warn { border-left-color: #d9a33b; } .note.bad { border-left-color: #d25c5c; } .note.good { border-left-color: #38b28b; }
    .actions { margin-top: 20px; border: 1px solid #dfe9eb; border-radius: 14px; overflow: hidden; }
    .actions-head { padding: 10px 14px; background: #f7fafb; border-bottom: 1px solid #e7eef0; font-size: 10px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; color: #7b8e93; }
    .action { display: grid; grid-template-columns: 1fr 130px 110px; gap: 10px; padding: 9px 14px; border-bottom: 1px solid #edf2f3; font-size: 10.5px; color: #29434a; }
    .action:last-child { border-bottom: 0; }
    .action span { color: #6d8187; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Sprint yakuni</div>
      <h1>Sprint 3 retrospektivasi</h1>
      <p class="sub">10 ish kuni · 15 story point · 3 ishtirokchi. Maqsad — keyingi sprintda qaytariladigan muammolarni kamaytirish.</p>
      <div class="board">
        <div class="col">
          <div class="col-head"><b>Davom ettirish</b><span class="count">4</span></div>
          <div class="note good">Har kuni 15 daqiqalik stand-up o‘tkazildi, bloklar erta aniqlandi.</div>
          <div class="note good">Qabul va bemor modullari uchun 8 ta avtomatik test yozildi.</div>
          <div class="note good">Sprint maqsadi bitta aniq natijaga bog‘landi: qabul oqimini yopish.</div>
          <div class="note good">CSV eksport hisobotni tekshirishni osonlashtirdi.</div>
        </div>
        <div class="col">
          <div class="col-head"><b>Muammo</b><span class="count">3</span></div>
          <div class="note bad">ICD-10 maydoni uchun validatsiya talabi kech qo‘shildi, 3-kunda qayta ishlandi.</div>
          <div class="note bad">Mobil menyuda focus trap yo‘qligi sababli klaviatura bilan yopish qiyin bo‘ldi.</div>
          <div class="note bad">Demo ma’lumotlar sanasi bir marta noto‘g‘ri hisoblandi, keyin seed tuzatildi.</div>
        </div>
        <div class="col">
          <div class="col-head"><b>Keyingi sprint</b><span class="count">3</span></div>
          <div class="note warn">Har bir story uchun acceptance criteria sprint boshlanishidan oldin yozilsin.</div>
          <div class="note warn">Mobil ko‘rinish uchun alohida smoke test qo‘shilsin.</div>
          <div class="note warn">Release oldidan demo seed va sana formati yana bir marta tekshirilsin.</div>
        </div>
      </div>
      <div class="actions">
        <div class="actions-head">Action items</div>
        <div class="action"><b>ICD-10 validatsiyasini testga qo‘shish</b><span>Developer · Sprint 4</span><span>Bajarildi</span></div>
        <div class="action"><b>Mobil menyu focus trap</b><span>Frontend · Sprint 4</span><span>Bajarildi</span></div>
        <div class="action"><b>Demo seedni reliz oldidan tekshirish</b><span>QA · har reliz</span><span>Jarayonda</span></div>
      </div>
      <div class="footer-note"><span>Sarvoniz Clinic · Sprint 3</span><span>Retrospektiva</span></div>
    </div>
  `
}, 880);

/* 10. CI pipeline */
await shot('10-ci-pipeline.png', {
  css: `
    .pipeline { display: flex; align-items: stretch; gap: 8px; margin-top: 34px; }
    .step { flex: 1; border: 1px solid #dfe9eb; border-radius: 12px; padding: 12px 10px; background: #fff; position: relative; }
    .step:not(:last-child)::after { content: "→"; position: absolute; right: -13px; top: 42px; color: #8fb4b0; font-size: 17px; }
    .step-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    .step-icon { width: 28px; height: 28px; border-radius: 8px; background: #e4f3f0; color: #0f766e; display: grid; place-items: center; font-size: 12px; font-weight: 800; }
    .check { width: 18px; height: 18px; border-radius: 50%; background: #e9f6ee; color: #1f8a62; display: grid; place-items: center; font-size: 10px; font-weight: 800; }
    .step b { display: block; font-size: 10px; line-height: 1.3; }
    .step span { display: block; margin-top: 4px; font-size: 8.5px; color: #7b8e93; line-height: 1.4; }
    .summary { display: flex; gap: 12px; margin-top: 24px; }
    .sum { flex: 1; padding: 12px 14px; border-radius: 10px; background: #f7fafb; border: 1px solid #e7eef0; }
    .sum span { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: .7px; color: #91a1a5; font-weight: 700; }
    .sum b { display: block; margin-top: 3px; font-size: 16px; }
    .branch { margin-top: 22px; padding: 13px 15px; border-radius: 10px; background: #0e343b; color: #fff; display: flex; align-items: center; gap: 12px; }
    .branch code { font-family: Consolas, monospace; font-size: 11px; color: #8ee0d5; }
    .branch span { font-size: 10px; color: #9ebfc3; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">CI / CD</div>
      <h1>GitHub Actions pipeline</h1>
      <p class="sub">Har bir push va pull request uchun sifat tekshiruvi, so‘ng main branch’dan GitHub Pages’ga avtomatik deploy.</p>
      <div class="pipeline">
        <div class="step"><div class="step-top"><span class="step-icon">01</span><span class="check">✓</span></div><b>Checkout</b><span>actions/checkout@v4</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">02</span><span class="check">✓</span></div><b>Node 20</b><span>setup-node · npm cache</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">03</span><span class="check">✓</span></div><b>npm ci</b><span>qulflangan paketlar</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">04</span><span class="check">✓</span></div><b>HTML validate</b><span>html-validate 9.7</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">05</span><span class="check">✓</span></div><b>Playwright</b><span>8 ta smoke test</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">06</span><span class="check">✓</span></div><b>Artifact</b><span>trace va screenshot</span></div>
        <div class="step"><div class="step-top"><span class="step-icon">07</span><span class="check">✓</span></div><b>Deploy</b><span>GitHub Pages</span></div>
      </div>
      <div class="summary"><div class="sum"><span>Workflow</span><b>ci.yml</b></div><div class="sum"><span>Trigger</span><b>push · pull_request</b></div><div class="sum"><span>Runtime</span><b>~1 min 40 s</b></div><div class="sum"><span>Natija</span><b>8/8 test ✓</b></div></div>
      <div class="branch"><code>main</code><span>→</span><code>https://github.com/&lt;owner&gt;/sarvoniz-clinic</code><span>→</span><code>GitHub Pages</code></div>
      <div class="footer-note"><span>Sarvoniz Clinic · CI pipeline</span><span>GitHub Actions</span></div>
    </div>
  `
}, 700);


/* 11. Sprint board */
await shot('11-sprint-board.png', {
  css: `
    .sprint-head { display: flex; align-items: center; justify-content: space-between; margin-top: 22px; padding: 12px 15px; border: 1px solid #dfe9eb; border-radius: 12px; background: #f7fafb; }
    .sprint-head b { font-size: 13px; }
    .sprint-head span { font-size: 10px; color: #6d8187; }
    .board { display: grid; grid-template-columns: repeat(5,1fr); gap: 10px; margin-top: 16px; }
    .col { background: #f7fafb; border: 1px solid #e7eef0; border-radius: 12px; padding: 9px; min-height: 420px; }
    .col-head { display: flex; align-items: center; justify-content: space-between; padding: 3px 3px 9px; font-size: 10px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: #6d8187; }
    .col-head span { min-width: 19px; height: 18px; display: inline-grid; place-items: center; border-radius: 5px; background: #e9eff0; color: #6d8187; font-size: 8px; }
    .ticket { background: #fff; border: 1px solid #dfe9eb; border-radius: 8px; padding: 9px; margin-bottom: 7px; box-shadow: 0 3px 8px rgba(17,44,51,.04); border-left: 3px solid #9ccdc8; }
    .ticket.blue { border-left-color: #5488c1; } .ticket.amber { border-left-color: #d9a33b; } .ticket.green { border-left-color: #38b28b; }
    .ticket-id { font-size: 8px; font-weight: 800; color: #91a1a5; letter-spacing: .5px; }
    .ticket-title { margin-top: 4px; font-size: 10px; font-weight: 700; line-height: 1.3; color: #29434a; }
    .ticket-meta { display: flex; align-items: center; justify-content: space-between; margin-top: 7px; font-size: 8px; color: #7b8e93; }
    .sp { padding: 2px 5px; border-radius: 4px; background: #eef3f4; font-weight: 800; color: #29434a; }
    .pri { padding: 2px 5px; border-radius: 4px; background: #fbe8d3; color: #9b6418; font-weight: 800; }
    .pri.must { background: #f8dada; color: #a14444; } .pri.should { background: #fcf4df; color: #9b6418; }
    .wip { font-size: 8px; color: #b37816; font-weight: 700; margin-top: 5px; }
    .note { margin-top: 16px; font-size: 10px; color: #6d8187; line-height: 1.5; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Sprint boshqaruvi</div>
      <h1>Sprint 1 board tuzilmasi</h1>
      <p class="sub">Jira konfiguratsiyasi asosidagi 5 ustunli board: Backlog, Tayyor, Jarayonda, Review va Done.</p>
      <div class="sprint-head"><b>Sprint 1 · 24 story point</b><span>6 ish kuni qoldi · WIP limiti: Jarayonda 3, Review 2</span></div>
      <div class="board">
        <div class="col"><div class="col-head">Backlog <span>4</span></div>
          <div class="ticket"><div class="ticket-id">US-07</div><div class="ticket-title">ICD-10 tashxis qo‘shish</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">8 SP</span></div></div>
          <div class="ticket"><div class="ticket-id">US-08</div><div class="ticket-title">Xizmatlar narxini boshqarish</div><div class="ticket-meta"><span class="pri should">SHOULD</span><span class="sp">5 SP</span></div></div>
          <div class="ticket"><div class="ticket-id">US-09</div><div class="ticket-title">Dashboard ko‘rsatkichlari</div><div class="ticket-meta"><span class="pri should">SHOULD</span><span class="sp">5 SP</span></div></div>
          <div class="ticket"><div class="ticket-id">US-10</div><div class="ticket-title">Qabullarni filtrlash</div><div class="ticket-meta"><span class="pri should">SHOULD</span><span class="sp">3 SP</span></div></div>
        </div>
        <div class="col"><div class="col-head">Tayyor <span>1</span></div>
          <div class="ticket blue"><div class="ticket-id">US-06</div><div class="ticket-title">Shifokorlar katalogi</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">5 SP</span></div></div>
        </div>
        <div class="col"><div class="col-head">Jarayonda <span>2/3</span></div>
          <div class="ticket blue"><div class="ticket-id">US-04</div><div class="ticket-title">Qabulni rejalashtirish</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">5 SP</span></div></div>
          <div class="ticket blue"><div class="ticket-id">US-05</div><div class="ticket-title">Qabul holatini yangilash</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">3 SP</span></div></div>
          <div class="wip">WIP: 2 / 3</div>
        </div>
        <div class="col"><div class="col-head">Review <span>1/2</span></div>
          <div class="ticket amber"><div class="ticket-id">US-03</div><div class="ticket-title">Bemor kartasi va tarix</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">3 SP</span></div></div>
        </div>
        <div class="col"><div class="col-head">Done <span>2</span></div>
          <div class="ticket green"><div class="ticket-id">US-01</div><div class="ticket-title">Bemorlar ro‘yxati</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">3 SP</span></div></div>
          <div class="ticket green"><div class="ticket-id">US-02</div><div class="ticket-title">Yangi bemor qo‘shish</div><div class="ticket-meta"><span class="pri must">MUST</span><span class="sp">5 SP</span></div></div>
        </div>
      </div>
      <div class="note">Har bir karta Jira’dagi Story issue turiga mos: ID, qisqa nom, prioritet va story point. «Jarayonda» ustunida bir vaqtda 3 tadan ortiq karta bo‘lmasligi qoidasi qo‘llanildi.</div>
      <div class="footer-note"><span>Sarvoniz Clinic · Sprint 1</span><span>Jira board sxemasi</span></div>
    </div>
  `
}, 820);

/* 12. Git flow */
await shot('12-git-flow.png', {
  css: `
    .flow-canvas { position: relative; margin-top: 20px; height: 410px; }
    .lane { position: absolute; left: 30px; right: 30px; height: 2px; background: #d7e4e5; }
    .lane.main { top: 230px; } .lane.feature { top: 115px; left: 300px; right: auto; width: 435px; }
    .lane-label { position: absolute; left: 0; top: -23px; font-size: 10px; font-weight: 800; color: #7b8e93; letter-spacing: .7px; text-transform: uppercase; }
    .commit { position: absolute; width: 15px; height: 15px; border-radius: 50%; background: #fff; border: 3px solid #0f766e; top: -7px; }
    .commit.blue { border-color: #3b6fa8; } .commit.green { border-color: #38b28b; }
    .commit-label { position: absolute; top: 22px; font-size: 9px; color: #6d8187; white-space: nowrap; transform: translateX(-50%); }
    .commit-label b { display: block; font-size: 9.5px; color: #29434a; }
    .connector { position: absolute; width: 2px; background: #9ccdc8; }
    .pr-box { position: absolute; left: 610px; top: 28px; width: 300px; padding: 11px 13px; background: #fff; border: 1px solid #dfe9eb; border-radius: 9px; box-shadow: 0 6px 14px rgba(17,44,51,.06); }
    .pr-box b { display: block; font-size: 10.5px; color: #29434a; }
    .pr-box span { display: block; margin-top: 3px; font-size: 9px; color: #6d8187; }
    .pr-badge { display: inline-flex; padding: 3px 6px; border-radius: 4px; background: #e9f6ee; color: #1f8a62; font-size: 8px; font-weight: 800; margin-top: 6px; }
    .merge-badge { position: absolute; left: 720px; top: 288px; padding: 7px 10px; border-radius: 8px; background: #0e343b; color: #fff; font-size: 8.5px; white-space: nowrap; }
    .merge-badge b { color: #8ee0d5; }
    .note-row { display: flex; gap: 10px; margin-top: 10px; }
    .note-card { flex: 1; padding: 11px 13px; border-radius: 9px; background: #f7fafb; border: 1px solid #e7eef0; font-size: 9.5px; color: #6d8187; line-height: 1.5; }
    .note-card b { color: #29434a; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Versiya nazorati</div>
      <h1>Git branch va Pull Request oqimi</h1>
      <p class="sub">feature/appointments branch’i main’dan ajratiladi, PR orqali ko‘rib chiqiladi va testlardan keyin merge qilinadi.</p>
      <div class="flow-canvas">
        <div class="lane feature"><span class="lane-label" style="left:-270px">feature/appointments</span>
          <span class="commit blue" style="left:350px"></span><span class="commit-label" style="left:350px"><b>c1</b>forma</span>
          <span class="commit blue" style="left:480px"></span><span class="commit-label" style="left:480px"><b>c2</b>validatsiya</span>
          <span class="commit blue" style="left:610px"></span><span class="commit-label" style="left:610px"><b>c3</b>testlar</span>
        </div>
        <div class="lane main"><span class="lane-label">main</span>
          <span class="commit" style="left:30px"></span><span class="commit-label" style="left:30px"><b>c0</b>boshlanish</span>
          <span class="commit" style="left:300px"></span><span class="commit-label" style="left:300px"><b>base</b>main</span>
          <span class="commit green" style="left:735px"></span><span class="commit-label" style="left:735px"><b>merge</b>PR #12</span>
          <span class="commit" style="left:950px"></span><span class="commit-label" style="left:950px"><b>CI</b>8/8 ✓</span>
        </div>
        <div class="connector" style="left:300px;top:115px;height:115px"></div>
        <div class="connector" style="left:735px;top:115px;height:115px"></div>
        <div class="pr-box"><b>PR #12 · Qabul moduli</b><span>2 fayl · +186 / −24 · 3 commit</span><span class="pr-badge">Review: 1 izoh hal qilindi</span></div>
        <div class="merge-badge"><b>Merge commit</b> · CI 8/8 ✓</div>
      </div>
      <div class="note-row"><div class="note-card"><b>Qoida 1.</b> Har bir feature alohida branch’da; main’ga to‘g‘ridan-to‘g‘ri push qilinmaydi.</div><div class="note-card"><b>Qoida 2.</b> PR kamida bitta review va yashil CI’dan keyin merge qilinadi.</div><div class="note-card"><b>Qoida 3.</b> Commit xabari feat/fix/test prefiksi bilan yoziladi.</div></div>
      <div class="footer-note"><span>Sarvoniz Clinic · Git oqimi</span><span>feature → PR → main</span></div>
    </div>
  `
}, 700);


/* 13. Test output */
await shot('13-test-output.png', {
  css: `
    .terminal { margin-top: 26px; border-radius: 14px; overflow: hidden; background: #0d1b20; box-shadow: 0 20px 50px rgba(9,34,40,.22); border: 1px solid #1c343b; }
    .tbar { height: 38px; background: #13272d; display: flex; align-items: center; gap: 7px; padding: 0 14px; border-bottom: 1px solid #1d353c; }
    .dot { width: 9px; height: 9px; border-radius: 50%; background: #d25c5c; } .dot.y { background: #d9a33b; } .dot.g { background: #38b28b; }
    .tname { margin-left: 8px; font-size: 10px; color: #79979d; font-family: Consolas, monospace; }
    .term { padding: 18px 20px 20px; font-family: Consolas, "Courier New", monospace; font-size: 11px; line-height: 1.75; color: #c9dcdf; }
    .prompt { color: #62d6c5; } .cmd { color: #fff; } .green { color: #62d6c5; } .dim { color: #739399; } .yellow { color: #f0c36b; }
    .row { display: flex; justify-content: space-between; gap: 10px; }
    .border { border-top: 1px solid #1d353c; margin: 9px 0; }
    .badge { display: inline-flex; padding: 3px 7px; border-radius: 4px; background: #163c3b; color: #62d6c5; font-size: 9px; font-weight: 800; }
  `,
  body: `
    <div class="sheet">
      <div class="eyebrow">Sifat nazorati</div>
      <h1>Lokal test natijalari</h1>
      <p class="sub">CI’ga yuborishdan oldin HTML validatsiya va Playwright smoke testlari lokal muhitda tekshirildi.</p>
      <div class="terminal">
        <div class="tbar"><span class="dot"></span><span class="dot y"></span><span class="dot g"></span><span class="tname">sarvoniz-clinic — bash</span></div>
        <div class="term">
          <div><span class="prompt">$</span> <span class="cmd">npx html-validate index.html</span></div>
          <div class="dim">HTML fayl tekshirildi · xatolik yo‘q · 0 warning</div>
          <div style="height:8px"></div>
          <div><span class="prompt">$</span> <span class="cmd">npx playwright test</span></div>
          <div class="dim">Running 8 tests using 1 worker</div>
          <div class="row"><span><span class="green">✓</span> 1 boshqaruv paneli asosiy ko‘rsatkichlarni ko‘rsatadi</span><span class="dim">2.2s</span></div>
          <div class="row"><span><span class="green">✓</span> 2 barcha bo‘limlar ochiladi</span><span class="dim">2.3s</span></div>
          <div class="row"><span><span class="green">✓</span> 3 yangi bemor qo‘shiladi va ro‘yxatda ko‘rinadi</span><span class="dim">1.5s</span></div>
          <div class="row"><span><span class="green">✓</span> 4 yangi qabul rejalashtiriladi</span><span class="dim">1.6s</span></div>
          <div class="row"><span><span class="green">✓</span> 5 bemor kartasi va tashxis tarixi ochiladi</span><span class="dim">1.1s</span></div>
          <div class="row"><span><span class="green">✓</span> 6 global qidiruv bemorni topadi</span><span class="dim">833ms</span></div>
          <div class="row"><span><span class="green">✓</span> 7 bemorlar CSV fayli yuklab olinadi</span><span class="dim">830ms</span></div>
          <div class="row"><span><span class="green">✓</span> 8 mobil menyu ochiladi</span><span class="dim">766ms</span></div>
          <div class="border"></div>
          <div class="row"><span class="badge">8 passed</span><span class="dim">13.2s · chromium 130</span></div>
        </div>
      </div>
      <div class="note" style="margin-top:16px;padding:12px 14px;border-radius:10px;background:#e4f3f0;color:#0a5b55;font-size:10.5px;line-height:1.5"><b>Natija:</b> HTML xatolari 0, testlar 8/8. CI’da xuddi shu buyruqlar Node 20 va Chromium muhitida qayta bajariladi.</div>
      <div class="footer-note"><span>Sarvoniz Clinic · test natijalari</span><span>8/8 passed</span></div>
    </div>
  `
}, 650);

await context.close();
await browser.close();
