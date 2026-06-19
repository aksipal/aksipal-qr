'use client'

import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download, Printer, Link2, Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const QR_DARK = '#0E0D0B'
const QR_LIGHT = '#FFFFFF'

export function QrPanel({
  slug,
  businessName,
}: {
  slug: string
  businessName: string
}) {
  const [pngUrl, setPngUrl] = useState<string>('')
  const [svgStr, setSvgStr] = useState<string>('')
  const [copied, setCopied] = useState(false)

  // Kalıcı menü adresi — QR bunu işaret eder, asla değişmez.
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://aksipal-qr.com'
  const menuUrl = `${origin}/m/${slug}`

  useEffect(() => {
    let active = true
    const opts = { margin: 2, color: { dark: QR_DARK, light: QR_LIGHT } }
    QRCode.toDataURL(menuUrl, { ...opts, width: 720 }).then((url) => {
      if (active) setPngUrl(url)
    })
    QRCode.toString(menuUrl, { ...opts, type: 'svg', width: 720 }).then((svg) => {
      if (active) setSvgStr(svg)
    })
    return () => {
      active = false
    }
  }, [menuUrl])

  const downloadPng = () => {
    if (pngUrl) triggerDownload(pngUrl, `${slug}-qr.png`)
  }

  const downloadSvg = () => {
    if (!svgStr) return
    const blob = new Blob([svgStr], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    triggerDownload(url, `${slug}-qr.svg`)
    // İndirme başlasın diye temizliği geciktir (bazı tarayıcılar erken iptal eder).
    window.setTimeout(() => URL.revokeObjectURL(url), 1500)
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(menuUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* pano erişilemezse sessiz geç */
    }
  }

  const printQr = () => {
    const w = window.open('', '_blank', 'width=520,height=680')
    if (!w || !pngUrl) return
    w.document.write(`
      <html><head><title>${escapeHtml(businessName)} — QR Menü</title>
      <style>
        body{font-family:Georgia,serif;display:flex;flex-direction:column;align-items:center;
        justify-content:center;height:100vh;margin:0;color:#1a1a1a}
        img{width:300px;height:300px}
        h1{font-size:22px;margin:8px 0 2px}
        p{font-size:13px;color:#666;margin:0}
        .tag{margin-top:18px;font-size:11px;color:#999}
      </style></head>
      <body>
        <h1>${escapeHtml(businessName)}</h1>
        <p>Menü için QR kodu okutun</p>
        <img src="${pngUrl}" alt="QR" style="margin-top:16px" />
        <div class="tag">aksipal.com ile hazırlandı</div>
        <script>window.onload=function(){window.print()}</script>
      </body></html>`)
    w.document.close()
  }

  return (
    <div className="space-y-6">
      <div className="surface-card flex flex-col items-center rounded-lg p-6">
        <div className="rounded-xl bg-white p-4 shadow-glow ring-1 ring-inset ring-accent/25">
          {pngUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pngUrl} alt="QR kod önizleme" className="h-44 w-44" />
          ) : (
            <div className="skeleton h-44 w-44 rounded-md" />
          )}
        </div>
        <p className="mt-4 font-display text-[17px] font-medium text-ink">
          {businessName}
        </p>
        <p className="text-[12.5px] text-muted">Menü için QR kodu okutun</p>
      </div>

      {/* Kalıcı link */}
      <div className="surface-card rounded-lg p-4">
        <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.04em] text-muted">
          <Link2 className="h-3.5 w-3.5" />
          Kalıcı menü adresi
        </div>
        <div className="mt-2 flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-sm bg-surface-2 px-3 py-2 font-mono text-[13px] text-accent">
            {menuUrl}
          </code>
          <button
            onClick={copyLink}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-surface-2 text-muted transition-colors hover:text-ink"
            aria-label="Kopyala"
          >
            {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
        <p className="mt-2 text-[11.5px] text-muted/70">
          Bu adres ve QR kodu <strong className="text-ink/80">asla değişmez</strong>.
          İçeriği panelden güncellediğinde QR aynı kalır.
        </p>
      </div>

      {/* İndirme aksiyonları */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <Button onClick={downloadPng} variant="secondary" disabled={!pngUrl}>
          <Download className="h-4 w-4" /> PNG indir
        </Button>
        <Button onClick={downloadSvg} variant="secondary" disabled={!svgStr}>
          <Download className="h-4 w-4" /> SVG indir
        </Button>
        <Button onClick={printQr} variant="secondary" disabled={!pngUrl}>
          <Printer className="h-4 w-4" /> Yazdır
        </Button>
      </div>
    </div>
  )
}

function triggerDownload(href: string, filename: string) {
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  )
}
