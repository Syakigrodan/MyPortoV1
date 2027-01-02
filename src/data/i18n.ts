export type Lang = 'id' | 'en'

export type Localized<T> = { id: T; en: T }

export function loc<T>(value: Localized<T> | T, lang: Lang): T {
  return typeof value === 'object' && value !== null && 'id' in value && 'en' in value
    ? value[lang]
    : (value as T)
}

export interface FlowStage {
  title: string
  tech: string
  detail: string
}

export type GateKey = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'

export interface UISchema {
  navHome: string
  navAbout: string
  navLab: string
  navPortfolio: string
  navProcess: string
  navContact: string
  navAria: string
  openPaletteAria: string
  muteAudioAria: string
  enableAudioAria: string
  audioOnTitle: string
  enableAudioTitle: string
  switchPaperAria: string
  switchInkAria: string
  paperTitle: string
  inkTitle: string
  langAria: string
  langIndonesian: string
  langEnglish: string
  backToTop: string

  preloaderAria: string
  preloaderSkip: string
  preloaderLoading: string

  heroMeta: string
  heroLine1: string
  heroItalic: string
  heroLine2: string
  viewProjects: string
  viewCv: string
  portraitAlt: string
  gpaShort: string
  statInternships: string
  statProjects: string
  statCertificates: string

  aboutLabel: string
  aboutHeadingStart: string
  aboutHeadingName: string
  aboutP1: string
  aboutP2: string
  aboutP3: string
  aboutP4: string
  aboutP5: string
  factCollege: string
  factCollegeValue: string
  factFocus: string
  factFocusValue: string
  factInternships: string
  factInternshipsValue: string
  factOrganization: string
  factOrganizationValue: string
  factProjects: string
  factProjectsValue: string
  factLanguages: string
  factLanguagesValue: string
  aboutQuoteTag: string
  aboutQuote: string

  featuredTag: string
  featuredHeadingStart: string
  featuredHeadingItalic: string
  prevProject: string
  nextProject: string
  noScreenshot: string
  scope: string
  inspect: string
  inspectProject: string
  screenshotAlt: string

  archiveTag: string
  archiveHeadingStart: string
  archiveHeadingItalic: string
  filterAll: string
  filterFullstack: string
  filterPythonAi: string
  filterSystems: string
  cursorInspect: string

  labTag: string
  labHeadingStart: string
  labHeadingItalic: string
  modeTerminal: string
  modeGates: string
  modeFlow: string
  termBanner: string
  termIntro: string
  termCleared: string
  termHelp: string
  termLocation: string
  termEducation: string
  termStatus: string
  termInstitution: string
  termFaculty: string
  termDegree: string
  termPeriod: string
  termNoEmail: string
  termUnknown: (cmd: string) => string
  termPlaceholder: string
  termInputAria: string
  step1Gate: string
  step2Input: string
  toggleInputAria: string
  unused: string
  truthTable: string
  sourceMatsi: string
  flowTitle: string
  stageSpec: string
  stackLabel: string
  openTanyaRepo: string
  gateDescriptions: Record<GateKey, string>
  flowStages: FlowStage[]

  stackTag: string
  stackHeadingStart: string
  stackHeadingItalic: string
  stackSubtitle: string
  techCount: string
  expTag: string
  expHeadingStart: string
  expHeadingItalic: string
  visitCompany: string
  internshipPhotoCaption: string
  educationLabel: string
  secondaryEducation: string
  honorsHeading: string
  honorsHint: string
  noDocument: string
  viewPdf: string

  contactTag: string
  contactHeadingStart: string
  contactHeadingItalic: string
  copyEmail: string
  copiedEmail: string
  exploreGithub: string
  viewCvFooter: string

  drawerPrev: string
  drawerNext: string
  drawerClose: string
  tabOverview: string
  tabPipeline: string
  repositoryScreenshots: string
  noScreenshots: string
  failureMode: string
  engineeredSolution: string
  productionStack: string
  selectStageHint: string
  engineeringDecisions: string
  useKeysHint: string
  sourceRepo: string

  palettePlaceholder: string
  paletteAria: string
  paletteClose: string
  quickActions: string
  switchTheme: string
  openCvAction: string
  cvPdfTag: string
  dossierAction: string
  cmdNavHome: string
  cmdNavAbout: string
  cmdNavLab: string
  cmdNavPortfolio: string
  cmdNavProcess: string
  cmdNavContact: string
  inspectProjects: string
  langAction: string
  langActionTag: string
  dossierTag: string
  themeTag: string

