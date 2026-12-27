import { VisualEditor } from "@/components/admin/VisualEditor";
import { getBrands, getCategories, getGallery, getProducts, getSettings, siteCopyColumnsReady } from "@/lib/data";

export default async function AdminPreviewPage() {
  const [settings, categories, products, gallery, brands, copyReady] = await Promise.all([
    getSettings(),
    getCategories(true),
    getProducts({ includeHidden: true }),
    getGallery(true),
    getBrands(true),
    siteCopyColumnsReady(),
  ]);

  return (
    <div className="relative left-1/2 grid w-screen max-w-[1400px] -translate-x-1/2 gap-3 px-3.5 sm:px-4">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-teal-deep">Preview mode</p>
        <h2 className="text-2xl font-extrabold tracking-tight">Edit in preview mode</h2>
        <p className="text-sm text-muted">
          Click a section on the live site, then save. The preview updates with the new text.
        </p>
      </div>
      <VisualEditor
        settings={settings}
        categories={categories}
        products={products}
        gallery={gallery}
        brands={brands}
        copyReady={copyReady}
      />
    </div>
  );
}
