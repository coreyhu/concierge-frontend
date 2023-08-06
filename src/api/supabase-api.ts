import { SupabaseClient } from '@supabase/supabase-js'

type ProfileSchema = {
  id: string
  username: string
  full_name?: string
  interests?: string[]
  bio?: string
  avatar_url: string
  handle: string
}

const getUserProfile = async ({
  client,
  id,
  username,
}: {
  client: SupabaseClient
  id?: string
  username?: string
}) => {
  const selectPromise = client
    .from('profiles')
    .select('id, username, full_name, interests, bio, avatar_url')
  let filterPromise = selectPromise

  if (id) {
    filterPromise = selectPromise.eq('id', id)
  } else if (username) {
    filterPromise = selectPromise.eq('username', username)
  } else {
    const {
      data: { user },
    } = await client.auth.getUser()
    if (!user) return null
    filterPromise = selectPromise.eq('id', user.id)
  }

  const { data } = await filterPromise.limit(1).maybeSingle()
  const profile = data as ProfileSchema

  if (profile) {
    profile.handle = `@${profile.username}`
    return profile
  } else {
    return null
  }
}

export { getUserProfile, type ProfileSchema }
