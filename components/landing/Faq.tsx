'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { cn } from '@/lib/cn'

const faqs: { q: string; a: string }[] = [
  {
    q: 'Gerçekten tamamen ücretsiz mi?',
    a: 'Evet. Ürün, kategori, dil ve süre sınırı yok; kart bilgisi istemiyoruz. Karşılığında menünün altında ince bir “Aksipal ile hazırlandı” imzası yer alır — gizli ücretimiz bu.',
  },
  {
    q: 'QR kodu bastırdıktan sonra menüyü değiştirebilir miyim?',
    a: 'Tabii. QR kodun kalıcıdır ve asla değişmez. Fiyat, ürün, görsel — her şeyi panelden güncellersin, müşteri her okuttuğunda en güncel menüyü görür. Yeniden baskıya gerek yok.',
  },
  {
    q: 'Menüm Google’da çıkar mı?',
    a: 'Menü sayfaların SEO’ya açık, sunucu tarafında oluşturulur ve yapısal veri (schema.org) içerir. Yani restoranının dijital menüsü arama motorlarında bulunabilir.',
  },
  {
    q: 'Birden fazla dilde menü yapabilir miyim?',
    a: 'Evet. Her ürün için Türkçe ve İngilizce (ve istediğin diğer diller) çeviri ekleyebilirsin. Müşteri menüde dili tek dokunuşla değiştirir.',
  },
  {
    q: 'Teknik bilgiye ihtiyacım var mı?',
    a: 'Hayır. Google ile giriş yap, panelden ürünlerini ekle, temanı seç. Kurulum, sunucu, kod yok. Ortalama 2 dakikada menün hazır.',
  },
  {
    q: 'Ürün fotoğrafı eklemek zorunda mıyım?',
    a: 'Hayır. Aksipal’in tipografik menü düzeni fotoğrafsız da premium görünür. İstersen seçtiğin ürünlere görsel ekleyebilirsin.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="sss" className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="SSS" title="Aklındaki sorular" />
      <div className="mt-10 space-y-3">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <div
              key={item.q}
              className={cn(
                'surface-card overflow-hidden rounded-md transition-colors',
                isOpen && 'ring-1 ring-inset ring-accent/20',
              )}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-[16.5px] font-medium text-ink">
                  {item.q}
                </span>
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-300',
                    isOpen && 'rotate-45 border-accent/40 bg-accent/12 text-accent',
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
