import type { Rig } from '../rig/types.js';
export declare function silhouetteDistance(alpha: Uint8Array, width: number, height: number, cropped?: boolean): Float32Array<ArrayBuffer>;
export declare function rigHeight(x: number, y: number, rig: Rig): number;
export declare function detailGradient(luminance: Float32Array, alpha: Uint8Array, width: number, height: number): Float32Array<ArrayBuffer>;
export declare function generateNormals(alpha: Uint8Array, width: number, height: number, rect: readonly number[], rig?: Rig, inflate?: boolean, luminance?: Float32Array): Uint8Array<ArrayBuffer>;
export declare function layerNormals(image: HTMLImageElement, rect: number[], rig: Rig, inflate: boolean): {
    computed: boolean;
    ms: number;
    key: string;
    data: Uint8Array;
    width: number;
    height: number;
};
