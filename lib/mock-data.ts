// Mock data for KozmoProof prototype

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  skinType: string
  ingredients: Ingredient[]
  benefits: string[]
  claims: string[]
  usage: string
  certifications: string[]
  image: string
  trendyolLink: string
  hepsiburadaLink: string
  amazonLink: string
  kozmoScore: number
  qrScans: number
  ingredientViews: number
  faqClicks: number
  marketplaceClicks: number
  trustEngagementRate: number
}

export interface Ingredient {
  name: string
  description: string
}

export interface Interaction {
  id: string
  productId: string
  type: 'qr_scan' | 'ingredient_view' | 'faq_click' | 'marketplace_click'
  detail: string
  timestamp: Date
}

export interface DailyStats {
  date: string
  qrScans: number
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'PureGlow SPF 50+ Güneş Kremi',
    brand: 'PureGlow',
    category: 'Güneş Koruma',
    skinType: 'Tüm Cilt Tipleri',
    ingredients: [
      { name: 'Niacinamide', description: 'Cilt tonunu eşitlemeye ve cilt bariyerini desteklemeye yardımcı olur.' },
      { name: 'Panthenol', description: 'Cildi yatıştırmaya ve nem dengesini desteklemeye yardımcı olur.' },
      { name: 'Zinc Oxide', description: 'Güneş korumasına destek sağlayan mineral filtrelerden biridir.' },
      { name: 'Hyaluronic Acid', description: 'Cildin nem tutma kapasitesini destekler.' },
    ],
    benefits: ['SPF 50+ koruma', 'Nemlendirici etki', 'Hafif doku', 'Beyaz iz bırakmaz'],
    claims: ['Dermatolojik olarak test edilmiştir', 'Vegan formül', 'Hassas ciltler için uygundur'],
    usage: 'Güneşe çıkmadan 15-20 dakika önce cildinize uygulayın. Her 2 saatte bir yenileyin.',
    certifications: ['Dermatolojik Test', 'Vegan Sertifikası', 'Cruelty-Free'],
    image: '/products/sunscreen.jpg',
    trendyolLink: 'https://trendyol.com',
    hepsiburadaLink: 'https://hepsiburada.com',
    amazonLink: 'https://amazon.com.tr',
    kozmoScore: 84,
    qrScans: 186,
    ingredientViews: 92,
    faqClicks: 61,
    marketplaceClicks: 38,
    trustEngagementRate: 41,
  },
  {
    id: '2',
    name: 'DermaCalm Barrier Repair Cream',
    brand: 'DermaCalm',
    category: 'Nemlendirici',
    skinType: 'Kuru ve Hassas Ciltler',
    ingredients: [
      { name: 'Ceramide NP', description: 'Cilt bariyerini güçlendirmeye yardımcı olur.' },
      { name: 'Squalane', description: 'Cildi yumuşatmaya ve nem kaybını önlemeye yardımcı olur.' },
      { name: 'Centella Asiatica', description: 'Cildi yatıştırmaya ve onarım sürecini desteklemeye yardımcı olur.' },
    ],
    benefits: ['Bariyer onarımı', 'Yoğun nemlendirme', 'Yatıştırıcı etki'],
    claims: ['Hipoalerjenik', 'Parfümsüz', 'Sensitive serisi'],
    usage: 'Temizlenmiş cilde sabah ve akşam uygulayın.',
    certifications: ['Dermatolojik Test', 'Hipoalerjenik Onayı'],
    image: '/products/barrier-cream.jpg',
    trendyolLink: 'https://trendyol.com',
    hepsiburadaLink: 'https://hepsiburada.com',
    amazonLink: 'https://amazon.com.tr',
    kozmoScore: 78,
    qrScans: 142,
    ingredientViews: 68,
    faqClicks: 45,
    marketplaceClicks: 32,
    trustEngagementRate: 36,
  },
  {
    id: '3',
    name: 'ClearBalance Gentle Cleansing Gel',
    brand: 'ClearBalance',
    category: 'Temizleyici',
    skinType: 'Karma ve Yağlı Ciltler',
    ingredients: [
      { name: 'Salicylic Acid', description: 'Gözenekleri temizlemeye ve siyah nokta oluşumunu azaltmaya yardımcı olur.' },
      { name: 'Tea Tree Oil', description: 'Antimikrobiyal özellikleri ile cildi arındırmaya yardımcı olur.' },
      { name: 'Aloe Vera', description: 'Cildi yatıştırmaya ve nem dengesini korumaya yardımcı olur.' },
    ],
    benefits: ['Derin temizlik', 'Gözenek arındırma', 'Yağ dengeleme'],
    claims: ['pH dengeli', 'Alkol içermez', 'Günlük kullanıma uygun'],
    usage: 'Sabah ve akşam ıslak cilde masaj yaparak uygulayın, ılık suyla durulayın.',
    certifications: ['Dermatolojik Test'],
    image: '/products/cleansing-gel.jpg',
    trendyolLink: 'https://trendyol.com',
    hepsiburadaLink: 'https://hepsiburada.com',
    amazonLink: 'https://amazon.com.tr',
    kozmoScore: 82,
    qrScans: 100,
    ingredientViews: 54,
    faqClicks: 38,
    marketplaceClicks: 26,
    trustEngagementRate: 32,
  },
]

