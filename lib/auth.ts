import { isSupabaseConfigured } from "./content";

/**
 * Server-side current-user helper. Returns `null` when Supabase isn't wired up
 * (seed-only mode) so pages render the public/guest experience cleanly.
 */
export async function getCurrentUserId(): Promise<string | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const { createClient } = await import("./supabase/server");
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user?.id ?? null;
  } catch {
    return null;
  }
}

export async function getCurrentProfile(): Promise<{
  id: string;
  role: "user" | "admin";
  display_name: string | null;
} | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const { createClient } = await import("./supabase/server");
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase
      .from("profiles")
      .select("id, role, display_name")
      .eq("id", user.id)
      .single();
    return (data as { id: string; role: "user" | "admin"; display_name: string | null } | null) ?? null;
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<boolean> {
  const profile = await getCurrentProfile();
  return profile?.role === "admin";
}
