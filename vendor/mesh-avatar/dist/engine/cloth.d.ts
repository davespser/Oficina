/** @param {ReturnType<import('./rig.js').createRig>} engine
 * @param {import('../rig/types').Rig} rig */
export function createCloth(engine: ReturnType<typeof import("./rig.js").createRig>, rig: import("../rig/types.js").Rig): {
    Cloth: {
        new (): {
            gain: number;
            time: number;
            setTuning(name: any, tuning: any): void;
            /** Skin a layer mesh (rest/pos arrays in source px) to the named garment. */
            attach(name: any, mesh: any): void;
            step(P: any, dt: any, phys: any): void;
            deform(): void;
            /** Grid nodes per garment, for debug overlays. */
            get grids(): {
                name: string;
                cols: any;
                rows: any;
                nodes: Float64Array<ArrayBuffer>;
            }[];
        };
    };
    garments: {
        grid: {
            custom: boolean;
            cols: any;
            rows: any;
            rest: Float64Array<ArrayBuffer>;
            seams: any;
            joints: any;
            fractions: never[][];
            lengths: any;
            top: any;
        };
        pinned: boolean[];
        pendulums: ReturnType<typeof pendulumSystem>[];
        systemKey: null;
        c: import("../index.js").Cloth;
        gravity: number;
        tuning: {
            [k: string]: any;
        };
        cols: any;
        rows: any;
        rest: Float64Array<ArrayBuffer>;
        top: any;
        weights: any;
        target: Float64Array<ArrayBuffer>;
        previous: null;
        pivotVelocity: Float64Array<ArrayBuffer>;
        angle: Float64Array<any>;
        angularVelocity: Float64Array<any>;
        lowerAngle: Float64Array<any>;
        lowerAngularVelocity: Float64Array<any>;
        bounce: Float64Array<any>;
        bounceVelocity: Float64Array<any>;
        out: Float64Array<ArrayBuffer>;
        physicalOut: Float64Array<ArrayBuffer>;
        parent: null;
        parentLoc: null;
        meshes: never[];
    }[];
};
import { pendulumSystem } from './cloth-pendulum.js';
