import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (params.id) {
    const supabase = createRouteHandlerClient({ cookies })
    const { data: config, error } = await supabase
      .from('itinerary_configs')
      .select('*')
      .eq('id', params.id)
      .single()
    if (error) console.error(error)

    return NextResponse.json(config)
  }

  // URL to redirect to after sign in process completes
  return NextResponse.json(null)
}
