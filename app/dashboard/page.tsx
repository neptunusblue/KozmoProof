'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Package,
  QrCode,
  MousePointer,
  TrendingUp,
  ArrowRight,
  Eye,
  Sparkles,
  Lightbulb,
  ChevronRight,
  ShoppingCart,
  HelpCircle,
} from 'lucide-react'
import { mockProducts, mockInteractions, mockDailyStats } from '@/lib/mock-data'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'

const kpiCards = [
  {
    title: 'Aktif Ürünler',
    value: '3',
    icon: Package,
    change: '+1 bu ay',
    trend: 'up',
  },
  {
    title: 'QR Taramaları',
    value: '428',
    icon: QrCode,
    change: '+12% bu hafta',
    trend: 'up',
  },
  {
    title: 'Pazaryeri Tıklamaları',
    value: '96',
    icon: MousePointer,
    change: '+8% bu hafta',
    trend: 'up',
  },
  {
    title: 'Trust Engagement',
    value: '%34',
    icon: TrendingUp,
    change: '+2.5% bu hafta',
    trend: 'up',
  },
]

const conversionFunnel = [
  { label: 'QR Scan', value: 186, icon: QrCode },
  { label: 'Ingredient View', value: 92, icon: Eye },
  { label: 'FAQ Click', value: 61, icon: HelpCircle },
  { label: 'Marketplace Click', value: 38, icon: ShoppingCart },
]

const insights = [
  {
    icon: Eye,
    text: 'Kullanıcıların en çok görüntülediği içerik:',
    highlight: 'Niacinamide',
  },
  {
    icon: ShoppingCart,
    text: 'En güçlü pazaryeri yönlendirmesi:',
    highlight: 'Trendyol',
  },
  {
    icon: TrendingUp,
    text: 'Trust engagement oranı bu hafta',
    highlight: '%2.5 arttı',
  },
  {
    icon: Lightbulb,
    text: 'Öneri: Sertifika bilgilerini daha görünür yapmak',
    highlight: 'dönüşüm niyetini artırabilir',
  },
]

const chartConfig = {
  qrScans: {
    label: 'QR Taramaları',
    color: 'var(--chart-1)',
  },
}

export default function DashboardPage() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title} className="relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/80">
            <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-primary/5" />
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight">{kpi.value}</p>
                  <div className="mt-2 flex items-center gap-1">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0 text-xs">
                      {kpi.change}
                    </Badge>
                  </div>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 shadow-sm">
                  <kpi.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Insights Section */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-primary/5 to-transparent">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            KozmoProof Insights
          </CardTitle>
          <CardDescription>AI destekli pazarlama içgörüleri</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl bg-card p-4 border border-border/50 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                  <insight.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.text}{' '}
                    <span className="font-semibold text-foreground">{insight.highlight}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Conversion Funnel */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
          <CardDescription>Kullanıcı yolculuğu dönüşüm oranları</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {conversionFunnel.map((step, index) => (
              <div key={step.label} className="flex items-center gap-2 sm:gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-sm">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <p className="mt-3 text-2xl font-bold">{step.value}</p>
                  <p className="text-xs text-muted-foreground text-center">{step.label}</p>
                </div>
                {index < conversionFunnel.length - 1 && (
                  <ChevronRight className="h-5 w-5 text-muted-foreground/50 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-border/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Genel Dönüşüm Oranı (QR → Marketplace)</span>
              <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0">
                %20.4
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Product Performance Table */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Ürün Performansı</CardTitle>
                <CardDescription>Aktif ürünlerin KozmoProof metrikleri</CardDescription>
              </div>
              <Link href="/dashboard/products">
                <Button variant="ghost" size="sm" className="gap-1">
                  Tümünü Gör
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ürün</TableHead>
                  <TableHead className="text-right">QR Tarama</TableHead>
                  <TableHead className="text-right">Şeffaflık Skoru</TableHead>
                  <TableHead className="text-right">Trust Rate</TableHead>
                  <TableHead className="text-right">İşlem</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.brand}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">{product.qrScans}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-primary/5 border-primary/20">
                        {product.kozmoScore}/100
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary">%{product.trustEngagementRate}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/dashboard/analytics?product=${product.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Interactions */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Son Etkileşimler</CardTitle>
            <CardDescription>Gerçek zamanlı kullanıcı aktivitesi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockInteractions.map((interaction) => (
                <div key={interaction.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/30">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-card shadow-sm border border-border/50">
                    {interaction.type === 'qr_scan' && <QrCode className="h-4 w-4 text-chart-1" />}
                    {interaction.type === 'ingredient_view' && <Eye className="h-4 w-4 text-chart-2" />}
                    {interaction.type === 'faq_click' && <MousePointer className="h-4 w-4 text-chart-3" />}
                    {interaction.type === 'marketplace_click' && <TrendingUp className="h-4 w-4 text-chart-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{interaction.detail}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatTimeAgo(interaction.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* QR Scans Chart */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Haftalık QR Taramaları</CardTitle>
          <CardDescription>Son 7 günün QR tarama verileri</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDailyStats}>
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
                <Bar 
                  dataKey="qrScans" 
                  fill="var(--color-chart-1)" 
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  
  if (diffMins < 1) return 'Az önce'
  if (diffMins < 60) return `${diffMins} dakika önce`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours} saat önce`
  return `${Math.floor(diffHours / 24)} gün önce`
}
