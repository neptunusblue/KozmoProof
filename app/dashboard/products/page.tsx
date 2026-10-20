import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PlusCircle, Eye, BarChart3, QrCode, Sparkles, CheckCircle2, FileText, Activity } from 'lucide-react'
import { mockProducts } from '@/lib/mock-data'

export default function ProductsPage() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Ürünler</h1>
          <p className="text-muted-foreground">KozmoProof ürün pasaportlarınızı yönetin.</p>
        </div>
        <Link href="/dashboard/add-product">
          <Button className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Yeni Ürün Ekle
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mockProducts.map((product) => (
          <Card key={product.id} className="group relative overflow-hidden border-border/50 transition-all hover:shadow-lg hover:border-primary/20">
            {/* Product Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted to-muted/50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              {/* Şeffaflık Skoru Badge */}
              <div className="absolute top-3 left-3">
                <Badge className="bg-card/95 text-foreground shadow-lg border border-border/50 gap-1.5 px-2.5 py-1">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <span className="font-semibold">{product.kozmoScore}/100</span>
                </Badge>
              </div>
              {/* Category Badge */}
              <div className="absolute top-3 right-3">
                <Badge variant="secondary" className="bg-card/95 shadow-lg border border-border/50">
                  {product.category}
                </Badge>
              </div>
            </div>

            <CardHeader className="pb-2">
              <div>
                <p className="text-sm text-muted-foreground">{product.brand}</p>
                <CardTitle className="text-lg mt-0.5 line-clamp-1">{product.name}</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Status Badges */}
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="outline" className="gap-1 text-xs bg-green-500/5 border-green-500/20 text-green-600">
                  <CheckCircle2 className="h-3 w-3" />
                  Aktif Pasaport
                </Badge>
                <Badge variant="outline" className="gap-1 text-xs bg-primary/5 border-primary/20 text-primary">
                  <Sparkles className="h-3 w-3" />
                  AI İçerik Hazır
                </Badge>
                <Badge variant="outline" className="gap-1 text-xs bg-chart-2/10 border-chart-2/20 text-chart-2">
                  <Activity className="h-3 w-3" />
                  Analitik Aktif
                </Badge>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 py-3 border-y border-border/50">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                    <QrCode className="h-3 w-3" />
                    <span>QR</span>
                  </div>
                  <p className="font-bold text-lg">{product.qrScans}</p>
                </div>
                <div className="text-center border-x border-border/50">
                  <div className="text-xs text-muted-foreground mb-1">Trust</div>
                  <p className="font-bold text-lg">%{product.trustEngagementRate}</p>
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground mb-1">Clicks</div>
                  <p className="font-bold text-lg">{product.marketplaceClicks}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <Link href={`/passport/${product.id}`}>
                  <Button variant="outline" size="sm" className="w-full gap-1 text-xs h-9">
                    <Eye className="h-3.5 w-3.5" />
                    Pasaport
                  </Button>
                </Link>
                <Link href={`/dashboard/analytics?product=${product.id}`}>
                  <Button variant="outline" size="sm" className="w-full gap-1 text-xs h-9">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Analitik
                  </Button>
                </Link>
                <Link href="/dashboard/ai-results">
                  <Button variant="outline" size="sm" className="w-full gap-1 text-xs h-9">
                    <FileText className="h-3.5 w-3.5" />
                    İçerikler
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
