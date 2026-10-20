'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MessageCircle, X, ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ConsultationWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div role="dialog" aria-label="Uzman Desteği" className="mb-3 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-5 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">KozmoProof destek</p>
              <h2 className="mt-1 text-lg font-semibold">Ürün seçiminizde desteğe mi ihtiyacınız var?</h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Pencereyi kapat" className="rounded-full p-1 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ürün içerikleri, kullanım bilgileri ve bakım rutininiz hakkında danışmanlık seçeneklerini keşfedin.</p>
          <div className="mt-4 grid gap-2">
            <Link href="/danismanlik" onClick={() => setOpen(false)}>
              <Button className="w-full justify-between">Danışmanları Keşfet <ArrowRight className="h-4 w-4" /></Button>
            </Link>
            <Link href="#faq" onClick={() => setOpen(false)}>
              <Button variant="outline" className="w-full justify-start gap-2"><HelpCircle className="h-4 w-4" /> Sık Sorulan Sorular</Button>
            </Link>
          </div>
        </div>
      )}
      <Button type="button" size="lg" onClick={() => setOpen((value) => !value)} aria-expanded={open} className="h-12 gap-2 rounded-full px-5 shadow-lg">
        <MessageCircle className="h-5 w-5" />
        <span>Uzman Desteği</span>
      </Button>
    </div>
  )
}
