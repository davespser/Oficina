/** [x, y, w, h] around the opaque pixels (alpha > 3) plus `pad`, or null when fully transparent. */
export function opaqueRect(alpha: any, width: any, height: any, pad?: number): number[] | null;
/**
 * Builds one layer per overlay. Like the sprites, only the opaque part of each drawing gets a
 * grid: a grid over the whole image would move every transparent vertex each frame (about
 * 100k vertices for a 1254 x 1254 image at 4 px, ~12 ms per frame on a mid-range phone).
 * `crop(img, rect)` returns that part of the image (a canvas, for example) for the texture.
 * Brows and jaw do not move an accessory, so their weights are zeroed; hair weight is 0 as for
 * the sprites.
 */
export function createOverlayLayers(renderer: any, sheet: any, images: any, buildGrid: any, alphaOf: any, baseWeights: any, cell: number | undefined, width: any, height: any, crop: any): {
    /** Shows the named overlays and hides the rest. Unknown names are ignored. */
    set(names: any): void;
    update(P: any, phys: any, deformBase: any, out: any): void;
};
