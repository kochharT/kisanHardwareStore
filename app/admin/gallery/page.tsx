import { deleteGalleryImage, saveGalleryImage, updateGalleryImage } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { Check, Field } from "@/components/admin/Fields";
import { SiteImage } from "@/components/SiteImage";
import { getGallery } from "@/lib/data";

export default async function AdminGalleryPage() {
  const images = await getGallery(true);

  return (
    <div className="grid gap-5">
      <form action={saveGalleryImage} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
        <h2 className="text-xl font-extrabold">Add gallery image</h2>
        <Field label="Caption (English)" name="caption_en" />
        <Field label="Caption (Punjabi)" name="caption_pa" />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={0} />
        <label className="grid gap-1 text-sm font-bold">
          Image
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp" required />
        </label>
        <Check label="Published" name="published" defaultChecked />
        <SubmitButton pendingLabel="Uploading…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
          Upload
        </SubmitButton>
      </form>
      <div className="grid gap-3 sm:grid-cols-2">
        {images.map((image) => (
          <form key={image.id} action={updateGalleryImage} className="grid gap-2 rounded-2xl border border-line bg-white p-3">
            <SiteImage path={image.path} alt={image.caption_en} className="h-32 w-full rounded-xl object-cover" />
            <input type="hidden" name="id" value={image.id} />
            <Field label="Caption (English)" name="caption_en" defaultValue={image.caption_en} />
            <Field label="Caption (Punjabi)" name="caption_pa" defaultValue={image.caption_pa} />
            <Field label="Sort order" name="sort_order" type="number" defaultValue={image.sort_order} />
            <Check label="Published" name="published" defaultChecked={image.published} />
            <SubmitButton pendingLabel="Saving…" className="w-fit text-sm font-extrabold text-teal-deep">
              Save
            </SubmitButton>
            <SubmitButton
              formAction={deleteGalleryImage}
              name="id"
              value={image.id}
              pendingLabel="Deleting…"
              className="w-fit text-sm font-extrabold text-peach-ink"
            >
              Delete
            </SubmitButton>
            <input type="hidden" name="path" value={image.path} />
          </form>
        ))}
      </div>
    </div>
  );
}
