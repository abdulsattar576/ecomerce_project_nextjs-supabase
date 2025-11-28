"use server";
import { revalidatePath } from "next/cache";
import z from "zod";
import { AuthenticationError } from "./auth.sign-up";
import { createClient } from "@/lib/supabase/server";
// SIGN IN ACTION
const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})
export async function SIGN_IN_ACTION(
  prevState: AuthenticationError,
  formData: FormData
): Promise<AuthenticationError> {
  try {
    const validatedFields = signInSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        success: false,
      };
    }

    const { email, password } = validatedFields.data;

    const supabase = await createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return {
        errors: {
          formErrors: [error.message],
        },
        success: false,
      };
    }

    revalidatePath("/", "layout");
    
    return {
      errors: {},
      success: true,
    };
  } catch (error) {
    console.error("Sign in error:", error);
    return {
      errors: {
        formErrors: ["An unexpected error occurred. Please try again."],
      },
      success: false,
    };
  }
}