/** @param {import('../rig/types').Rig} rig */
export function createRig(rig: import("../rig/types.js").Rig): {
    legs: {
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
    stepBody: (P: any, dt: any) => void | undefined;
    IMG: {
        w: number;
        h: number;
    };
    EYES: import("../index.js").Eye[];
    MOUTH: {
        cx: number;
        cy: number;
        angle: number;
        halfLen: number;
        bow: number;
        area: import("../index.js").Ellipse & {
            angle: number;
        };
    };
    CHEEKS: import("../index.js").Point[];
    STRANDS: import("../index.js").Strand[];
    TASSELS: import("../index.js").Accessory[];
    headWeight: (x: any, y: any) => number;
    turnWeight: (x: any, y: any) => number;
    baseWeights: (x: any, y: any, hair?: number) => {
        arms?: {
            arm: number;
            forearm: number;
        }[] | undefined;
        legs?: {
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
        } | undefined;
        head: number;
        turn: number;
        strands: any[][];
        bunL: number;
        bunR: number;
        brow: number;
        jaw: number;
        nose: number;
        mouth: number;
        eyeA: number;
        eyeB: number;
        earR: number;
        earL: number;
        chest: number;
        breath: number;
        shoulder: number;
    };
    deformBase: (x: any, y: any, w: any, P: any, phys: any, out: any) => any;
    applyHead: (p: any, w: any, P: any, wTurn?: any) => void;
    applyBody: (p: any, restY: any, P: any, chest: number | undefined, breathW: number | undefined, shoulder: number | undefined, legWeights: any) => void;
    handWeights: (x: any, y: any) => {
        arm: number;
        wrist: number;
        hand: number;
        finger: number;
        pinBottom: number;
    };
    handFrame: (P: any) => {
        tr: (p: any) => number[];
        w: number[];
        b: number;
        k: number;
    };
    deformHand: (x: any, y: any, w: any, P: any, F: any, out: any) => any;
    eyePartY: (e: any, part: any, x: any, y: any, open: any, smile: any) => any;
    eyePartAlpha: (part: any, open: any, smile: any) => number;
    tasselAnchor: (t: any, P: any, phys: any, out: any) => any;
};
export const PARAMS: {
    id: string;
    label: string;
    min: number;
    max: number;
    def: number;
    group: string;
}[];
