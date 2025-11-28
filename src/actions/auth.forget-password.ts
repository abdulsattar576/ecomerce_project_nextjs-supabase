"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export type ForgotPasswordError = {
  errors: {
    email?: string[];
    formErrors?: string[];
  };
  success: boolean;
  message?: string;
};

export async function FORGOT_PASSWORD_ACTION(
  prevState: ForgotPasswordError,
  formData: FormData
): Promise<ForgotPasswordError> {
  try {
    const validatedFields = forgotPasswordSchema.safeParse({
      email: formData.get("email"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        success: false,
      };
    }

    const { email } = validatedFields.data;

    const supabase = await createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`,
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
      message: "If an account exists with this email, you will receive a password reset link.",
    };
  } catch (error) {
    console.error("Forgot password error:", error);
    return {
      errors: {
        formErrors: ["An unexpected error occurred. Please try again."],
      },
      success: false,
    };
  }
}