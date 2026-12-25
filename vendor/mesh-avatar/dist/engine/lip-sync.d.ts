export interface LipSyncSettings {
    granularity?: number;
    openness?: number;
    closeSpeed?: number;
    /** Editor selection only; playback uses the numeric settings. */
    preset?: 'calm' | 'default' | 'lively' | 'subtle' | 'big' | 'custom';
}
type ResolvedLipSync = Required<Pick<LipSyncSettings, 'granularity' | 'openness' | 'closeSpeed'>>;
export declare function parseLipSyncSettings(input: unknown): LipSyncSettings;
export declare function resolveLipSync(input?: LipSyncSettings, base?: ResolvedLipSync): ResolvedLipSync;
export declare function lipMotionOptions(settings: ResolvedLipSync): {
    arm: number;
    trigger: number;
    relax: number;
    range: number;
    risePower: number;
    openness: number;
    audioRelease: number;
    kanaRelease: number;
};
export {};
