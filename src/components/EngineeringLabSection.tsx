import { useState } from 'react'
import { Cpu, GitBranch, Terminal } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, PROJECTS, SKILL_GROUPS } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'
import { useLang } from '@/lib/lang'

type LabMode = 'terminal' | 'gates' | 'tanyamateri'
type GateName = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'

const GATE_LOGIC: Record<GateName, (a: boolean, b: boolean) => boolean> = {
  AND: (a, b) => a && b,
  OR: (a, b) => a || b,
  NOT: (a) => !a,
  NAND: (a, b) => !(a && b),
  NOR: (a, b) => !(a || b),
  XOR: (a, b) => a !== b,
  XNOR: (a, b) => a === b,
}

const GATE_NAMES = Object.keys(GATE_LOGIC) as GateName[]
const TRUTH_ROWS: { a: boolean; b: boolean }[] = [
  { a: false, b: false },
  { a: false, b: true },
  { a: true, b: false },
  { a: true, b: true },
]

export function EngineeringLabSection() {
  const { t, l } = useLang()
  const [labMode, setLabMode] = useState<LabMode>('terminal')
  const [gate, setGate] = useState<GateName>('AND')
  const [inputA, setInputA] = useState(false)
  const [inputB, setInputB] = useState(false)
  const [flowIdx, setFlowIdx] = useState(0)
  const [termInput, setTermInput] = useState('')
  const [termLogs, setTermLogs] = useState<string[]>([])

  const gateOutput = GATE_LOGIC[gate](inputA, inputB)
  const activeFlow = t('flowStages')[flowIdx]

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    tactileSound.playTick(880)

    if (cmd === 'clear') {
      setTermLogs([t('termCleared')])
      return
    }

    let output = ''
    if (cmd === 'help') {
      output = t('termHelp')
    } else if (cmd === 'whoami') {
      output = [
        `${PROFILE.name} — ${l(PROFILE.roleHeadline)}`,
        `${t('termLocation')}: ${PROFILE.location}`,
        `${t('termEducation')}: ${PROFILE.education.institution}, ${l(PROFILE.education.degree)} (${PROFILE.education.period}) · ${t('gpaShort')} ${PROFILE.education.cgpa}`,
        `${t('termStatus')}: ${l(PROFILE.availability)}`,
      ].join('\n')
    } else if (cmd === 'projects') {
      output = PROJECTS.map(
        (p) => `[${p.index}] ${p.title} (${p.year}) -> ${l(p.heroMetric)} [${p.stack.slice(0, 3).join(', ')}]`,
      ).join('\n')
    } else if (cmd === 'education') {
      output = [
        `${t('termInstitution')}: ${PROFILE.education.institution}`,
        `${t('termFaculty')}: ${l(PROFILE.education.faculty)}`,
        `${t('termDegree')}: ${l(PROFILE.education.degree)}`,
        `${t('termPeriod')}: ${PROFILE.education.period} · ${t('gpaShort')}: ${PROFILE.education.cgpa}`,
      ].join('\n')
    } else if (cmd === 'skills') {
      output = SKILL_GROUPS.map(
        (group) => `${group.code} ${l(group.title)}\n  ${group.items.join(', ')}`,
      ).join('\n')
    } else if (cmd === 'experience') {
      output = EXPERIENCES.map(
        (e) => `${l(e.period)} | ${e.company} — ${l(e.role)} (${l(e.location)})`,
      ).join('\n')
    } else if (cmd === 'honors') {
      output = HONORS.map((h) => `${h.code}: ${l(h.title)} — ${l(h.detail)}`).join('\n')
    } else if (cmd === 'contact') {
      output = [
        `GitHub: ${PROFILE.github}`,
        ...(PROFILE.linkedin ? [`LinkedIn: ${PROFILE.linkedin}`] : []),
        ...(PROFILE.email ? [`Email: ${PROFILE.email}`] : [t('termNoEmail')]),
      ].join('\n')
    } else {
      output = t('termUnknown')(cmd)
    }

    setTermLogs((prev) => [...prev, `$ ${raw}`, output])
  }

  return (
    <section id="lab" className="border-b border-[var(--rule)] bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {t('labTag')}
            </div>
            <h2 className="mt-2 pb-[0.06em] font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
              {t('labHeadingStart')}{' '}
              <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                {t('labHeadingItalic')}
              </em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'terminal', label: t('modeTerminal'), Icon: Terminal },
                { id: 'gates', label: t('modeGates'), Icon: Cpu },
                { id: 'tanyamateri', label: t('modeFlow'), Icon: GitBranch },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = labMode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    tactileSound.playClick()
                    setLabMode(id)
                  }}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.12em] transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--rule-strong)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mode 1: System CLI */}
        {labMode === 'terminal' && (
          <div className="border border-[var(--rule-strong)] bg-[#0b0b0a] text-[#F2EFE9]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 font-mono-tech text-[11px] text-[#938E83]">
              <span>syaki@portfolio:~/SyakiPortofolioV1</span>
              <div className="flex flex-wrap gap-1.5">
                {['help', 'whoami', 'projects', 'education', 'skills', 'experience', 'honors', 'contact', 'clear'].map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => runCommand(c)}
                      className="border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-[#F2EFE9] hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    >
                      {c}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div
              data-lenis-prevent
              className="max-h-72 overflow-y-auto overscroll-contain p-4 font-mono-tech text-xs leading-relaxed"
            >
              <pre className="text-[#00E5FF]">{t('termBanner')}</pre>
              <pre className="text-[#CBC6BC]">{t('termIntro')}</pre>
              {termLogs.map((entry, idx) => (
                <pre
                  key={`${idx}-${entry.slice(0, 12)}`}
                  className={`whitespace-pre-wrap ${
                    entry.startsWith('$ ') ? 'mt-2 text-[#00E5FF]' : 'text-[#CBC6BC]'
                  }`}
                >
                  {entry}
                </pre>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                runCommand(termInput)
                setTermInput('')
              }}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono-tech text-xs"
            >
              <span className="text-[#00E5FF]">$</span>
              <input
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder={t('termPlaceholder')}
                aria-label={t('termInputAria')}
                className="w-full bg-transparent text-[#F2EFE9] placeholder-[#625E56] focus:outline-none"
              />
            </form>
          </div>
        )}

        {/* Mode 2: MatsiGerbangLogika simulator */}
        {labMode === 'gates' && (
          <div className="grid grid-cols-12 gap-6 border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-5 md:p-8">
            <div className="col-span-12 space-y-5 lg:col-span-5">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('step1Gate')}
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {GATE_NAMES.map((name) => (
                    <button
                      key={name}
                      type="button"
                      data-gate={name}
                      onClick={() => {
                        tactileSound.playTick()
                        setGate(name)
                      }}
                      className={`border py-2 font-mono-tech text-xs transition-colors ${
                        gate === name
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border-[var(--rule)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--rule-strong)]'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('step2Input')}
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {(['A', 'B'] as const).map((label) => {
                    const value = label === 'A' ? inputA : inputB
                    const unused = gate === 'NOT' && label === 'B'
                    return (
                      <button
                        key={label}
                        type="button"
                        aria-label={`${t('toggleInputAria')} ${label}`}
                        aria-pressed={value}
                        onClick={() => {
                          tactileSound.playTick()
                          if (label === 'A') setInputA((v) => !v)
                          else setInputB((v) => !v)
                        }}
                        className={`border p-4 text-left transition-colors ${
                          unused
                            ? 'border-[var(--rule)] bg-[var(--bg-elevated)] opacity-50'
                            : value
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'border-[var(--rule-strong)] bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono-tech text-xs">
                          <span className="text-[var(--ink)]">INPUT {label}</span>
                          <span className={value ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}>
                            {value ? 'ON' : 'OFF'}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <span
                            className={`inline-block h-3 w-3 rounded-full border ${
                              value
                                ? 'border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]'
                                : 'border-[var(--rule-strong)] bg-[var(--bg-panel)]'
                            }`}
                          />
                          <span className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                            {unused ? t('unused') : value ? 'HIGH · 1' : 'LOW · 0'}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] p-5 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      OUTPUT LED · {gate}
                    </div>
                    <div
                      data-testid="gate-output"
                      className={`mt-1 font-display text-4xl font-extrabold ${
                        gateOutput ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {gateOutput ? 'ON' : 'OFF'}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono-tech text-[11px] ${
                      gateOutput
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--rule)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-full ${
                        gateOutput ? 'bg-[var(--accent)]' : 'bg-[var(--rule-strong)]'
                      }`}
                    />
                    {gateOutput ? '1' : '0'}
                  </span>
                </div>

                <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t('truthTable')} // {gate}
                </div>
                <div className="mt-2 grid grid-cols-4 border border-[var(--rule)] bg-[var(--bg-panel)] font-mono-tech text-[11px]">
                  <span className="border-b border-r border-[var(--rule)] p-2 text-[var(--ink-muted)]">
                    A
                  </span>
                  <span className="border-b border-r border-[var(--rule)] p-2 text-[var(--ink-muted)]">
                    B
                  </span>
                  <span className="col-span-2 border-b border-[var(--rule)] p-2 text-[var(--ink-muted)]">
                    OUT
                  </span>
                  {TRUTH_ROWS.map((row, idx) => {
                    const result = GATE_LOGIC[gate](row.a, row.b)
                    const active =
                      row.a === inputA && (gate === 'NOT' || row.b === inputB)
                    return (
                      <div
                        key={`${row.a}-${row.b}-${idx}`}
                        className={`col-span-4 grid grid-cols-4 border-b border-[var(--rule)] last:border-b-0 ${
                          active ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--ink-secondary)]'
                        }`}
                      >
                        <span className="border-r border-[var(--rule)] p-2">{row.a ? '1' : '0'}</span>
                        <span className="border-r border-[var(--rule)] p-2">
                          {gate === 'NOT' ? '—' : row.b ? '1' : '0'}
                        </span>
                        <span className="col-span-2 p-2">{result ? '1 · ON' : '0 · OFF'}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--rule)] pt-4">
                <p className="text-sm text-[var(--ink-secondary)]">{t('gateDescriptions')[gate]}</p>
                <a
                  href="https://github.com/Syakigrodan/MatsiGerbangLogika"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] underline underline-offset-4"
                >
                  {t('sourceMatsi')}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Mode 3: TanyaMateri pipeline */}
        {labMode === 'tanyamateri' && (
          <div className="grid grid-cols-12 gap-6 border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-5 md:p-8">
            <div className="col-span-12 space-y-2 lg:col-span-5">
              <div className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {t('flowTitle')}
              </div>
              {t('flowStages').map((stage, idx) => (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => {
                    tactileSound.playTick()
                    setFlowIdx(idx)
                  }}
                  className={`w-full border p-3 text-left transition-colors ${
                    flowIdx === idx
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--rule)] bg-[var(--bg-elevated)] hover:border-[var(--rule-strong)]'
                  }`}
                >
                  <div
                    className={`font-mono-tech text-xs ${
                      flowIdx === idx ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {stage.title}
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {stage.tech}
                  </div>
                </button>
              ))}
            </div>

            <div className="col-span-12 flex flex-col justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] p-5 lg:col-span-7">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {t('stageSpec')} // {activeFlow.title}
                </div>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink)]">
                  {activeFlow.detail}
                </p>
                <div className="mt-5 border border-[var(--rule)] bg-[var(--bg-panel)] p-3 font-mono-tech text-xs text-[var(--ink-secondary)]">
                  {t('stackLabel')} {activeFlow.tech}
                </div>
              </div>
              <a
                href="https://github.com/Syakigrodan/TanyaMateri"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] underline underline-offset-4"
              >
                {t('openTanyaRepo')}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
