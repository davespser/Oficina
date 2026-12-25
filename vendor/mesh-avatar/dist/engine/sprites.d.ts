/** @param {ReturnType<import('./rig.js').createRig>} engine
 * @param {import('../rig/types').Rig} rig */
export function createSpriteModule(engine: ReturnType<typeof import("./rig.js").createRig>, rig: import("../rig/types.js").Rig): {
    createSprites: (R: any, sheet: any, imgs: Record<string, HTMLImageElement>, buildGrid: any, alphaOf: any) => {
        /**
         * Show / hide and deform the sprites for this frame.
         * Returns which eyes are covered by a sprite, so the layered eye parts can be hidden, and
         * whether a drawing shows the mouth, so the shader mouth can be left out.
         * @param {string | { eyes?: string | null, blink?: boolean, mouth?: string | null } | null} mood
         * Built-in mood or explicit sprite names for a custom expression.
         */
        update(P: any, phys: any, dt?: number, mood?: string | {
            eyes?: string | null;
            blink?: boolean;
            mouth?: string | null;
        } | null): {
            eyes: boolean[];
            mouth: any;
            mouthDrawn: boolean;
        };
        /** Whether each eye has the closed and half-closed drawings, so the layered eye stays open. */
        eyesDrawn: boolean[];
    };
    mouthShape: (open: any, form: any, prev?: null) => any;
    eyeSprite: (open: any, smile: any, mood?: null) => "eyes_smile" | "eyes_closed" | "eyes_half" | null;
};
/** The drawn-eye / mouth mood for the live expression, else for the motion expression (if it is applied). */
export function eyeMood(overlay: any, expression: any): any;
/** @param {import('./custom-expressions').CustomExpression | null} activeCustom */
export function expressionSpriteSpec(activeCustom: import("./custom-expressions.js").CustomExpression | null, overlayName: any, motionExpr: any): any;
