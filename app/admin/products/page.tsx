import { deleteProduct, saveProduct } from "@/app/admin/actions";
import { PendingLink } from "@/components/PendingLink";
import { SubmitButton } from "@/components/SubmitButton";
import { Area, Check, Field } from "@/components/admin/Fields";
import { getCategories, getProducts } from "@/lib/data";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts({ includeHidden: true }),
    getCategories(true),
  ]);

  return (
    <div className="grid gap-5">
      <section className="grid gap-3">
        <h2 className="text-xl font-extrabold">Add product</h2>
        <form action={saveProduct} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Name (English)" name="name_en" required />
            <Field label="Name (Punjabi)" name="name_pa" />
            <label className="grid gap-1 text-sm font-bold">
              Category
              <select name="category_id" required className="rounded-xl border border-line bg-white px-3 py-2 font-medium">
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name_en}
                  </option>
                ))}
              </select>
            </label>
            <Field label="Price (INR, optional)" name="price" type="number" />
            <Field label="Slug" name="slug" />
            <Field label="Sort order" name="sort_order" type="number" defaultValue={0} />
          </div>
          <Area label="Description (English)" name="description_en" />
          <Area label="Description (Punjabi)" name="description_pa" />
          <label className="grid gap-1 text-sm font-bold">
            Image
            <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
          </label>
          <Check label="Featured" name="featured" />
          <Check label="Published" name="published" defaultChecked />
          <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
            Add product
          </SubmitButton>
        </form>
      </section>
      <ul className="grid gap-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="bg-card flex flex-wrap items-center gap-3 rounded-2xl border border-line px-4 py-3"
          >
            <PendingLink
              href={`/admin/products/${product.id}`}
              className="flex min-w-0 flex-1 items-center justify-between gap-3 font-bold"
            >
              <span className="min-w-0 break-words">{product.name_en}</span>
              <span className="shrink-0 text-sm text-muted">{product.published ? "Published" : "Hidden"}</span>
            </PendingLink>
            <form action={deleteProduct}>
              <input type="hidden" name="id" value={product.id} />
              <SubmitButton pendingLabel="Removing…" className="text-sm font-extrabold text-peach-ink">
                Remove
              </SubmitButton>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
