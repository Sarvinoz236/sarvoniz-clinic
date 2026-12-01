# Sarvoniz Clinic — klinika boshqaruv tizimi

**Sarvoniz Clinic** — shifokorlar, bemorlar, qabul jadvali, tashxislar va tibbiy xizmatlarni bitta brauzer oynasida boshqarish uchun yagona sahifali web ilova.

![Boshqaruv paneli](assets/screenshots/01-dashboard.png)

## Demo

**GitHub Pages:** [https://Sarvinoz236.github.io/sarvoniz-clinic/](https://Sarvinoz236.github.io/sarvoniz-clinic/)

[![CI](https://github.com/Sarvinoz236/sarvoniz-clinic/actions/workflows/ci.yml/badge.svg)](https://github.com/Sarvinoz236/sarvoniz-clinic/actions/workflows/ci.yml)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-0f766e)](https://Sarvinoz236.github.io/sarvoniz-clinic/)
[![License: MIT](https://img.shields.io/badge/license-MIT-0f766e)](LICENSE)

> Demo ma’lumotlari brauzer xotirasida saqlanadi. Yangi qabul, bemor yoki tashxis qo‘shsangiz, ular shu brauzerda saqlanib qoladi.

## Imkoniyatlar

- **Boshqaruv paneli** — bemorlar, shifokorlar, bugungi qabullar va 30 kunlik tushum.
- **Qabullar** — sana, vaqt, shifokor va xizmat bo‘yicha rejalashtirish; holatni yangilash.
- **Bemorlar** — kartalar, qidiruv, tashrif tarixi va tashxislar.
- **Shifokorlar** — mutaxassislik, tajriba, reyting, ish jadvali va qabul yuklamasi.
- **Tashxislar** — ICD-10 kodi, holat va shifokor bog‘lanishi.
- **Xizmatlar** — narx, davomiylik, kategoriya va faollik.
- **Hisobotlar** — 6 oylik tushum, o‘rtacha chek, shifokorlar yuklamasi va CSV eksport.
- **Sozlamalar** — klinika ma’lumotlari, JSON zaxira/import va demo ma’lumotlarni tiklash.
- **Mobil moslashuv** — 320 px dan boshlab ishlaydi.

## Texnologiyalar

| Qatlam | Texnologiya |
|---|---|
| Ko‘rinish | HTML5, CSS3 |
| Mantiq | JavaScript ES6 (vanilla) |
| Saqlash | LocalStorage |
| Hosting | GitHub Pages |
| CI | GitHub Actions, html-validate, Playwright |

Loyiha ataylab bitta `index.html` faylda qurilgan: tashqi CDN yoki serverga bog‘liqlik yo‘q, faylni kompyuterdan ochish ham mumkin.

**Repozitoriy:** [github.com/Sarvinoz236/sarvoniz-clinic](https://github.com/Sarvinoz236/sarvoniz-clinic)  
**Reliz:** [v1.0.0](https://github.com/Sarvinoz236/sarvoniz-clinic/releases/tag/v1.0.0)

## Mahalliy ishga tushirish

```bash
python3 -m http.server 4173
```

Brauzerda `http://localhost:4173/index.html` manzilini oching.

## Testlar

```bash
npm ci
npx playwright install chromium
npm test
```

8 ta smoke test: dashboard, navigatsiya, bemor qo‘shish, qabul yaratish, bemor kartasi, global qidiruv, CSV eksport va mobil menyu.

HTML validatsiyasi:

```bash
npx html-validate index.html
```

## Repozitoriya tuzilmasi

```text
.
├── index.html                 # bitta fayldagi ilova
├── assets/
│   ├── screenshots/           # dastur ekranlari
│   └── diagrams/              # arxitektura, Gantt, risk, CI diagrammalari
├── docs/                      # 7 ta laboratoriya hisoboti + texnik topshiriq
├── project/                   # backlog, sprint, risk, retro, COCOMO, MLOps
├── tests/smoke.spec.js        # Playwright testlari
├── .github/workflows/ci.yml   # CI pipeline
├── package.json
└── README.md
```

## Hujjatlar

- [Texnik topshiriq](docs/00_Texnik_topshiriq.docx)
- [L1 — Loyiha xartiyasi va GitHub](docs/01_L1_Loyiha_xartiyasi_GitHub.docx)
- [L2 — User story va Planning Poker](docs/02_L2_User_story_Planning_Poker.docx)
- [L3 — Jira, sprint, Git va PR](docs/03_L3_Jira_sprint_Git_PR.docx)
- [L4 — Gantt va risk registri](docs/04_L4_Gantt_Risk_registri.docx)
- [L5 — Code review va CI](docs/05_L5_Code_review_CI.docx)
- [L6 — Retrospektiva va burndown](docs/06_L6_Sprint_retro_burndown.docx)
- [L7 — COCOMO, MLOps va yakuniy himoya](docs/07_L7_COCOMO_MLOps_Yakuniy.docx)

## Muallif

**NIZOMADDINOVA SARVINOZ RO‘ZMAT QIZI**  
KIDT yo‘nalishi, masofaviy 236-guruh  
Abu Rayhon Beruniy nomidagi Urganch davlat universiteti  
GitHub: [@Sarvinoz236](https://github.com/Sarvinoz236)

## Litsenziya

[MIT](LICENSE)
