import { type AvatarManifest } from './manifest.js';
export declare function checkEntryName(name: string): void;
export declare function unpackAvatar(input: ArrayBuffer | Uint8Array): Record<string, Uint8Array>;
export declare function packAvatar(files: Record<string, Uint8Array>, options?: {
    manifest?: Partial<AvatarManifest>;
}): Uint8Array;
