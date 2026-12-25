/**
 * Optional head.weightOutline (polygon, px) around the head, hair and neck: outside it the head
 * influence fades to zero over head.weightFeather px (default 16), so a hand raised beside the
 * head stays with the body instead of rolling and turning with the head.
 * Returns null without a usable outline, so callers keep the full-width bands exactly as before.
 * A missing or non-positive feather falls back to the default instead of dividing by zero.
 * @param {{weightOutline?: number[][], weightFeather?: number}|null|undefined} head
 * @returns {((x: number, y: number) => number) | null}
 */
export function createHeadSideFade(head: {
    weightOutline?: number[][];
    weightFeather?: number;
} | null | undefined): ((x: number, y: number) => number) | null;
