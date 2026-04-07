import { createClient } from '@supabase/supabase-js'

// Production Supabase Configuration
const supabaseUrl = 'https://slqmvyjdmqpbhljctosm.supabase.co'
const supabaseAnonKey = 'sb_publishable_IFj-RUw6xg6mMUUXMu0WqQ_364-hFLZ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth functions
export const signInWithGoogle = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/`
      }
    })
    
    if (error) {
      console.error('Error signing in with Google:', error)
      throw error
    }
    
    return data
  } catch (error) {
    console.error('Google sign-in error:', error)
    throw error
  }
}

export const signOutUser = async () => {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Error signing out:', error)
      throw error
    }
  } catch (error) {
    console.error('Sign-out error:', error)
    throw error
  }
}

export const getCurrentUser = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

export const onAuthStateChange = (callback: (user: any) => void) => {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(session?.user || null)
  })
}

// Database functions
export const saveUserProfile = async (user: any) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        email: user.email,
        display_name: user.user_metadata?.full_name || user.email?.split('@')[0],
        avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture,
        updated_at: new Date().toISOString()
      })
      .select()
    
    if (error) {
      console.error('Error saving user profile:', error)
      throw error
    }
    
    return data
  } catch (error) {
    console.error('Save profile error:', error)
    throw error
  }
}

export const getUserProfile = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) {
      console.error('Error getting user profile:', error)
      return null
    }
    
    return data
  } catch (error) {
    console.error('Get profile error:', error)
    return null
  }
}

export const saveWatchlist = async (userId: string, watchlist: string[]) => {
  try {
    const { data, error } = await supabase
      .from('watchlists')
      .upsert({
        user_id: userId,
        stocks: watchlist,
        updated_at: new Date().toISOString()
      })
      .select()
    
    if (error) {
      console.error('Error saving watchlist:', error)
      throw error
    }
    
    return data
  } catch (error) {
    console.error('Save watchlist error:', error)
    throw error
  }
}

export const getWatchlist = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('watchlists')
      .select('stocks')
      .eq('user_id', userId)
      .single()
    
    if (error) {
      console.error('Error getting watchlist:', error)
      return []
    }
    
    return data?.stocks || []
  } catch (error) {
    console.error('Get watchlist error:', error)
    return []
  }
}