export const mockInteractions: Interaction[] = [
  { id: '1', productId: '1', type: 'qr_scan', detail: 'QR kod tarandı', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
  { id: '2', productId: '1', type: 'ingredient_view', detail: 'Niacinamide içeriği görüntülendi', timestamp: new Date(Date.now() - 1000 * 60 * 15) },
  { id: '3', productId: '2', type: 'faq_click', detail: 'FAQ bölümü açıldı', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
  { id: '4', productId: '1', type: 'marketplace_click', detail: 'Trendyol butonuna tıklandı', timestamp: new Date(Date.now() - 1000 * 60 * 45) },
  { id: '5', productId: '3', type: 'qr_scan', detail: 'QR kod tarandı', timestamp: new Date(Date.now() - 1000 * 60 * 60) },
]

export const mockDailyStats: DailyStats[] = [
  { date: 'Pzt', qrScans: 45 },
  { date: 'Sal', qrScans: 62 },
  { date: 'Çar', qrScans: 58 },
  { date: 'Per', qrScans: 71 },
  { date: 'Cum', qrScans: 85 },
  { date: 'Cmt', qrScans: 54 },
  { date: 'Paz', qrScans: 53 },
]

export const mockFAQs = [
  { question: 'Bu ürün hangi cilt tipi için uygundur?', answer: 'Tüm cilt tipleri için uygundur, ancak özellikle güneş koruması arayan kişiler için idealdir.' },
  { question: 'Gündüz kullanılabilir mi?', answer: 'Evet, gündüz güneş ışınlarına maruz kalmadan önce kullanılması önerilir.' },
  { question: 'Hassas ciltler kullanabilir mi?', answer: 'Evet, dermatolojik olarak test edilmiş ve hassas ciltler için uygundur.' },
  { question: 'Makyaj altına uygulanabilir mi?', answer: 'Evet, hafif formülü sayesinde makyaj altına rahatlıkla uygulanabilir.' },
  { question: 'Ne sıklıkla kullanılmalıdır?', answer: 'Her gün, güneşe çıkmadan önce uygulanmalı ve her 2 saatte bir yenilenmelidir.' },
]

export const mockClaimGuard = {
  original: 'Sivilceleri tedavi eder.',
  warning: 'Bu ifade medikal claim gibi algılanabilir.',
  safe: 'Sivilceye eğilimli ciltlerde bakım rutinini desteklemeye yardımcı olur.',
}

export const mockMarketplaceSEO = {
  trendyolTitle: 'PureGlow SPF 50+ Güneş Kremi 50ml - Mineral Filtre, Vegan, Hassas Ciltler İçin',
  hepsiburadaDesc: 'PureGlow SPF 50+ Güneş Kremi, yüksek koruma faktörü ile cildinizi zararlı güneş ışınlarından korur. Niacinamide ve Hyaluronic Acid içeriği ile nemlendirirken, Zinc Oxide mineral filtre ile güvenli koruma sağlar. Dermatolojik olarak test edilmiş, vegan formül.',
  amazonBullets: [
    'SPF 50+ yüksek güneş koruması',
    'Mineral filtre (Zinc Oxide) içerir',
    'Niacinamide ile cilt tonu eşitleme',
    'Hyaluronic Acid ile nemlendirme',
    'Vegan ve cruelty-free formül',
  ],
  keywords: ['güneş kremi', 'spf 50', 'mineral filtre', 'vegan güneş kremi', 'hassas cilt', 'niacinamide', 'hyaluronic acid'],
}

export const mockSocialContent = {
  instagramCaption: 'Güneşin tadını çıkarırken cildinizi koruyun! ☀️ PureGlow SPF 50+ ile hem koruma hem bakım bir arada. Mineral filtre formülü ile hassas ciltler için bile güvenli. #PureGlow #GüneşKoruma #CiltBakımı',
  reelsHook: 'Güneş kreminde aradığınız her şey tek üründe! 👀',
  videoScript: 'Merhaba! Bugün size güneş korumasında yeni favorimi tanıtıyorum. PureGlow SPF 50 - mineral filtre, vegan formül ve Niacinamide içeriği ile hem koruma hem bakım. Hafif dokusu ile makyaj altına bile ideal!',
  hashtags: ['#GüneşKremi', '#SPF50', '#CiltBakımı', '#VeganKozmetik', '#PureGlow', '#MineralFiltre', '#SummerSkincare'],
}

export const mockProductAnalytics = {
  mostViewedIngredient: 'Niacinamide',
  mostClickedFAQ: 'Hassas ciltler kullanabilir mi?',
  marketplaceDistribution: {
    trendyol: 52,
    hepsiburada: 31,
    amazon: 17,
  },
  dailyScans: [
    { date: '1 May', scans: 22 },
    { date: '2 May', scans: 28 },
    { date: '3 May', scans: 31 },
    { date: '4 May', scans: 25 },
    { date: '5 May', scans: 35 },
    { date: '6 May', scans: 24 },
    { date: '7 May', scans: 21 },
  ],
  ingredientViewCounts: [
    { name: 'Niacinamide', views: 42 },
    { name: 'Hyaluronic Acid', views: 28 },
    { name: 'Zinc Oxide', views: 15 },
    { name: 'Panthenol', views: 7 },
  ],
  faqClickCounts: [
    { question: 'Hassas ciltler kullanabilir mi?', clicks: 24 },
    { question: 'Gündüz kullanılabilir mi?', clicks: 18 },
    { question: 'Makyaj altına uygulanabilir mi?', clicks: 12 },
    { question: 'Ne sıklıkla kullanılmalıdır?', clicks: 7 },
  ],
}
