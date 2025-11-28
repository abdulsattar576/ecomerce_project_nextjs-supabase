// lib/supabase/getCurrentUser.ts
import { createClient } from "@/lib/supabase/server";
import { User } from "@supabase/supabase-js";

export interface CurrentUser {
  user: User;
  role: string | null;
  
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Check if profile already exists
  const { data: existingProfile } = await supabase
    .from("profile")
    .select("id")
    .eq("id", user.id)
    .single();

  if (!existingProfile) {
    // Create profile for first-time login
    const { data, error } = await supabase.from("profile").insert({
      id: user.id,
      role: "user", // or default role
      full_name: user.user_metadata.full_name ?? "",
      email: user.email,
    });

    if (error) {
      console.error("Error creating profile:", error);
    }
  }

  // Fetch role from profiles table
  const { data: profile } = await supabase
    .from("profile")
    .select("role")
    .eq("id", user.id)
    .single();

  return { user, role: profile?.role ?? null };
}
