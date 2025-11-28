"use server";

import { createClient } from "@/lib/supabase/server";
 
import { redirect } from "next/navigation";

export async function SIGN_OUT_ACTION() {
  const supabase = await createClient();
  
  const { error } = await supabase.auth.signOut();
  
  if (error) {
    console.error("Error signing out:", error);
  }

 
  redirect("/sign-in");
}