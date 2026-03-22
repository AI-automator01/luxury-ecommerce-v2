import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// This 'if' check is the "Observable" way to debug the connection
if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase environment variables are missing! Check your v0 settings.")
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
)