# SyakiPortofolioV1 — Syakirana Aurieli Pasa

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Playwright](https://img.shields.io/badge/Playwright-tested-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)

**Demo:** `npm run dev` → http://localhost:4173

## Tentang

Portofolio **Full Stack Developer** milik **Syakirana Aurieli Pasa** — mahasiswa S1 Sistem Informasi Universitas Gunadarma (2024 — sekarang, IPK 3.80). Dibangun dari nol dengan konsep **Editorial Terminal**: tipografi `Syne` + `Instrument Serif` + `JetBrains Mono`, dual tema fisik **Carbon Ink** & **Archival Paper** dengan aksen **Cyan**, serta animasi GSAP/ScrollTrigger dan Lenis yang tersinkron.

Seluruh konten utama berbahasa Indonesia dengan sakelar **ID / EN**, dan seluruh data (proyek, pengalaman, sertifikat, keahlian) disimpan terpusat di `src/data/portfolioData.ts` serta `src/data/i18n.ts`.

## Fitur

| Fitur | Deskripsi |
| --- | --- |
| **Dual Physical Theme** | Carbon Ink (`#0E0E0D`) & Archival Paper (`#F3EFE6`) + aksen Cyan (`#00E5FF`), tersimpan sebelum render pertama lewat preload script. |
| **Bahasa Indonesia / English** | Sakelar `ID / EN` di bilah atas dan Command Palette; pilihan tersimpan di `localStorage` (`syaki-lang`), default Bahasa Indonesia, `<html lang>` ikut sinkron. |
| **7 Proyek Asli** | `TanyaMateri`, `SiagaKU` ([Zilfs/SiagaKU](https://github.com/Zilfs/SiagaKU), peran Backend & Data), `Sarga`, `Kopi Senja`, `MatsiGerbangLogika` (5 unggulan), plus `SaintekFood` & `MyPortoV1` di arsip — 17 screenshot asli dari repo sumber. |
| **Project Inspector** | Detail problem/solution, metrik, galeri screenshot, tahap alur kerja, dan keputusan teknis; navigasi `←` / `→` antar proyek. |
| **Interactive Engineering Lab** | Diagnostic shell (`help`, `whoami`, `projects`, `education`, `skills`, `experience`, `honors`, `contact`), simulator 7 gerbang logika `MatsiGerbangLogika`, dan penjelasan alur `TanyaMateri`. |
| **Keahlian & Riwayat** | 32 teknologi (Bahasa Pemrograman, Framework & Library, Database & Alat) tanpa pemisahan tingkat; magang Web Developer di PT Adhimatrama (Tebet) & PT Morena Rent (Alternatif Cibubur), serta **Staff Biro TI · Departemen Media & Komunikasi, BEM FIKTI UG**. |
| **Galeri Sertifikasi** | 8 entri (`H—01`–`H—08`) dengan 7 PDF sertifikat di `public/sertifikat` + pratinjau & zoom; sertifikat BNSP Asisten Pemrogram Junior diperoleh di SMK Prestasi Prima dengan LSP SMKN 24 Jakarta sebagai penguji. |
| **Modal CV / Resume** | Tombol **Lihat CV** membuka modal 3 tab: ringkasan resume terstruktur, pratinjau PDF inline (`public/CV_Syakirana.pdf`), dan sorotan proyek + tombol **Unduh CV** / **Buka Tab Baru**. |
| **Recruiter Speed Tools** | `Cmd/Ctrl + K` Command Palette, tombol **Kembali ke atas** setelah scroll, cursor magnetik, dan suara taktil opsional. |

### Tampilan

**Hero (tema Carbon Ink):**
![Hero desktop](docs/screenshots/01-hero-ink.png)

**Tentang Saya & catatan pribadi:**
![Tentang Saya](docs/screenshots/02-about-ink.png)

**Proyek pilihan (interactive horizontal):**
![Proyek pilihan](docs/screenshots/03-selected-projects.png)

**Arsip lengkap proyek:**
![Arsip proyek](docs/screenshots/04-archive-table.png)

**Engineering Lab (CLI, gerbang logika, alur TanyaMateri):**
![Engineering Lab](docs/screenshots/05-engineering-lab.png)

**Keahlian & pengalaman:**
![Keahlian dan pengalaman](docs/screenshots/06-skills-experience.png)

**Modal CV / Resume:**
![Modal CV](docs/screenshots/07-cv-modal.png)

**Tema Archival Paper:**
![Tema terang](docs/screenshots/08-paper-theme.png)

**Tampilan mobile (390px):**
![Mobile](docs/screenshots/09-mobile-hero.png)

## Arsitektur

```mermaid
flowchart LR
  D["src/data/portfolioData.ts + i18n.ts"] --> C["React 19 Components"]
  C --> T["Tailwind v4 Tokens (ink / paper)"]
  C --> A["GSAP + ScrollTrigger & Lenis"]
  C --> M["Command Palette / CV Modal / Inspector"]
  P["public/ (CV, sertifikat, 17 screenshot)"] --> M
  D --> L["Engineering Lab"]
```

## Tech stack

- **Framework:** React 19, TypeScript strict, Vite 8, Tailwind CSS v4.
- **Animasi & Interaksi:** GSAP + ScrollTrigger, Lenis, Framer Motion, `lucide-react`, `tactileSound` (Web Audio API).
- **Tipografi:** `@fontsource` (`Syne`, `Instrument Serif`, `DM Sans`, `JetBrains Mono`).
- **Pengujian:** Playwright (`tests/portfolio.spec.ts`), script verifikasi aset & identitas (`scripts/verify-portfolio.mjs`).

## Menjalankan lokal

Prasyarat: Node.js 20+ dan npm.

```bash
git clone https://github.com/Syakigrodan/MyPortoV1.git
cd MyPortoV1
npm install
npm run dev
```

Buka `http://localhost:4173`.

## Pengujian & Verifikasi

```bash
npm run typecheck     # TypeScript strict
npm run verify        # Aset, identitas & batasan konten (juga cek kesamaan CV lokal bila ada)
npm run build         # Bundle produksi ke dist/
node node_modules/@playwright/test/cli.js test --reporter=list
```

## CV & Kontak

- **CV:** [`docs/CV/CV Syaki.pdf`](docs/CV/CV%20Syaki.pdf) → disajikan dari [`public/CV_Syakirana.pdf`](public/CV_Syakirana.pdf) (belum diperbarui isinya; salin ulang berkas ke `public/` saat CV baru tersedia)
- **GitHub:** [github.com/Syakigrodan](https://github.com/Syakigrodan)
- **LinkedIn:** [linkedin.com/in/syakirana-aurieli-pasa](https://www.linkedin.com/in/syakirana-aurieli-pasa/)
- **Email:** `syakirana.2005@gmail.com`

## Berkas lokal (tidak di-commit)

Arsip PDF asli sertifikat di `docs/sertifikat/` sengaja **tidak diunggah** ke repo (ukurannya ~36 MB dan sudah ada versi terkompresi di `public/sertifikat/`). Berkas CV asli `docs/CV/CV Syaki.pdf` ikut di-commit agar sumbernya tersedia, sementara `docs/screenshots/` berisi tangkapan layar website untuk README ini.

## Lisensi

Dibuat untuk portofolio pribadi Syakirana Aurieli Pasa. Pustaka dan aset pihak ketiga berada di bawah lisensi masing-masing.
