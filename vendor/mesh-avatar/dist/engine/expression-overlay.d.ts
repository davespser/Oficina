/**
 * @param {string} name
 * @param {Record<string, { mouthOpen?: number }>} [settings] optional per-expression values (see expression-settings.ts)
 * @param {import('./custom-expressions').CustomExpression[] | Map<string, import('./custom-expressions').CustomExpression>} [customExpressions]
 */
export function overlayTarget(name: string, settings?: Record<string, {
    mouthOpen?: number;
}>, customExpressions?: import("./custom-expressions.js").CustomExpression[] | Map<string, import("./custom-expressions.js").CustomExpression>): {
    eyeOpen: any;
    eyeOpenL: any;
    eyeSmile: any;
    eyeSmileL: any;
    blush: any;
    browY: any;
    browAngle: any;
    mouthOpen: any;
    mouthForm: any;
    gx: any;
    gy: any;
    pitch: any;
};
/** Eyes scale with the expression so blinks still show; smiles, blush and brows add on top. */
export function applyOverlay(P: any, m: any): any;
export namespace OVERLAY_EXPRESSIONS {
    let neutral: string;
    let smile: string;
    let shy: string;
    let surprise: string;
    let halfLidded: string;
    let angry: string;
    let sad: string;
    let wink: string;
}
/** Smoothed switching. While neutral and settled the parameters pass through untouched. */
export class ExpressionOverlay {
    /**
     * @param {Record<string, { mouthOpen?: number }>} [settings] parsed per-expression settings
     * @param {import('./custom-expressions').CustomExpression[]} [customExpressions]
     */
    constructor(settings?: Record<string, {
        mouthOpen?: number;
    }>, customExpressions?: import("./custom-expressions.js").CustomExpression[]);
    /** @type {string} */
    name: string;
    mix: {
        eyeOpen: 1;
        eyeOpenL: 1;
        eyeSmile: 0;
        eyeSmileL: 0;
        blush: 0;
        browY: 0;
        browAngle: 0;
        mouthOpen: 0;
        mouthForm: 0;
        gx: 0;
        gy: 0;
        pitch: 0;
    };
    settings: Record<string, {
        mouthOpen?: number;
    }>;
    customExpressions: Map<string, import("./custom-expressions.js").CustomExpression>;
    /** @param {string} name */
    set(name: string): void;
    get activeCustom(): import("./custom-expressions.js").CustomExpression | null;
    /** True while an expression is shown or still fading out. */
    get active(): boolean;
    apply(P: any, dt: any): any;
}
