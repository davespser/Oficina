import type { MeshAvatar } from './index.js';
export type AudioLipSyncSource = HTMLMediaElement | MediaStream | AudioNode;
export interface AudioLipSyncOptions {
    gain?: number;
    detectVowels?: boolean;
    context?: AudioContext;
    connectToDestination?: boolean;
}
export interface AudioLipSyncHandle {
    disconnect(): void;
    setGain(gain: number): void;
    setDetectVowels(on: boolean): void;
}
type VoiceTarget = Pick<MeshAvatar, 'setSpeaking' | 'setVoiceLevel' | 'setVoiceVowel'>;
/** Drives lip sync from a browser audio graph without recording the audio. */
export declare function attachAudioLipSync(avatar: VoiceTarget, source: AudioLipSyncSource, options?: AudioLipSyncOptions): AudioLipSyncHandle;
export {};
