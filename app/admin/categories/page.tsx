import { deleteCategory, saveCategory } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { Area, Check, Field } from "@/components/admin/Fields";
import { SiteImage } from "@/components/SiteImage";
import { getCategories } from "@/lib/data";
import type { Category } from "@/lib/types";

function CategoryForm({ category }: { category?: Category }) {
  return (
    <form action={saveCategory} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name (English)" name="name_en" defaultValue={category?.name_en} required />
        <Field label="Name (Punjabi)" name="name_pa" defaultValue={category?.name_pa} />
        <Field label="Slug" name="slug" defaultValue={category?.slug} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={category?.sort_order ?? 0} />
      </div>
      <Area label="Description (English)" name="description_en" defaultValue={category?.description_en} />
      <Area label="Description (Punjabi)" name="description_pa" defaultValue={category?.description_pa} />
      <label className="grid gap-1 text-sm font-bold">
        Image
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <Check label="Published" name="published" defaultChecked={category?.published ?? true} />
      <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
        {category ? "Save category" : "Add category"}
      </SubmitButton>
    </form>
  );
}

export default async function AdminCategoriesPage() {
  const categories = await getCategories(true);

  return (
    <div className="grid gap-5">
      <section className="grid gap-3">
        <h2 className="text-xl font-extrabold">Add category</h2>
        <CategoryForm />
      </section>
      {categories.map((category) => (
        <section key={category.id} className="bg-card shadow-card grid gap-3 rounded-[22px] border border-line p-4">
          <div className="flex items-center gap-3">
            <SiteImage path={category.image_path} alt={category.name_en} className="h-16 w-16 rounded-xl object-cover" />
            <h2 className="text-lg font-extrabold">{category.name_en}</h2>
          </div>
          <CategoryForm category={category} />
          <form action={deleteCategory}>
            <input type="hidden" name="id" value={category.id} />
            <SubmitButton pendingLabel="Deleting…" className="text-sm font-extrabold text-peach-ink">
              Delete category
            </SubmitButton>
          </form>
        </section>
      ))}
    </div>
  );
}
