/** @param {{pivotX:number, pivotY:number, weightBand:number[], weightOutline?:number[][], weightFeather?:number}|null} [head] */
export function createLegs(legs: any, body: any, head?: {
    pivotX: number;
    pivotY: number;
    weightBand: number[];
    weightOutline?: number[][];
    weightFeather?: number;
} | null): {
    frame: (P: any) => any;
    weights: (x: any, y: any) => {
        right: number;
        perBone: {
            leg: number;
            shin: number;
            pin: number;
        }[];
        headSide: number;
    } | {
        right: number;
        perBone: {
            leg: number;
            shin: number;
            pin: number;
        }[];
        headSide?: undefined;
    };
    apply: (p: any, _x: any, y: any, w: any, P: any) => void;
    pin: (y: any) => number;
    step: (P: any, dt: any) => void;
} | null;
/** Optional planted, two-bone legs. All coordinates are in source pixels. */
export const LEG_DEFAULTS: Readonly<{
    spine: 0.7;
    bob: 2;
    twist: 0;
}>;
