const UPLOAD = "/image/upload/";

/**
 * The top of a tall Cloudinary screenshot, cropped to `aspect` (e.g. "5:4") at `width`
 * pixels. Phones never hover a card, so they only ever see this part: loading the whole
 * page screenshot there wasted memory and made scrolling stutter.
 * Returns null for images that are not on Cloudinary.
 */
export function cloudinaryTopCrop(url: string, aspect: string, width: number) {
  if (!url.startsWith("https://res.cloudinary.com/") || !url.includes(UPLOAD)) return null;
  return url.replace(UPLOAD, `${UPLOAD}c_fill,g_north,ar_${aspect},w_${width}/`);
}
