"use server";

import { createClient } from "@/lib/supabase/server";
 import { z } from "zod";

// Schemas
const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

;

// Types
export type AuthenticationError = {
  errors: {
    name?: string[];
    email?: string[];
    password?: string[];
    formErrors?: string[];
  };
  success: boolean;
};

// SIGN UP ACTION
export async function SIGN_UP_ACTION(
  prevState: AuthenticationError,
  formData: FormData
): Promise<AuthenticationError> {
  try {
    // Validate form data
    const validatedFields = signUpSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        success: false,
      };
    }

    const { name, email, password } = validatedFields.data;

    const supabase = await createClient();

    // Sign up the user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
         
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/confirm-email`,
      },
    });

    if (error) {
      return {
        errors: {
          formErrors: [error.message],
        },
        success: false,
      };
    }

     

 
    
    return {
      errors: {},
      success: true,
    };
  } catch (error) {
    console.error("Signup error:", error);
    return {
      errors: {
        formErrors: ["An unexpected error occurred. Please try again."],
      },
      success: false,
    };
  }
}