import { createClient } from "@supabase/supabase-js";

// Admin client with service role key — bypasses RLS.
// Use ONLY in server-side code (API routes, server actions).
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key || url === "your-supabase-url-here") {
    // Return a dummy client during build when env vars aren't set
    return createClient(
      "https://placeholder.supabase.co",
      "placeholder-key",
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      },
    );
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
