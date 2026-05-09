'use client'

import { useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

interface AnalyticsTrackerProps {
  productId: string
}

export function useAnalyticsTracker({ productId }: AnalyticsTrackerProps) {
  const trackEvent = useCallback(
    async (eventType: 'ingredient_view' | 'faq_click' | 'marketplace_click', eventData?: Record<string, unknown>) => {
      const supabase = createClient()
      
      await supabase.from('analytics_events').insert({
        product_id: productId,
        event_type: eventType,
        event_data: eventData || null,
      })
    },
    [productId]
  )

  return { trackEvent }
}

// Component wrapper for triggering analytics on mount (ingredient section view)
export function PassportAnalytics({ productId }: { productId: string }) {
  // This component is kept for backwards compatibility
  // The main tracking is now done via useAnalyticsTracker hook
  return null
}
