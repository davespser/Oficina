type FileData = Uint8Array | {
    size: number;
};
/** Validate folder metadata and required files without decoding images or performing I/O. */
export declare function validateAvatarFiles(files: Record<string, FileData>): string[];
export {};
