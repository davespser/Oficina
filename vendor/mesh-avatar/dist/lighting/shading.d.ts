export declare const TERMINATOR = -0.1;
export declare const DETAIL_SCALE = 0.9;
export declare const SHADOW_SATURATION = 1;
export declare const MAX_IRRADIANCE = 1.06;
/** Colour of an unpremultiplied albedo under a grey irradiance level. */
export declare function shadedColor(albedo: readonly number[], irradiance: number): number[];
export declare function diffuseTerm(ndl: number, mode: 'soft' | 'cel', softness: number): number;
export declare function attenuation(distance: number, reach: number): number;
export declare function rimTerm(nz: number, facing: number): number;
export declare function shadowOffset(x: number, y: number): [number, number];
export declare function headRotation(angleX: number, angleY: number, angleZ: number, maxRoll: number): number[];
