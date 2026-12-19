import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  getAdminOwnerEmail,
  getSupabasePublicConfig,
} from "@/lib/supabase/config";

function withNoIndex(res: NextResponse): NextResponse {
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return res;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === "/admin/login";
  const cfg = getSupabasePublicConfig();

  if (!cfg) {
    if (isLoginRoute) {
      return withNoIndex(NextResponse.next({ request }));
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("reason", "unconfigured");
    return withNoIndex(NextResponse.redirect(loginUrl));
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(cfg.url, cfg.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        supabaseResponse = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          supabaseResponse.cookies.set(name, value, options);
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ownerEmail = getAdminOwnerEmail();
  const isOwner = Boolean(
    user?.email && user.email.trim().toLowerCase() === ownerEmail
  );

  if (user && !isOwner) {
    await supabase.auth.signOut();
    if (!isLoginRoute) {
      const forbiddenUrl = new URL("/admin/login", request.url);
      forbiddenUrl.searchParams.set("error", "forbidden");
      return withNoIndex(NextResponse.redirect(forbiddenUrl));
    }
    return withNoIndex(supabaseResponse);
  }

  if (!isOwner) {
    if (isLoginRoute) {
      return withNoIndex(supabaseResponse);
    }
    const loginUrl = new URL("/admin/login", request.url);
    if (pathname !== "/admin") {
      loginUrl.searchParams.set("next", pathname);
    }
    return withNoIndex(NextResponse.redirect(loginUrl));
  }

  // Optional TOTP 2FA enforcement when MFA is enrolled on the owner account
  const { data: aal } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const needsMfa =
    aal?.nextLevel === "aal2" && aal?.currentLevel !== "aal2";

  if (needsMfa && !isLoginRoute) {
    const mfaUrl = new URL("/admin/login", request.url);
    mfaUrl.searchParams.set("mfa", "required");
    if (pathname !== "/admin") {
      mfaUrl.searchParams.set("next", pathname);
    }
    return withNoIndex(NextResponse.redirect(mfaUrl));
  }

  if (isLoginRoute && !needsMfa) {
    return withNoIndex(
      NextResponse.redirect(new URL("/admin", request.url))
    );
  }

  return withNoIndex(supabaseResponse);
}

export const config = {
  matcher: ["/admin/:path*"],
};
