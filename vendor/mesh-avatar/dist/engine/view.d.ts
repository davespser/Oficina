/**
 * @typedef {{ scale: number, x: number, y: number }} Viewport
 * `scale`: canvas CSS px per source-image px. `x`, `y`: the source-image point at the canvas's top-left corner.
 */
/** @param {unknown} value @returns {Viewport | null} */
export function parseViewport(value: unknown): Viewport | null;
/**
 * @param {number} w canvas width in canvas px
 * @param {number} h canvas height in canvas px
 * @param {number} cssWidth canvas width in CSS px (clientWidth)
 * @param {{ w: number, h: number }} img source image size
 * @param {{ top: number, side: number }} pad
 * @param {'contain' | 'cover' | undefined} fit
 * @param {Viewport | null} viewport
 * @returns {{ s: number, ox: number, oy: number }} canvas px per image px, and the canvas px of image (0, 0)
 */
export function viewTransform(w: number, h: number, cssWidth: number, img: {
    w: number;
    h: number;
}, pad: {
    top: number;
    side: number;
}, fit: "contain" | "cover" | undefined, viewport: Viewport | null): {
    s: number;
    ox: number;
    oy: number;
};
/**
 * `scale`: canvas CSS px per source-image px. `x`, `y`: the source-image point at the canvas's top-left corner.
 */
export type Viewport = {
    scale: number;
    x: number;
    y: number;
};
