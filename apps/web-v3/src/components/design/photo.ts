/**
 * The file a picture on the page is showing, as a bitmap of its own: its true
 * size, decoded, ready to draw. Never draw from the page's <img> itself. Safari
 * decodes those in the background, and a copy made meanwhile comes out empty.
 * The file is in the browser's cache by then. Rejects if it cannot be read.
 */
export const pixels = async (src: string, options?: ImageBitmapOptions) =>
  createImageBitmap(await (await fetch(src, { cache: "force-cache" })).blob(), options);
