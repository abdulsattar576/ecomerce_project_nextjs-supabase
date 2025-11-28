import { createClient } from "./clilent";
import { CurrentUser } from "./get-user";

const GetUserClient = async (): Promise<CurrentUser | null> => {
  const supabase = await createClient();

  // Get logged-in user from Supabase Auth
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError) {
    console.error("Auth error:", authError);
    return null;
  }

  if (!user) return null;

  // Check if profile exists in 'profile' table
  const { data: existingProfile, error: profileError } = await supabase
    .from("profile")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError && profileError.code !== "PGRST116") {
    // PGRST116 = no rows found, which is fine
    console.error("Error fetching profile:", profileError);
    return null;
  }

  let role = existingProfile?.role;

  // If profile does not exist, create it
  if (!existingProfile) {
    const { data: newProfile, error: insertError } = await supabase.from("profile").insert({
      id: user.id,
      role: "user", // default role
      full_name: user.user_metadata?.full_name ?? "",
      email: user.email,
    }).select().single(); // select() to return inserted row

    if (insertError) {
      console.error("Error creating profile:", insertError);
    } else {
      role = newProfile?.role;
    }
  }

  return { user, role };
};

export default GetUserClient;