  processTag: string
  processHeadingStart: string
  processHeadingItalic: string
  processStepLabel: string
  processDesignTitle: string
  processDesignBody: string
  processDesignTools: string
  processBuildTitle: string
  processBuildBody: string
  processBuildTools: string
  processShipTitle: string
  processShipBody: string
  processShipTools: string
  contactEyebrow: string
  contactIntro: string
  contactAvailability: string
  contactEmailLabel: string
  contactLocationLabel: string
  contactLocationValue: string
  contactSocialLabel: string
  contactNameLabel: string
  contactNamePlaceholder: string
  contactEmailFieldLabel: string
  contactEmailPlaceholder: string
  contactMessageLabel: string
  contactMessagePlaceholder: string
  contactReplyNote: string
  contactSend: string
  contactSending: string
  contactMailFallback: string
  contactMailSubject: string

  dossierCv: string
  resumePdfTab: string
  downloadCv: string
  newTab: string
  cvProfile: string
  cvExperience: string
  cvFlagship: string
  cvEducation: string
  cvSecondaryEducation: string
  cvHonors: string
  dossierHighlights: string
  dossierClose: string
  dossierHistory: string
  dossierProjects: string
  dossierEducation: string
  dossierHonors: string
  dossierStack: string
  dossierGlanceTag: string
  dossierGlanceHeading: string
  cgpaLabel: string

  zoomEnlarge: string
  zoomClose: string
}

export type UIStringKey = {
  [K in keyof UISchema]: UISchema[K] extends string ? K : never
}[keyof UISchema]

