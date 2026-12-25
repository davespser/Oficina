import { OVERLAY_EXPRESSIONS } from './expression-overlay.js';
/** Per-expression settings for a live expression shown with `setExpression`. */
export interface ExpressionMouthSettings {
    /** Resting mouth opening, 0–1. Replaces the built-in value (surprise 0.6, the others 0). */
    mouthOpen?: number;
}
/** Optional settings keyed by live expression name; an entry for `neutral` is ignored. */
export type ExpressionSettings = Partial<Record<Exclude<keyof typeof OVERLAY_EXPRESSIONS, 'neutral'>, ExpressionMouthSettings>>;
export declare function parseExpressionSettings(input: unknown): ExpressionSettings;
/** Explicit settings override saved ones for each expression and field. */
export declare function mergeExpressionSettings(saved?: ExpressionSettings, explicit?: ExpressionSettings): ExpressionSettings;
