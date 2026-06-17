'use client'

import Link from 'next/link'
import { useLang } from '@/context/LangContext'

export function Header() {
  const { lang, t, toggle } = useLang()

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__inner">
          <Link href="/" className="site-header__logo">
            <span className="site-header__logo-mark">CB</span>
            <span>Constructiebeurzen.nl</span>
          </Link>
          <nav className="site-header__nav" aria-label="Hoofdnavigatie">
            <Link href="/beurzen">{t.nav.allFairs}</Link>
            <Link href="/beurzen?upcoming=1">{t.nav.upcoming}</Link>
            <Link href="/exposanten">{t.nav.exhibitors}</Link>
          </nav>
          <button
            className="lang-toggle"
            onClick={toggle}
            aria-label={lang === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands'}
          >
            {lang === 'nl' ? 'EN' : 'NL'}
          </button>
        </div>
      </div>
    </header>
  )
}