export const UI: Record<Lang, UISchema> = {
  id: {
    navHome: 'HOME',
    navAbout: 'TENTANG',
    navPortfolio: 'PORTOFOLIO',
    navLab: 'LAB',
    navProcess: 'CARA KERJA',
    navContact: 'KONTAK',
    navAria: 'Navigasi utama',
    openPaletteAria: 'Buka palet perintah',
    muteAudioAria: 'Matikan audio taktil',
    enableAudioAria: 'Aktifkan audio taktil',
    audioOnTitle: 'Audio taktil AKTIF',
    enableAudioTitle: 'Aktifkan efek klik taktil',
    switchPaperAria: 'Ganti ke tema kertas terang',
    switchInkAria: 'Ganti ke tema tinta gelap',
    paperTitle: 'Kertas Arsip',
    inkTitle: 'Tinta Obsidian',
    langAria: 'Pilih bahasa',
    langIndonesian: 'Bahasa Indonesia',
    langEnglish: 'English',
    backToTop: 'Kembali ke atas',

    preloaderAria: 'Memuat portofolio',
    preloaderSkip: 'KLIK ATAU ESC UNTUK LEWATI',
    preloaderLoading: 'Menyiapkan portofolio',

    heroMeta: 'SISTEM INFORMASI · UNIVERSITAS GUNADARMA · 2024',
    heroLine1: 'SOFTWARE',
    heroItalic: 'Web & Mobile',
    heroLine2: 'ENGINEER',
    viewProjects: 'Lihat Proyek',
    viewCv: 'Lihat CV',
    portraitAlt: 'Foto profil Syakirana Aurieli Pasa',
    gpaShort: 'IPK',
    statInternships: 'Magang',
    statProjects: 'Proyek',
    statCertificates: 'Sertifikat',

    aboutLabel: 'Tentang Saya',
    aboutHeadingStart: 'Halo, saya',
    aboutHeadingName: 'Syaki.',
    aboutP1:
      'Saya mahasiswa Sistem Informasi di Universitas Gunadarma yang senang membangun aplikasi web dan mobile dari awal hingga siap dipakai ? mulai dari merancang skema database dan endpoint backend, membangun antarmuka, hingga menguji dan memperbaiki bug.',
    aboutP2:
      'Pengalaman magang saya di PT Adhimatrama dan PT Morena Rent berfokus pada aplikasi inventaris: form CRUD dengan Java dan PHP, master barang, dashboard barang masuk/keluar, serta laporan stok berbasis MySQL. Dari sana saya terbiasa menata struktur data dan logika bisnis secara rapi.',
    aboutP3:
      'Di proyek kampus maupun mandiri saya menangani berbagai peran: backend pada Sarga (peminjaman barang antarwarga), backend dan jalur data pada SiagaKU (siaga banjir Jakarta dengan AI RAG untuk 44 kecamatan), hingga membangun TanyaMateri (platform belajar dengan tutor AI), Kopi Senja (sistem POS multi-peran Laravel), dan MatsiGerbangLogika (simulator 7 gerbang logika).',
    aboutP4:
      'Sertifikat kompetensi BNSP sebagai Asisten Pemrogram Junior saya peroleh saat bersekolah di SMK Prestasi Prima, dengan LSP SMKN 24 Jakarta sebagai lembaga penguji atas nama BNSP. Selain itu saya mengikuti lomba Web Development IT RUSH 2026 dan menyelesaikan beberapa sertifikasi HackerRank.',
    aboutP5:
      'Saat ini saya juga aktif sebagai Staff Biro Teknologi Informasi di Departemen Media & Komunikasi BEM FIKTI Universitas Gunadarma, mengelola platform web dan infrastruktur digital untuk program serta komunikasi publik fakultas. Saya terbuka untuk kesempatan magang maupun kolaborasi; riwayat pengalaman dan profil lainnya juga dapat dilihat di',
    factCollege: 'Kuliah',
    factCollegeValue: 'S1 Sistem Informasi, Universitas Gunadarma (2024 — sekarang) · IPK 3.80',
    factFocus: 'Fokus',
    factFocusValue: 'Web & mobile: antarmuka, backend, dan basis data',
    factInternships: 'Magang',
    factInternshipsValue: 'PT Adhimatrama & PT Morena Rent — aplikasi inventaris, 2023',
    factOrganization: 'Organisasi',
    factOrganizationValue:
      'Staff Biro TI · Departemen Media & Komunikasi, BEM FIKTI UG (Des 2026 — sekarang)',
    factProjects: 'Proyek',
    factProjectsValue:
      '6 proyek di GitHub · 5 unggulan: TanyaMateri, SiagaKU, Sarga, Kopi Senja, MatsiGerbangLogika',
    factLanguages: 'Bahasa',
    factLanguagesValue: 'Indonesia (aktif), Inggris (dasar untuk kerja)',
    aboutQuoteTag: 'CATATAN PRIBADI',
    aboutQuote:
      'Logika memberi arah pada teknologi, teknologi memberi solusi pada manusia, dan solusi yang benar-benar dipakai orang pada akhirnya menghasilkan uang.',

    featuredTag: 'PORTOFOLIO // PROYEK PILIHAN',
    featuredHeadingStart: 'Proyek',
    featuredHeadingItalic: 'pilihan',
    prevProject: 'Proyek sebelumnya',
    nextProject: 'Proyek berikutnya',
    noScreenshot: 'TIDAK ADA SCREENSHOT DI REPO',
    scope: 'Lingkup',
    inspect: 'Periksa',
    inspectProject: 'PERIKSA PROYEK',
    screenshotAlt: 'Tangkapan layar',

    archiveTag: 'PORTOFOLIO // ARSIP PROYEK',
    archiveHeadingStart: 'Semua Proyek',
    archiveHeadingItalic: 'terkirim',
    filterAll: 'SEMUA SISTEM',
    filterFullstack: 'FULL-STACK & WEB',
    filterPythonAi: 'PYTHON & AI',
    filterSystems: 'SISTEM & INFRA',
    cursorInspect: 'PERIKSA',

    labTag: '02 // Lab Interaktif',
    labHeadingStart: 'Uji',
    labHeadingItalic: 'mekanismenya',
    modeTerminal: 'CLI SISTEM',
    modeGates: 'GERBANG LOGIKA',
    modeFlow: 'ALUR TANYAMATERI',
    termBanner: 'PORTOFOLIO SYAKI // SHELL DIAGNOSTIK',
    termIntro: 'Ketik "help" atau klik perintah cepat di bawah.',
    termCleared: 'Terminal dibersihkan. Ketik "help" untuk daftar perintah.',
    termHelp: `Perintah yang tersedia:
  whoami            Tampilkan profil, lokasi & pendidikan
  projects          Daftar semua proyek GitHub
  education         Tampilkan rekam akademik Universitas Gunadarma
  skills            Daftar keahlian teknis
  experience        Daftar riwayat magang & organisasi
  honors            Daftar sertifikasi & penghargaan
  contact           Tampilkan tautan kontak
  clear             Bersihkan keluaran terminal`,
    termLocation: 'Lokasi',
    termEducation: 'Pendidikan',
    termStatus: 'Status',
    termInstitution: 'Institusi',
    termFaculty: 'Fakultas',
    termDegree: 'Program Studi',
    termPeriod: 'Periode',
    termNoEmail: 'Kontak belum tersedia',
    termUnknown: (cmd: string) => `Perintah tidak dikenal "${cmd}". Ketik "help" untuk daftar perintah.`,
    termPlaceholder: 'Ketik perintah (help, projects, education)...',
    termInputAria: 'Masukan perintah terminal',
    step1Gate: '1. PILIH GERBANG LOGIKA',
    step2Input: '2. ATUR INPUT',
    toggleInputAria: 'Ubah input',
    unused: 'TIDAK DIPAKAI',
    truthTable: 'TABEL KEBENARAN',
    sourceMatsi: 'Sumber: MatsiGerbangLogika ↗',
    flowTitle: 'ALUR KERJA TANYAMATERI (KLIK TAHAP)',
    stageSpec: 'SPESIFIKASI TAHAP',
    stackLabel: 'TEKNOLOGI:',
    openTanyaRepo: 'Buka repositori TanyaMateri ↗',
    gateDescriptions: {
      AND: 'Output ON hanya ketika A dan B sama-sama ON.',
      OR: 'Output ON ketika salah satu atau kedua input ON.',
      NOT: 'Membalik nilai A; input B tidak dipakai pada gerbang ini.',
      NAND: 'Kebalikan AND — OFF hanya ketika A dan B sama-sama ON.',
      NOR: 'Kebalikan OR — ON hanya ketika A dan B sama-sama OFF.',
      XOR: 'ON ketika tepat satu input berbeda dari input lainnya.',
      XNOR: 'ON ketika A dan B bernilai sama.',
    },
    flowStages: [
      {
        title: '01 · UNGGAH MATERI',
        tech: 'Supabase Auth + Storage',
        detail:
          'Pengguna masuk ke akunnya dan mengunggah berkas kuliah (PDF, DOCX, atau gambar). Berkas disimpan di Supabase Storage dengan kepemilikan yang terikat pada akun tersebut.',
      },
      {
        title: '02 · EKSTRAKSI & OCR',
        tech: 'pdf-parse · mammoth · tesseract.js',
        detail:
          'Isi dokumen diambil memakai pdf-parse untuk PDF, mammoth untuk DOCX, dan tesseract.js untuk mengenali teks dari gambar yang diunggah.',
      },
      {
        title: '03 · SUPABASE AUTH / POSTGRES / STORAGE',
        tech: 'Supabase',
        detail:
          'Autentikasi pengguna, penyimpanan berkas, dan data materi dikelola terpusat di Supabase sehingga setiap pengguna memiliki ruang belajarnya sendiri.',
      },
      {
        title: '04 · GEMINI + GROQ FALLBACK',
        tech: 'Gemini API · Groq',
        detail:
          'Teks hasil ekstraksi menjadi konteks bagi model bahasa. Gemini menjadi penyedia utama dengan Groq sebagai cadangan bila layanan utama tidak tersedia.',
      },
      {
        title: '05 · RINGKASAN · KUIS · FLASHCARD · TUTOR AI',
        tech: 'Next.js 14 · React 18 · TypeScript Strict',
        detail:
          'Hasil pemrosesan disajikan dalam empat fitur belajar: ringkasan materi, kuis adaptif, flashcard 3D, dan tutor AI yang menjawab berdasarkan dokumen yang diunggah.',
      },
    ],

    stackTag: 'PORTOFOLIO // KEAHLIAN',
    stackHeadingStart: 'Keahlian',
    stackHeadingItalic: 'teknis',
    stackSubtitle: 'Dipakai di kuliah, proyek, magang & organisasi',
    techCount: 'Teknologi',
    expTag: 'PORTOFOLIO // PENGALAMAN & PENDIDIKAN',
    expHeadingStart: 'Pengalaman &',
    expHeadingItalic: 'pendidikan',
    visitCompany: 'Kunjungi',
    internshipPhotoCaption: 'Magang di',
    educationLabel: 'PENDIDIKAN',
    secondaryEducation:
      'Pendidikan menengah: SMK Prestasi Prima · Sertifikasi kompetensi BNSP diuji oleh LSP SMKN 24 Jakarta atas nama BNSP.',
    honorsHeading: 'Sertifikasi & Penghargaan',
    honorsHint: 'Klik gambar untuk memperbesar · Buka PDF untuk dokumen asli',
    noDocument: 'Tanpa dokumen terlampir',
    viewPdf: 'Lihat PDF',

    contactTag: '05 // Kontak',
    contactHeadingStart: 'Mari',
    contactHeadingItalic: 'berkolaborasi.',
    copyEmail: 'Salin email',
    copiedEmail: 'Email tersalin ke papan klip',
    exploreGithub: 'Buka GitHub',
    viewCvFooter: 'Lihat CV',

    drawerPrev: 'Sebelumnya',
    drawerNext: 'Berikutnya',
    drawerClose: 'Tutup detail proyek',
    tabOverview: '01 · RINGKASAN & TAMPILAN',
    tabPipeline: '02 · ALUR & KEPUTUSAN',
    repositoryScreenshots: 'TANGKAPAN LAYAR REPOSITORI',
    noScreenshots: 'Tidak ada screenshot di repositori',
    failureMode: 'MASALAH / KONTEKS',
    engineeredSolution: 'SOLUSI YANG DIBANGUN',
    productionStack: 'TEKNOLOGI YANG DIPAKAI',
    selectStageHint: 'Pilih tahap di bawah untuk melihat detail alur kerja proyek:',
    engineeringDecisions: 'KEPUTUSAN TEKNIS',
    useKeysHint: 'GUNAKAN TOMBOL ← / → UNTUK BERPINDAH PROYEK',
    sourceRepo: 'Repositori Sumber',

    palettePlaceholder: 'Cari proyek, teknologi, atau aksi...',
    paletteAria: 'Pencarian palet perintah',
    paletteClose: 'Tutup palet perintah',
    quickActions: 'AKSI CEPAT',
    switchTheme: 'Ganti Tema',
    openCvAction: 'Buka CV & Resume',
    cvPdfTag: 'CV',
    dossierAction: 'Buka Ringkasan Profil',
    cmdNavHome: '00 Home',
    cmdNavAbout: '01 Tentang',
    cmdNavLab: '02 Lab',
    cmdNavPortfolio: '03 Portofolio',
    cmdNavProcess: '04 Cara Kerja',
    cmdNavContact: '05 Kontak',
    inspectProjects: 'PERIKSA PROYEK',
    langAction: 'Ganti Bahasa',
    langActionTag: 'BAHASA',
    dossierTag: 'RINGKASAN',
    themeTag: 'TEMA',

    processTag: '04 // Cara Kerja',
    processHeadingStart: 'Rancang. Bangun.',
    processHeadingItalic: 'Rilis.',
    processStepLabel: 'Langkah',
    processDesignTitle: 'Desain',
    processDesignBody:
      'Saya mulai dengan memahami tujuan dan penggunanya, lalu menuangkannya ke wireframe dan tampilan yang rapi di Figma sebelum menulis kode.',
    processDesignTools: 'Figma',
    processBuildTitle: 'Bangun',
    processBuildBody:
      'Saya mengubah desain menjadi website yang cepat dan responsif, dari tampilan yang dipakai pengguna sampai back end di baliknya.',
    processBuildTools: 'React · Next.js · Tailwind · Laravel',
    processShipTitle: 'Rilis',
    processShipBody:
      'Saya menghubungkan database, menguji setiap alur, lalu menayangkan website, dan terus memperbaikinya setelah rilis.',
    processShipTools: 'MySQL · Supabase · Git · GitHub',

    contactEyebrow: '05 // Hubungi Saya',
    contactIntro:
      'Baik untuk lowongan kerja, proyek freelance, maupun kolaborasi, mari berdiskusi.',
    contactAvailability: 'Terbuka untuk freelance, kolaborasi & lowongan kerja',
    contactEmailLabel: 'Email',
    contactLocationLabel: 'Lokasi',
    contactLocationValue: 'Depok, Indonesia · Bisa remote',
    contactSocialLabel: 'Terhubung dengan saya',
    contactNameLabel: 'Nama',
    contactNamePlaceholder: 'Nama kamu',
    contactEmailFieldLabel: 'Email',
    contactEmailPlaceholder: 'kamu@email.com',
    contactMessageLabel: 'Pesan',
    contactMessagePlaceholder: 'Tulis pesan di sini...',
    contactReplyNote: 'Biasanya saya membalas dalam 24 jam.',
    contactSend: 'Kirim pesan',
    contactSending: 'Membuka email...',
    contactMailFallback: 'Kalau aplikasi email tidak terbuka otomatis, kirim langsung ke',
    contactMailSubject: 'Halo Syakirana — dari portofolio',

    dossierCv: 'Lihat CV',
    resumePdfTab: 'Resume PDF',
    downloadCv: 'Unduh CV',
    newTab: 'Buka Tab Baru',
    cvProfile: 'PROFIL',
    cvExperience: 'PENGALAMAN',
    cvFlagship: 'PROYEK UNGGULAN',
    cvEducation: 'PENDIDIKAN',
    cvSecondaryEducation: 'Sertifikasi kompetensi BNSP diuji oleh LSP SMKN 24 Jakarta atas nama BNSP.',
    cvHonors: 'SERTIFIKASI & PENGHARGAAN',
    dossierHighlights: 'Sorotan Proyek',
    dossierClose: 'Tutup panel CV',
    dossierHistory: 'RIWAYAT MAGANG & ORGANISASI',
    dossierProjects: 'PROYEK',
    dossierEducation: 'PENDIDIKAN',
    dossierHonors: 'SERTIFIKASI & PENGHARGAAN',
    dossierStack: 'KEAHLIAN TEKNIS',
    dossierGlanceTag: 'RINGKASAN LINGKUP PROYEK',
    dossierGlanceHeading: 'Tujuh Proyek dari Repositori GitHub',
    cgpaLabel: 'IPK',

    zoomEnlarge: 'Perbesar',
    zoomClose: 'Tutup',
  },
  en: {
    navHome: 'HOME',
    navAbout: 'ABOUT',
    navPortfolio: 'PORTFOLIO',
    navLab: 'LAB',
    navProcess: 'PROCESS',
    navContact: 'CONTACT',
    navAria: 'Primary sections',
    openPaletteAria: 'Open command palette',
    muteAudioAria: 'Mute tactile audio',
    enableAudioAria: 'Enable tactile audio',
    audioOnTitle: 'Tactile audio ON',
    enableAudioTitle: 'Enable subtle tactile clicks',
    switchPaperAria: 'Switch to Paper light theme',
    switchInkAria: 'Switch to Carbon ink dark theme',
    paperTitle: 'Archival Paper',
    inkTitle: 'Obsidian Ink',
    langAria: 'Select language',
    langIndonesian: 'Bahasa Indonesia',
    langEnglish: 'English',
    backToTop: 'Back to top',

    preloaderAria: 'Loading portfolio',
    preloaderSkip: 'CLICK OR ESC TO SKIP',
    preloaderLoading: 'Preparing portfolio',

    heroMeta: 'INFORMATION SYSTEMS · UNIVERSITAS GUNADARMA · 2024',
    heroLine1: 'SOFTWARE',
    heroItalic: 'Web & Mobile',
    heroLine2: 'ENGINEER',
    viewProjects: 'View Projects',
    viewCv: 'View CV',
    portraitAlt: 'Profile photo of Syakirana Aurieli Pasa',
    gpaShort: 'GPA',
    statInternships: 'Internships',
    statProjects: 'Projects',
    statCertificates: 'Certificates',

    aboutLabel: 'About Me',
    aboutHeadingStart: 'Hello, I am',
    aboutHeadingName: 'Syaki.',
    aboutP1:
      'I am an Information Systems student at Universitas Gunadarma who enjoys building web and mobile applications end to end ? from designing database schemas and backend endpoints to crafting interfaces and hunting down bugs.',
    aboutP2:
      'My internships at PT Adhimatrama and PT Morena Rent focused on inventory applications: Java and PHP CRUD forms, item masters, inbound/outbound dashboards, and MySQL stock reports. That work taught me to keep data and business logic clean and orderly.',
    aboutP3:
      'Across coursework and personal projects I have taken on different roles: backend for Sarga (neighborhood item lending), backend & data pipelines for SiagaKU (Jakarta flood readiness with RAG AI across 44 districts), plus building TanyaMateri (AI-tutor learning platform), Kopi Senja (multi-role Laravel POS), and MatsiGerbangLogika (7-gate logic simulator).',
    aboutP4:
      'I earned my BNSP Junior Assistant Programmer competency certificate while attending SMK Prestasi Prima, with LSP SMKN 24 Jakarta acting as the assessor on behalf of BNSP. I also participated in the IT RUSH 2026 Web Development competition and completed several HackerRank certifications.',
    aboutP5:
      'I currently serve as Staff of the Information Technology Bureau in the Media & Communication Department of BEM FIKTI Universitas Gunadarma, managing web platforms and digital infrastructure for faculty programs and public communications. I am open to internships and collaborations; more experience and profile details are available on',
    factCollege: 'University',
    factCollegeValue: 'B.Sc. Information Systems, Universitas Gunadarma (2024 — present) · GPA 3.80',
    factFocus: 'Focus',
    factFocusValue: 'Web & mobile: interfaces, backend, and databases',
    factInternships: 'Internships',
    factInternshipsValue: 'PT Adhimatrama & PT Morena Rent — inventory apps, 2023',
    factOrganization: 'Organization',
    factOrganizationValue:
      'IT Bureau Staff · Media & Communication Dept., BEM FIKTI UG (Dec 2026 — present)',
    factProjects: 'Projects',
    factProjectsValue:
      '6 projects on GitHub · 5 featured: TanyaMateri, SiagaKU, Sarga, Kopi Senja, MatsiGerbangLogika',
    factLanguages: 'Languages',
    factLanguagesValue: 'Indonesian (native), English (working basics)',
    aboutQuoteTag: 'PERSONAL NOTE',
    aboutQuote:
      'Logic gives technology direction, technology gives people solutions, and solutions people actually use eventually turn into income.',

    featuredTag: 'PORTFOLIO // SELECTED PROJECTS',
    featuredHeadingStart: 'Selected',
    featuredHeadingItalic: 'work',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    noScreenshot: 'NO SCREENSHOT IN REPO',
    scope: 'Scope',
    inspect: 'Inspect',
    inspectProject: 'INSPECT PROJECT',
    screenshotAlt: 'Screenshot',

    archiveTag: 'PORTFOLIO // PROJECT ARCHIVE',
    archiveHeadingStart: 'All Shipped',
    archiveHeadingItalic: 'builds',
    filterAll: 'ALL SYSTEMS',
    filterFullstack: 'FULL-STACK & WEB',
    filterPythonAi: 'PYTHON & AI',
    filterSystems: 'SYSTEMS & INFRA',
    cursorInspect: 'INSPECT',

    labTag: '02 // Interactive Lab',
    labHeadingStart: 'Test the',
    labHeadingItalic: 'mechanics',
    modeTerminal: 'SYSTEM CLI',
    modeGates: 'LOGIC GATES',
    modeFlow: 'TANYAMATERI FLOW',
    termBanner: 'SYAKI PORTFOLIO // DIAGNOSTIC SHELL',
    termIntro: 'Type "help" or click a quick command below.',
    termCleared: 'Terminal cleared. Type "help" to list commands.',
    termHelp: `Available commands:
  whoami            Show profile, location & education
  projects          List all GitHub projects
  education         Show Universitas Gunadarma academic record
  skills            List technical skills
  experience        List internships & organization history
  honors            List certifications & honors
  contact           Show available links
  clear             Clear terminal output`,
    termLocation: 'Location',
    termEducation: 'Education',
    termStatus: 'Status',
    termInstitution: 'Institution',
    termFaculty: 'Faculty',
    termDegree: 'Degree',
    termPeriod: 'Period',
    termNoEmail: 'No contact details available',
    termUnknown: (cmd: string) => `Unknown command "${cmd}". Type "help" for valid commands.`,
    termPlaceholder: 'Type a command (help, projects, education)...',
    termInputAria: 'Terminal command input',
    step1Gate: '1. CHOOSE A LOGIC GATE',
    step2Input: '2. SET INPUTS',
    toggleInputAria: 'Toggle input',
    unused: 'NOT USED',
    truthTable: 'TRUTH TABLE',
    sourceMatsi: 'Source: MatsiGerbangLogika ↗',
    flowTitle: 'TANYAMATERI PIPELINE (CLICK A STAGE)',
    stageSpec: 'STAGE SPEC',
    stackLabel: 'STACK:',
    openTanyaRepo: 'Open TanyaMateri repository ↗',
    gateDescriptions: {
      AND: 'Output ON only when both A and B are ON.',
      OR: 'Output ON when either or both inputs are ON.',
      NOT: 'Inverts A; input B is unused for this gate.',
      NAND: 'Inverse of AND — OFF only when both A and B are ON.',
      NOR: 'Inverse of OR — ON only when both A and B are OFF.',
      XOR: 'ON when exactly one input differs from the other.',
      XNOR: 'ON when A and B have the same value.',
    },
    flowStages: [
      {
        title: '01 · UPLOAD MATERIALS',
        tech: 'Supabase Auth + Storage',
        detail:
          'Users sign in and upload lecture files (PDF, DOCX, or images). Files are stored in Supabase Storage with ownership bound to the user account.',
      },
      {
        title: '02 · EXTRACTION & OCR',
        tech: 'pdf-parse · mammoth · tesseract.js',
        detail:
          'Document text is extracted with pdf-parse for PDFs, mammoth for DOCX, and tesseract.js for OCR on uploaded images.',
      },
      {
        title: '03 · SUPABASE AUTH / POSTGRES / STORAGE',
        tech: 'Supabase',
        detail:
          'Authentication, file storage, and material data are centrally managed in Supabase so every user has their own study workspace.',
      },
      {
        title: '04 · GEMINI + GROQ FALLBACK',
        tech: 'Gemini API · Groq',
        detail:
          'Extracted text becomes context for the language model. Gemini is the primary provider, with Groq as fallback when the primary service is unavailable.',
      },
      {
        title: '05 · SUMMARY · QUIZ · FLASHCARD · AI TUTOR',
        tech: 'Next.js 14 · React 18 · TypeScript Strict',
        detail:
          'Results are presented in four study features: material summaries, adaptive quizzes, 3D flashcards, and an AI tutor answering from the uploaded document.',
      },
    ],

    stackTag: 'PORTFOLIO // SKILLS',
    stackHeadingStart: 'Technical',
    stackHeadingItalic: 'skills',
    stackSubtitle: 'Used in coursework, projects, internships & organization',
    techCount: 'Technologies',
    expTag: 'PORTFOLIO // EXPERIENCE & EDUCATION',
    expHeadingStart: 'Experience &',
    expHeadingItalic: 'education',
    visitCompany: 'Visit',
    internshipPhotoCaption: 'Internship at',
    educationLabel: 'EDUCATION',
    secondaryEducation:
      'Secondary school: SMK Prestasi Prima · BNSP competency certification assessed by LSP SMKN 24 Jakarta on behalf of BNSP.',
    honorsHeading: 'Certifications & Honors',
    honorsHint: 'Click an image to enlarge · Open PDF for the original document',
    noDocument: 'No document attached',
    viewPdf: 'View PDF',

    contactTag: '05 // Contact',
    contactHeadingStart: 'Let us',
    contactHeadingItalic: 'collaborate.',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied to clipboard',
    exploreGithub: 'Open GitHub',
    viewCvFooter: 'View CV',

    drawerPrev: 'Previous',
    drawerNext: 'Next',
    drawerClose: 'Close project inspector',
    tabOverview: '01 · OVERVIEW & SCREENSHOTS',
    tabPipeline: '02 · STAGES & DECISIONS',
    repositoryScreenshots: 'REPOSITORY SCREENSHOTS',
    noScreenshots: 'No screenshots in the repository',
    failureMode: 'FAILURE MODE / PROBLEM',
    engineeredSolution: 'ENGINEERED SOLUTION',
    productionStack: 'PRODUCTION STACK',
    selectStageHint: 'Select a stage below to inspect the project workflow:',
    engineeringDecisions: 'ENGINEERING DECISIONS',
    useKeysHint: 'USE ← / → KEYS TO CYCLE PROJECTS',
    sourceRepo: 'Source Repo',

    palettePlaceholder: 'Jump to project, stack, or action...',
    paletteAria: 'Command palette search',
    paletteClose: 'Close command palette',
    quickActions: 'QUICK ACTIONS',
    switchTheme: 'Switch Theme',
    openCvAction: 'Open CV & Resume',
    cvPdfTag: 'CV',
    dossierAction: 'Open Profile Summary',
    cmdNavHome: '00 Home',
    cmdNavAbout: '01 About',
    cmdNavLab: '02 Lab',
    cmdNavPortfolio: '03 Portfolio',
    cmdNavProcess: '04 Process',
    cmdNavContact: '05 Contact',
    inspectProjects: 'INSPECT PROJECTS',
    langAction: 'Switch Language',
    langActionTag: 'LANGUAGE',
    dossierTag: 'SUMMARY',
    themeTag: 'THEME',

    processTag: '04 // How I Work',
    processHeadingStart: 'Design. Build.',
    processHeadingItalic: 'Ship.',
    processStepLabel: 'Step',
    processDesignTitle: 'Design',
    processDesignBody:
      'I start by understanding the goal and the people using it, then translate that into wireframes and a clean interface in Figma before writing code.',
    processDesignTools: 'Figma',
    processBuildTitle: 'Build',
    processBuildBody:
      'I turn the design into a fast, responsive website, from the interface people use to the back end behind it.',
    processBuildTools: 'React · Next.js · Tailwind · Laravel',
    processShipTitle: 'Ship',
    processShipBody:
      'I connect the database, test every flow, then launch the site and keep refining it after release.',
    processShipTools: 'MySQL · Supabase · Git · GitHub',

    contactEyebrow: '05 // Get in Touch',
    contactIntro:
      'Whether it is a job opening, a freelance project, or a collaboration, let us talk.',
    contactAvailability: 'Open for freelance, collaboration & job opportunities',
    contactEmailLabel: 'Email',
    contactLocationLabel: 'Location',
    contactLocationValue: 'Depok, Indonesia · Remote-friendly',
    contactSocialLabel: 'Connect with me',
    contactNameLabel: 'Name',
    contactNamePlaceholder: 'Your name',
    contactEmailFieldLabel: 'Email',
    contactEmailPlaceholder: 'you@email.com',
    contactMessageLabel: 'Message',
    contactMessagePlaceholder: 'Write your message here...',
    contactReplyNote: 'I usually reply within 24 hours.',
    contactSend: 'Send message',
    contactSending: 'Opening email...',
    contactMailFallback: 'If your mail app does not open, email me directly at',
    contactMailSubject: 'Hello Syakirana — from your portfolio',

    dossierCv: 'View CV',
    resumePdfTab: 'Resume PDF',
    downloadCv: 'Download CV',
    newTab: 'Open in New Tab',
    cvProfile: 'PROFILE',
    cvExperience: 'EXPERIENCE',
    cvFlagship: 'FLAGSHIP PROJECTS',
    cvEducation: 'EDUCATION',
    cvSecondaryEducation: 'BNSP competency certification assessed by LSP SMKN 24 Jakarta on behalf of BNSP.',
    cvHonors: 'CERTIFICATIONS & HONORS',
    dossierHighlights: 'Project Highlights',
    dossierClose: 'Close dossier',
    dossierHistory: 'INTERNSHIP & ORGANIZATION HISTORY',
    dossierProjects: 'PROJECTS',
    dossierEducation: 'EDUCATION',
    dossierHonors: 'CERTIFICATIONS & HONORS',
    dossierStack: 'TECHNICAL STACK',
    dossierGlanceTag: 'PROJECT SCOPE AT A GLANCE',
    dossierGlanceHeading: 'Seven Projects from GitHub',
    cgpaLabel: 'GPA',

    zoomEnlarge: 'Enlarge',
    zoomClose: 'Close',
  },
}
