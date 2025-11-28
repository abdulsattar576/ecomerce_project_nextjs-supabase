"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type ResetPasswordError = {
  errors: {
    password?: string[];
    confirmPassword?: string[];
    formErrors?: string[];
  };
  success: boolean;
};

export async function RESET_PASSWORD_ACTION(
  prevState: ResetPasswordError,
  formData: FormData
): Promise<ResetPasswordError> {
  try {
    const validatedFields = resetPasswordSchema.safeParse({
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        success: false,
      };
    }

    const { password } = validatedFields.data;

    const supabase = await createClient();

    // Update the user's password
    const { error } = await supabase.auth.updateUser({
      password: password,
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
    console.error("Reset password error:", error);
    return {
      errors: {
        formErrors: ["An unexpected error occurred. Please try again."],
      },
      success: false,
    };
  }
}