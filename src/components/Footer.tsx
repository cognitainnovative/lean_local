'use client'

import { useLang } from '@/context/LangContext'

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <p>
            <strong>Constructiebeurzen.nl</strong> — {t.footer.tagline}
          </p>
          <p className="site-footer__copy">© 2026 Constructiebeurzen.nl</p>
        </div>
      </div>
    </footer>
  )
}
