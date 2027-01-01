import type { Localized } from './i18n'

export type ProjectFilter = 'all' | 'fullstack' | 'python-ai' | 'systems'

export interface PipelineNode {
  id: string
  stage: Localized<string>
  tech: string
  detail: Localized<string>
}

export interface ProjectCaseStudy {
  id: string
  index: string
  title: string
  subtitle: Localized<string>
  year: string
  role: Localized<string>
  category: Exclude<ProjectFilter, 'all'>
  tags: Exclude<ProjectFilter, 'all'>[]
  featured: boolean
  heroMetric: Localized<string>
  heroMetricLabel: Localized<string>
  summary: Localized<string>
  problem: Localized<string>
  solution: Localized<string>
  stack: string[]
  metrics: { label: Localized<string>; value: Localized<string>; note: Localized<string> }[]
  pipeline: PipelineNode[]
  engineeringDecisions: { title: Localized<string>; decision: Localized<string> }[]
  screenshots: string[]
  githubUrl: string
}

export interface ExperienceItem {
  id: string
  period: Localized<string>
  company: string
  role: Localized<string>
  location: Localized<string>
  url?: string
  isOrganization?: boolean
  summary: Localized<string>
  highlights: Localized<string>[]
  photos?: string[]
  stack: string[]
}

export interface SkillGroup {
  id: string
  code: string
  title: Localized<string>
  note: Localized<string>
  items: string[]
}

export interface HonorItem {
  code: string
  category: Localized<string>
  title: Localized<string>
  detail: Localized<string>
  image?: string
  file?: string
}

