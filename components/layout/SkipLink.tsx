/** Klavye kullanıcıları için "içeriğe geç" bağlantısı (a11y). */
export function SkipLink() {
  return (
    <a
      href="#icerik"
      className="sr-only z-[120] rounded-sm bg-accent px-4 py-2 text-sm font-medium text-on-accent focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
    >
      İçeriğe geç
    </a>
  )
}
