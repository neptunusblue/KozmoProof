'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  QrCode,
  Eye,
  HelpCircle,
  ShoppingCart,
  TrendingUp,
  Sparkles,
  ExternalLink,
  Lightbulb,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import { mockProducts, mockProductAnalytics } from '@/lib/mock-data'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const product = mockProducts[0]

const kpiCards = [
  {
    title: 'QR Tarama',
    value: product.qrScans,
    icon: QrCode,
    color: 'bg-chart-1/10 text-chart-1',
  },
  {
    title: 'İçerik Görüntüleme',
    value: product.ingredientViews,
    icon: Eye,
    color: 'bg-chart-2/10 text-chart-2',
  },
  {
    title: 'FAQ Tıklama',
    value: product.faqClicks,
    icon: HelpCircle,
    color: 'bg-chart-3/10 text-chart-3',
  },
  {
    title: 'Pazaryeri Tıklama',
    value: product.marketplaceClicks,
    icon: ShoppingCart,
    color: 'bg-chart-4/10 text-chart-4',
  },
  {
    title: 'Trust Rate',
    value: `%${product.trustEngagementRate}`,
    icon: TrendingUp,
    color: 'bg-chart-5/10 text-chart-5',
  },
]

const conversionFunnel = [
  { label: 'QR Scan', value: 186, icon: QrCode, percentage: 100 },
  { label: 'Ingredient View', value: 92, icon: Eye, percentage: 49 },
  { label: 'FAQ Click', value: 61, icon: HelpCircle, percentage: 33 },
  { label: 'Marketplace Click', value: 38, icon: ShoppingCart, percentage: 20 },
]

const dailyScansConfig = {
  scans: {
    label: 'QR Tarama',
    color: 'var(--chart-1)',
  },
}

const ingredientViewsConfig = {
  views: {
    label: 'Görüntüleme',
    color: 'var(--chart-2)',
  },
}

const pieColors = ['#c4917a', '#7ab5c4', '#a8c47a']

const marketplaceData = [
  { name: 'Trendyol', value: mockProductAnalytics.marketplaceDistribution.trendyol },
  { name: 'Hepsiburada', value: mockProductAnalytics.marketplaceDistribution.hepsiburada },
  { name: 'Amazon', value: mockProductAnalytics.marketplaceDistribution.amazon },
]

const insights = [
  {
    icon: Eye,
    title: 'En Popüler İçerik',
    text: 'Niacinamide en çok görüntülenen içerik oldu',
    type: 'success',
  },
  {
    icon: HelpCircle,
    title: 'En Merak Edilen Soru',
    text: '"Hassas ciltler kullanabilir mi?" en çok tıklanan soru',
    type: 'info',
  },
  {
    icon: ShoppingCart,
    title: 'Lider Pazaryeri',
    text: 'Pazaryeri tıklamalarının %52\'si Trendyol\'a yönlendi',
    type: 'success',
  },
]

export default function AnalyticsPage() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 rounded-xl overflow-hidden bg-muted shrink-0 shadow-sm border border-border/50">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Ürün Analitiği</h1>
            <p className="text-muted-foreground mt-0.5 flex items-center gap-2">
              <span>{product.name}</span>
              <Badge variant="outline" className="bg-primary/5 border-primary/20">
                <Sparkles className="h-3 w-3 mr-1 text-primary" />
                {product.kozmoScore}/100
              </Badge>
            </p>
          </div>
        </div>
        <Link href={`/passport/${product.id}`}>
          <Button variant="outline" className="gap-2">
            <ExternalLink className="h-4 w-4" />
            Ürün Pasaportunu Gör
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title} className="border-border/50 overflow-hidden">
            <CardContent className="pt-5 pb-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpi.color} shadow-sm`}>
                  <kpi.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{kpi.title}</p>
                  <p className="text-2xl font-bold tracking-tight">{kpi.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Conversion Funnel */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
          <CardDescription>Kullanıcı yolculuğu dönüşüm aşamaları</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-stretch justify-between gap-3">
            {conversionFunnel.map((step, index) => (
              <div key={step.label} className="flex items-center gap-2 flex-1">
                <div className="flex-1 rounded-xl border border-border/50 bg-gradient-to-br from-muted/50 to-transparent p-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mx-auto shadow-sm">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="mt-3 text-2xl font-bold">{step.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{step.label}</p>
                  <div className="mt-2 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${step.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">%{step.percentage}</p>
                </div>
                {index < conversionFunnel.length - 1 && (
                  <ChevronRight className="h-5 w-5 text-muted-foreground/50 hidden sm:block shrink-0" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Genel Dönüşüm Oranı (QR → Marketplace)</span>
            <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
              <TrendingUp className="h-3 w-3 mr-1" />
              %20.4
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-primary/5 to-transparent">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Lightbulb className="h-4 w-4 text-primary" />
            </div>
            AI İçgörüleri
          </CardTitle>
          <CardDescription>KozmoProof analiz sonuçları</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="rounded-xl bg-card p-4 border border-border/50 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <insight.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{insight.title}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {insight.text}
                </p>
              </div>
            ))}
          </div>

          {/* Recommendation */}
          <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 shrink-0">
                <Sparkles className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-700">Öneri</h4>
                <p className="text-sm text-amber-700/80 mt-1">
                  Ürün pasaportunda hassas cilt uygunluğu bilgisini daha yukarı taşıyın. 
                  Bu içerik en çok ilgi çeken konulardan biri ve dönüşüm oranını artırabilir.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* QR Scans by Day */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Günlük QR Taramaları</CardTitle>
            <CardDescription>Son 7 günün tarama verileri</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={dailyScansConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockProductAnalytics.dailyScans}>
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="scans"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2.5}
                    dot={{ fill: 'var(--color-chart-1)', strokeWidth: 0, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Most Viewed Ingredients */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>En Çok Görüntülenen İçerikler</CardTitle>
            <CardDescription>İçerik görüntüleme dağılımı</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={ingredientViewsConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockProductAnalytics.ingredientViewCounts} layout="vertical">
                  <XAxis
                    type="number"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                    width={100}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="views"
                    fill="var(--color-chart-2)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Most Clicked FAQs */}
        <Card className="border-border/50 lg:col-span-2">
          <CardHeader>
            <CardTitle>En Çok Tıklanan Sorular</CardTitle>
            <CardDescription>FAQ etkileşim verileri</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockProductAnalytics.faqClickCounts.map((faq, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold shrink-0 shadow-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{faq.question}</p>
                    <div className="mt-2 h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-chart-3 rounded-full transition-all"
                        style={{ width: `${(faq.clicks / mockProductAnalytics.faqClickCounts[0].clicks) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Badge variant="secondary" className="shrink-0 tabular-nums">
                    {faq.clicks} tıklama
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Marketplace Click Distribution */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Pazaryeri Dağılımı</CardTitle>
            <CardDescription>Tıklama oranları</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={marketplaceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {marketplaceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {marketplaceData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: pieColors[index] }}
                    />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold tabular-nums">%{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
