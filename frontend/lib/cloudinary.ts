const UPLOAD = "/image/upload/";

/** On the account that `next.config.ts` lets Next.js resize; other images are shown as they are. */
export const isCloudinary = (url: string) =>
  url.startsWith(`https://res.cloudinary.com/dwduymu1l${UPLOAD}`);

/**
 * The top of a tall Cloudinary screenshot, cropped to `aspect` (e.g. "5:4") at `width`
 * pixels. Phones never hover a card, so they only ever see this part: loading the whole
 * page screenshot there wasted memory and made scrolling stutter.
 * Returns null for images that are not on Cloudinary.
 */
export function cloudinaryTopCrop(url: string, aspect: string, width: number) {
  if (!isCloudinary(url)) return null;
  return url.replace(UPLOAD, `${UPLOAD}c_fill,g_north,ar_${aspect},w_${width}/`);
}

/**
 * The same Cloudinary image scaled down to at most `width` pixels wide (the height
 * follows). Project screenshots are full pages up to 1920x10000: decoding one at full
 * size for a ~640px card took ~50MB per card and made scrolling past them stutter.
 * Returns null for images that are not on Cloudinary.
 */
export function cloudinaryScaled(url: string, width: number) {
  if (!isCloudinary(url)) return null;
  return url.replace(UPLOAD, `${UPLOAD}c_limit,w_${width}/`);
}

/** The top of a Cloudinary screenshot at the size of a link preview (1200x630), as JPG. */
export function cloudinaryShareImage(url: string) {
  if (!isCloudinary(url)) return null;
  return url.replace(UPLOAD, `${UPLOAD}c_fill,g_north,w_1200,h_630,q_auto,f_jpg/`);
}
