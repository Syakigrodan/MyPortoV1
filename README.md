# MyPortoV1 - Syakirana Aurieli Pasa

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6–logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4–logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Playwright](https://img.shields.io/badge/Playwright-tested-2EAD33–logo=playwright&logoColor=white)](https://playwright.dev)

## Tentang

Portofolio **Software Engineer (Web & Mobile)** milik **Syakirana Aurieli Pasa** — mahasiswa S1 Sistem Informasi Universitas Gunadarma (2024–sekarang, IPK 3.80). Dibangun dari nol dengan konsep **Editorial Terminal**: tipografi `Syne` + `Instrument Serif` + `JetBrains Mono`, dual tema fisik **Carbon Ink** & **Archival Paper** dengan aksen **Cyan**, serta animasi GSAP/ScrollTrigger dan Lenis yang tersinkron.

Konten utama bilingual **ID / EN** (default Bahasa Indonesia, pilihan tersimpan di `localStorage`). Seluruh data proyek, pengalaman, keahlian, dan sertifikat dipusatkan di `src/data/portfolioData.ts` dan `src/data/i18n.ts`.

## Struktur Halaman

Navigasi utama: **Home · About · Lab · Portofolio · Cara Kerja · Kontak** (indikator garis bawah aktif bergerak halus saat pindah section).

| Section | Isi |
| --- | --- |
| **Home** | Hero, ringkasan profil, CTA ke proyek/CV, link GitHub & LinkedIn. |
| **About** | Perkenalan singkat dan fakta profil. |
| **Lab** | Interactive Engineering Lab: diagnostic shell (`help`, `whoami`, `projects`, `education`, `skills`, `experience`, `honors`, `contact`), simulator 7 gerbang logika `MatsiGerbangLogika`, dan penjelasan alur `TanyaMateri`. |
| **Portofolio** | Satu section gabungan: **Proyek Pilihan** (showcase) · **Arsip Proyek** (tabel/filter) · **Keahlian/Tech Stack** · **Pengalaman & Pendidikan** · **Sertifikasi & Penghargaan**. |
| **Cara Kerja** | 3 langkah: **Rancang** (Figma) · **Bangun** (React · Next.js · Tailwind · Laravel) · **Rilis** (MySQL · Supabase · Git · GitHub). |
| **Kontak** | Info kontak langsung (email `mailto:` + salin email, lokasi, GitHub, LinkedIn) dan tombol Lihat CV. Tanpa form pengiriman pihak ketiga. |

## Fitur

| Fitur | Deskripsi |
| --- | --- |
| **Dual Physical Theme** | Carbon Ink (`#0E0E0D`) & Archival Paper (`#F3EFE6`) + aksen Cyan (`#00E5FF`), tersimpan sebelum render pertama lewat preload script. |
| **Bahasa Indonesia / English** | Sakelar `ID / EN` di bilah atas; pilihan tersimpan (`syaki-lang`), default Bahasa Indonesia, `<html lang>` ikut sinkron. |
| **6 Proyek Asli** | `TanyaMateri`, `SiagaKU` ([Zilfs/SiagaKU](https://github.com/Zilfs/SiagaKU), peran Backend & Data), `Sarga`, `Kopi Senja`, `MatsiGerbangLogika` (5 unggulan), plus `SaintekFood` ([Syakigrodan/SaintekFood](https://github.com/Syakigrodan/SaintekFood)) di arsip - dilengkapi screenshot asli. |
| **Project Inspector** | Detail problem/solution, metrik, galeri screenshot, tahap alur kerja, dan keputusan teknis; navigasi antar proyek. |
| **Keahlian & Riwayat** | 37 teknologi untuk **Web & Mobile** (Bahasa Pemrograman, Framework & Library, Database & Alat); magang Web Developer di PT Adhimatrama (Tebet) & PT Morena Rent (Alternatif Cibubur); **Staff Biro TI - Departemen Media & Komunikasi, BEM FIKTI UG**. |
| **Galeri Sertifikasi** | 8 entri (`H-01`-`H-08`) dengan 8 PDF sertifikat di `public/sertifikat` + pratinjau/zoom; termasuk Workshop Data Analyst (Technofair 2025, BEM FIKTI UG) dan BNSP Asisten Pemrogram Junior (SMK Prestasi Prima, LSP SMKN 24 Jakarta). |
| **Modal CV / Resume** | Tombol **Lihat CV** membuka modal 3 tab: ringkasan resume, pratinjau PDF inline (`public/CV_Syakirana.pdf`), dan sorotan proyek + tombol **Unduh CV** / **Buka Tab Baru**. |
| **UX/Polish** | Splash screen/preloader tematik (ikut mode gelap/terang, loading persentase di tengah), menu navigasi mobile (hamburger), animasi reveal/scroll, cursor magnetik, suara taktil opsional, tombol kembali ke atas. |

## Tampilan

Screenshot diambil dari tampilan lokal proyek (`npm run dev`) dan disusun mengikuti urutan menu.

### Desktop

| Home (Hero) — tema Carbon Ink |
| --- |
| ![Home / Hero — tema Carbon Ink](docs/screenshots/01-home-hero-ink.png) |

| 01 · About |
| --- |
| ![About](docs/screenshots/02-about.png) |

| 02 · Lab (Engineering Lab) |
| --- |
| ![Lab](docs/screenshots/03-lab.png) |

| 03 · Portofolio |
| --- |
| ![Portofolio](docs/screenshots/04-portofolio.png) |

| 04 · Cara Kerja |
| --- |
| ![Cara Kerja](docs/screenshots/05-cara-kerja.png) |

| 05 · Kontak |
| --- |
| ![Kontak](docs/screenshots/06-kontak.png) |

| Tema Archival Paper |
| --- |
| ![Tema Archival Paper](docs/screenshots/07-paper-theme.png) |

### Mobile (390px)

| Home (mobile) | Menu navigasi mobile |
| --- | --- |
| ![Home mobile](docs/screenshots/08-mobile-home.png) | ![Menu navigasi mobile](docs/screenshots/09-mobile-menu.png) |

## Arsitektur

```mermaid
flowchart LR
  D["src/data/portfolioData.ts + i18n.ts"] --> C["React 19 Components"]
  C --> T["Tailwind v4 Tokens (ink / paper)"]
  C --> A["GSAP + ScrollTrigger & Lenis"]
  C --> M["CV Modal / Inspector"]
  P["public/ (CV, sertifikat, screenshot)"] --> M
  D --> L["Engineering Lab"]
```

## Tech stack

- **Framework:** React 19, TypeScript strict, Vite 8, Tailwind CSS v4.
- **Animasi & Interaksi:** GSAP + ScrollTrigger, Lenis, Framer Motion, `lucide-react`, `tactileSound` (Web Audio API).
- **Tipografi:** `@fontsource` (Syne, Instrument Serif, DM Sans, JetBrains Mono).
- **Pengujian:** Playwright (`tests/portfolio.spec.ts`), script verifikasi aset & identitas (`scripts/verify-portfolio.mjs`).

## Menjalankan lokal

Prasyarat: Node.js 20+ dan npm.

```bash
git clone https://github.com/Syakigrodan/MyPortoV1.git
cd MyPortoV1
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite di terminal.

## Pengujian & Verifikasi

```bash
npm run typecheck     # TypeScript strict
npm run verify        # Aset, identitas & batasan konten
npm run build         # Bundle produksi ke dist/
node node_modules/@playwright/test/cli.js test --reporter=list
```

## CV & Kontak

- **CV:** [`docs/CV/CV Syaki.pdf`](docs/CV/CV%20Syaki.pdf) - tersedia juga untuk dilihat & diunduh langsung lewat tombol **Lihat CV** di situs
- **GitHub:** [github.com/Syakigrodan](https://github.com/Syakigrodan)
- **LinkedIn:** [linkedin.com/in/syakirana-aurieli-pasa](https://www.linkedin.com/in/syakirana-aurieli-pasa/)
- **Email:** `syakirana.2005@gmail.com`

## Lisensi

Dibuat untuk portofolio pribadi Syakirana Aurieli Pasa. Pustaka dan aset pihak ketiga berada di bawah lisensi masing-masing.
