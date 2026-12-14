/**
 * Small crop of the top of a screenshot. The originals on Cloudinary are whole
 * pages, thousands of pixels tall; links to other hosts are used as they are.
 */
export function thumbnail(url: string, width: number, height: number) {
  const marker = "res.cloudinary.com/";
  const upload = "/image/upload/";
  if (!url.includes(marker) || !url.includes(upload)) return url;
  // twice the size, for sharp screens
  const crop = `c_fill,g_north,w_${width * 2},h_${height * 2},q_auto,f_auto`;
  return url.replace(upload, `${upload}${crop}/`);
}
