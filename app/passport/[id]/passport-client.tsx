'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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
  Package,
} from 'lucide-react'
import { useAnalyticsTracker } from './passport-analytics'
import type { ProductWithBrand, Ingredient } from '@/lib/supabase/types'

interface PassportClientProps {
  product: ProductWithBrand
  faqs: { question: string; answer: string }[]
  ingredients: Ingredient[]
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

export function PassportClient({ product, faqs, ingredients }: PassportClientProps) {
  const { trackEvent } = useAnalyticsTracker({ productId: product.id })
  const [trackedIngredients, setTrackedIngredients] = useState(false)

  // Track ingredient view on mount (once)
  useEffect(() => {
    if (!trackedIngredients && ingredients.length > 0) {
      trackEvent('ingredient_view', { count: ingredients.length })
      setTrackedIngredients(true)
    }
  }, [trackEvent, ingredients.length, trackedIngredients])

  const handleFaqClick = (question: string) => {
    trackEvent('faq_click', { question })
  }

  const handleMarketplaceClick = (marketplace: string, link: string) => {
    trackEvent('marketplace_click', { marketplace, link })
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
            Onayli Pasaport
          </Badge>
        </div>
      </header>

      <main className="pb-32">
        {/* Product Hero */}
        <div className="relative bg-gradient-to-b from-muted/50 via-muted/30 to-background px-4 pt-6 pb-8">
          <div className="mx-auto max-w-lg">
            {/* Product Image */}
            <div className="aspect-square w-full max-w-[260px] mx-auto rounded-3xl bg-card border border-border/50 shadow-xl overflow-hidden relative">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted">
                  <Package className="h-24 w-24 text-muted-foreground/30" />
                </div>
              )}
              {/* KozmoScore Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-center gap-2 rounded-2xl bg-card/95 backdrop-blur-sm px-4 py-3 shadow-lg border border-border/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">KozmoScore</p>
                    <p className="text-xl font-bold text-primary">{product.kozmo_score}/100</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground font-medium">{product.brands?.name}</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-balance">
                {product.name}
              </h1>
            </div>

            {/* Trust Badges */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {product.claims?.map((claim: string, index: number) => (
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
        <div className="mx-auto max-w-lg px-4 space-y-4">
          {/* Bu urun ne ise yarar? */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Info className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Bu urun ne ise yarar?</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {product.name}, {product.skin_type?.toLowerCase()} icin tasarlanmis premium bir {product.category?.toLowerCase()} urunudur.
              {product.benefits?.length > 0 && ` ${product.benefits.join(', ')} gibi faydalar saglar.`}
            </p>
          </section>

          {/* Icerik Aciklamalari */}
          {ingredients.length > 0 && (
            <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Icerik Aciklamalari</h2>
              </div>
              <div className="space-y-3">
                {ingredients.map((ingredient, index) => {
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
          )}

          {/* Nasil Kullanilir? */}
          {product.usage_instructions && (
            <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <ChevronRight className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Nasil Kullanilir?</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{product.usage_instructions}</p>
            </section>
          )}

          {/* Kimler Icin Uygun? */}
          <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Heart className="h-4 w-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Kimler Icin Uygun?</h2>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                {product.skin_type}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                {product.category === 'Gunes Koruma' ? 'Gunes korumasi arayanlar' : 'Gunluk bakim rutini isteyenler'}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                Hafif formul tercih edenler
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                Vegan ve cruelty-free urun tercih edenler
              </li>
            </ul>
          </section>

          {/* Sik Sorulan Sorular */}
          {faqs.length > 0 && (
            <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Sik Sorulan Sorular</h2>
              </div>
              <Accordion type="single" collapsible className="w-full space-y-2">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="rounded-xl border border-border/50 bg-muted/30 px-4 data-[state=open]:bg-muted/50"
                  >
                    <AccordionTrigger 
                      className="text-left text-sm hover:no-underline py-3.5"
                      onClick={() => handleFaqClick(faq.question)}
                    >
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* Sertifikalar */}
          {product.certifications?.length > 0 && (
            <section className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Sertifikalar</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((cert: string, index: number) => (
                  <Badge key={index} variant="outline" className="gap-1.5 py-1.5 px-3 bg-green-500/5 border-green-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    {cert}
                  </Badge>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Fixed Marketplace Buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto max-w-lg p-4 space-y-3">
          <p className="text-xs text-muted-foreground text-center font-medium">
            Satin almak icin pazaryeri secin
          </p>
          <div className="grid grid-cols-3 gap-2">
            {product.trendyol_link && (
              <a 
                href={product.trendyol_link} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => handleMarketplaceClick('trendyol', product.trendyol_link!)}
              >
                <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-orange-500/5 border-orange-500/20 hover:bg-orange-500/10">
                  <ExternalLink className="h-4 w-4 text-orange-600" />
                  <span className="text-xs font-medium">Trendyol</span>
                </Button>
              </a>
            )}
            {product.hepsiburada_link && (
              <a 
                href={product.hepsiburada_link} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => handleMarketplaceClick('hepsiburada', product.hepsiburada_link!)}
              >
                <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-amber-500/5 border-amber-500/20 hover:bg-amber-500/10">
                  <ExternalLink className="h-4 w-4 text-amber-600" />
                  <span className="text-xs font-medium">Hepsiburada</span>
                </Button>
              </a>
            )}
            {product.amazon_link && (
              <a 
                href={product.amazon_link} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => handleMarketplaceClick('amazon', product.amazon_link!)}
              >
                <Button variant="outline" className="w-full h-12 flex-col gap-0.5 bg-sky-500/5 border-sky-500/20 hover:bg-sky-500/10">
                  <ExternalLink className="h-4 w-4 text-sky-600" />
                  <span className="text-xs font-medium">Amazon</span>
                </Button>
              </a>
            )}
          </div>
          {/* KozmoProof Footer */}
          <div className="flex justify-center pt-1">
            <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              <span>Powered by KozmoProof — AI destekli dijital urun pasaportu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
