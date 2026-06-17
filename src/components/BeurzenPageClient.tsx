'use client'

import Link from 'next/link'
import type { TradeShow, Category } from '@/lib/types'
import { TradeShowCard } from '@/components/TradeShowCard'
import { useLang } from '@/context/LangContext'

type Props = {
  shows: TradeShow[]
  categories: Category[]
  selectedCategory?: Category
  upcomingActive: boolean
  query?: string
  currentCategorySlug?: string
}

export function BeurzenPageClient({
  shows,
  categories,
  selectedCategory,
  upcomingActive,
  query,
  currentCategorySlug,
}: Props) {
  const { t } = useLang()

  const subtitle =
    t.listing.found(shows.length) +
    (selectedCategory ? t.listing.inCategory(selectedCategory.name) : '') +
    (upcomingActive ? t.listing.upcomingFilter : '')

  return (
    <div>
      <div className="page-beurzen__header">
        <div className="container">
          <h1>{t.listing.title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="container">
        <div className="beurzen-layout">
          <aside className="filters">
            <h3>{t.listing.categories}</h3>
            <nav className="filters__list">
              <Link
                href="/beurzen"
                className={`filters__item${!currentCategorySlug ? ' filters__item--active' : ''}`}
              >
                {t.listing.allCategories}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/beurzen?category=${cat.slug}`}
                  className={`filters__item${currentCategorySlug === cat.slug ? ' filters__item--active' : ''}`}
                >
                  {cat.icon} {cat.name}
                </Link>
              ))}
            </nav>

            <h3 style={{ marginTop: '24px' }}>{t.listing.time}</h3>
            <nav className="filters__list">
              <Link
                href="/beurzen"
                className={`filters__item${!upcomingActive ? ' filters__item--active' : ''}`}
              >
                {t.listing.allFairs}
              </Link>
              <Link
                href="/beurzen?upcoming=1"
                className={`filters__item${upcomingActive ? ' filters__item--active' : ''}`}
              >
                {t.listing.upcoming}
              </Link>
            </nav>
          </aside>

          <div>
            {shows.length === 0 ? (
              <div className="empty-state">
                <p>{t.listing.noResults}</p>
                <Link href="/beurzen" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  {t.listing.showAll}
                </Link>
              </div>
            ) : (
              <div className="show-grid">
                {shows.map((show) => (
                  <TradeShowCard key={show.id} show={show} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
