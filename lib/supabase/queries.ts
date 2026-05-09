import { createClient } from './server'
import type { ProductWithBrand, Ingredient, AnalyticsEventInsert } from './types'
import { createClient as createBrowserClient } from './client'

// Server-side queries
export async function getProducts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      brands (*)
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return data as ProductWithBrand[]
}

export async function getProductById(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      brands (*)
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching product:', error)
    return null
  }

  return data as ProductWithBrand
}

export async function getProductBySlug(slug: string) {
  const supabase = await createClient()
  
  // First get the proof page by slug
  const { data: proofPage, error: proofError } = await supabase
    .from('proof_pages')
    .select('product_id')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (proofError || !proofPage) {
    console.error('Error fetching proof page:', proofError)
    return null
  }

  // Then get the product with brand
  return getProductById(proofPage.product_id)
}

export async function getGeneratedContent(productId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('generated_contents')
    .select('*')
    .eq('product_id', productId)

  if (error) {
    console.error('Error fetching generated content:', error)
    return []
  }

  return data
}

export async function getProductAnalytics(productId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('analytics_events')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching analytics:', error)
    return []
  }

  return data
}

export async function getAllAnalytics() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('analytics_events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) {
    console.error('Error fetching all analytics:', error)
    return []
  }

  return data
}

export async function getBrands() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .order('name', { ascending: true })

  if (error) {
    console.error('Error fetching brands:', error)
    return []
  }

  return data
}

export async function getDashboardStats() {
  const supabase = await createClient()
  
  // Get products count
  const { count: productsCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })

  // Get analytics counts
  const { data: analyticsData } = await supabase
    .from('analytics_events')
    .select('event_type')

  const qrScans = analyticsData?.filter(e => e.event_type === 'qr_scan').length || 0
  const ingredientViews = analyticsData?.filter(e => e.event_type === 'ingredient_view').length || 0
  const faqClicks = analyticsData?.filter(e => e.event_type === 'faq_click').length || 0
  const marketplaceClicks = analyticsData?.filter(e => e.event_type === 'marketplace_click').length || 0

  return {
    activeProducts: productsCount || 0,
    totalQrScans: qrScans,
    totalMarketplaceClicks: marketplaceClicks,
    totalIngredientViews: ingredientViews,
    totalFaqClicks: faqClicks,
    trustRate: qrScans > 0 ? Math.round((ingredientViews / qrScans) * 100) : 0,
  }
}

// Client-side functions for tracking events
export function trackEvent(event: Omit<AnalyticsEventInsert, 'id' | 'created_at'>) {
  const supabase = createBrowserClient()
  return supabase.from('analytics_events').insert(event)
}

// Helper to parse ingredients from JSON
export function parseIngredients(ingredients: unknown): Ingredient[] {
  if (!ingredients) return []
  if (Array.isArray(ingredients)) {
    return ingredients as Ingredient[]
  }
  return []
}
