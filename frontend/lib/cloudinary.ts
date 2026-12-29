const UPLOAD = "/image/upload/";

/** width a screenshot is scaled to before a part is cut out of it */
const WIDTH = 1600;

function cut(url: string, y: number, width: number, height: number) {
  const top = Math.round((y * width) / WIDTH);
  return url.replace(
    UPLOAD,
    `${UPLOAD}c_scale,w_${width}/c_crop,g_north_west,w_${width},h_${height},x_0,y_${top}/`,
  );
}

/** A 1600x1000 part of a tall Cloudinary screenshot, starting `y` pixels down. */
export const cloudinaryView = (url: string, y: number) => cut(url, y, WIDTH, 1000);

/** The same at the size of a link preview (1200x630), as JPG. */
export const cloudinaryShareImage = (url: string, y: number) =>
  cut(url, y, 1200, 630).replace(/(y_\d+\/)/, "$1q_auto,f_jpg/");
