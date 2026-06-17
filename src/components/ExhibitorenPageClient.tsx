'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Exhibitor } from '@/lib/types'
import { useLang } from '@/context/LangContext'

type Props = { exhibitors: Exhibitor[] }

export function ExhibitorenPageClient({ exhibitors }: Props) {
  const { t } = useLang()
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? exhibitors.filter((e) =>
        e.name.toLowerCase().includes(query.toLowerCase()) ||
        e.description.toLowerCase().includes(query.toLowerCase())
      )
    : exhibitors

  return (
    <>
      <div className="page-beurzen__header">
        <div className="container">
          <h1>{t.nav.exhibitors}</h1>
          <p>{filtered.length} exposanten</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px 64px' }}>
        <input
          type="search"
          placeholder="Zoek exposant..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="exhibitor-search"
          aria-label="Zoek exposant"
        />

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>Geen exposanten gevonden voor &ldquo;{query}&rdquo;.</p>
          </div>
        ) : (
          <div className="exhibitors-listing-grid">
            {filtered.map((ex) => (
              <Link key={ex.id} href={`/exposanten/${ex.slug}`} className="exhibitor-listing-card">
                {ex.logoUrl ? (
                  <img
                    src={ex.logoUrl}
                    alt={`${ex.name} logo`}
                    className="exhibitor-listing-card__logo"
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                ) : (
                  <div className="exhibitor-listing-card__logo-placeholder" aria-hidden>
                    {ex.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="exhibitor-listing-card__body">
                  <strong className="exhibitor-listing-card__name">{ex.name}</strong>
                  {ex.description && (
                    <p className="exhibitor-listing-card__desc">{ex.description}</p>
                  )}
                </div>
                <span className="exhibitor-listing-card__arrow" aria-hidden>→</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
