export interface LightingSettings {
    enabled: boolean;
    x: number;
    y: number;
    z: number;
    color: number;
    strength: number;
    intensity: number;
    ambient: number;
    mode: 'soft' | 'cel';
    shadow: boolean;
    reach: number;
    ambientColor: number;
    softness: number;
    specular: number;
    rim: number;
    detail: number;
}
export declare const DEFAULT_LIGHTING: Readonly<LightingSettings>;
export declare function parseLighting(input: unknown): LightingSettings | null;
export declare function colorHex(color: number): string;
