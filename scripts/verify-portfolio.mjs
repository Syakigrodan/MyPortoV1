import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

const EXPECTED_SCREENSHOTS = [
  'TanyaMateri-landing-desktop.png',
  'TanyaMateri-dashboard-desktop.png',
  'TanyaMateri-workspace-ringkasan.png',
  'TanyaMateri-workspace-kuis.png',
  'TanyaMateri-workspace-flashcard.png',
  'TanyaMateri-workspace-tutor.png',
  'TanyaMateri-profile-desktop.png',
  'coffeshop-landing-page.png',
  'coffeshop-admin-dashboard.png',
  'coffeshop-manager-dashboard.png',
  'coffeshop-cashier-pos.png',
  'coffeshop-login-page.png',
  'MatsiGerbangLogika-desktop-off.png',
  'MatsiGerbangLogika-desktop-on.png',
  'SiagaKU-landing.png',
  'SiagaKU-peta.png',
  'SiagaKU-wilayah.png',
  'SaintekFood-home.png',
  'SaintekFood-menu.png',
  'SaintekFood-about.png',
  'SaintekFood-order.png',
  'SaintekFood-team.png',
]

const EXPECTED_CERTIFICATES = [
  'bnsp-asisten-pemrogram-junior',
  'seminar-lsp-ug',
  'it-rush-2026-peserta',
  'hackerrank-software-engineer',
  'hackerrank-frontend-developer-react',
  'hackerrank-angular-intermediate',
  'hackerrank-sql-advanced',
  'workshop-data-analyst-syakirana',
]

const FORBIDDEN_SUBSTRINGS = [
  '0.931',
  '8.2 ms',
  '548,246',
  '17★',
  'portfolio-2',
  'evals',
  'ragas',
  'fts5',
  'asml',
  'aipds',
  'sm-2 / fsrs',
  'stockfish',
]

const FORBIDDEN_WORDS = ['rs', 'ist']
const REQUIRED_TEXTS = ['Syakirana Aurieli Pasa', 'Universitas Gunadarma', '3.80', 'Syakigrodan', 'syaki-theme']
const SCAN_FILES = ['index.html', 'package.json', 'README.md']

const failures = []

function check(condition, message) {
  if (!condition) failures.push(message)
}

function isPng(path) {
  if (!existsSync(path)) return false
  if (statSync(path).size <= 1024) return false
  return readFileSync(path).subarray(0, 8).equals(PNG_SIG)
}

function walk(dir, ext) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return walk(full, ext)
    return ext && !entry.name.endsWith(ext) ? [] : [full]
  })
}

function isWebp(path) {
  if (!existsSync(path)) return false
  if (statSync(path).size <= 512) return false
  const b = readFileSync(path)
  return b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP'
}

function checkAssets() {
  for (const name of EXPECTED_SCREENSHOTS) {
    check(isPng(join(ROOT, 'public', 'screenshots', name)), `missing or invalid PNG: public/screenshots/${name}`)
    check(isWebp(join(ROOT, 'public', 'screenshots', name.replace(/\.png$/, '.webp'))), `missing or invalid WebP: public/screenshots/${name.replace(/\.png$/, '.webp')}`)
  }
  const portrait = join(ROOT, 'public', 'portrait.jpg')
  check(
    existsSync(portrait) &&
      statSync(portrait).size > 1024 &&
      readFileSync(portrait).subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])),
    'missing or invalid JPEG: public/portrait.jpg',
  )
  check(isWebp(join(ROOT, 'public', 'portrait.webp')), 'missing or invalid WebP: public/portrait.webp')
  const strayRootPdfs = readdirSync(join(ROOT, 'public')).filter(
    (name) => name.endsWith('.pdf') && name !== 'CV_Syakirana.pdf',
  )
  check(strayRootPdfs.length === 0, `unexpected PDF in public root: ${strayRootPdfs.join(', ')}`)
  const cvSource = join(ROOT, 'docs', 'cv', 'CV Syaki.pdf')
  const cvPublic = join(ROOT, 'public', 'CV_Syakirana.pdf')
  check(existsSync(cvPublic) && statSync(cvPublic).size > 1024, 'missing or empty CV asset: public/CV_Syakirana.pdf')
  check(readFileSync(cvPublic).subarray(0, 4).toString() === '%PDF', 'invalid PDF header: public/CV_Syakirana.pdf')
  if (existsSync(cvSource) && existsSync(cvPublic)) {
    const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex')
    check(sha(cvSource) === sha(cvPublic), 'public/CV_Syakirana.pdf does not match docs/cv/CV Syaki.pdf')
    check(readFileSync(cvPublic).subarray(0, 4).toString() === '%PDF', 'invalid PDF header: public/CV_Syakirana.pdf')
  }
  for (const slug of EXPECTED_CERTIFICATES) {
    const pdf = join(ROOT, 'public', 'sertifikat', `${slug}.pdf`)
    const jpg = join(ROOT, 'public', 'sertifikat', `${slug}.jpg`)
    const webp = join(ROOT, 'public', 'sertifikat', `${slug}.webp`)
    check(existsSync(pdf) && statSync(pdf).size > 1024, `missing or empty certificate PDF: public/sertifikat/${slug}.pdf`)
    check(
      existsSync(jpg) &&
        statSync(jpg).size > 1024 &&
        readFileSync(jpg).subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])),
      `missing or invalid certificate preview: public/sertifikat/${slug}.jpg`,
    )
    check(isWebp(webp), `missing or invalid certificate preview: public/sertifikat/${slug}.webp`)
  }
}

