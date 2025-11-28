 "use server";
import { createClient } from "@/lib/supabase/server";
import z from "zod";

const categorySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug must be at least 2 characters"),
   
});

export type CategoryError = {
  errors: {
    name?: string[];
    slug?: string[];
 
    formErrors?: string[];
  };
  success: boolean;
};

export const AddCategoryAction = async (
  prevState: CategoryError,
  formData: FormData
): Promise<CategoryError> => {
  const name = formData.get("name")?.toString();
  const slug = formData.get("slug")?.toString();
 

  const validated = categorySchema.safeParse({
    name,
    slug,
   

  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      success: false,
    };
  }

  // 

  const supabase = await createClient();

  try {
    const { error } = await supabase.from("categories").insert({
      name,
      slug,
     parent_id: null
    });

    if (error) {
      return {
        errors: { formErrors: [error.message] },
        success: false,
      };
    }
  } catch (err) {
    if (err instanceof Error) {
      return {
        errors: { formErrors: [err.message] },
        success: false,
      };
    }
  }

  return { errors: {}, success: true };
};
