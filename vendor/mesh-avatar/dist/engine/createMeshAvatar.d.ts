/** @param {HTMLCanvasElement} canvas
 * @param {import('./index').MeshAvatarOptions} options */
export function createMeshAvatarImpl(canvas: HTMLCanvasElement, options: import("./index.js").MeshAvatarOptions): Promise<{
    motions: {
        id: string;
        label: string;
        idle: boolean;
    }[];
    expressions: readonly {
        id: string;
        label: any;
        custom: boolean;
    }[];
    setParameters(values: any, weight?: number, weights?: {}): void;
    getParameters(): {};
    /** 0..1 loudness of the voice being played (e.g. normalised RMS). */
    setVoiceLevel(v: any): void;
    setVoiceVowel(vowel: any, confidence: any): void;
    getVoiceVowel(): import("./vowel-detector.js").VoiceVowel | null;
    /** Partial mouth-movement settings; omitted fields retain their current values. */
    setLipSync(settings: any): void;
    /** true while TTS audio is playing: idle motions pause and the head nods along. */
    setSpeaking(on: any): void;
    /** AITuber OnAir emotion tag: happy / sad / angry / surprised / relaxed / neutral (or null). */
    setEmotion(tag: any, opts: any): void;
    /** Live expression layered over tracking (see OVERLAY_EXPRESSIONS); 'neutral' clears it. */
    setExpression(name: any, { parameters }?: {
        parameters?: boolean | undefined;
    }): void;
    /** Show the named overlay layers (built/overlays/overlays.json) and hide the others. */
    setOverlays(names: any): void;
    /**
     * @overload
     * @param {{ includeCustom: true }} options
     * @returns {{ name: string, active: boolean }}
     */
    getExpression(options: {
        includeCustom: true;
    }): {
        name: string;
        active: boolean;
    };
    /**
     * @overload
     * @returns {{ name: keyof typeof OVERLAY_EXPRESSIONS, active: boolean }}
     */
    getExpression(): {
        name: keyof typeof OVERLAY_EXPRESSIONS;
        active: boolean;
    };
    /** How much the head moves with the voice while speaking (1 = default, calmer below). */
    setTalkGain(g: any): void;
    /** Play a motion or idle motion by id (see `motions`). */
    play(id: any): void;
    /** Move the mouth through the vowels of kana text (no audio; for previews). */
    speakKana(text: any, options: any): void;
    holdMouth(vowel: any): void;
    stopLipSync(): void;
    getLipSyncState(): {
        active: boolean;
        open: number;
        form: number;
    };
    setAutoIdle(on: any): void;
    setLighting(value: any): void;
    /** Show { scale, x, y } of the source image from the next frame; null restores the configured fit and padding. */
    setViewport(viewport: any): void;
    getLightingStats(): {
        normalMs: number;
        computedLayers: number;
        cachedLayers: number;
    };
    setAutoMotion(on: any): void;
    /** Hair / tassel sway multiplier (1 = default). */
    setSwayGain(g: any): void;
    setClothTuning(name: any, tuning: any): void;
    /** Called with the motion id when a motion starts and with null when it ends. */
    onMotion(fn: any): () => boolean;
    /** Advance the simulation by `sec` and draw (for tests / hidden tabs). */
    advance(sec: any, fps?: number): void;
    /** Update motion and lip sync without drawing a hidden preview. */
    advanceParameters(sec: any): void;
    destroy(): void;
}>;
import { OVERLAY_EXPRESSIONS } from './expression-overlay.js';
