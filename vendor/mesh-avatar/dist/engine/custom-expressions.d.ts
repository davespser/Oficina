export declare const CUSTOM_EXPRESSION_NAME_RE: RegExp;
export declare const CUSTOM_EYE_SPRITE_RE: RegExp;
export declare const CUSTOM_MOUTH_SPRITE_RE: RegExp;
export declare const MAX_CUSTOM_EXPRESSIONS = 64;
export interface CustomExpressionParameters {
    eyeOpen?: number;
    eyeOpenL?: number;
    eyeSmile?: number;
    eyeSmileL?: number;
    blush?: number;
    browY?: number;
    browAngle?: number;
    mouthOpen?: number;
    mouthForm?: number;
    gazeX?: number;
    gazeY?: number;
    pitch?: number;
}
export interface CustomExpression {
    name: string;
    label?: string;
    eyes?: string;
    blink?: boolean;
    mouth?: string;
    parameters?: CustomExpressionParameters;
    overlays?: string[];
}
export interface AvatarExpressionInfo {
    id: string;
    label: string;
    custom: boolean;
}
export declare const CUSTOM_EXPRESSION_PARAMETER_RANGES: {
    readonly eyeOpen: readonly [0, 1.3];
    readonly eyeOpenL: readonly [0, 1.3];
    readonly eyeSmile: readonly [0, 1];
    readonly eyeSmileL: readonly [0, 1];
    readonly blush: readonly [0, 1];
    readonly browY: readonly [-1, 1];
    readonly browAngle: readonly [-1, 1];
    readonly mouthOpen: readonly [0, 1];
    readonly mouthForm: readonly [-1, 1];
    readonly gazeX: readonly [-1, 1];
    readonly gazeY: readonly [-1, 1];
    readonly pitch: readonly [-30, 30];
};
export declare function isCustomExpressionName(value: unknown): value is string;
export declare function parseCustomExpressions(input: unknown): CustomExpression[];