function checkContent() {
  const files = [
    ...SCAN_FILES.map((f) => join(ROOT, f)),
    ...walk(join(ROOT, 'src')),
  ]

  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const lower = text.toLowerCase()
    const rel = file.replace(ROOT + '\\', '').replace(ROOT + '/', '')
    for (const needle of FORBIDDEN_SUBSTRINGS) {
      check(!lower.includes(needle), `forbidden "${needle}" in ${rel}`)
    }
    for (const word of FORBIDDEN_WORDS) {
      check(!new RegExp(`\\b${word}\\b`, 'i').test(text), `forbidden word "${word}" in ${rel}`)
    }
    check(!text.includes('rs-theme'), `stale theme key "rs-theme" in ${rel}`)
  }

  const allText = files.map((f) => readFileSync(f, 'utf8')).join('\n')
  for (const text of REQUIRED_TEXTS) {
    check(allText.includes(text), `required text missing: "${text}"`)
  }

  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8')
  const appTsx = readFileSync(join(ROOT, 'src', 'App.tsx'), 'utf8')
  check(indexHtml.includes('syaki-theme'), 'syaki-theme missing in index.html')
  check(appTsx.includes('syaki-theme'), 'syaki-theme missing in src/App.tsx')

  for (const file of walk(join(ROOT, 'src'), '.tsx')) {
    const text = readFileSync(file, 'utf8')
    const rel = file.replace(ROOT + '\\', '').replace(ROOT + '/', '')
    const downloadAttrs = [...text.matchAll(/download\s*=\s*["']([^"']*)["']/g)].map((m) => m[1])
    check(
      downloadAttrs.every((value) => value === 'CV_Syakirana.pdf'),
      `unexpected download attribute in ${rel}`,
    )
    check(!/href\s*=\s*""|src\s*=\s*""|href\s*=\s*\{''\}|src\s*=\s*\{''\}/.test(text), `empty src/href in ${rel}`)
  }

  const data = readFileSync(join(ROOT, 'src', 'data', 'portfolioData.ts'), 'utf8')
  const projectsBlock = data.slice(
    data.indexOf('export const PROJECTS'),
    data.indexOf('export const EXPERIENCES'),
  )
  const roles = projectsBlock.match(/role:\s*\{\s*id:\s*'Full-Stack Developer'/g) ?? []
  check(roles.length === 4, `expected 4 Full-Stack Developer roles, got ${roles.length}`)
  check(data.includes('BEM FIKTI UG'), 'BEM FIKTI UG experience missing')
  check(data.includes('Information Technology Bureau'), 'BEM IT Bureau role missing')
  check(data.includes('Media & Communication Department'), 'BEM Media & Communication Department role missing')
  check(data.includes('Tebet, Jakarta Selatan'), 'PT Adhimatrama Tebet location missing')
  check(data.includes('Jl. Raya Alternatif Cibubur, Cibubur'), 'PT Morena Rent Cibubur location missing')
  check(!data.includes('depth:') && !data.includes('Foundational'), 'skill depth split still present in portfolioData.ts')
  const i18n = readFileSync(join(ROOT, 'src', 'data', 'i18n.ts'), 'utf8')
  check(!i18n.includes('legendUsed') && !i18n.includes('legendLearning'), 'skill depth legend still present in i18n.ts')
  check(i18n.includes('backToTop') && appTsx.includes('BackToTop'), 'back-to-top control missing')
  check(indexHtml.includes('syaki-lang'), 'syaki-lang missing in index.html')
  check(!data.includes('WebPeduliDiri'), 'WebPeduliDiri still present in portfolioData.ts')
  check(data.includes("githubUrl: 'https://github.com/Zilfs/SiagaKU'"), 'SiagaKU repo link missing')
  check(!data.includes('visualKind'), 'visualKind still present in portfolioData.ts')
  check(!data.includes('benchmarks'), 'benchmarks still present in portfolioData.ts')
  check(!data.includes('liveUrl'), 'liveUrl still present in portfolioData.ts')

  const screenshotRefs = [...data.matchAll(/'(\/screenshots\/[^']+\.webp)'/g)].map((m) => m[1])
  check(screenshotRefs.length === 22, `expected 22 webp screenshot references, got ${screenshotRefs.length}`)
  for (const ref of screenshotRefs) {
    check(isWebp(join(ROOT, 'public', ref)), `screenshot reference not found: public${ref}`)
  }

  const certRefs = [...data.matchAll(/'(\/sertifikat\/[^']+\.(?:pdf|webp))'/g)].map((m) => m[1])
  check(certRefs.length === 16, `expected 16 certificate references (pdf+webp), got ${certRefs.length}`)
  for (const ref of certRefs) {
    check(existsSync(join(ROOT, 'public', ref)), `certificate reference not found: public${ref}`)
  }
  check(data.includes('SMK Prestasi Prima'), 'SMK Prestasi Prima school attribution missing')
  check(data.includes('LSP SMKN 24 Jakarta'), 'LSP SMKN 24 Jakarta assessor attribution missing')
}

checkAssets()
if (!process.argv.includes('--assets')) checkContent()

if (failures.length) {
  console.error(`FAIL (${failures.length}):`)
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}
console.log(process.argv.includes('--assets') ? 'PASS: assets verified' : 'PASS: assets, identity, data & constraints verified')
