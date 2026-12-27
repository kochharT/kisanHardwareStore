import { notFound } from "next/navigation";
import { deleteProduct, deleteProductImage, saveProduct } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { Area, Check, Field } from "@/components/admin/Fields";
import { SiteImage } from "@/components/SiteImage";
import { getCategories, getProductById } from "@/lib/data";

export default async function AdminProductEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getProductById(id), getCategories(true)]);
  if (!product) notFound();

  return (
    <div className="grid gap-4">
      <form action={saveProduct} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
        <input type="hidden" name="id" value={product.id} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Name (English)" name="name_en" defaultValue={product.name_en} required />
          <Field label="Name (Punjabi)" name="name_pa" defaultValue={product.name_pa} />
          <label className="grid gap-1 text-sm font-bold">
            Category
            <select
              name="category_id"
              defaultValue={product.category_id}
              className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name_en}
                </option>
              ))}
            </select>
          </label>
          <Field label="Price (INR, optional)" name="price" type="number" defaultValue={product.price} />
          <Field label="Slug" name="slug" defaultValue={product.slug} />
          <Field label="Sort order" name="sort_order" type="number" defaultValue={product.sort_order} />
        </div>
        <Area label="Description (English)" name="description_en" defaultValue={product.description_en} />
        <Area label="Description (Punjabi)" name="description_pa" defaultValue={product.description_pa} />
        <label className="grid gap-1 text-sm font-bold">
          Add image
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
        </label>
        <Check label="Featured" name="featured" defaultChecked={product.featured} />
        <Check label="Published" name="published" defaultChecked={product.published} />
        <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
          Save product
        </SubmitButton>
      </form>
      <div className="grid gap-3 sm:grid-cols-3">
        {product.images.map((image) => (
          <div key={image.id} className="rounded-2xl border border-line bg-white p-3">
            <div className="flex h-28 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
              <SiteImage path={image.path} alt={image.alt_en} className="h-full w-full object-contain" />
            </div>
            <form action={deleteProductImage} className="mt-2">
              <input type="hidden" name="id" value={image.id} />
              <input type="hidden" name="path" value={image.path} />
              <SubmitButton pendingLabel="Removing…" className="text-sm font-extrabold text-peach-ink">
                Remove image
              </SubmitButton>
            </form>
          </div>
        ))}
      </div>
      <form action={deleteProduct}>
        <input type="hidden" name="id" value={product.id} />
        <SubmitButton pendingLabel="Deleting…" className="text-sm font-extrabold text-peach-ink">
          Delete product
        </SubmitButton>
      </form>
    </div>
  );
}
