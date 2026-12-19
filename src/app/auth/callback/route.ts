import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAdminOwnerEmail } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next") ?? "/admin";
  const safeNext = rawNext.startsWith("/admin") ? rawNext : "/admin";

  if (!code) {
    return NextResponse.redirect(
      new URL("/admin/login?error=missing_code", origin)
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(
      new URL("/admin/login?reason=unconfigured", origin)
    );
  }

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) {
    return NextResponse.redirect(
      new URL("/admin/login?error=invalid_link", origin)
    );
  }

  const ownerEmail = getAdminOwnerEmail();
  if (data.user.email?.trim().toLowerCase() !== ownerEmail) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      new URL("/admin/login?error=forbidden", origin)
    );
  }

  const { data: aal } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.nextLevel === "aal2" && aal?.currentLevel !== "aal2") {
    return NextResponse.redirect(
      new URL(`/admin/login?mfa=required&next=${encodeURIComponent(safeNext)}`, origin)
    );
  }

  return NextResponse.redirect(new URL(safeNext, origin));
}
