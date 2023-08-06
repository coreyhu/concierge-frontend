import { SupabaseClient } from '@supabase/supabase-js'

const getUserProfile = async (client: SupabaseClient) => {
  const { data: profile } = await client.from('profiles').select('*')
  if (profile) {
    return profile
  } else {
    // TODO: handle error
    return null
  }
}

export { getUserProfile }
