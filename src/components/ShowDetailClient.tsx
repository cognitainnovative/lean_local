'use client'

import Link from 'next/link'
import type { TradeShow, Exhibitor, Category } from '@/lib/types'
import { useLang } from '@/context/LangContext'

type Props = {
  show: TradeShow
  exhibitors: Exhibitor[]
  categories: Category[]
}

export function ShowDetailClient({ show, exhibitors, categories }: Props) {
  const { lang, t } = useLang()

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  const isUpcoming = show.endDate >= new Date().toISOString().split('T')[0]

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '64px' }}>
      <Link href="/beurzen" className="back-link">
        {t.detail.back}
      </Link>

      <div className="show-detail">
        <div className="show-detail__main">
          <div className="show-detail__meta">
            {isUpcoming && <span className="badge badge-success">{t.detail.upcoming}</span>}
            {categories.map((c) => (
              <span key={c.id} className="badge">
                {c.icon} {c.name}
              </span>
            ))}
          </div>

          <h1 className="show-detail__title">{show.name}</h1>
          <p className="show-detail__lead">{show.description}</p>

          <div className="show-detail__body">
            {show.longDescription.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {exhibitors.length > 0 && (
            <div className="exhibitors">
              <h2>{t.detail.exhibitors(exhibitors.length)}</h2>
              <div className="exhibitors__grid">
                {exhibitors.map((ex) => (
                  <Link key={ex.id} href={`/exposanten/${ex.slug}`} className="exhibitor-card exhibitor-card--link">
                    <div className="exhibitor-card__header">
                      {ex.logoUrl && (
                        <img
                          src={ex.logoUrl}
                          alt={`${ex.name} logo`}
                          className="exhibitor-card__logo-thumb"
                          width={36}
                          height={36}
                        />
                      )}
                      <strong>{ex.name}</strong>
                      {ex.boothNumber && (
                        <span className="badge">{t.detail.booth(ex.boothNumber)}</span>
                      )}
                    </div>
                    <p className="exhibitor-card__desc">{ex.description}</p>
                    <span className="exhibitor-card__link">{t.detail.website} →</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="show-detail__sidebar">
          <div className="info-card">
            <h3>{t.detail.practicalInfo}</h3>
            <dl className="info-list">
              <dt>{t.detail.date}</dt>
              <dd>
                {fmt(show.startDate)} – {fmt(show.endDate)}
              </dd>
              <dt>{t.detail.location}</dt>
              <dd>
                <strong>{show.venue.name}</strong>
                <br />
                {show.venue.address}
                <br />
                {show.venue.city}, {show.venue.country}
              </dd>
              {show.ticketPrice && (
                <>
                  <dt>{t.detail.ticketPrice}</dt>
                  <dd>{show.ticketPrice}</dd>
                </>
              )}
            </dl>
            {show.website && (
              <a
                href={show.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '20px' }}
              >
                {t.detail.officialWebsite}
              </a>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
