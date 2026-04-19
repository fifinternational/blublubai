import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  try {
    const supabase = createServerClient()
    
    const { data: company, error } = await supabase
      .from('companies')
      .select('*')
      .eq('symbol', params.symbol)
      .single()

    if (error) {
      console.error(`Error fetching company ${params.symbol}:`, error)
      return NextResponse.json(
        { error: 'Company not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(company)
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
