import { type LipSyncSettings } from '../engine/lip-sync.js';
import { type ExpressionSettings } from '../engine/expression-settings.js';
import { type CustomExpression } from '../engine/custom-expressions.js';
export interface AvatarManifest {
    format: 'mesh-avatar';
    version: 1;
    name: string;
    author?: string;
    license?: string;
    thumbnail?: string;
    source?: string;
    studio?: {
        version: string;
    };
    lipSync?: LipSyncSettings;
    expressions?: ExpressionSettings;
    customExpressions?: CustomExpression[];
}
export declare function parseManifest(input: unknown): AvatarManifest;
export declare function defaultManifest(name: string): AvatarManifest;
