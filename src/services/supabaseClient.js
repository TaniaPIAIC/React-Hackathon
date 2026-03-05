import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://whsqxiculuybwkkukaed.supabase.co'
const supabaseKey = 'sb_publishable_0HJpWBRye1LUXx0U7rLRnA_Tgx2UJwz'

export const supabase = createClient(supabaseUrl, supabaseKey)