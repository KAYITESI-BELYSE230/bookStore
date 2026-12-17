"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { AdminShell } from "@/components/admin-shell";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const { session, loading, profile, profileLoading, profileError } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !session) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, session, router, pathname]);

  if (loading || !session || profileLoading) return null;
  if (profileError || !profile) {
    return (
      <p className="admin-access-message admin-access-error" role="alert">
        {profileError || "Could not load your profile."}
      </p>
    );
  }
  if (profile.role !== "admin") {
    return (
      <main className="admin-denied">
        <section>
          <p className="admin-eyebrow">Admin workspace</p>
          <h1>Access denied</h1>
          <p>This area is available only to administrators.</p>
          <Link className="admin-button" href="/">Return to books</Link>
        </section>
      </main>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
