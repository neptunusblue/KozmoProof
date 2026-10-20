'use client'

import { useState } from 'react'
import { Check, ChevronRight, FileText, Leaf, MessageCircle, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

const categories = [
  { title: 'Ürün & İçerik Danışmanlığı', description: 'INCI listeleri, ürün özellikleri ve kullanım bilgilerini anlamanıza yardımcı olur.', icon: FileText },
  { title: 'Kozmetik Bakım Rutini Danışmanlığı', description: 'Genel bakım rutininiz ve ürün seçiminiz için medikal olmayan rehberlik.', icon: Leaf },
  { title: 'Uzman Görüşü', description: 'Doğrulanmış profesyoneller platforma katıldığında burada listelenecektir.', icon: ShieldCheck },
]

export default function ConsultationPage() {
  const [selected, setSelected] = useState(categories[0].title)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border/60 bg-muted/30 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">KozmoProof danışmanlık</Badge>
          <h1 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Size Uygun Danışmanlık Desteğini Keşfedin</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Ürün içerikleri, kozmetik bakım rutini ve ürün seçimiyle ilgili sorularınız için uygun destek seçeneklerini inceleyin.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-12 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Destek seçenekleri</p>
          <h2 className="mt-2 text-2xl font-semibold">Bilgiyi anlamak daha iyi seçimler başlatır.</h2>
          <div className="mt-6 space-y-3">
            {categories.map((category) => {
              const Icon = category.icon
              const active = selected === category.title
              return <button key={category.title} type="button" onClick={() => setSelected(category.title)} className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors ${active ? 'border-primary/40 bg-primary/5' : 'border-border bg-card hover:border-primary/20'}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary"><Icon className="h-5 w-5" /></span>
                <span><span className="block font-medium">{category.title}</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{category.description}</span></span>
                <ChevronRight className={`mt-1 ml-auto h-4 w-4 shrink-0 ${active ? 'text-primary' : 'text-muted-foreground'}`} />
              </button>
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm leading-6 text-amber-900">Bu hizmet teşhis, reçete veya tıbbi tedavi sunmaz. Hassas sağlık bilgilerinizi paylaşmayın.</div>
        </div>

        <Card className="h-fit shadow-sm">
          <CardHeader><CardTitle className="flex items-center gap-2"><MessageCircle className="h-5 w-5 text-primary" /> Danışmanlık Talep Et</CardTitle></CardHeader>
          <CardContent>
            {submitted ? <div className="rounded-xl bg-emerald-50 p-5 text-emerald-900"><Check className="h-5 w-5" /><p className="mt-2 font-medium">Demo talebiniz kaydedildi.</p><p className="mt-1 text-sm">Bu prototipte form gönderimi yalnızca arayüz akışını gösterir.</p></div> : <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2"><Label htmlFor="name">Ad Soyad</Label><Input id="name" required /></div>
              <div className="space-y-2"><Label htmlFor="email">E-posta</Label><Input id="email" type="email" required /></div>
              <div className="space-y-2"><Label htmlFor="product">İlgilenilen Ürün <span className="text-muted-foreground">(opsiyonel)</span></Label><Input id="product" /></div>
              <div className="space-y-2"><Label htmlFor="message">Kısa Mesaj <span className="text-muted-foreground">(opsiyonel)</span></Label><Textarea id="message" rows={4} /></div>
              <p className="text-xs leading-5 text-muted-foreground">Seçilen konu: <span className="font-medium text-foreground">{selected}</span>. Sağlık geçmişi veya klinik belge paylaşmayın.</p>
              <Button type="submit" className="w-full">Talep Akışını Başlat</Button>
            </form>}
          </CardContent>
        </Card>
      </section>

      <section className="border-t border-border/60 bg-card px-4 py-10"><div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3"><div><p className="font-medium">1. Konunuzu seçin</p><p className="mt-1 text-sm text-muted-foreground">İhtiyacınıza uygun destek alanını belirleyin.</p></div><div><p className="font-medium">2. Kısa bir talep bırakın</p><p className="mt-1 text-sm text-muted-foreground">Yalnızca iletişim ve ürün bilgisi paylaşın.</p></div><div><p className="font-medium">3. Sonraki adımı öğrenin</p><p className="mt-1 text-sm text-muted-foreground">Hizmet kapsamı netleştiğinde sizinle iletişime geçilir.</p></div></div></section>
    </main>
  )
}
