const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
        let c = n;
        for (let k = 0; k < 8; k += 1) {
            c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        t[n] = c >>> 0;
    }
    return t;
})();
export function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
        c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
}
export function hasPngSignature(bytes) {
    if (bytes.length < 33)
        return false;
    for (let i = 0; i < PNG_SIGNATURE.length; i += 1) {
        if (bytes[i] !== PNG_SIGNATURE[i])
            return false;
    }
    return true;
}
/** Build an uncompressed UTF-8 PNG iTXt chunk for the given keyword and text payload. */
export function buildPngITxtChunk(keyword, text) {
    const enc = new TextEncoder();
    const keyBytes = enc.encode(keyword);
    const textBytes = enc.encode(text);
    const dataLen = keyBytes.length + 5 + textBytes.length;
    const chunk = new Uint8Array(12 + dataLen);
    const view = new DataView(chunk.buffer);
    view.setUint32(0, dataLen, false);
    chunk[4] = 0x69; // 'i'
    chunk[5] = 0x54; // 'T'
    chunk[6] = 0x58; // 'X'
    chunk[7] = 0x74; // 't'
    let p = 8;
    chunk.set(keyBytes, p);
    p += keyBytes.length;
    chunk[p++] = 0; // keyword separator
    chunk[p++] = 0; // compression flag (uncompressed)
    chunk[p++] = 0; // compression method
    chunk[p++] = 0; // language tag terminator
    chunk[p++] = 0; // translated keyword terminator
    chunk.set(textBytes, p);
    view.setUint32(8 + dataLen, crc32(chunk.subarray(4, 8 + dataLen)), false);
    return chunk;
}
/** Inject a UTF-8 JSON string into a PNG buffer as an iTXt chunk right after IHDR. */
export function injectPngITxtBytes(src, keyword, text) {
    if (!hasPngSignature(src))
        return src;
    const chunk = buildPngITxtChunk(keyword, text);
    const insertAt = 33; // 8-byte signature + 25-byte IHDR
    const out = new Uint8Array(src.length + chunk.length);
    out.set(src.subarray(0, insertAt), 0);
    out.set(chunk, insertAt);
    out.set(src.subarray(insertAt), insertAt + chunk.length);
    return out;
}
/** Extract a UTF-8 text payload from a PNG iTXt or tEXt chunk matching keyword (returns null if absent). */
export function extractPngITxtBytes(src, keyword) {
    if (!hasPngSignature(src))
        return null;
    const view = new DataView(src.buffer, src.byteOffset, src.byteLength);
    const dec = new TextDecoder('utf-8');
    const keyBytes = new TextEncoder().encode(keyword);
    let offset = 8;
    while (offset + 12 <= src.length) {
        const len = view.getUint32(offset, false);
        const type = String.fromCharCode(src[offset + 4], src[offset + 5], src[offset + 6], src[offset + 7]);
        const dataStart = offset + 8;
        const dataEnd = dataStart + len;
        if (dataEnd + 4 > src.length)
            break;
        if (type === 'iTXt' || type === 'tEXt') {
            if (len > keyBytes.length + 1 && src[dataStart + keyBytes.length] === 0) {
                let matches = true;
                for (let i = 0; i < keyBytes.length; i += 1) {
                    if (src[dataStart + i] !== keyBytes[i]) {
                        matches = false;
                        break;
                    }
                }
                if (matches) {
                    let textStart = dataStart + keyBytes.length + 1;
                    if (type === 'iTXt') {
                        if (textStart + 2 > dataEnd)
                            return null;
                        if (src[textStart] !== 0)
                            return null;
                        textStart += 2;
                        while (textStart < dataEnd && src[textStart] !== 0)
                            textStart += 1;
                        textStart += 1;
                        while (textStart < dataEnd && src[textStart] !== 0)
                            textStart += 1;
                        textStart += 1;
                    }
                    if (textStart <= dataEnd) {
                        return dec.decode(src.subarray(textStart, dataEnd));
                    }
                }
            }
        }
        if (type === 'IEND')
            break;
        offset = dataEnd + 4;
    }
    return null;
}
