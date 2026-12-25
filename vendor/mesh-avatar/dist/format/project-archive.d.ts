import type { LipSyncSettings } from '../engine/lip-sync.js';
type Files = Record<string, Uint8Array>;
export declare function packProjectAvatar(read: (paths: Set<string>) => Promise<Files>, { name, includeSource, lipSync }: {
    name: string;
    includeSource?: boolean;
    lipSync?: LipSyncSettings;
}): Promise<Uint8Array>;
export {};
