'use client'

import { createContext, useContext, useState, useEffect, startTransition, type ReactNode } from 'react'
import { translations, type Lang } from '@/lib/translations'

type LangCtx = {
  lang: Lang
  t: (typeof translations)['nl']
  toggle: () => void
}

const LangContext = createContext<LangCtx>({
  lang: 'nl',
  t: translations.nl,
  toggle: () => {},
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('nl')

  useEffect(() => {
    const stored = localStorage.getItem('lang') as Lang | null
    if (stored === 'en' || stored === 'nl') {
      startTransition(() => setLang(stored))
      document.documentElement.lang = stored
    }
  }, [])

  function toggle() {
    const next: Lang = lang === 'nl' ? 'en' : 'nl'
    setLang(next)
    localStorage.setItem('lang', next)
    document.documentElement.lang = next
  }

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
