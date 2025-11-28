import { FetchALlCategory } from "@/services/category.fetch";
import AddSubCategory from "./add.subcat.button";

const FetchCategory = async () => {
  const categories = await FetchALlCategory();
  const parents = categories.filter(cat => cat.parent_id === null);
  const children = categories.filter(cat => cat.parent_id !== null);

  return (
    <section className="w-full flex flex-col gap-4 p-4 max-w-4xl mx-auto">
      {parents.map(parent => (
        <div
          key={parent.id}
          className="flex flex-col gap-2 p-4 rounded-lg border border-gray-200 bg-white shadow-sm"
        >
          <div className="flex justify-between items-center">
            <p className="font-semibold text-gray-800 text-lg">{parent.name}</p>
            <AddSubCategory parentId={parent.id} />
          </div>

          {children.filter(child => child.parent_id === parent.id).length > 0 && (
            <div className="ml-6 flex flex-col gap-2 mt-2">
              {children
                .filter(child => child.parent_id === parent.id)
                .map(sub => (
                  <div
                    key={sub.id}
                    className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-sm border border-gray-200"
                  >
                    {sub.name}
                  </div>
                ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default FetchCategory;
