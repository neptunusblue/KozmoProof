import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Sparkles,
  Shield,
  Leaf,
  Heart,
  ExternalLink,
  ChevronRight,
  Droplets,
  Sun,
  CheckCircle2,
  Info,
} from 'lucide-react'
import { mockProducts, mockFAQs } from '@/lib/mock-data'
import { ConsultationWidget } from '@/components/consultation-widget'

interface PageProps {
  params: Promise<{ id: string }>
}

const ingredientIcons: Record<string, { icon: React.ElementType; color: string }> = {
  'Niacinamide': { icon: Sparkles, color: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
  'Panthenol': { icon: Heart, color: 'bg-pink-500/10 text-pink-600 border-pink-500/20' },
  'Zinc Oxide': { icon: Sun, color: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
  'Hyaluronic Acid': { icon: Droplets, color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  'Ceramide NP': { icon: Shield, color: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  'Squalane': { icon: Droplets, color: 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20' },
  'Centella Asiatica': { icon: Leaf, color: 'bg-green-500/10 text-green-600 border-green-500/20' },
  'Salicylic Acid': { icon: Sparkles, color: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
  'Tea Tree Oil': { icon: Leaf, color: 'bg-teal-500/10 text-teal-600 border-teal-500/20' },
  'Aloe Vera': { icon: Leaf, color: 'bg-lime-500/10 text-lime-600 border-lime-500/20' },
}

export default async function ProductPassportPage({ params }: PageProps) {
  const { id } = await params
  const product = mockProducts.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4 max-w-lg mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary shadow-sm">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">KozmoProof</span>
          </Link>
          <Badge variant="outline" className="gap-1 bg-primary/5 border-primary/20">
            <CheckCircle2 className="h-3 w-3 text-green-600" />
            Onaylı Pasaport
          </Badge>
        </div>
      </header>

      <main className="pb-32">
        {/* Product Hero */}
        <div className="relative bg-gradient-to-b from-muted/50 via-muted/30 to-background px-4 pt-6 pb-8">
          <div className="mx-auto max-w-lg">
            {/* Product Image */}
            <div className="aspect-square w-full max-w-[260px] mx-auto rounded-3xl bg-card border border-border/50 shadow-xl overflow-hidden relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {/* Şeffaflık & Doğrulama Skoru Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-center gap-2 rounded-2xl bg-card/95 backdrop-blur-sm px-4 py-3 shadow-lg border border-border/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Şeffaflık & Doğrulama Skoru</p>
                    <p className="text-xl font-bold text-primary">{product.kozmoScore}/100</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground font-medium">{product.brand}</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-balance">
                {product.name}
              </h1>
            </div>

            {/* Trust Badges */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {product.claims.map((claim, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {claim}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="mx-auto max-w-lg px-4 pb-4">
          <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4 text-sm leading-6 text-muted-foreground">
            <p className="font-medium text-foreground">Doğrulama hakkında</p>
            KozmoProof, sunulan ürün bilgileri ile destekleyici kaynakların tutarlılığını gösterir. Resmî ürün onayı veya tıbbi uygunluk belgesi yerine geçmez.
          </div>
        </div>
        <div className="mx-auto max-w-lg px-4 space-y-4">
          {/* Bu ürün ne işe yarar? */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Info className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Bu ürün ne işe yarar?</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {product.name}, {product.skinType.toLowerCase()} için tasarlanmış premium bir {product.category.toLowerCase()} ürünüdür.
              {' '}{product.benefits.join(', ')} gibi faydalar sağlar.
            </p>
          </section>

          {/* İçerik Açıklamaları */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">İçerik Açıklamaları</h2>
            </div>
            <div className="space-y-3">
              {product.ingredients.map((ingredient, index) => {
                const meta = ingredientIcons[ingredient.name] || { icon: Leaf, color: 'bg-muted text-muted-foreground border-border' }
                const Icon = meta.icon
                return (
                  <div
                    key={index}
                    className={`flex gap-3 p-4 rounded-xl border ${meta.color} transition-all`}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${meta.color.split(' ')[0]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground">{ingredient.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {ingredient.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Nasıl Kullanılır? */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Nasıl Kullanılır?</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">{product.usage}</p>
          </section>

          {/* Kimler İçin Uygun? */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Heart className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Kimler İçin Uygun?</h2>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                {product.skinType}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                {product.category === 'Güneş Koruma' ? 'Güneş koruması arayanlar' : 'Günlük bakım rutini isteyenler'}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                Hafif formül tercih edenler
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                Vegan ve cruelty-free ürün tercih edenler
              </li>
            </ul>
          </section>

          {/* Sık Sorulan Sorular */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Info className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Sık Sorulan Sorular</h2>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {mockFAQs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="rounded-xl border border-border/50 bg-muted/30 px-4 data-[state=open]:bg-muted/50"
                >
                  <AccordionTrigger className="text-left text-sm hover:no-underline py-3.5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Sertifikalar */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Sertifikalar</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.certifications.map((cert, index) => (
                <Badge key={index} variant="outline" className="gap-1.5 py-1.5 px-3 bg-green-500/5 border-green-500/20">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                  {cert}
                </Badge>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Marketplace Buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto max-w-lg p-4 space-y-3">
          <p className="text-xs text-muted-foreground text-center font-medium">
            Satın almak için pazaryeri seçin
          </p>
          <div className="grid grid-cols-3 gap-2">
            <a href={product.trendyolLink} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-orange-500/5 border-orange-500/20 hover:bg-orange-500/10">
                <ExternalLink className="h-4 w-4 text-orange-600" />
                <span className="text-xs font-medium">Trendyol</span>
              </Button>
            </a>
            <a href={product.hepsiburadaLink} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-amber-500/5 border-amber-500/20 hover:bg-amber-500/10">
                <ExternalLink className="h-4 w-4 text-amber-600" />
                <span className="text-xs font-medium">Hepsiburada</span>
              </Button>
            </a>
            <a href={product.amazonLink} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-sky-500/5 border-sky-500/20 hover:bg-sky-500/10">
                <ExternalLink className="h-4 w-4 text-sky-600" />
                <span className="text-xs font-medium">Amazon</span>
              </Button>
            </a>
          </div>
          {/* KozmoProof Footer */}
          <div className="flex justify-center pt-1">
            <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              <span>Powered by KozmoProof — AI destekli dijital ürün pasaportu</span>
            </div>
          </div>
        </div>
      </div>
      <ConsultationWidget />
    </div>
  )
}
