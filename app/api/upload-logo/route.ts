import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const supabase = createServerClient()
    const formData = await request.formData()
    
    const file = formData.get('file') as File
    const symbol = formData.get('symbol') as string
    
    if (!file || !symbol) {
      return NextResponse.json(
        { error: 'File and symbol are required' },
        { status: 400 }
      )
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      )
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large (max 2MB)' },
        { status: 400 }
      )
    }

    // Upload to Supabase Storage
    const fileName = `${symbol}.${file.type.split('/')[1]}`
    
    const { error: uploadError } = await supabase.storage
      .from('company-logos')
      .upload(fileName, file, { upsert: true })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return NextResponse.json(
        { error: 'Failed to upload logo' },
        { status: 500 }
      )
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('company-logos')
      .getPublicUrl(fileName)

    // Update database
    const { error: dbError } = await supabase
      .from('companies')
      .update({ logo_url: publicUrl })
      .eq('symbol', symbol)

    if (dbError) {
      console.error('Database update error:', dbError)
      return NextResponse.json(
        { error: 'Failed to update company record' },
        { status: 500 }
      )
    }

    return NextResponse.json({ 
      success: true, 
      logoUrl: publicUrl 
    })

  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
