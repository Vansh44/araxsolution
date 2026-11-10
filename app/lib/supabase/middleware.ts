import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Skip Supabase session handling if env vars aren't configured
  if (!url || !key || url === "your-supabase-url-here") {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  // Refresh the session — this is critical for keeping the auth token alive.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Define public dashboard pages (no auth required)
  const isDashboardRoute = request.nextUrl.pathname.startsWith("/dashboard");
  const isLoginPage = request.nextUrl.pathname === "/dashboard/login";
  const isSetupPage = request.nextUrl.pathname === "/dashboard/setup";
  const isAcceptInvitePage =
    request.nextUrl.pathname === "/dashboard/accept-invite";
  const isChangePasswordPage =
    request.nextUrl.pathname === "/dashboard/change-password";
  const isForgotPasswordPage =
    request.nextUrl.pathname === "/dashboard/forgot-password";

  const isPublicDashboardPage =
    isLoginPage ||
    isSetupPage ||
    isAcceptInvitePage ||
    isForgotPasswordPage ||
    isChangePasswordPage;

  // Redirect unauthenticated users to login (except public pages)
  if (isDashboardRoute && !isPublicDashboardPage && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard/login";
    return NextResponse.redirect(redirectUrl);
  }

  // Only users with a profile are dashboard members. Anyone else who has a
  // Supabase account (for example from a direct sign-up) gets no access.
  const needsProfile =
    isLoginPage || (isDashboardRoute && !isPublicDashboardPage);

  if (user && needsProfile) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("must_change_password")
      .eq("id", user.id)
      .maybeSingle();

    // Logged-in members on the login page go straight to the dashboard;
    // non-members stay on it and see a "no access" message.
    if (isLoginPage) {
      if (profile) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/dashboard";
        return NextResponse.redirect(redirectUrl);
      }
      return supabaseResponse;
    }

    if (!profile) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/dashboard/login";
      redirectUrl.search = "?error=no_access";
      return NextResponse.redirect(redirectUrl);
    }

    if (profile.must_change_password) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/dashboard/change-password";
      return NextResponse.redirect(redirectUrl);
    }
  }

  return supabaseResponse;
}
