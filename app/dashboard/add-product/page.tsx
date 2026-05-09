'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Sparkles, Upload, Loader2, CheckCircle2, Package, FileText, Link2, ChevronRight } from 'lucide-react'

const categories = [
  'Güneş Koruma',
  'Nemlendirici',
  'Temizleyici',
  'Serum',
  'Maske',
  'Göz Bakımı',
  'Dudak Bakımı',
  'Vücut Bakımı',
]

const skinTypes = [
  'Tüm Cilt Tipleri',
  'Kuru Ciltler',
  'Yağlı Ciltler',
  'Karma Ciltler',
  'Hassas Ciltler',
  'Normal Ciltler',
]

const steps = [
  { id: 1, title: 'Ürün Bilgisi', icon: Package },
  { id: 2, title: 'İçerik ve İddialar', icon: FileText },
  { id: 3, title: 'Sertifika ve Linkler', icon: Link2 },
]

const loadingSteps = [
  'AI içerikleri analiz ediyor...',
  'Claim Guard kontrolü yapılıyor...',
  'Pazaryeri SEO çıktıları hazırlanıyor...',
  'QR ürün pasaportu oluşturuluyor...',
]

export default function AddProductPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0)
  const [formData, setFormData] = useState({
    productName: '',
    brandName: '',
    category: '',
    skinType: '',
    ingredients: '',
    benefits: '',
    claims: '',
    usage: '',
    certifications: '',
    trendyolLink: '',
    hepsiburadaLink: '',
    amazonLink: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string) => (value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    setLoadingStep(0)
    
    for (let i = 0; i < loadingSteps.length; i++) {
      setLoadingStep(i)
      await new Promise((resolve) => setTimeout(resolve, 800))
    }
    
    setIsGenerating(false)
    router.push('/dashboard/ai-results')
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  // Calculate preview score based on filled fields
  const filledFields = Object.values(formData).filter(v => v.length > 0).length
  const estimatedScore = Math.min(95, 50 + Math.floor(filledFields * 3.5))

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Yeni KozmoProof Ürün Pasaportu Oluştur</h1>
        <p className="text-muted-foreground mt-1">
          Ürün bilgilerini girin, AI tüm içerikleri sizin için oluşturacak.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-2xl">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                    currentStep >= step.id
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 w-16 sm:w-24 mx-2 transition-all ${
                    currentStep > step.id ? 'bg-primary' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>{steps[currentStep - 1].title}</CardTitle>
              <CardDescription>
                {currentStep === 1 && 'Ürününüz hakkında temel bilgileri girin.'}
                {currentStep === 2 && 'İçerik, fayda ve iddiaları belirtin.'}
                {currentStep === 3 && 'Sertifikalar ve pazaryeri linklerini ekleyin.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Product Info */}
              {currentStep === 1 && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="productName">Ürün Adı</Label>
                      <Input
                        id="productName"
                        name="productName"
                        placeholder="örn: PureGlow SPF 50+ Güneş Kremi"
                        value={formData.productName}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brandName">Marka Adı</Label>
                      <Input
                        id="brandName"
                        name="brandName"
                        placeholder="örn: PureGlow"
                        value={formData.brandName}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Ürün Kategorisi</Label>
                      <Select onValueChange={handleSelectChange('category')} value={formData.category}>
                        <SelectTrigger>
                          <SelectValue placeholder="Kategori seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Hedef Cilt Tipi</Label>
                      <Select onValueChange={handleSelectChange('skinType')} value={formData.skinType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Cilt tipi seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          {skinTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Ürün Görseli</Label>
                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/30">
                      <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                      <p className="mt-3 text-sm font-medium">
                        Görsel yüklemek için tıklayın veya sürükleyip bırakın
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG, WEBP (max 5MB)
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Step 2: Ingredients & Claims */}
              {currentStep === 2 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="ingredients">Ana İçerikler</Label>
                    <Textarea
                      id="ingredients"
                      name="ingredients"
                      placeholder="örn: Niacinamide, Hyaluronic Acid, Zinc Oxide, Panthenol..."
                      value={formData.ingredients}
                      onChange={handleInputChange}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground">
                      Virgülle ayırarak ana aktif içerikleri yazın. AI bunları tüketici dostu açıklamalara dönüştürecek.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="benefits">Ürün Faydaları</Label>
                    <Textarea
                      id="benefits"
                      name="benefits"
                      placeholder="örn: SPF 50+ koruma, Nemlendirici etki, Hafif doku..."
                      value={formData.benefits}
                      onChange={handleInputChange}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="claims">Ürün İddiaları</Label>
                    <Textarea
                      id="claims"
                      name="claims"
                      placeholder="örn: Dermatolojik olarak test edilmiştir, Vegan formül..."
                      value={formData.claims}
                      onChange={handleInputChange}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground">
                      AI, Claim Guard ile riskli ifadeleri tespit edip güvenli alternatifler önerecektir.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="usage">Kullanım Talimatı</Label>
                    <Textarea
                      id="usage"
                      name="usage"
                      placeholder="örn: Güneşe çıkmadan 15-20 dakika önce cildinize uygulayın..."
                      value={formData.usage}
                      onChange={handleInputChange}
                      rows={2}
                    />
                  </div>
                </>
              )}

              {/* Step 3: Certifications & Links */}
              {currentStep === 3 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="certifications">Sertifikalar</Label>
                    <Input
                      id="certifications"
                      name="certifications"
                      placeholder="örn: Dermatolojik Test, Vegan Sertifikası, Cruelty-Free"
                      value={formData.certifications}
                      onChange={handleInputChange}
                    />
                    <p className="text-xs text-muted-foreground">
                      Virgülle ayırarak sertifikaları yazın.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h3 className="font-semibold mb-4">Pazaryeri Linkleri</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="trendyolLink">Trendyol Ürün Linki</Label>
                        <Input
                          id="trendyolLink"
                          name="trendyolLink"
                          placeholder="https://trendyol.com/..."
                          value={formData.trendyolLink}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hepsiburadaLink">Hepsiburada Ürün Linki</Label>
                        <Input
                          id="hepsiburadaLink"
                          name="hepsiburadaLink"
                          placeholder="https://hepsiburada.com/..."
                          value={formData.hepsiburadaLink}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amazonLink">Amazon Ürün Linki</Label>
                        <Input
                          id="amazonLink"
                          name="amazonLink"
                          placeholder="https://amazon.com.tr/..."
                          value={formData.amazonLink}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  Geri
                </Button>
                {currentStep < 3 ? (
                  <Button onClick={nextStep} className="gap-1">
                    İleri
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {loadingSteps[loadingStep]}
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Generate KozmoProof
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-1">
          <Card className="border-border/50 sticky top-6">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                Canlı Önizleme
              </CardTitle>
              <CardDescription>Ürün pasaportu önizlemesi</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Preview Card */}
              <div className="rounded-xl border border-border/50 bg-muted/30 p-4 space-y-4">
                <div className="aspect-square w-full max-w-[120px] mx-auto rounded-xl bg-muted flex items-center justify-center">
                  <Package className="h-12 w-12 text-muted-foreground/50" />
                </div>

                <div className="text-center space-y-1">
                  <p className="text-xs text-muted-foreground">
                    {formData.brandName || 'Marka Adı'}
                  </p>
                  <h3 className="font-semibold text-sm">
                    {formData.productName || 'Ürün Adı'}
                  </h3>
                </div>

                <div className="flex justify-center gap-2">
                  {formData.category && (
                    <Badge variant="secondary" className="text-xs">
                      {formData.category}
                    </Badge>
                  )}
                  {formData.skinType && (
                    <Badge variant="outline" className="text-xs">
                      {formData.skinType}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Estimated KozmoScore */}
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Tahmini KozmoScore</p>
                    <p className="text-2xl font-bold text-primary">{estimatedScore}/100</p>
                  </div>
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Daha fazla bilgi ekleyerek skorunuzu yükseltin.
                </p>
              </div>

              {/* Filled Fields Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Doluluk Oranı</span>
                  <span className="font-medium">{filledFields}/12 alan</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${(filledFields / 12) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
