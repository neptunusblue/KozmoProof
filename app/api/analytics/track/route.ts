import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { product_id, event_type, event_data } = body

    if (!product_id || !event_type) {
      return NextResponse.json(
        { error: 'product_id and event_type are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('analytics_events')
      .insert({
        product_id,
        event_type,
        event_data: event_data || null,
      })
      .select()
      .single()

    if (error) {
      console.error('Error tracking event:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Error in track API:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
