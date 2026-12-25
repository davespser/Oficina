import type { Rig } from './types.js';
export declare function validateRig(value: unknown, options?: {
    draft?: boolean;
}): string[];
export declare function parseRig(value: unknown): Rig;
