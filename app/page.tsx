import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Sparkles,
  Shield,
  QrCode,
  Search,
  BarChart3,
  ArrowRight,
  AlertTriangle,
  ShoppingCart,
  Users,
  ChevronRight,
  CheckCircle2,
  Eye,
  Play,
} from 'lucide-react'
import { mockProducts } from '@/lib/mock-data'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm">
              <Sparkles className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">KozmoProof</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                Demo Dashboard
              </Button>
            </Link>
            <Link href="/passport/1">
              <Button size="sm" className="gap-1.5">
                Ürün Pasaportu
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[600px] w-[600px] translate-x-1/4 -translate-y-1/4 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/4 translate-y-1/4 rounded-full bg-accent/40 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-6 gap-2 px-4 py-1.5 bg-card shadow-sm border-border/50">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Destekli Kozmetik Pazarlama Platformu
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Kozmetik Ürünlerinde Güveni{' '}
              <span className="text-primary">Satışa Dönüştürün</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty max-w-2xl mx-auto">
              AI destekli dijital ürün pasaportu, claim-safe içerik ve pazaryeri pazarlama motoru ile
              tüketici güvenini ölçülebilir pazarlama performansına dönüştürün.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20">
                  Demo Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/passport/1">
                <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                  <QrCode className="h-4 w-4" />
                  Ürün Pasaportunu Gör
                </Button>
              </Link>
            </div>
          </div>

          {/* Demo Preview */}
          <div className="mt-16 mx-auto max-w-5xl">
            <div className="relative rounded-2xl border border-border/50 bg-card/50 shadow-2xl shadow-primary/5 overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              <div className="relative p-3 sm:p-4">
                {/* Browser Bar */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 mb-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 text-center text-xs text-muted-foreground">
                    kozmoproof.app/dashboard
                  </div>
                </div>
                {/* Dashboard Preview */}
                <div className="grid grid-cols-4 gap-3 sm:gap-4">
                  {/* KPI Cards */}
                  {[
                    { label: 'Aktif Ürünler', value: '3', icon: '📦' },
                    { label: 'QR Taramaları', value: '428', icon: '📱' },
                    { label: 'Pazaryeri Clicks', value: '96', icon: '🛒' },
                    { label: 'Trust Rate', value: '%34', icon: '📈' },
                  ].map((kpi) => (
                    <div key={kpi.label} className="rounded-xl bg-card p-3 sm:p-4 border border-border/50">
                      <div className="text-lg sm:text-2xl mb-1">{kpi.icon}</div>
                      <p className="text-lg sm:text-2xl font-bold">{kpi.value}</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">{kpi.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Problem</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Kozmetik Sektöründe Güven Sorunu
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Markalar ve tüketiciler arasındaki güven açığını kapatıyoruz.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm transition-all hover:shadow-lg hover:border-destructive/20">
              <CardContent className="pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 shadow-sm">
                  <AlertTriangle className="h-7 w-7 text-destructive" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  İçerik Anlaşılmıyor
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Tüketici ürün içeriklerini anlamakta zorlanıyor. Teknik terminoloji ve uzun içerik listeleri güven oluşturmuyor.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm transition-all hover:shadow-lg hover:border-destructive/20">
              <CardContent className="pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 shadow-sm">
                  <ShoppingCart className="h-7 w-7 text-destructive" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  Yetersiz Açıklamalar
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Pazaryeri açıklamaları güven oluşturmakta yetersiz kalıyor. Standart şablonlar satın alma kararını olumsuz etkiliyor.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm transition-all hover:shadow-lg hover:border-destructive/20 sm:col-span-2 lg:col-span-1">
              <CardContent className="pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 shadow-sm">
                  <Users className="h-7 w-7 text-destructive" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  Ölçüm Zorluğu
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Markalar dijital etkileşimi ölçmekte zorlanıyor. Hangi içeriğin güven oluşturduğunu bilmek imkansız.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Nasıl Çalışır?</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              5 Adımda Güveni Satışa Dönüştürün
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Ürün şeffaflığını ölçülebilir pazarlama performansına dönüştürün.
            </p>
          </div>
          <div className="mt-16">
            <div className="grid gap-6 lg:grid-cols-5">
              {[
                { step: 1, title: 'Ürün Bilgisi', desc: 'Marka ürün bilgisini girer', icon: '📝' },
                { step: 2, title: 'AI Analizi', desc: 'AI içerikleri sadeleştirir', icon: '🤖' },
                { step: 3, title: 'QR Pasaport', desc: 'Dijital pasaport oluşur', icon: '📱' },
                { step: 4, title: 'Tüketici Erişimi', desc: 'Tüketici ürünü tanır', icon: '👤' },
                { step: 5, title: 'Veri Analizi', desc: 'Marka verileri ölçer', icon: '📊' },
              ].map((item, index) => (
                <div key={item.step} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
                      {item.icon}
                    </div>
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-card border border-border text-sm font-semibold -translate-y-4">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  {index < 4 && (
                    <div className="absolute top-8 left-full hidden h-0.5 w-full -translate-x-1/2 bg-gradient-to-r from-primary/50 to-border lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Özellikler</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              KozmoProof Özellikleri
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Güçlü AI araçları ile kozmetik pazarlamanızı dönüştürün.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Ingredient Decoder',
                desc: 'Teknik içerik isimlerini tüketicinin anlayacağı sade ve güvenilir açıklamalara dönüştürür.',
              },
              {
                icon: Shield,
                title: 'Claim Guard',
                desc: 'Riskli ifadeleri tespit eder ve yasal açıdan güvenli alternatifler önerir.',
              },
              {
                icon: QrCode,
                title: 'QR Product Passport',
                desc: 'Her ürün için taranabilir, mobil uyumlu dijital ürün pasaportu oluşturur.',
              },
              {
                icon: Search,
                title: 'Marketplace SEO Engine',
                desc: 'Trendyol, Hepsiburada ve Amazon için optimize edilmiş ürün açıklamaları üretir.',
              },
              {
                icon: BarChart3,
                title: 'Trust Analytics',
                desc: 'QR taramaları, içerik görüntülemeleri ve pazaryeri tıklamalarını ölçer.',
              },
              {
                icon: Eye,
                title: 'Conversion Funnel',
                desc: 'Kullanıcı yolculuğunu takip eder ve dönüşüm oranlarını analiz eder.',
              },
            ].map((feature) => (
              <Card key={feature.title} className="group relative overflow-hidden border-border/50 transition-all hover:border-primary/30 hover:shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20 shadow-sm">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Preview Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <Badge variant="secondary" className="mb-4">Demo</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ürün Pasaportunu Keşfedin
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Gerçek ürün pasaportlarını mobil cihazınızda deneyimleyin.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {mockProducts.map((product) => (
              <Link key={product.id} href={`/passport/${product.id}`} className="group">
                <Card className="overflow-hidden border-border/50 transition-all hover:shadow-xl hover:border-primary/30">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-card/95 text-foreground shadow-lg border border-border/50 gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        {product.kozmoScore}/100
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-sm text-muted-foreground">{product.brand}</p>
                    <h3 className="font-semibold mt-0.5 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <QrCode className="h-4 w-4" />
                        {product.qrScans} tarama
                      </span>
                      <span>•</span>
                      <span>%{product.trustEngagementRate} trust</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-primary font-medium group-hover:underline">
                        Pasaportu Gör
                      </span>
                      <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-primary/5 via-primary/5 to-accent/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              KozmoProof Demo Prototipini Keşfet
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tüm özellikleri interaktif demo ile deneyimleyin.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
                  Dashboard&apos;a Git
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/passport/1">
                <Button variant="outline" size="lg" className="gap-2">
                  <QrCode className="h-4 w-4" />
                  Ürün Pasaportunu İncele
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm">
                <Sparkles className="h-4.5 w-4.5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">KozmoProof</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2024 KozmoProof. Dijital Pazarlama Yarışması Demo Prototipi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
