'use client'

import { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Üretimde bir hata izleme servisine gönderilebilir.
    console.error(error)
  }, [error])

  return (
    <main
      id="icerik"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <h1 className="font-display text-3xl font-medium text-ink">Bir şeyler ters gitti</h1>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">
        Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin; sorun sürerse bizimle
        iletişime geçin.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset}>
          <RotateCcw className="h-4 w-4" /> Tekrar dene
        </Button>
        <Button href="/qr" variant="secondary">
          Ana sayfa
        </Button>
      </div>
    </main>
  )
}
