const MAX_BYTES = 5 * 1024 * 1024;

const types = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

function matchesSignature(bytes: Uint8Array, mime: string) {
  if (mime === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mime === "image/png") {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mime === "image/webp") {
    const header = String.fromCharCode(...bytes.slice(0, 4));
    const format = String.fromCharCode(...bytes.slice(8, 12));
    return header === "RIFF" && format === "WEBP";
  }
  return false;
}

export async function readImage(file: File) {
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Choose an image file.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Image must be 5MB or smaller.");
  }
  const ext = types[file.type as keyof typeof types];
  if (!ext) {
    throw new Error("Use a JPG, PNG, or WebP image.");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!matchesSignature(bytes, file.type)) {
    throw new Error("That file is not a valid image.");
  }
  return { bytes, ext, contentType: file.type };
}

export function newImagePath(folder: string, ext: string) {
  return `${folder}/${crypto.randomUUID()}.${ext}`;
}
