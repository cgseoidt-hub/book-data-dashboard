import { createClient } from "@supabase/supabase-js";

export function createSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "SUPABASE_URL과 SUPABASE_PUBLISHABLE_KEY를 .env.local에 설정하세요.",
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
