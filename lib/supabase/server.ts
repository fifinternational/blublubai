import { createRouteHandlerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function createServerClient() {
  return createRouteHandlerClient({
    cookies
  })
}
