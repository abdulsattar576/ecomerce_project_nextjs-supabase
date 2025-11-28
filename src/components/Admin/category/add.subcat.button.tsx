"use client";

import { addSubCategoryAction, subCategory } from "@/actions/admin/category/add.subcate.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { useActionState, useState } from "react";

const InitialState: subCategory = {
  errors: {},
  success: false,
};

type AddSubCategoryProps = {
  parentId: number | null;
};

const AddSubCategory = ({ parentId }: AddSubCategoryProps) => {
  const [showForm, setShowForm] = useState(false);
  const [state, formAction] = useActionState(addSubCategoryAction, InitialState);

  return (
    <div className="flex flex-col">
      {/* Plus icon button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
      >
        <Plus size={16} />
      </button>

      {/* Form */}
      {showForm && (
        <form
          action={formAction}
          className="flex flex-col gap-3 mt-2 p-4 bg-gray-50 border border-gray-200 rounded-md shadow-sm w-full max-w-md"
        >
          <Input
            placeholder="Subcategory Name"
            name="name"
            required
            className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />

          <Input
            placeholder="Slug"
            name="slug"
            required
            className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />

          {/* Hidden parent_id for form */}
          <Input type="hidden" name="parent_id" value={String(parentId)} />

          <Button className="bg-blue-600 hover:bg-blue-700 transition" type="submit">
            Submit
          </Button>

          {/* Success message */}
          {state.success && (
            <p className="text-green-600 text-sm mt-1">Subcategory added!</p>
          )}

          {/* Errors */}
          {Object.keys(state.errors).length > 0 && (
            <ul className="text-red-600 text-sm mt-1">
              {Object.entries(state.errors).map(([key, msg]) => (
                <li key={key}>{msg}</li>
              ))}
            </ul>
          )}
          {state.errors.formErrors && (
            <p className="text-red-600 text-sm mt-1">{state.errors.formErrors}</p>
          )}
        </form>
      )}
    </div>
  );
};

export default AddSubCategory;
