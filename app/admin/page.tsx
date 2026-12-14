import Link from "next/link";
import { getCategories, getEnquiries, getProducts } from "@/lib/data";

export default async function AdminHomePage() {
  const [categories, products, enquiries] = await Promise.all([
    getCategories(true),
    getProducts({ includeHidden: true }),
    getEnquiries(),
  ]);
  const unread = enquiries.filter((item) => !item.read_at).length;

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Link href="/admin/categories" className="bg-card shadow-card rounded-[22px] border border-line p-5">
        <p className="text-sm font-bold text-muted">Categories</p>
        <p className="text-3xl font-extrabold">{categories.length}</p>
      </Link>
      <Link href="/admin/products" className="bg-card shadow-card rounded-[22px] border border-line p-5">
        <p className="text-sm font-bold text-muted">Products</p>
        <p className="text-3xl font-extrabold">{products.length}</p>
      </Link>
      <Link href="/admin/enquiries" className="bg-card shadow-card rounded-[22px] border border-line p-5">
        <p className="text-sm font-bold text-muted">Unread enquiries</p>
        <p className="text-3xl font-extrabold">{unread}</p>
      </Link>
    </div>
  );
}
