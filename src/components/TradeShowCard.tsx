'use client'

import Link from 'next/link'
import type { TradeShow } from '@/lib/types'
import { useLang } from '@/context/LangContext'

type Props = { show: TradeShow }

export function TradeShowCard({ show }: Props) {
  const { lang, t } = useLang()

  const startFormatted = new Date(show.startDate).toLocaleDateString(
    lang === 'nl' ? 'nl-NL' : 'en-GB',
    { day: 'numeric', month: 'short', year: 'numeric' },
  )

  const isUpcoming = show.endDate >= new Date().toISOString().split('T')[0]

  return (
    <Link href={`/beurzen/${show.slug}`} className="show-card">
      <div className="show-card__header">
        <div className="show-card__badges">
          {show.featured && <span className="badge badge-accent">{t.card.featured}</span>}
          {isUpcoming && <span className="badge badge-success">{t.card.upcoming}</span>}
        </div>
      </div>
      <div className="show-card__body">
        <h3 className="show-card__title">{show.name}</h3>
        <p className="show-card__desc">{show.description}</p>
      </div>
      <div className="show-card__footer">
        <span>📅 {startFormatted}</span>
        <span>📍 {show.venue.city}</span>
      </div>
    </Link>
  )
}
