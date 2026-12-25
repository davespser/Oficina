/** Optional hanging arms, with image-left/right joints in source pixels. */
export function createArms(arms: any, body: any, _legs?: null): {
    weights: (x: any, y: any) => {
        arm: number;
        forearm: number;
    }[];
    frame: (P: any, move?: (p: any) => any[]) => {
        shoulder: any[];
        elbow: any[];
        swing: number;
        bend: number;
    }[];
    apply: (p: any, _x: any, _y: any, w: any, P: any, F?: {
        shoulder: any[];
        elbow: any[];
        swing: number;
        bend: number;
    }[]) => void;
} | null;
export const ARM_DEFAULTS: Readonly<{
    swing: 4;
    bend: 6;
    inward: 0.4;
}>;
