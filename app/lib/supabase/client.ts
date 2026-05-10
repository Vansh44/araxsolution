import { createBrowserClient } from "@supabase/ssr";

let client: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url === "your-supabase-url-here") {
    // Return a dummy client during build/prerender when env vars aren't set.
    // This prevents the "Invalid supabaseUrl" crash during `next build`.
    // At runtime in the browser, real env vars will be injected.
    return createBrowserClient(
      "https://placeholder.supabase.co",
      "placeholder-key",
    );
  }

  client = createBrowserClient(url, key);
  return client;
}
