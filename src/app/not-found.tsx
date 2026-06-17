import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      className="container"
      style={{ textAlign: 'center', padding: '96px 24px' }}
    >
      <p
        style={{
          fontSize: '5rem',
          fontWeight: 800,
          color: 'var(--color-brand)',
          lineHeight: 1,
          marginBottom: '16px',
        }}
      >
        404
      </p>
      <p
        style={{
          fontSize: '1.1rem',
          color: 'var(--color-text-muted)',
          marginBottom: '32px',
        }}
      >
        Deze pagina bestaat niet.
      </p>
      <Link href="/" className="btn btn-primary">
        Terug naar de homepage
      </Link>
    </div>
  )
}
