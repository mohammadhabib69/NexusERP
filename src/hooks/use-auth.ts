"use client";

import { useRouter } from "next/navigation";
import React from "react";

import { createClient } from "@/lib/supabase/client";

export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string | null;
  organizationId?: string;
  roleSlug?: string;
}

export function useAuth() {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const router = useRouter();
  const supabase = createClient();

  React.useEffect(() => {
    async function getUser() {
      const {
        data: { user: supaUser },
      } = await supabase.auth.getUser();

      if (!supaUser) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      // Fetch extended user data from our database
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser({
          id: supaUser.id,
          email: supaUser.email ?? "",
          firstName: data.firstName,
          lastName: data.lastName,
          avatarUrl: data.avatarUrl,
          organizationId: data.organizationId,
          roleSlug: data.roleSlug,
        });
      } else {
        setUser({
          id: supaUser.id,
          email: supaUser.email ?? "",
        });
      }
      setIsLoading(false);
    }

    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          setUser(null);
          setIsLoading(false);
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  const signOut = React.useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push("/login");
    router.refresh();
  }, [supabase, router]);

  return { user, isLoading, signOut };
}
