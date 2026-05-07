
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error("Supabase URL not found. Did you forget to add NEXT_PUBLIC_SUPABASE_URL to your .env.local file?");
}
if (!supabaseAnonKey) {
  throw new Error("Supabase anon key not found. Did you forget to add NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file?");
}

// Define a type for your database schema if you have one generated (e.g., via supabase gen types typescript)
// For now, we'll use a generic type.
// export type Database = { /* your schema here */ PublicTableNameOrOptions };
// export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Using a generic client for now
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);
