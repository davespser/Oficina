import { type MeshAvatar, type MeshAvatarOptions } from '../engine/index.js';
import type { Rig } from '../rig/types.js';
import { type AvatarManifest } from './manifest.js';
export interface AvatarPackage {
    manifest: AvatarManifest;
    rig: Rig;
    assets: Record<string, string>;
    release(): void;
}
export type AvatarSource = string | URL | Blob | ArrayBuffer | Uint8Array | AvatarPackage;
export interface OpenAvatarOptions {
    version?: string | number;
    rigFile?: string;
}
export declare function openAvatar(source: AvatarSource, options?: OpenAvatarOptions): Promise<AvatarPackage>;
export declare function loadMeshAvatar(canvas: HTMLCanvasElement, source: AvatarSource, options?: Omit<MeshAvatarOptions, 'rig' | 'assets' | 'assetsBase'>): Promise<MeshAvatar & {
    package: AvatarPackage;
}>;
