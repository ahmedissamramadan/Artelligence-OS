import { createClient } from '@supabase/supabase-js'

// Public client credentials. The anon key is a browser key by design; the database
// grants restrict it to SELECT / INSERT / UPDATE on the two mission-control tables.
export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://tkgojkdqyynvvugmlfcp.supabase.co'

export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
  realtime: { params: { eventsPerSecond: 10 } },
})
