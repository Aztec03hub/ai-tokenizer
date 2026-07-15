//#region src/tokenizer.d.ts
/**
 * Ultra-optimized BPE tokenizer
 *
 * Optimizations applied:
 * - Pre-compiled regex patterns
 * - Shared TextEncoder/TextDecoder
 * - String-based encoding (no byte conversion for UTF-8)
 * - Binary search for non-UTF-8 tokens
 * - LRU merge cache for repeated encodings
 * - Sentinel values for branch elimination
 * - Cache-friendly rank updates
 * - Minimal allocations in hot paths
 * - ASCII fast path
 */
/**
 * Encoding data format (optimized)
 */
interface Encoding {
  name: string;
  pat_str: string;
  special_tokens: Record<string, number>;
  stringEncoder: Record<string, number>;
  binaryEncoder: Array<[Uint8Array, number]>;
  /** @deprecated decoder is now built lazily — this field is accepted but not required */
  decoder?: Record<number, string | Uint8Array>;
}
/**
 * Ultra-optimized tokenizer for BPE encodings
 */
declare class Tokenizer {
  private readonly _name;
  private readonly patternRegex;
  private readonly specialTokensRegex;
  private readonly specialTokens;
  private readonly inverseSpecialTokens;
  private readonly stringRankEncoder;
  private readonly binaryRankEncoder;
  private _decoder;
  private _binaryFirstByteIndex;
  private readonly specialTokenKeys;
  private readonly hasSpecialTokens;
  private readonly mergeCache;
  private readonly mergeCacheSize;
  constructor(data: Encoding, extendedSpecialTokens?: Record<string, number>, mergeCacheSize?: number);
  /** Lazy first-byte index — built on first encode that needs binary lookup */
  private get binaryFirstByteIndex();
  /** Lazy decoder — built from encoder on first decode() call */
  private get decoder();
  /**
   * Add to LRU cache - simple approach matching gpt-tokenizer
   */
  private addToMergeCache;
  /**
   * Encode a string piece using BPE with caching
   */
  private bytePairEncode;
  /**
   * Get encoding name
   */
  get encodingName(): string;
  /**
   * Encode text to tokens (optimized hot path)
   */
  encode(text: string, allowedSpecial?: Array<string> | "all", disallowedSpecial?: Array<string> | "all"): number[];
  /**
   * Encode ordinary text (no special tokens) - ultra-optimized hot path
   */
  private encodeOrdinary;
  /**
   * Encode ordinary text into existing array (used by special token handling)
   */
  private encodeOrdinaryInto;
  /**
   * Decode tokens to text (optimized - handles strings directly)
   */
  decode(tokens: number[]): string;
  /**
   * Count tokens in text
   */
  count(input: string): number;
}
//#endregion
export { Encoding, Tokenizer as default };
//# sourceMappingURL=tokenizer.d.cts.map