export const PROFILE = {
  name: 'Syakirana Aurieli Pasa',
  monogram: 'Syk',
  location: 'Depok, Indonesia',
  roleHeadline: { id: 'Full-Stack Web Developer', en: 'Full-Stack Web Developer' },
  subHeadline: {
    id: 'Full-stack web developer dari Universitas Gunadarma yang membangun aplikasi Next.js, TypeScript, Supabase, dan Laravel/PHP — termasuk platform belajar berbasis AI RAG dan sistem POS multi-peran.',
    en: 'Full-stack web developer from Universitas Gunadarma building Next.js, TypeScript, Supabase, and Laravel/PHP applications — including RAG AI learning platforms and multi-role POS systems.',
  },
  availability: {
    id: 'TERBUKA UNTUK MAGANG & KOLABORASI',
    en: 'OPEN FOR INTERNSHIPS & COLLABORATION',
  },
  email: 'syakirana.2005@gmail.com',
  phone: '',
  website: '',
  resumeUrl: '/CV_Syakirana.pdf',
  github: 'https://github.com/Syakigrodan',
  linkedin: 'https://www.linkedin.com/in/syakirana-aurieli-pasa/',
  leetcode: '',
  x: '',
  education: {
    institution: 'Universitas Gunadarma',
    faculty: {
      id: 'Fakultas Ilmu Komputer dan Teknologi Informasi',
      en: 'Faculty of Computer Science and Information Technology',
    },
    degree: { id: 'Sistem Informasi', en: 'Information Systems' },
    period: '2024',
    cgpa: '3.80',
  },
  heroTelemetry: [
    { label: { id: 'IPK · Sistem Informasi', en: 'GPA · Information Systems' }, value: '3.80' },
    { label: { id: 'Proyek Ditampilkan', en: 'Projects Shown' }, value: '7' },
    { label: { id: 'Magang', en: 'Internships' }, value: '2' },
    { label: { id: 'Sertifikat BNSP', en: 'BNSP Certificate' }, value: '2024' },
  ],
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'tanya-materi',
    index: '01',
    title: 'TanyaMateri',
    subtitle: {
      id: 'Ringkasan · Kuis Adaptif · Flashcard 3D · Tutor AI Berbasis Dokumen',
      en: 'Summaries · Adaptive Quizzes · 3D Flashcards · Document-Grounded AI Tutor',
    },
    year: '2026',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'python-ai',
    tags: ['fullstack', 'python-ai'],
    featured: true,
    heroMetric: { id: '4 Fitur AI', en: '4 AI Features' },
    heroMetricLabel: {
      id: 'Ringkasan · Kuis · Flashcard · Tutor AI',
      en: 'Summary · Quiz · Flashcards · AI Tutor',
    },
    summary: {
      id: 'Platform belajar berbasis dokumen yang memungkinkan pengguna mengunggah materi PDF, DOCX, atau gambar, lalu menghasilkan ringkasan, kuis adaptif, flashcard 3D, dan sesi tutor AI yang berbasis pada isi materi tersebut.',
      en: 'A document-based learning platform where users upload PDF, DOCX, or image materials and generate summaries, adaptive quizzes, 3D flashcards, and AI tutor sessions grounded in the uploaded content.',
    },
    problem: {
      id: 'Materi kuliah berupa PDF atau DOCX sering panjang dan sulit ditinjau ulang; membaca dari awal tidak efisien dan pertanyaan yang muncul tidak selalu terjawab langsung dari dokumen.',
      en: 'Lecture PDFs and DOCX files are often long and hard to review; rereading from the start is inefficient, and questions are not always answered directly from the document.',
    },
    solution: {
      id: 'Membangun alur unggah dan ekstraksi teks/OCR ke Supabase, lalu memakai Gemini dengan fallback Groq untuk menghasilkan ringkasan, kuis adaptif, flashcard 3D, dan tutor AI yang menjawab berdasarkan konteks materi yang diunggah.',
      en: 'Built an upload and text/OCR extraction pipeline into Supabase, then used Gemini with Groq fallback to generate summaries, adaptive quizzes, 3D flashcards, and an AI tutor answering from the uploaded material context.',
    },
    stack: [
      'Next.js 14',
      'React 18',
      'TypeScript (Strict)',
      'Tailwind CSS',
      'Supabase',
      'Gemini API',
      'Groq Fallback',
      'pdf-parse',
      'mammoth',
      'tesseract.js',
    ],
    metrics: [
      {
        label: { id: 'Fitur Belajar', en: 'Study Features' },
        value: { id: '4', en: '4' },
        note: {
          id: 'Ringkasan, kuis adaptif, flashcard 3D, tutor AI',
          en: 'Summaries, adaptive quizzes, 3D flashcards, AI tutor',
        },
      },
      {
        label: { id: 'Format Input', en: 'Input Formats' },
        value: { id: '3', en: '3' },
        note: { id: 'PDF, DOCX, dan gambar via OCR', en: 'PDF, DOCX, and images via OCR' },
      },
      {
        label: { id: 'Penyedia Model', en: 'Model Providers' },
        value: { id: '2', en: '2' },
        note: {
          id: 'Gemini dengan fallback Groq',
          en: 'Gemini with Groq fallback',
        },
      },
      {
        label: { id: 'Backend & Auth', en: 'Backend & Auth' },
        value: { id: 'Supabase', en: 'Supabase' },
        note: { id: 'Auth, Postgres, dan Storage', en: 'Auth, Postgres, and Storage' },
      },
    ],
    pipeline: [
      {
        id: 'upload',
        stage: { id: '01 · UNGGAH & AUTENTIKASI', en: '01 · UPLOAD & AUTHENTICATION' },
        tech: 'Supabase Auth + Storage',
        detail: {
          id: 'Pengguna masuk dan mengunggah berkas materi; berkas disimpan di Storage dengan kepemilikan yang terikat pada akun pengguna.',
          en: 'Users sign in and upload material files; files are stored in Storage with ownership tied to the user account.',
        },
      },
      {
        id: 'extract',
        stage: { id: '02 · EKSTRAKSI TEKS & OCR', en: '02 · TEXT EXTRACTION & OCR' },
        tech: 'pdf-parse · mammoth · tesseract.js',
        detail: {
          id: 'Teks diambil dari PDF dan DOCX, sementara gambar diproses dengan OCR agar isi materi dapat diolah oleh model bahasa.',
          en: 'Text is extracted from PDFs and DOCX files, while images go through OCR so the material content can be processed by the language model.',
        },
      },
      {
        id: 'llm',
        stage: { id: '03 · ORKESTRASI MODEL BAHASA', en: '03 · LANGUAGE MODEL ORCHESTRATION' },
        tech: 'Gemini API + Groq Fallback',
        detail: {
          id: 'Materi yang sudah diekstraksi menjadi konteks pembuatan ringkasan, kuis, flashcard, dan jawaban tutor; Groq menjadi cadangan saat penyedia utama tidak tersedia.',
          en: 'Extracted material becomes context for generating summaries, quizzes, flashcards, and tutor answers; Groq serves as fallback when the primary provider is unavailable.',
        },
      },
      {
        id: 'workspace',
        stage: { id: '04 · RUANG KERJA BELAJAR', en: '04 · STUDY WORKSPACE' },
        tech: 'Next.js 14 · React 18 · TypeScript Strict',
        detail: {
          id: 'Antarmuka workspace menyajikan ringkasan, kuis adaptif, flashcard 3D, tutor AI, dan halaman profil pengguna.',
          en: 'The workspace UI presents summaries, adaptive quizzes, 3D flashcards, the AI tutor, and a user profile page.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: {
          id: 'Fallback Dua Penyedia Model',
          en: 'Two-Provider Model Fallback',
        },
        decision: {
          id: 'Gemini dipakai sebagai jalur utama dengan Groq sebagai cadangan agar fitur belajar tetap dapat digunakan saat satu layanan tidak tersedia.',
          en: 'Gemini is the primary path with Groq as backup so study features remain usable when one service is unavailable.',
        },
      },
      {
        title: { id: 'Ekstraksi Multi-Format', en: 'Multi-Format Extraction' },
        decision: {
          id: 'Parser PDF (pdf-parse), DOCX (mammoth), dan OCR gambar (tesseract.js) dipisahkan agar alur unggah menerima berbagai bentuk materi kuliah.',
          en: 'PDF (pdf-parse), DOCX (mammoth), and image OCR (tesseract.js) parsers are separated so the upload flow accepts various forms of lecture material.',
        },
      },
    ],
    screenshots: [
      '/screenshots/TanyaMateri-landing-desktop.webp',
      '/screenshots/TanyaMateri-dashboard-desktop.webp',
      '/screenshots/TanyaMateri-workspace-tutor.webp',
      '/screenshots/TanyaMateri-workspace-kuis.webp',
      '/screenshots/TanyaMateri-workspace-flashcard.webp',
      '/screenshots/TanyaMateri-workspace-ringkasan.webp',
      '/screenshots/TanyaMateri-profile-desktop.webp',
    ],
    githubUrl: 'https://github.com/Syakigrodan/TanyaMateri',
  },
  {
    id: 'siagaku',
    index: '02',
    title: 'SiagaKU',
    subtitle: {
      id: 'Siaga Banjir Jakarta dengan AI · 44 Kecamatan · RAG Pedoman Resmi',
      en: 'Jakarta Flood Readiness with AI · 44 Districts · Official Guidelines RAG',
    },
    year: '2026',
    role: { id: 'Backend & Data Developer', en: 'Backend & Data Developer' },
    category: 'python-ai',
    tags: ['fullstack', 'python-ai'],
    featured: true,
    heroMetric: { id: '44 Kecamatan', en: '44 Districts' },
    heroMetricLabel: {
      id: 'Cek Risiko · Peta · RAG · Lapor Banjir',
      en: 'Risk Check · Map · RAG · Flood Reports',
    },
    summary: {
      id: 'Aplikasi siaga banjir Jakarta untuk Web Development IT RUSH 2026 (HIMATIF UNIB) yang membantu warga mengecek risiko per kecamatan, menyusun rencana siaga keluarga, bertanya pada pedoman resmi lewat chatbot RAG, memantau peringatan dini, dan melaporkan banjir dengan pemeriksaan foto oleh AI.',
      en: 'A Jakarta flood-readiness app for IT RUSH 2026 Web Development (HIMATIF UNIB) that helps residents check district-level risk, prepare family readiness plans, ask an RAG chatbot about official guidelines, monitor early warnings, and report floods with AI photo verification.',
    },
    problem: {
      id: 'Saat hujan ekstrem dan rob, warga butuh jawaban praktis yang cepat: di mana risikonya hari ini, apa yang harus disiapkan keluarga, dan apa kata pedoman resmi — tanpa menggabungkan banyak sumber secara manual.',
      en: 'During extreme rain and coastal flooding, residents need quick practical answers: where the risk is today, what their family should prepare, and what official guidelines say — without manually piecing together many sources.',
    },
    solution: {
      id: 'Membangun backend Route Handlers dengan Supabase Postgres + pgvector untuk data 44 kecamatan dan embedding pedoman, integrasi BMKG/Open-Meteo untuk faktor hujan, router AI Gemini → Groq → Vikey dengan fallback rule-based, serta cron per jam untuk Web Push. Saya berperan pada sisi backend dan pengelolaan data.',
      en: 'Built Route Handlers backend with Supabase Postgres + pgvector for 44-district data and guideline embeddings, BMKG/Open-Meteo integration for rainfall factors, a Gemini → Groq → Vikey AI router with rule-based fallback, and hourly cron for Web Push. I worked on the backend and data pipeline.',
    },
    stack: [
      'Next.js 16',
      'TypeScript Strict',
      'Supabase Postgres',
      'pgvector',
      'Vercel AI SDK',
      'Gemini / Groq / Vikey',
      'Zod',
      'Leaflet',
      'GitHub Actions Cron',
      'Web Push',
    ],
    metrics: [
      {
        label: { id: 'Cakupan Wilayah', en: 'Area Coverage' },
        value: { id: '44', en: '44' },
        note: {
          id: 'Kecamatan DKI Jakarta dengan estimasi skor risiko',
          en: 'Jakarta districts with estimated risk scores',
        },
      },
      {
        label: { id: 'Sumber RAG', en: 'RAG Sources' },
        value: { id: '5 PDF', en: '5 PDFs' },
        note: {
          id: 'Pedoman resmi BPBD, BNPB, dan Kemendikbudristek',
          en: 'Official guidelines from BPBD, BNPB, and Kemendikbudristek',
        },
      },
      {
        label: { id: 'Router AI', en: 'AI Router' },
        value: { id: '3', en: '3' },
        note: {
          id: 'Gemini → Groq → Vikey dengan fallback rule-based',
          en: 'Gemini → Groq → Vikey with rule-based fallback',
        },
      },
      {
        label: { id: 'Peringatan Dini', en: 'Early Warning' },
        value: { id: 'Cron', en: 'Cron' },
        note: {
          id: 'Web Push otomatis dari GitHub Actions tiap jam',
          en: 'Automated Web Push via GitHub Actions hourly',
        },
      },
    ],
    pipeline: [
      {
        id: 'risk-data',
        stage: { id: '01 · DATA & SKOR RISIKO', en: '01 · DATA & RISK SCORE' },
        tech: 'Supabase Postgres · BMKG · Open-Meteo',
        detail: {
          id: 'Kurasi 44 kecamatan, riwayat genangan, dan kelurahan rawan digabung dengan prakiraan hujan tiga hari untuk menghitung skor estimasi 0–100.',
          en: 'Curated 44 districts, flood history, and vulnerable urban villages combined with a three-day rain forecast to compute a 0–100 estimate score.',
        },
      },
      {
        id: 'rag',
        stage: { id: '02 · RAG PEDOMAN RESMI', en: '02 · OFFICIAL GUIDELINES RAG' },
        tech: 'pgvector · unpdf · Zod',
        detail: {
          id: 'Lima PDF pedoman di-embedding ke pgvector; penanyaan mengambil potongan paling relevan dengan fallback full-text search bila kemiripan belum memenuhi ambang batas.',
          en: 'Five guideline PDFs are embedded into pgvector; queries retrieve the most relevant chunks with full-text search fallback when similarity falls below the threshold.',
        },
      },
      {
        id: 'ai-router',
        stage: { id: '03 · ROUTER AI & VISION', en: '03 · AI ROUTER & VISION' },
        tech: 'Vercel AI SDK · Gemini · Groq · Vikey',
        detail: {
          id: 'Jalur teks mencoba Gemini, lalu Groq, lalu Vikey; pemeriksaan foto laporan banjir memakai urutan Groq → Gemini → Vikey agar kuota utama tidak cepat habis.',
          en: 'The text path tries Gemini, then Groq, then Vikey; flood report photo checks use Groq → Gemini → Vikey so the primary quota is not exhausted quickly.',
        },
      },
      {
        id: 'api-cron',
        stage: { id: '04 · ROUTE HANDLERS & NOTIFIKASI', en: '04 · ROUTE HANDLERS & NOTIFICATIONS' },
        tech: 'Zod · Rate Limit · Service Role · Web Push',
        detail: {
          id: 'Route handler memvalidasi input dan membatasi laju permintaan dengan akses Supabase service role hanya di sisi server; cron per jam memicu notifikasi kelurahan pantauan.',
          en: 'Route handlers validate input and rate-limit requests, with Supabase service role access server-side only; an hourly cron triggers watched-area notifications.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: { id: 'Fallback Tiga Penyedia AI', en: 'Three-Provider AI Fallback' },
        decision: {
          id: 'Perpindahan penyedia dilakukan saat kuota habis, galat server, timeout, atau keluaran tidak valid — bukan pada pemblokiran keamanan; bila semua gagal, fitur memakai template rule-based.',
          en: 'Provider switching triggers on quota exhaustion, server errors, timeouts, or invalid output — not on safety blocks; if all fail, features fall back to rule-based templates.',
        },
      },
      {
        title: { id: 'Skor Estimasi, Bukan Prediksi', en: 'Estimate Score, Not a Prediction' },
        decision: {
          id: 'Skor 0–100 dirumuskan dari 0,55 × kerawanan dasar + 0,45 × faktor hujan dan dinyatakan sebagai estimasi kesiapsiagaan, bukan peringatan resmi; untuk darurat aplikasi mengarahkan ke 112.',
          en: 'The 0–100 score is computed as 0.55 × baseline vulnerability + 0.45 × rainfall factor and presented as a readiness estimate, not an official warning; for emergencies the app directs users to 112.',
        },
      },
    ],
    screenshots: [
      '/screenshots/SiagaKU-landing.webp',
      '/screenshots/SiagaKU-peta.webp',
      '/screenshots/SiagaKU-wilayah.webp',
    ],
    githubUrl: 'https://github.com/Zilfs/SiagaKU',
  },
  {
    id: 'sarga',
    index: '03',
    title: 'Sarga',
    subtitle: {
      id: 'Peminjaman barang antarwarga · Proyek kelompok PBW',
      en: 'Neighborhood Item Lending · PBW Group Project',
    },
    year: '2026',
    role: { id: 'Backend Developer', en: 'Backend Developer' },
    category: 'fullstack',
    tags: ['fullstack'],
    featured: true,
    heroMetric: { id: '1 RT', en: '1 Neighborhood' },
    heroMetricLabel: {
      id: 'Pinjam-meminjam antartetangga',
      en: 'Borrowing between neighbors',
    },
    summary: {
      id: 'Aplikasi web untuk meminjam dan meminjamkan barang antartetangga. Warga mencari barang per kategori, lalu admin memverifikasi barang yang masuk.',
      en: 'A web application for borrowing and lending items between neighbors. Residents browse items by category, and an admin verifies submitted listings.',
    },
    problem: {
      id: 'Barang yang jarang dipakai menganggur, sementara tetangga lain harus membelinya.',
      en: 'Rarely used items sit idle while other neighbors have to buy their own.',
    },
    solution: {
      id: 'Katalog bersama dengan status pinjam dan verifikasi admin. Saya mengerjakan bagian backend.',
      en: 'A shared catalog with borrowing status and admin verification. I worked on the backend.',
    },
    stack: ['Web'],
    metrics: [],
    pipeline: [],
    engineeringDecisions: [],
    screenshots: ['/p-sarga.webp'],
    githubUrl: 'https://github.com/Syakigrodan/SARGA-WEB-MOCKUP',
  },
  {
    id: 'kopi-senja',
    index: '04',
    title: 'Kopi Senja (POS & Coffee Shop)',
    subtitle: {
      id: 'Laravel 10 · POS Multi-Peran · Menu Publik · Ekspor Laporan PDF',
      en: 'Laravel 10 · Multi-Role POS · Public Menu · PDF Report Export',
    },
    year: '2024 — 2026',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'fullstack',
    tags: ['fullstack'],
    featured: true,
    heroMetric: { id: '3 Peran', en: '3 Roles' },
    heroMetricLabel: {
      id: 'Manager · Admin · Kasir',
      en: 'Manager · Admin · Cashier',
    },
    summary: {
      id: 'Aplikasi kasir (POS) dan coffee shop berbasis web dengan halaman menu yang menampilkan daftar minuman langsung dari database, transaksi kasir, serta dasbor terpisah untuk Manager, Admin, dan Kasir.',
      en: 'A web-based POS and coffee shop application with a public menu reading drinks directly from the database, cashier transactions, and separate dashboards for Manager, Admin, and Cashier.',
    },
    problem: {
      id: 'Pencatatan pesanan dan laporan penjualan secara manual memperlambat layanan kasir dan menyulitkan pemantauan menu serta rekap oleh manajemen.',
      en: 'Manual order logging and sales reporting slow down cashier service and make menu monitoring and management summaries difficult.',
    },
    solution: {
      id: 'Membangun sistem POS berbasis Laravel 10 dengan MySQL 8 yang memisahkan hak akses tiga peran, alur checkout atomik, halaman menu publik, serta laporan yang dapat diekspor ke PDF.',
      en: 'Built a Laravel 10 and MySQL 8 POS system with three separate role permissions, atomic checkout, a public menu page, and reports exportable to PDF.',
    },
    stack: ['Laravel 10', 'PHP 8.1+', 'MySQL 8', 'Bootstrap 5', 'Mazer', 'DomPDF', 'Vite', 'Axios'],
    metrics: [
      {
        label: { id: 'Peran Akses', en: 'Access Roles' },
        value: { id: '3', en: '3' },
        note: {
          id: 'Manager, Admin, dan Kasir',
          en: 'Manager, Admin, and Cashier',
        },
      },
      {
        label: { id: 'Transaksi', en: 'Transactions' },
        value: { id: 'POS', en: 'POS' },
        note: {
          id: 'Checkout kasir dengan penyimpanan atomik',
          en: 'Cashier checkout with atomic persistence',
        },
      },
      {
        label: { id: 'Halaman Publik', en: 'Public Page' },
        value: { id: 'Live Menu', en: 'Live Menu' },
        note: {
          id: 'Daftar menu langsung dari database',
          en: 'Menu list straight from the database',
        },
      },
      {
        label: { id: 'Ekspor Laporan', en: 'Report Export' },
        value: { id: 'PDF', en: 'PDF' },
        note: {
          id: 'Rekap transaksi menggunakan DomPDF',
          en: 'Transaction summaries using DomPDF',
        },
      },
    ],
    pipeline: [
      {
        id: 'menu',
        stage: { id: '01 · MENU PUBLIK', en: '01 · PUBLIC MENU' },
        tech: 'Laravel Blade · Bootstrap 5',
        detail: {
          id: 'Pengunjung melihat daftar dan harga minuman yang dibaca langsung dari database.',
          en: 'Visitors see the drink list and prices read directly from the database.',
        },
      },
      {
        id: 'pos',
        stage: { id: '02 · TRANSAKSI KASIR', en: '02 · CASHIER TRANSACTIONS' },
        tech: 'MySQL 8 · Transaksi Atomik',
        detail: {
          id: 'Kasir mencatat pesanan dan pembayaran dalam satu transaksi agar data pesanan beserta itemnya tetap konsisten.',
          en: 'Cashiers record orders and payments in one transaction so orders and their line items stay consistent.',
        },
      },
      {
        id: 'report',
        stage: { id: '03 · DASBOR & LAPORAN', en: '03 · DASHBOARD & REPORTS' },
        tech: 'Mazer · DomPDF · Axios',
        detail: {
          id: 'Manager dan Admin memantau ringkasan aktivitas toko serta mengekspor laporan penjualan ke format PDF.',
          en: 'Managers and Admins monitor store activity summaries and export sales reports to PDF.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: { id: 'Pemisahan Tiga Peran', en: 'Three-Role Separation' },
        decision: {
          id: 'Manager, Admin, dan Kasir memiliki halaman serta hak akses tersendiri agar alur kasir tidak tercampur dengan pengelolaan menu dan laporan.',
          en: 'Manager, Admin, and Cashier have dedicated pages and permissions so the cashier flow stays separate from menu and report management.',
        },
      },
      {
        title: { id: 'Checkout Atomik', en: 'Atomic Checkout' },
        decision: {
          id: 'Penyimpanan pesanan dan rincian item dibungkus dalam satu transaksi database untuk mencegah data setengah tersimpan.',
          en: 'Order and line-item persistence are wrapped in a single database transaction to prevent partially saved data.',
        },
      },
    ],
    screenshots: [
      '/screenshots/coffeshop-landing-page.webp',
      '/screenshots/coffeshop-manager-dashboard.webp',
      '/screenshots/coffeshop-cashier-pos.webp',
      '/screenshots/coffeshop-admin-dashboard.webp',
      '/screenshots/coffeshop-login-page.webp',
    ],
    githubUrl: 'https://github.com/Syakigrodan/coffeshop',
  },
  {
    id: 'matsi-gerbang-logika',
    index: '05',
    title: 'MatsiGerbangLogika',
    subtitle: {
      id: 'Tugas Kelompok Matsi · 7 Gerbang Logika · OKLCH · Vanilla JS',
      en: 'Information Systems Group Assignment · 7 Logic Gates · OKLCH · Vanilla JS',
    },
    year: '2026',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'systems',
    tags: ['systems', 'fullstack'],
    featured: true,
    heroMetric: { id: '7 Gerbang', en: '7 Gates' },
    heroMetricLabel: {
      id: 'AND · OR · NOT · NAND · NOR · XOR · XNOR',
      en: 'AND · OR · NOT · NAND · NOR · XOR · XNOR',
    },
    summary: {
      id: 'Simulator interaktif tujuh gerbang logika dasar untuk tugas kelompok Matsi, dengan saklar input A/B, indikator LED hasil, dan antarmuka yang dapat dikendalikan lewat keyboard.',
      en: 'An interactive simulator for seven basic logic gates built for an Information Systems group assignment, with A/B input switches, LED output indicators, and keyboard-operable controls.',
    },
    problem: {
      id: 'Memahami tabel kebenaran gerbang logika dari gambar statis terasa abstrak tanpa bisa mencoba langsung kombinasi input dan melihat hasilnya.',
      en: 'Understanding logic gate truth tables from static images feels abstract without being able to try input combinations and see the results immediately.',
    },
    solution: {
      id: 'Membangun halaman HTML5/CSS3/Vanilla JS dengan token warna OKLCH dan pembaruan status berbasis :has() serta MutationObserver, sehingga perubahan saklar langsung tercermin pada LED dan tabel kebenaran.',
      en: 'Built an HTML5/CSS3/Vanilla JS page with OKLCH color tokens and state updates via :has() and MutationObserver, so switch changes immediately reflect on the LEDs and truth table.',
    },
    stack: ['HTML5', 'CSS3 (OKLCH)', 'Vanilla JavaScript', ':has() CSS', 'MutationObserver'],
    metrics: [
      {
        label: { id: 'Gerbang Logika', en: 'Logic Gates' },
        value: { id: '7', en: '7' },
        note: {
          id: 'AND, OR, NOT, NAND, NOR, XOR, XNOR',
          en: 'AND, OR, NOT, NAND, NOR, XOR, XNOR',
        },
      },
      {
        label: { id: 'Kontrol Input', en: 'Input Controls' },
        value: { id: 'A / B', en: 'A / B' },
        note: {
          id: 'Saklar toggle dengan umpan balik LED',
          en: 'Toggle switches with LED feedback',
        },
      },
      {
        label: { id: 'Aksesibilitas', en: 'Accessibility' },
        value: { id: 'Keyboard', en: 'Keyboard' },
        note: {
          id: 'Dapat dioperasikan tanpa mouse',
          en: 'Operable without a mouse',
        },
      },
    ],
    pipeline: [
      {
        id: 'controls',
        stage: { id: '01 · KONTROL INPUT', en: '01 · INPUT CONTROLS' },
        tech: 'HTML5 · CSS :has()',
        detail: {
          id: 'Saklar A dan B mengubah status visual tampilan tanpa bergantung pada framework JavaScript.',
          en: 'Switches A and B update the visual state without relying on a JavaScript framework.',
        },
      },
      {
        id: 'evaluate',
        stage: { id: '02 · EVALUASI & TAMPILAN', en: '02 · EVALUATION & DISPLAY' },
        tech: 'Vanilla JS · MutationObserver',
        detail: {
          id: 'Perubahan status input dievaluasi menjadi nyala LED dan baris aktif pada tabel kebenaran gerbang yang dipilih.',
          en: 'Input state changes are evaluated into LED output and the active row of the selected gate truth table.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: { id: 'Tanpa Framework', en: 'No Framework' },
        decision: {
          id: 'Mengandalkan HTML, CSS, dan JavaScript murni membuat simulasi ringan dan mudah dibaca untuk bahan pembelajaran.',
          en: 'Relying on plain HTML, CSS, and JavaScript keeps the simulation lightweight and easy to read as study material.',
        },
      },
      {
        title: { id: 'Token Warna OKLCH', en: 'OKLCH Color Tokens' },
        decision: {
          id: 'Warna didefinisikan memakai OKLCH agar kontras antara kondisi LED aktif dan nonaktif tetap konsisten.',
          en: 'Colors are defined with OKLCH so contrast between active and inactive LED states stays consistent.',
        },
      },
    ],
    screenshots: [
      '/screenshots/MatsiGerbangLogika-desktop-on.webp',
      '/screenshots/MatsiGerbangLogika-desktop-off.webp',
    ],
    githubUrl: 'https://github.com/Syakigrodan/MatsiGerbangLogika',
  },
  {
    id: 'saintek-food',
    index: '06',
    title: 'SaintekFood',
    subtitle: {
      id: 'Katalog Kuliner Statis · HTML · Bootstrap · jQuery · SCSS',
      en: 'Static Culinary Catalog · HTML · Bootstrap · jQuery · SCSS',
    },
    year: '2022 — 2023',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'fullstack',
    tags: ['fullstack'],
    featured: false,
    heroMetric: { id: '5 Halaman', en: '5 Pages' },
    heroMetricLabel: {
      id: 'Index · Menu · About · Book · We Are',
      en: 'Index · Menu · About · Book · We Are',
    },
    summary: {
      id: 'Website katalog kuliner statis dengan lima halaman (index, menu, about, book, dan we are) yang dibangun dengan HTML, Bootstrap, jQuery, dan SCSS.',
      en: 'A static culinary catalog website with five pages (index, menu, about, book, and we are) built with HTML, Bootstrap, jQuery, and SCSS.',
    },
    problem: {
      id: 'Informasi menu dan pemesanan makanan belum tersedia dalam satu situs yang rapi dan mudah dijelajahi di berbagai ukuran layar.',
      en: 'Menu information and food ordering were not available in one tidy site that is easy to browse across screen sizes.',
    },
    solution: {
      id: 'Menyusun lima halaman informasi dan katalog dengan tata letak responsif Bootstrap, interaksi ringan jQuery, serta gaya yang terkelola lewat SCSS.',
      en: 'Assembled five informational and catalog pages with responsive Bootstrap layouts, light jQuery interactions, and styles managed through SCSS.',
    },
    stack: ['HTML', 'Bootstrap', 'jQuery', 'SCSS'],
    metrics: [
      {
        label: { id: 'Halaman', en: 'Pages' },
        value: { id: '5', en: '5' },
        note: {
          id: 'Index, menu, about, book, we are',
          en: 'Index, menu, about, book, we are',
        },
      },
      {
        label: { id: 'Tata Letak', en: 'Layout' },
        value: { id: 'Responsif', en: 'Responsive' },
        note: {
          id: 'Grid dan komponen Bootstrap',
          en: 'Bootstrap grid and components',
        },
      },
      {
        label: { id: 'Styling', en: 'Styling' },
        value: { id: 'SCSS', en: 'SCSS' },
        note: {
          id: 'Gaya terstruktur yang dapat dipakai ulang',
          en: 'Structured, reusable styles',
        },
      },
    ],
    pipeline: [
      {
        id: 'catalog',
        stage: { id: '01 · KATALOG & INFORMASI', en: '01 · CATALOG & INFORMATION' },
        tech: 'HTML · Bootstrap',
        detail: {
          id: 'Halaman index, menu, about, dan we are menyajikan daftar menu serta profil.',
          en: 'Index, menu, about, and we are pages present the menu list and profile.',
        },
      },
      {
        id: 'interaction',
        stage: { id: '02 · INTERAKSI & GAYA', en: '02 · INTERACTION & STYLING' },
        tech: 'jQuery · SCSS',
        detail: {
          id: 'Interaksi ringan pada halaman book dan gaya konsisten di seluruh halaman.',
          en: 'Light interactions on the book page and consistent styling across all pages.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: { id: 'Halaman Statis Terpisah', en: 'Separate Static Pages' },
        decision: {
          id: 'Pemisahan tiap halaman memudahkan pemeliharaan konten katalog tanpa backend.',
          en: 'Separating each page makes catalog content easy to maintain without a backend.',
        },
      },
    ],
    screenshots: [],
    githubUrl: 'https://github.com/Syakigrodan/SaintekFood',
  },
  {
    id: 'my-porto-v1',
    index: '07',
    title: 'MyPortoV1',
    subtitle: {
      id: 'Portofolio Interaktif · React 19 · TypeScript',
      en: 'Interactive Portfolio · React 19 · TypeScript',
    },
    year: '2026',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'fullstack',
    tags: ['fullstack'],
    featured: false,
    heroMetric: { id: 'React 19 / TS', en: 'React 19 / TS' },
    heroMetricLabel: {
      id: 'Portofolio Pribadi',
      en: 'Personal Portfolio',
    },
    summary: {
      id: 'Portofolio pribadi ini sendiri: situs editorial interaktif dengan dual tema, sakelar Indonesia/Inggris, lab rekayasa, galeri sertifikasi, dan modal CV.',
      en: 'This very portfolio: an interactive editorial site with dual themes, Indonesian/English switch, engineering lab, certificate gallery, and CV modal.',
    },
    problem: {
      id: 'Membutuhkan satu wadah untuk menampilkan seluruh proyek, pengalaman, sertifikat, dan CV secara rapi sekaligus terasa khas, bukan sekadar daftar statis.',
      en: 'Needed one place to present all projects, experience, certificates, and CV cleanly with a distinct identity rather than a static list.',
    },
    solution: {
      id: 'Dibangun dengan React 19, TypeScript strict, Tailwind CSS v4, GSAP/ScrollTrigger, dan Lenis; seluruh konten bilingual dipusatkan dalam satu modul data.',
      en: 'Built with React 19, strict TypeScript, Tailwind CSS v4, GSAP/ScrollTrigger, and Lenis; all bilingual content is centralized in one data module.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis'],
    metrics: [
      {
        label: { id: 'Tema', en: 'Themes' },
        value: { id: 'Ink / Paper', en: 'Ink / Paper' },
        note: {
          id: 'Diterapkan sebelum render pertama',
          en: 'Applied before first paint',
        },
      },
      {
        label: { id: 'Bahasa', en: 'Languages' },
        value: { id: 'ID / EN', en: 'ID / EN' },
        note: {
          id: 'Sakelar dengan preferensi tersimpan',
          en: 'Switcher with persisted preference',
        },
      },
      {
        label: { id: 'Fitur', en: 'Features' },
        value: { id: 'Lab + CV', en: 'Lab + CV' },
        note: {
          id: 'Terminal diagnostik, modal CV & Command Palette',
          en: 'Diagnostic shell, CV modal & Command Palette',
        },
      },
    ],
    pipeline: [
      {
        id: 'data',
        stage: { id: '01 · DATA', en: '01 · DATA' },
        tech: 'TypeScript',
        detail: {
          id: 'Seluruh proyek, pengalaman, sertifikat, dan terjemahan diolah dari satu sumber data.',
          en: 'All projects, experience, certificates, and translations come from a single data source.',
        },
      },
      {
        id: 'motion',
        stage: { id: '02 · MOTION', en: '02 · MOTION' },
        tech: 'GSAP + Lenis',
        detail: {
          id: 'Scroll halus tersinkron dengan ScrollTrigger dan animasi reveal yang menghormati reduced motion.',
          en: 'Smooth scroll synced with ScrollTrigger and reveal animations respecting reduced motion.',
        },
      },
    ],
    engineeringDecisions: [
      {
        title: { id: 'Tema & Bahasa', en: 'Theme & Language' },
        decision: {
          id: 'Preload script menyetel tema dan bahasa sebelum React mount agar tidak ada flash, dengan preferensi tersimpan di localStorage.',
          en: 'A preload script applies theme and language before React mounts to avoid flashing, with preferences persisted in localStorage.',
        },
      },
      {
        title: { id: 'Aksesibilitas', en: 'Accessibility' },
        decision: {
          id: 'Reduced motion, navigasi keyboard, Command Palette (Cmd/Ctrl + K), dan kontras kedua tema dijaga konsisten.',
          en: 'Reduced motion, keyboard navigation, Command Palette (Cmd/Ctrl + K), and contrast across both themes are maintained.',
        },
      },
    ],
    screenshots: [],
    githubUrl: 'https://github.com/Syakigrodan/MyPortoV1',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adhi',
    period: { id: 'Jan — Mar 2023', en: 'Jan — Mar 2023' },
    company: 'PT Adhimatrama',
    role: { id: 'Web Developer (magang)', en: 'Web Developer (Intern)' },
    location: {
      id: 'Tebet, Jakarta Selatan',
      en: 'Tebet, South Jakarta',
    },
    summary: {
      id: 'Magang sebagai web developer pada pengembangan aplikasi inventaris versi desktop dan web untuk pencatatan barang, transaksi masuk/keluar, dan laporan stok.',
      en: 'Interned as a web developer on desktop and web inventory applications covering item records, inbound/outbound transactions, and stock reporting.',
    },
    highlights: [
      {
        id: 'Membangun form tambah, ubah, dan hapus data barang dengan Java di NetBeans untuk sisi desktop.',
        en: 'Built create, update, and delete item forms with Java in NetBeans for the desktop side.',
      },
      {
        id: 'Mengembangkan master barang, kategori, pencatatan barang masuk, dan laporan stok dengan PHP dan MySQL.',
        en: 'Implemented item masters, categories, inbound goods logging, and stock reports with PHP and MySQL.',
      },
      {
        id: 'Menguji alur pencatatan inventaris serta memperbaiki bug pada tampilan form dan query laporan.',
        en: 'Tested inventory recording flows and fixed bugs in form views and report queries.',
      },
    ],
    stack: ['Java', 'PHP', 'MySQL'],
    photos: ['/adhi-1.webp', '/adhi-2.webp', '/adhi-3.webp'],
  },
  {
    id: 'morena',
    period: { id: 'Mar — Apr 2023', en: 'Mar — Apr 2023' },
    company: 'PT Morena Rent',
    role: { id: 'Web Developer (magang)', en: 'Web Developer (Intern)' },
    location: {
      id: 'Jl. Raya Alternatif Cibubur, Cibubur',
      en: 'Jl. Raya Alternatif Cibubur, Cibubur',
    },
    summary: {
      id: 'Membangun dashboard barang masuk dan keluar untuk operasional inventaris, mulai dari skema database hingga tampilan laporan stok.',
      en: 'Built an inbound and outbound inventory dashboard for operations, from database schema through stock report views.',
    },
    highlights: [
      {
        id: 'Merancang skema database inventaris untuk mendukung pencatatan transaksi dan stok.',
        en: 'Designed the inventory database schema to support transaction and stock logging.',
      },
      {
        id: 'Membuat halaman pencatatan barang masuk/keluar dan laporan stok dengan PHP Native, MySQL, dan Bootstrap.',
        en: 'Created inbound/outbound logging pages and stock reports with native PHP, MySQL, and Bootstrap.',
      },
      {
        id: 'Menguji alur dashboard, memvalidasi data laporan, serta memperbaiki bug antarmuka dan query.',
        en: 'Tested dashboard flows, validated report data, and fixed interface and query bugs.',
      },
    ],
    stack: ['PHP Native', 'MySQL', 'Bootstrap'],
    photos: ['/morena-1.webp', '/morena-2.webp', '/morena-3.webp'],
  },
  {
    id: 'bem',
    period: { id: 'Des 2026 — Sekarang', en: 'Dec 2026 — Present' },
    company: 'BEM FIKTI UG',
    role: {
      id: 'Staff Biro Teknologi Informasi · Departemen Media & Komunikasi',
      en: 'Staff, Information Technology Bureau · Media & Communication Department',
    },
    location: {
      id: 'Depok, Jawa Barat · Hybrid',
      en: 'Depok, West Java · Hybrid',
    },
    isOrganization: true,
    summary: {
      id: 'Staff Biro Teknologi Informasi di Departemen Media & Komunikasi BEM FIKTI Universitas Gunadarma (paruh waktu), mengelola platform web dan infrastruktur digital untuk program serta komunikasi publik.',
      en: 'Staff of the Information Technology Bureau in the Media & Communication Department of BEM FIKTI Universitas Gunadarma (part-time), managing web platforms and digital infrastructure for programs and public communications.',
    },
    highlights: [
      {
        id: 'Mengembangkan, memelihara, dan mengelola platform web serta infrastruktur digital untuk mendukung program dan komunikasi publik BEM FIKTI Universitas Gunadarma.',
        en: 'Developed, maintained, and managed web platforms and digital infrastructure to support BEM FIKTI Universitas Gunadarma’s programs and public communications.',
      },
      {
        id: 'Berkolaborasi dalam Departemen Media & Komunikasi untuk menghadirkan pengalaman digital, dukungan teknis, serta aset visual/web bagi kegiatan tingkat fakultas.',
        en: 'Collaborated within the Department of Media and Communication to deliver seamless digital experiences, technical support, and visual/web assets for faculty-wide events.',
      },
    ],
    stack: [],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    code: '01',
    title: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    note: {
      id: 'Bahasa pemrograman yang saya kuasai dan pakai di proyek.',
      en: 'Programming languages I work with across my projects.',
    },
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'PHP',
      'Python',
      'Java',
      'SQL',
      'Rust',
      'C++',
      'Go',
    ],
  },
  {
    id: 'frameworks',
    code: '02',
    title: { id: 'Framework & Library', en: 'Frameworks & Libraries' },
    note: {
      id: 'Kerangka kerja untuk tampilan, backend, dan animasi web.',
      en: 'Frameworks for frontends, backends, and web animation.',
    },
    items: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Bootstrap',
      'Laravel',
      'CodeIgniter',
      'Vite',
      'GSAP',
      'Framer Motion',
      'Express.js',
    ],
  },
  {
    id: 'database-tools',
    code: '03',
    title: { id: 'Database & Alat', en: 'Databases & Tools' },
    note: {
      id: 'Penyimpanan data, hosting, dan alur kerja pengembangan.',
      en: 'Data storage, hosting, and development workflow.',
    },
    items: [
      'MySQL',
      'PostgreSQL',
      'Supabase',
      'SQLite',
      'Git',
      'GitHub',
      'Vercel',
      'Firebase',
      'MongoDB',
      'Redis',
      'Docker',
    ],
  },
]

export const HONORS: HonorItem[] = [
  {
    code: 'H—01',
    category: {
      id: 'Sertifikasi Profesi · BNSP',
      en: 'Professional Certification · BNSP',
    },
    title: {
      id: 'Asisten Pemrogram Junior',
      en: 'Junior Assistant Programmer',
    },
    detail: {
      id: 'Bidang Pengembangan Perangkat Lunak dan Gim (Software Development), berlaku 3 tahun. Saya berasal dari SMK Prestasi Prima; LSP SMKN 24 Jakarta bertindak sebagai lembaga penguji atas nama BNSP. 6 Mei 2024.',
      en: 'Software Development qualification, valid for 3 years. I attended SMK Prestasi Prima; LSP SMKN 24 Jakarta served as the assessor on behalf of BNSP. 6 May 2024.',
    },
    image: '/sertifikat/bnsp-asisten-pemrogram-junior.webp',
    file: '/sertifikat/bnsp-asisten-pemrogram-junior.pdf',
  },
  {
    code: 'H—02',
    category: {
      id: 'Seminar · LSP Universitas Gunadarma',
      en: 'Seminar · LSP Universitas Gunadarma',
    },
    title: {
      id: 'Membangun SDM Kompeten Berdaya Saing Tinggi di Era Industri 4.0',
      en: 'Building Competent, Globally Competitive Human Resources in the Industry 4.0 Era',
    },
    detail: {
      id: 'Sertifikat kehadiran peserta, LSP Universitas Gunadarma, 23 September 2024.',
      en: 'Participant attendance certificate, LSP Universitas Gunadarma, 23 September 2024.',
    },
    image: '/sertifikat/seminar-lsp-ug.webp',
    file: '/sertifikat/seminar-lsp-ug.pdf',
  },
  {
    code: 'H—03',
    category: {
      id: 'Kompetisi Nasional · IT RUSH 2026',
      en: 'National Competition · IT RUSH 2026',
    },
    title: {
      id: 'Peserta Lomba Web Development',
      en: 'Web Development Competition Participant',
    },
    detail: {
      id: 'Tema "Artificial Intelligence sebagai Teknologi untuk Penguatan Masyarakat serta Keberlanjutan Pesisir dan Hutan Tropis", HIMATIF Fakultas Teknik Universitas Bengkulu.',
      en: 'Theme: "Artificial Intelligence as a Technology for Community Empowerment and the Sustainability of Coastal and Tropical Forests", HIMATIF Faculty of Engineering, Universitas Bengkulu.',
    },
    image: '/sertifikat/it-rush-2026-peserta.webp',
    file: '/sertifikat/it-rush-2026-peserta.pdf',
  },
  {
    code: 'H—04',
    category: {
      id: 'HackerRank · Sertifikasi Peran',
      en: 'HackerRank · Role Certification',
    },
    title: {
      id: 'Software Engineer',
      en: 'Software Engineer',
    },
    detail: {
      id: 'Lulus uji sertifikasi peran Software Engineer, 28 Desember 2026 · ID 3666A503A45C.',
      en: 'Passed the Software Engineer role certification, 28 December 2026 · ID 3666A503A45C.',
    },
    image: '/sertifikat/hackerrank-software-engineer.webp',
    file: '/sertifikat/hackerrank-software-engineer.pdf',
  },
  {
    code: 'H—05',
    category: {
      id: 'HackerRank · Sertifikasi Peran',
      en: 'HackerRank · Role Certification',
    },
    title: {
      id: 'Frontend Developer (React)',
      en: 'Frontend Developer (React)',
    },
    detail: {
      id: 'Lulus uji sertifikasi peran Frontend Developer (React), 28 Desember 2026 · ID 0698257309B4.',
      en: 'Passed the Frontend Developer (React) role certification, 28 December 2026 · ID 0698257309B4.',
    },
    image: '/sertifikat/hackerrank-frontend-developer-react.webp',
    file: '/sertifikat/hackerrank-frontend-developer-react.pdf',
  },
  {
    code: 'H—06',
    category: {
      id: 'HackerRank · Sertifikasi Keahlian',
      en: 'HackerRank · Skill Certification',
    },
    title: {
      id: 'Angular (Intermediate)',
      en: 'Angular (Intermediate)',
    },
    detail: {
      id: 'Lulus uji sertifikasi keahlian Angular Intermediate, 29 Desember 2026 · ID 9D0BB915EEBA.',
      en: 'Passed the Angular Intermediate skill certification, 29 December 2026 · ID 9D0BB915EEBA.',
    },
    image: '/sertifikat/hackerrank-angular-intermediate.webp',
    file: '/sertifikat/hackerrank-angular-intermediate.pdf',
  },
  {
    code: 'H—07',
    category: {
      id: 'HackerRank · Sertifikasi Keahlian',
      en: 'HackerRank · Skill Certification',
    },
    title: {
      id: 'SQL (Advanced)',
      en: 'SQL (Advanced)',
    },
    detail: {
      id: 'Lulus uji sertifikasi keahlian SQL Advanced, 29 Desember 2026 · ID 7F1076A893B6.',
      en: 'Passed the SQL Advanced skill certification, 29 December 2026 · ID 7F1076A893B6.',
    },
    image: '/sertifikat/hackerrank-sql-advanced.webp',
    file: '/sertifikat/hackerrank-sql-advanced.pdf',
  },
  {
    code: 'H-08',
    category: {
      id: 'Workshop A· BEM FIKTI UG',
      en: 'Workshop A· BEM FIKTI UG',
    },
    title: {
      id: 'Workshop Data Analyst — Technofair 2025',
      en: 'Data Analyst Workshop — Technofair 2025',
    },
    detail: {
      id: 'Sertifikat partisipasi Workshop Data Analyst, BEM FIKTI Universitas Gunadarma.',
      en: 'Data Analyst Workshop participation certificate, BEM FIKTI Universitas Gunadarma.',
    },
    image: '/sertifikat/workshop-data-analyst-syakirana.webp',
    file: '/sertifikat/workshop-data-analyst-syakirana.pdf',
  },
]
