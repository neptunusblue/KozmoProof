'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Sparkles,
  Shield,
  Search,
  MessageSquare,
  HelpCircle,
  QrCode,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Droplets,
  Leaf,
  Sun,
  Heart,
} from 'lucide-react'
import {
  mockProducts,
  mockClaimGuard,
  mockMarketplaceSEO,
  mockSocialContent,
  mockFAQs,
} from '@/lib/mock-data'

const product = mockProducts[0]

const ingredientCategories = {
  'Niacinamide': { category: 'Cilt Tonu', icon: Sparkles, color: 'bg-purple-500/10 text-purple-600' },
  'Panthenol': { category: 'Yatıştırıcı', icon: Heart, color: 'bg-pink-500/10 text-pink-600' },
  'Zinc Oxide': { category: 'Mineral Filtre', icon: Sun, color: 'bg-amber-500/10 text-amber-600' },
  'Hyaluronic Acid': { category: 'Nem Desteği', icon: Droplets, color: 'bg-blue-500/10 text-blue-600' },
}

export default function AIResultsPage() {
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({})

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedStates({ ...copiedStates, [key]: true })
    setTimeout(() => {
      setCopiedStates({ ...copiedStates, [key]: false })
    }, 2000)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Ürün Analizi ve Pazarlama Çıktıları</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <span>{product.name}</span>
            <Badge variant="outline" className="bg-primary/5 border-primary/20">
              <Sparkles className="h-3 w-3 mr-1 text-primary" />
              {product.kozmoScore}/100
            </Badge>
          </p>
        </div>
        <Link href={`/passport/${product.id}`}>
          <Button className="gap-2">
            <QrCode className="h-4 w-4" />
            Ürün Pasaportunu Gör
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="ingredients" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 h-auto p-1 bg-muted/50">
          <TabsTrigger value="ingredients" className="gap-1.5 py-2.5">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Ingredients</span>
          </TabsTrigger>
          <TabsTrigger value="claims" className="gap-1.5 py-2.5">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Claims</span>
          </TabsTrigger>
          <TabsTrigger value="seo" className="gap-1.5 py-2.5">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">SEO</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="gap-1.5 py-2.5">
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Social</span>
          </TabsTrigger>
          <TabsTrigger value="faq" className="gap-1.5 py-2.5">
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">FAQ</span>
          </TabsTrigger>
          <TabsTrigger value="passport" className="gap-1.5 py-2.5">
            <QrCode className="h-4 w-4" />
            <span className="hidden sm:inline">Pasaport</span>
          </TabsTrigger>
        </TabsList>

        {/* Ingredient Decoder */}
        <TabsContent value="ingredients" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                Ingredient Decoder
              </CardTitle>
              <CardDescription>
                İçeriklerin tüketici dostu açıklamaları ve kategori etiketleri
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {product.ingredients.map((ingredient) => {
                  const meta = ingredientCategories[ingredient.name as keyof typeof ingredientCategories]
                  const Icon = meta?.icon || Leaf
                  return (
                    <div
                      key={ingredient.name}
                      className="group rounded-xl border border-border/50 bg-card p-5 transition-all hover:shadow-md hover:border-primary/20"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${meta?.color || 'bg-muted'} shrink-0`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-foreground">{ingredient.name}</h4>
                            {meta && (
                              <Badge variant="secondary" className="text-xs">
                                {meta.category}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            {ingredient.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Claim Guard */}
        <TabsContent value="claims" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                Claim Guard
              </CardTitle>
              <CardDescription>
                Riskli ifadelerin analizi ve güvenli alternatifler
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Before/After Comparison */}
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border-2 border-destructive/30 bg-destructive/5 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    </div>
                    <div>
                      <span className="font-semibold text-destructive">Riskli İfade</span>
                      <Badge variant="outline" className="ml-2 text-xs border-destructive/30 text-destructive">
                        Yüksek Risk
                      </Badge>
                    </div>
                  </div>
                  <p className="text-foreground font-medium text-lg">&quot;{mockClaimGuard.original}&quot;</p>
                  <div className="mt-4 p-3 rounded-lg bg-destructive/10">
                    <p className="text-sm text-destructive">
                      <strong>Uyarı:</strong> {mockClaimGuard.warning}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-green-500/30 bg-green-500/5 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <span className="font-semibold text-green-600">Güvenli Alternatif</span>
                      <Badge variant="outline" className="ml-2 text-xs border-green-500/30 text-green-600">
                        Onaylı
                      </Badge>
                    </div>
                  </div>
                  <p className="text-foreground font-medium text-lg">&quot;{mockClaimGuard.safe}&quot;</p>
                  <div className="mt-4 p-3 rounded-lg bg-green-500/10">
                    <p className="text-sm text-green-700">
                      Bu ifade yasal açıdan güvenlidir ve tüketiciyi doğru bilgilendirir.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-4">Onaylı İddialar</h4>
                <div className="flex flex-wrap gap-2">
                  {product.claims.map((claim, index) => (
                    <Badge key={index} variant="outline" className="gap-1.5 py-1.5 px-3 bg-green-500/5 border-green-500/20">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                      {claim}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Marketplace SEO */}
        <TabsContent value="seo" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Search className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Marketplace SEO Engine</CardTitle>
                    <CardDescription>Pazaryerlerine özel optimize içerikler</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="bg-green-500/5 border-green-500/20 text-green-600 gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  SEO Score: 87/100
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Marketplace Cards */}
              <div className="grid gap-4 lg:grid-cols-3">
                {/* Trendyol */}
                <div className="rounded-xl border border-border/50 p-4 bg-orange-500/5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-orange-600">Trendyol</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      onClick={() => handleCopy(mockMarketplaceSEO.trendyolTitle, 'trendyol')}
                    >
                      {copiedStates['trendyol'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-xs">Kopyala</span>
                    </Button>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">
                    {mockMarketplaceSEO.trendyolTitle}
                  </p>
                </div>

                {/* Hepsiburada */}
                <div className="rounded-xl border border-border/50 p-4 bg-amber-500/5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-amber-600">Hepsiburada</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      onClick={() => handleCopy(mockMarketplaceSEO.hepsiburadaDesc, 'hepsiburada')}
                    >
                      {copiedStates['hepsiburada'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-xs">Kopyala</span>
                    </Button>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed line-clamp-4">
                    {mockMarketplaceSEO.hepsiburadaDesc}
                  </p>
                </div>

                {/* Amazon */}
                <div className="rounded-xl border border-border/50 p-4 bg-sky-500/5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-sky-600">Amazon</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      onClick={() => handleCopy(mockMarketplaceSEO.amazonBullets.join('\n'), 'amazon')}
                    >
                      {copiedStates['amazon'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-xs">Kopyala</span>
                    </Button>
                  </div>
                  <ul className="space-y-1.5">
                    {mockMarketplaceSEO.amazonBullets.slice(0, 3).map((bullet, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-sky-600 mt-1">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <h4 className="font-semibold">SEO Anahtar Kelimeler</h4>
                <div className="flex flex-wrap gap-2">
                  {mockMarketplaceSEO.keywords.map((keyword, index) => (
                    <Badge key={index} variant="outline" className="bg-muted/50">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Media Content */}
        <TabsContent value="social" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                Social Media Content
              </CardTitle>
              <CardDescription>
                Sosyal medya için hazır içerikler
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 lg:grid-cols-2">
                {/* Instagram Caption */}
                <div className="rounded-xl border border-border/50 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">Instagram Caption</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      onClick={() => handleCopy(mockSocialContent.instagramCaption, 'instagram')}
                    >
                      {copiedStates['instagram'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-xs">Kopyala</span>
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mockSocialContent.instagramCaption}
                  </p>
                </div>

                {/* Reels Hook */}
                <div className="rounded-xl border border-border/50 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">Reels Hook</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      onClick={() => handleCopy(mockSocialContent.reelsHook, 'reels')}
                    >
                      {copiedStates['reels'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-xs">Kopyala</span>
                    </Button>
                  </div>
                  <p className="text-lg font-medium text-foreground">
                    {mockSocialContent.reelsHook}
                  </p>
                </div>
              </div>

              {/* Video Script */}
              <div className="rounded-xl border border-border/50 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">15 Saniyelik Video Script</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-1"
                    onClick={() => handleCopy(mockSocialContent.videoScript, 'video')}
                  >
                    {copiedStates['video'] ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span className="text-xs">Kopyala</span>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {mockSocialContent.videoScript}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Hashtags</h4>
                <div className="flex flex-wrap gap-2">
                  {mockSocialContent.hashtags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-primary/5">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ Generator */}
        <TabsContent value="faq" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <HelpCircle className="h-5 w-5 text-primary" />
                </div>
                FAQ Generator
              </CardTitle>
              <CardDescription>
                Otomatik oluşturulan sık sorulan sorular
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {mockFAQs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="rounded-xl border border-border/50 bg-muted/30 px-5 data-[state=open]:bg-muted/50"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary shrink-0">
                          {index + 1}
                        </span>
                        <span className="font-medium">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 pl-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        {/* QR Product Passport */}
        <TabsContent value="passport" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <QrCode className="h-5 w-5 text-primary" />
                </div>
                QR Product Passport
              </CardTitle>
              <CardDescription>
                Dijital ürün pasaportu ve QR kodu
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 lg:grid-cols-2">
                {/* QR Code Preview */}
                <div className="flex flex-col items-center text-center p-8 rounded-xl border border-border/50 bg-muted/30">
                  <div className="w-48 h-48 bg-card rounded-2xl flex items-center justify-center border-2 border-dashed border-border shadow-inner">
                    <QrCode className="h-28 w-28 text-foreground/80" />
                  </div>
                  <h3 className="mt-6 font-semibold text-lg">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    KozmoScore: {product.kozmoScore}/100
                  </p>
                  <div className="flex gap-3 mt-6">
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Copy className="h-4 w-4" />
                      QR Kodunu İndir
                    </Button>
                  </div>
                </div>

                {/* Public URL Preview */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-border/50 p-5 bg-muted/30">
                    <h4 className="font-semibold mb-2">Public ProofPage URL</h4>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 text-sm bg-card px-3 py-2 rounded-lg border border-border/50 truncate">
                        kozmoproof.app/passport/{product.id}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopy(`kozmoproof.app/passport/${product.id}`, 'url')}
                      >
                        {copiedStates['url'] ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-border/50">
                    <div className="bg-muted/50 p-3 border-b border-border/50">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1.5">
                          <div className="h-3 w-3 rounded-full bg-red-400" />
                          <div className="h-3 w-3 rounded-full bg-yellow-400" />
                          <div className="h-3 w-3 rounded-full bg-green-400" />
                        </div>
                        <div className="flex-1 text-center">
                          <span className="text-xs text-muted-foreground">kozmoproof.app/passport/1</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <div className="aspect-[9/16] max-h-[300px] mx-auto rounded-lg border border-border/50 overflow-hidden relative">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 flex items-end justify-center pb-8">
                          <div className="text-center">
                            <Badge className="mb-2">KozmoScore {product.kozmoScore}</Badge>
                            <p className="text-sm font-medium">{product.name}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link href={`/passport/${product.id}`} className="block">
                    <Button className="w-full gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Public ProofPage&apos;i Aç
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
