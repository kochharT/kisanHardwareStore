import { VisualEditor } from "@/components/admin/VisualEditor";
import { getCategories, getGallery, getProducts, getSettings, siteCopyColumnsReady } from "@/lib/data";

export default async function AdminPreviewPage() {
  const [settings, categories, products, gallery, copyReady] = await Promise.all([
    getSettings(),
    getCategories(true),
    getProducts({ includeHidden: true }),
    getGallery(true),
    siteCopyColumnsReady(),
  ]);

  return (
    <div className="relative left-1/2 grid w-screen max-w-[1400px] -translate-x-1/2 gap-3 px-3.5 sm:px-4">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Preview</h2>
        <p className="text-sm text-muted">
          See the full site, click a section, and edit the text. Saved changes appear in the preview.
        </p>
      </div>
      <VisualEditor
        settings={settings}
        categories={categories}
        products={products}
        gallery={gallery}
        copyReady={copyReady}
      />
    </div>
  );
}
