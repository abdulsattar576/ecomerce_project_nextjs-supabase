export type CategoryRow = {
  id: number;          // bigint → JS me number
  name: string;        // text, not null
  slug: string | null; // text, nullable
  parent_id: number | null; // bigint, nullable
};
