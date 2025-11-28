
"use server";

import { createClient } from "@/lib/supabase/server";
import { CategoryRow } from "./type";
 

export const FetchALlCategory = async (): Promise<CategoryRow[]> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, parent_id")
    .order("id", { ascending: true });

  if (error) {
    console.error("FetchALlCategory error:", error.message);
    return [];
  }

  // ensure plain JS objects with primitives
  return (data ?? []).map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    slug: row.slug !== null ? String(row.slug) : null,
    parent_id: row.parent_id !== null ? Number(row.parent_id) : null,
  }));
};
