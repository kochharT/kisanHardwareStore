import { deleteBrand, saveBrand } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { Check, Field } from "@/components/admin/Fields";
import { SiteImage } from "@/components/SiteImage";
import { brandsTableReady, getBrands } from "@/lib/data";
import type { Brand } from "@/lib/types";

function BrandForm({ brand }: { brand?: Brand }) {
  return (
    <form action={saveBrand} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
      {brand ? <input type="hidden" name="id" value={brand.id} /> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name (English)" name="name_en" defaultValue={brand?.name_en} required />
        <Field label="Name (Punjabi)" name="name_pa" defaultValue={brand?.name_pa} />
        <Field label="Detail (English)" name="detail_en" defaultValue={brand?.detail_en} />
        <Field label="Detail (Punjabi)" name="detail_pa" defaultValue={brand?.detail_pa} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={brand?.sort_order ?? 0} />
      </div>
      {brand?.logo_path ? (
        <SiteImage path={brand.logo_path} alt={brand.name_en} className="h-16 w-40 object-contain" />
      ) : null}
      <label className="grid gap-1 text-sm font-bold">
        Logo
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <Check label="Published" name="published" defaultChecked={brand?.published ?? true} />
      <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
        {brand ? "Save brand" : "Add brand"}
      </SubmitButton>
    </form>
  );
}

export default async function AdminBrandsPage() {
  const ready = await brandsTableReady();
  if (!ready) {
    return (
      <div className="rounded-[18px] border border-line bg-white p-4">
        <h2 className="text-xl font-extrabold">Brands</h2>
        <p className="mt-2 text-sm text-muted">
          Run supabase/migrations/003_brands.sql in the Supabase SQL editor, then reload this page.
        </p>
      </div>
    );
  }

  const brands = await getBrands(true);

  return (
    <div className="grid gap-5">
      <section className="grid gap-3">
        <h2 className="text-xl font-extrabold">Add brand</h2>
        <BrandForm />
      </section>
      {brands.map((brand) => (
        <section key={brand.id} className="grid gap-3">
          <BrandForm brand={brand} />
          <form action={deleteBrand}>
            <input type="hidden" name="id" value={brand.id} />
            <SubmitButton pendingLabel="Deleting…" className="text-sm font-extrabold text-peach-ink">
              Delete {brand.name_en}
            </SubmitButton>
          </form>
        </section>
      ))}
    </div>
  );
}
