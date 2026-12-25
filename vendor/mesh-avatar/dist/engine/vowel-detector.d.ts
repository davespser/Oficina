export type VoiceVowel = 'a' | 'i' | 'u' | 'e' | 'o';
export interface VowelDetectorOptions {
    gain?: number;
}
export interface VowelAnalysis {
    level: number;
    vowel: VoiceVowel | null;
    confidence: number;
}
export interface VowelDetector {
    analyze(samples: Float32Array, sampleRate: number): VowelAnalysis;
    reset(): void;
}
/** Loudness with the same noise gate and gain scale as the microphone controls. */
export declare function audioLevel(samples: Float32Array, gain?: number): number;
/** Estimates vocal-tract shape from a short, voiced mono frame. */
export declare function createVowelDetector({ gain }?: VowelDetectorOptions): VowelDetector;
