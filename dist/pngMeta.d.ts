export declare function crc32(bytes: Uint8Array): number;
export declare function hasPngSignature(bytes: Uint8Array): boolean;
/** Build an uncompressed UTF-8 PNG iTXt chunk for the given keyword and text payload. */
export declare function buildPngITxtChunk(keyword: string, text: string): Uint8Array;
/** Inject a UTF-8 JSON string into a PNG buffer as an iTXt chunk right after IHDR. */
export declare function injectPngITxtBytes(src: Uint8Array, keyword: string, text: string): Uint8Array;
/** Extract a UTF-8 text payload from a PNG iTXt or tEXt chunk matching keyword (returns null if absent). */
export declare function extractPngITxtBytes(src: Uint8Array, keyword: string): string | null;
