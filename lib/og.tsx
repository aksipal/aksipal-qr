import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

/** Tanıtım / marka OG görseli. */
export function renderLandingOg() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
          textAlign: 'center',
          backgroundColor: '#0E0D0B',
          color: '#F5EFE4',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 30,
            color: '#9A917F',
          }}
        >
          <div style={{ width: 44, height: 44, borderRadius: 11, border: '3px solid #D9A441' }} />
          Aksipal QR Menü
        </div>
        <div
          style={{ display: 'flex', marginTop: 36, fontSize: 70, fontWeight: 600, letterSpacing: -1.5 }}
        >
          Ücretsiz QR menü
        </div>
        <div style={{ display: 'flex', fontSize: 70, fontWeight: 600, color: '#D9A441' }}>
          Bir kez bas, yıllarca kullan.
        </div>
        <div style={{ display: 'flex', marginTop: 32, fontSize: 28, color: '#9A917F' }}>
          Sınırsız ürün · sınırsız dil · kalıcı QR · %100 ücretsiz
        </div>
      </div>
    ),
    OG_SIZE,
  )
}

/** Bir işletme menüsü için OG görseli. */
export function renderMenuOg({
  name,
  tagline,
  initial,
}: {
  name: string
  tagline: string
  initial: string
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
          textAlign: 'center',
          backgroundColor: '#0E0D0B',
          color: '#F5EFE4',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            border: '3px solid #D9A441',
            backgroundColor: 'rgba(217,164,65,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 56,
            color: '#D9A441',
          }}
        >
          {initial}
        </div>
        <div style={{ display: 'flex', marginTop: 40, fontSize: 70, fontWeight: 600, letterSpacing: -1.5 }}>
          {name}
        </div>
        <div style={{ display: 'flex', marginTop: 20, fontSize: 30, color: '#9A917F', maxWidth: 760 }}>
          {tagline}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 48,
            fontSize: 24,
            color: '#9A917F',
          }}
        >
          <div style={{ width: 22, height: 22, borderRadius: 5, border: '2px solid #D9A441' }} />
          Aksipal ile hazırlandı
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
