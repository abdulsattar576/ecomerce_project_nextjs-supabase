'use server'

import { createClient } from "@/lib/supabase/server"
import z from "zod"

export type subCategory={
   errors:{
      name?:string[],
      slug?:string[],
      formErrors?:string[],
      parent_id?:string[]
   },
   success:boolean
}
const subCategorySchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    slug: z.string().min(2, "Slug must be at least 2 characters"),
    parent_id:z.number()
})
export const addSubCategoryAction = async (
  prevState: subCategory,
  formData: FormData
): Promise<subCategory> => {
    const supabase = await createClient();
    const name = formData.get("name") 
    const slug = formData.get("slug")
    const parent_id = formData.get("parent_id") 
    const parent_idNumber = parent_id ? Number(parent_id) : null;
    const validated = subCategorySchema.safeParse({
        name,
        slug,
        parent_id:parent_idNumber
    })
    if(validated.error){
        return{
            errors:validated.error.flatten().fieldErrors,
            success:false
        }
    }
    if(validated.success){
        try {
            
            const res=await supabase.from("categories").insert({
            name,
            slug,
            parent_id:parent_idNumber
        })
        } catch (error) {
            if(error instanceof Error){
                return{
                    errors:{formErrors:[error.message]},
                    success:false
                }
            }
        }
    }
    return{
        errors:prevState.errors,
        success:false
    }

}