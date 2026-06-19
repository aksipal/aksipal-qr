'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="tr">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0E0D0B',
          color: '#F5EFE4',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: 24,
        }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Bir şeyler ters gitti</h1>
        <p style={{ color: '#9A917F', marginTop: 8 }}>
          Beklenmeyen bir hata oluştu.
        </p>
        <button
          onClick={reset}
          style={{
            marginTop: 24,
            padding: '10px 20px',
            borderRadius: 10,
            border: 'none',
            background: '#D9A441',
            color: '#1A1208',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Tekrar dene
        </button>
      </body>
    </html>
  )
}
