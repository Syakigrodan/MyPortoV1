import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { UI, loc, type Lang, type UISchema } from '@/data/i18n'

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: <K extends keyof UISchema>(key: K) => UISchema[K]
  l: <T>(value: Parameters<typeof loc<T>>[0]) => T
}

const STORAGE_KEY = 'syaki-lang'

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'id' || saved === 'en') return saved
    } catch {
      // ignore storage errors
    }
    return 'id'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'id' ? 'en' : 'id')), [])
  const t = useCallback(<K extends keyof UISchema>(key: K): UISchema[K] => UI[lang][key], [lang])
  const l = useCallback(<T,>(value: Parameters<typeof loc<T>>[0]) => loc(value, lang), [lang])

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t, l }),
    [lang, setLang, toggleLang, t, l],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
