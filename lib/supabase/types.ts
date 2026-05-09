export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      brands: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          brand_id: string
          name: string
          category: string
          skin_type: string
          ingredients: Json
          benefits: string[]
          claims: string[]
          usage_instructions: string
          certifications: string[]
          image_url: string | null
          trendyol_link: string | null
          hepsiburada_link: string | null
          amazon_link: string | null
          kozmo_score: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          name: string
          category: string
          skin_type: string
          ingredients?: Json
          benefits?: string[]
          claims?: string[]
          usage_instructions?: string
          certifications?: string[]
          image_url?: string | null
          trendyol_link?: string | null
          hepsiburada_link?: string | null
          amazon_link?: string | null
          kozmo_score?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          name?: string
          category?: string
          skin_type?: string
          ingredients?: Json
          benefits?: string[]
          claims?: string[]
          usage_instructions?: string
          certifications?: string[]
          image_url?: string | null
          trendyol_link?: string | null
          hepsiburada_link?: string | null
          amazon_link?: string | null
          kozmo_score?: number
          created_at?: string
          updated_at?: string
        }
      }
      generated_contents: {
        Row: {
          id: string
          product_id: string
          content_type: 'ingredient_decoder' | 'claim_guard' | 'marketplace_seo' | 'social_media' | 'faq'
          content: Json
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          content_type: 'ingredient_decoder' | 'claim_guard' | 'marketplace_seo' | 'social_media' | 'faq'
          content: Json
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          content_type?: 'ingredient_decoder' | 'claim_guard' | 'marketplace_seo' | 'social_media' | 'faq'
          content?: Json
          created_at?: string
        }
      }
      proof_pages: {
        Row: {
          id: string
          product_id: string
          slug: string
          is_active: boolean
          qr_code_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          slug: string
          is_active?: boolean
          qr_code_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          slug?: string
          is_active?: boolean
          qr_code_url?: string | null
          created_at?: string
        }
      }
      analytics_events: {
        Row: {
          id: string
          product_id: string
          event_type: 'qr_scan' | 'ingredient_view' | 'faq_click' | 'marketplace_click'
          event_data: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          event_type: 'qr_scan' | 'ingredient_view' | 'faq_click' | 'marketplace_click'
          event_data?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          event_type?: 'qr_scan' | 'ingredient_view' | 'faq_click' | 'marketplace_click'
          event_data?: Json | null
          created_at?: string
        }
      }
    }
  }
}

// Helper types for easier usage
export type Brand = Database['public']['Tables']['brands']['Row']
export type Product = Database['public']['Tables']['products']['Row']
export type GeneratedContent = Database['public']['Tables']['generated_contents']['Row']
export type ProofPage = Database['public']['Tables']['proof_pages']['Row']
export type AnalyticsEvent = Database['public']['Tables']['analytics_events']['Row']

export type ProductInsert = Database['public']['Tables']['products']['Insert']
export type AnalyticsEventInsert = Database['public']['Tables']['analytics_events']['Insert']

export interface Ingredient {
  name: string
  description: string
  category?: string
}

export interface ProductWithBrand extends Product {
  brands: Brand
}
