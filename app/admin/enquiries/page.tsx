import { deleteEnquiry, markEnquiryRead } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { getEnquiries } from "@/lib/data";

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();

  if (!enquiries.length) {
    return <p className="text-muted">No enquiries yet.</p>;
  }

  return (
    <ul className="grid gap-3">
      {enquiries.map((enquiry) => (
        <li key={enquiry.id} className="bg-card shadow-card grid gap-2 rounded-[22px] border border-line p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <p className="font-extrabold">{enquiry.name}</p>
            <p className="text-sm text-muted">{new Date(enquiry.created_at).toLocaleString("en-IN")}</p>
          </div>
          <p className="text-sm">{enquiry.phone}{enquiry.email ? ` · ${enquiry.email}` : ""}</p>
          <p>{enquiry.message}</p>
          <p className="text-xs font-bold text-muted">{enquiry.read_at ? "Read" : "Unread"}</p>
          <div className="flex gap-3">
            {!enquiry.read_at ? (
              <form action={markEnquiryRead}>
                <input type="hidden" name="id" value={enquiry.id} />
                <SubmitButton pendingLabel="Saving…" className="text-sm font-extrabold text-teal-deep">
                  Mark read
                </SubmitButton>
              </form>
            ) : null}
            <form action={deleteEnquiry}>
              <input type="hidden" name="id" value={enquiry.id} />
              <SubmitButton pendingLabel="Deleting…" className="text-sm font-extrabold text-peach-ink">
                Delete
              </SubmitButton>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
