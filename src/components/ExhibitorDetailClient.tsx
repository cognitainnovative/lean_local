'use client'

import Link from 'next/link'
import type { ExhibitorDetail } from '@/lib/types'
import { useLang } from '@/context/LangContext'

type Props = { exhibitor: ExhibitorDetail }

export function ExhibitorDetailClient({ exhibitor }: Props) {
  const { t } = useLang()
  const te = t.exhibitor

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '64px' }}>
      <Link href="/beurzen" className="back-link">
        {te.back}
      </Link>

      <div className="exhibitor-detail">
        <div className="exhibitor-detail__main">
          <div className="exhibitor-detail__header">
            {exhibitor.logoUrl && (
              <img
                src={exhibitor.logoUrl}
                alt={`${exhibitor.name} logo`}
                className="exhibitor-detail__logo"
                width={96}
                height={96}
              />
            )}
            <div>
              <h1 className="exhibitor-detail__name">{exhibitor.name}</h1>
              {exhibitor.countryRegion && (
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  {exhibitor.countryRegion}
                </p>
              )}
            </div>
          </div>

          {exhibitor.description && (
            <p className="exhibitor-detail__desc">{exhibitor.description}</p>
          )}

          <div className="products-section">
            <h2>
              {exhibitor.products.length > 0
                ? te.products(exhibitor.products.length)
                : te.noProducts}
            </h2>
            {exhibitor.products.length > 0 ? (
              <div className="products-grid">
                {exhibitor.products.map((product) => (
                  <div key={product.id} className="product-card">
                    {product.photoUrl ? (
                      <img
                        src={product.photoUrl}
                        alt={product.title}
                        className="product-card__img"
                        width={280}
                        height={180}
                        loading="lazy"
                      />
                    ) : (
                      <div className="product-card__img-placeholder" aria-hidden>
                        📦
                      </div>
                    )}
                    <div className="product-card__body">
                      <p className="product-card__title">{product.title}</p>
                      {product.description && (
                        <p className="product-card__desc">{product.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <aside className="show-detail__sidebar">
          <div className="info-card">
            <h3>{te.companyInfo}</h3>
            <dl className="info-list">
              {exhibitor.countryRegion && (
                <>
                  <dt>{te.country}</dt>
                  <dd>{exhibitor.countryRegion}</dd>
                </>
              )}
              {exhibitor.telephone && (
                <>
                  <dt>{te.telephone}</dt>
                  <dd>
                    <a href={`tel:${exhibitor.telephone}`} style={{ color: 'var(--color-text)' }}>
                      {exhibitor.telephone}
                    </a>
                  </dd>
                </>
              )}
              {exhibitor.boothNumber && (
                <>
                  <dt>{te.booth}</dt>
                  <dd>{exhibitor.boothNumber}</dd>
                </>
              )}
            </dl>
            {exhibitor.website && (
              <a
                href={exhibitor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '20px' }}
              >
                {te.viewWebsite}
              </a>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
