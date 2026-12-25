/** @param {ReturnType<import('./rig.js').createRig>} engine
 * @param {import('../rig/types').Rig} rig */
export function createPhysics(engine: ReturnType<typeof import("./rig.js").createRig>, rig: import("../rig/types.js").Rig): {
    Physics: {
        new (): {
            gain: number;
            out: {
                gain: number;
                bunL: number[];
                bunR: number[];
            };
            hair: {};
            strands: {
                p: null;
                v: number[][];
            }[];
            chains: {
                t: import("../index.js").Accessory;
                dir: number[];
                L1: number;
                L2: number;
                pts: null;
                prev: null;
                phi: number[];
                anchor: number[];
            }[];
            time: number;
            hairAnchor(at: any, P: any): any[];
            step(P: any, dt: any): {
                gain: number;
                bunL: number[];
                bunR: number[];
            };
        };
    };
};
