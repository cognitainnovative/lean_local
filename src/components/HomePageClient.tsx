'use client'

import Link from 'next/link'
import type { TradeShow, Category } from '@/lib/types'
import { TradeShowCard } from '@/components/TradeShowCard'
import { useLang } from '@/context/LangContext'

type Props = {
  featured: TradeShow[]
  cats: Category[]
  stats: { shows: number; exhibitors: number; sectors: number }
}

export function HomePageClient({ featured, cats, stats }: Props) {
  const { t } = useLang()

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__eyebrow">{t.home.heroEyebrow}</div>
          <h1 className="hero__title">
            {t.home.heroTitle.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </h1>
          <p className="hero__subtitle">{t.home.heroSubtitle}</p>
          <div className="hero__actions">
            <Link href="/beurzen" className="btn btn-primary">
              {t.home.viewAll}
            </Link>
            <Link href="/beurzen?upcoming=1" className="btn btn-ghost">
              {t.home.upcomingBtn}
            </Link>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">{stats.shows}</span>
              <span className="hero__stat-label">{t.home.statShowsLabel}</span>
            </div>
            <span className="hero__stats-sep" />
            <div className="hero__stat">
              <span className="hero__stat-value">{stats.exhibitors.toLocaleString()}</span>
              <span className="hero__stat-label">{t.home.statExhibitorsLabel}</span>
            </div>
            <span className="hero__stats-sep" />
            <div className="hero__stat">
              <span className="hero__stat-value">{stats.sectors}</span>
              <span className="hero__stat-label">{t.home.statSectorsLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">{t.home.browseByCategory}</h2>
          <div className="category-grid">
            {cats.map((cat) => (
              <Link key={cat.id} href={`/beurzen?category=${cat.slug}`} className="category-card">
                <span className="category-card__icon">{cat.icon}</span>
                <strong className="category-card__name">{cat.name}</strong>
                <span className="category-card__desc">{cat.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">{t.home.featuredShows}</h2>
            <Link href="/beurzen" className="section__link">
              {t.home.allShowsLink}
            </Link>
          </div>
          <div className="show-grid">
            {featured.map((show) => (
              <TradeShowCard key={show.id} show={show} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
