import type { Metadata } from "next";
import { LoginStage } from "@/features/admin/auth/LoginStage";
import {
  getAdminOwnerEmail,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Vault Gate · Admin Studio",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string;
    error?: string;
    mfa?: string;
  }>;
}) {
  const params = await searchParams;
  const safeNext =
    params.next && params.next.startsWith("/admin") ? params.next : "/admin";

  return (
    <LoginStage
      configured={isSupabaseConfigured()}
      ownerEmailHint={getAdminOwnerEmail()}
      nextPath={safeNext}
      initialError={params.error}
      forceMfa={params.mfa === "required"}
    />
  );
}
