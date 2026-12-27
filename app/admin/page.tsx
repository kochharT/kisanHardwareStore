import { PendingLink } from "@/components/PendingLink";
import { getCategories, getEnquiries, getProducts } from "@/lib/data";

export default async function AdminHomePage() {
  const [categories, products, enquiries] = await Promise.all([
    getCategories(true),
    getProducts({ includeHidden: true }),
    getEnquiries(),
  ]);
  const unread = enquiries.filter((item) => !item.read_at).length;

  return (
    <div className="grid gap-3">
      <PendingLink
        href="/admin/preview"
        className="bg-hero shadow-card grid gap-4 rounded-[22px] border border-white/70 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
      >
        <div className="grid gap-1">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-teal-deep">Preview mode</p>
          <h2 className="text-2xl font-extrabold tracking-tight">Edit in preview mode</h2>
          <p className="max-w-[46ch] text-sm text-muted">
            Open the live site, click a section, and change the text there.
          </p>
        </div>
        <span className="bg-cta shadow-cta inline-flex min-h-11 w-fit items-center rounded-full px-5 text-sm font-extrabold text-white">
          Open preview
        </span>
      </PendingLink>

      <div className="grid gap-3 sm:grid-cols-3">
        <PendingLink href="/admin/categories" className="bg-card shadow-card rounded-[22px] border border-line p-5">
          <p className="text-sm font-bold text-muted">Categories</p>
          <p className="text-3xl font-extrabold">{categories.length}</p>
        </PendingLink>
        <PendingLink href="/admin/products" className="bg-card shadow-card rounded-[22px] border border-line p-5">
          <p className="text-sm font-bold text-muted">Products</p>
          <p className="text-3xl font-extrabold">{products.length}</p>
        </PendingLink>
        <PendingLink href="/admin/enquiries" className="bg-card shadow-card rounded-[22px] border border-line p-5">
          <p className="text-sm font-bold text-muted">Unread enquiries</p>
          <p className="text-3xl font-extrabold">{unread}</p>
        </PendingLink>
      </div>
    </div>
  );
}
