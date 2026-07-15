//#region \0@oxc-project+runtime@0.127.0/helpers/typeof.js
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPrimitive.js
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPropertyKey.js
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/defineProperty.js
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
//#endregion
//#region src/tokenizer.ts
/**
* Ultra-optimized tokenizer for BPE encodings
*/
var Tokenizer = class {
	constructor(data, extendedSpecialTokens, mergeCacheSize = 1e5) {
		_defineProperty(this, "_name", void 0);
		_defineProperty(this, "patternRegex", void 0);
		_defineProperty(this, "specialTokensRegex", void 0);
		_defineProperty(this, "specialTokens", void 0);
		_defineProperty(this, "inverseSpecialTokens", void 0);
		_defineProperty(this, "stringRankEncoder", void 0);
		_defineProperty(this, "binaryRankEncoder", void 0);
		_defineProperty(this, "_decoder", void 0);
		_defineProperty(this, "_binaryFirstByteIndex", null);
		_defineProperty(this, "specialTokenKeys", void 0);
		_defineProperty(this, "hasSpecialTokens", void 0);
		_defineProperty(this, "mergeCache", void 0);
		_defineProperty(this, "mergeCacheSize", void 0);
		this._name = data.name;
		this.mergeCacheSize = mergeCacheSize;
		this.mergeCache = /* @__PURE__ */ new Map();
		this.stringRankEncoder = data.stringEncoder;
		this.binaryRankEncoder = data.binaryEncoder;
		this._decoder = data.decoder ?? null;
		this.patternRegex = new RegExp(data.pat_str, "ug");
		this.specialTokens = {
			...data.special_tokens,
			...extendedSpecialTokens
		};
		this.specialTokenKeys = Object.keys(this.specialTokens);
		this.hasSpecialTokens = this.specialTokenKeys.length > 0;
		this.specialTokensRegex = this.hasSpecialTokens ? new RegExp(this.specialTokenKeys.map(escapeRegex).join("|"), "g") : null;
		this.inverseSpecialTokens = {};
		for (const [text, rank] of Object.entries(this.specialTokens)) this.inverseSpecialTokens[rank] = textEncoder.encode(text);
	}
	/** Lazy first-byte index — built on first encode that needs binary lookup */
	get binaryFirstByteIndex() {
		if (this._binaryFirstByteIndex === null) {
			const idx = new Array(256).fill(null);
			for (let i = 0; i < this.binaryRankEncoder.length; i++) {
				const entry = this.binaryRankEncoder[i];
				const arr = entry[0];
				if (arr.length === 0) continue;
				const first = arr[0];
				if (idx[first] === null) idx[first] = [];
				idx[first].push(entry);
			}
			this._binaryFirstByteIndex = idx;
		}
		return this._binaryFirstByteIndex;
	}
	/** Lazy decoder — built from encoder on first decode() call */
	get decoder() {
		if (this._decoder === null) {
			const dec = {};
			for (const [str, rank] of Object.entries(this.stringRankEncoder)) dec[rank] = str;
			for (const [bytes, rank] of this.binaryRankEncoder) dec[rank] = bytes;
			this._decoder = dec;
		}
		return this._decoder;
	}
	/**
	* Add to LRU cache - simple approach matching gpt-tokenizer
	*/
	addToMergeCache(key, value) {
		if (this.mergeCache.size >= this.mergeCacheSize) {
			const firstKey = this.mergeCache.keys().next().value;
			this.mergeCache.delete(firstKey);
		}
		this.mergeCache.set(key, value);
	}
	/**
	* Encode a string piece using BPE with caching
	*/
	bytePairEncode(input) {
		const cached = this.mergeCache.get(input);
		if (cached !== void 0) return cached;
		const result = bytePairMerge(textEncoder.encode(input), this.stringRankEncoder, this.binaryFirstByteIndex);
		this.addToMergeCache(input, result);
		return result;
	}
	/**
	* Get encoding name
	*/
	get encodingName() {
		return this._name;
	}
	/**
	* Encode text to tokens (optimized hot path)
	*/
	encode(text, allowedSpecial = [], disallowedSpecial = "all") {
		if (!this.hasSpecialTokens || allowedSpecial === "all") return this.encodeOrdinary(text);
		const result = [];
		const allowedSet = new Set(allowedSpecial === "all" ? this.specialTokenKeys : allowedSpecial);
		const disallowedSet = new Set(disallowedSpecial === "all" ? this.specialTokenKeys.filter((x) => !allowedSet.has(x)) : disallowedSpecial);
		if (disallowedSet.size > 0) {
			const disallowedRegex = new RegExp([...disallowedSet].map(escapeRegex).join("|"), "g");
			const match = text.match(disallowedRegex);
			if (match) throw new Error(`Text contains disallowed special token: ${match[0]}`);
		}
		let start = 0;
		const specialRegex = this.specialTokensRegex;
		while (start < text.length) {
			let nextSpecial = null;
			let startFind = start;
			while (true) {
				specialRegex.lastIndex = startFind;
				nextSpecial = specialRegex.exec(text);
				if (!nextSpecial || allowedSet.has(nextSpecial[0])) break;
				startFind = nextSpecial.index + 1;
			}
			const end = nextSpecial?.index ?? text.length;
			this.encodeOrdinaryInto(text.substring(start, end), result);
			if (!nextSpecial) break;
			result.push(this.specialTokens[nextSpecial[0]]);
			start = nextSpecial.index + nextSpecial[0].length;
		}
		return result;
	}
	/**
	* Encode ordinary text (no special tokens) - ultra-optimized hot path
	*/
	encodeOrdinary(text) {
		if (text.length < 10) {
			const direct = this.stringRankEncoder[text];
			if (direct !== void 0) return [direct];
		}
		const result = [];
		const regex = this.patternRegex;
		regex.lastIndex = 0;
		let m;
		while ((m = regex.exec(text)) !== null) {
			const piece = m[0];
			const directRank = this.stringRankEncoder[piece];
			if (directRank !== void 0) {
				result.push(directRank);
				continue;
			}
			const cached = this.mergeCache.get(piece);
			if (cached !== void 0) {
				for (let i = 0; i < cached.length; i++) result.push(cached[i]);
				continue;
			}
			const tokens = bytePairMerge(textEncoder.encode(piece), this.stringRankEncoder, this.binaryFirstByteIndex);
			this.addToMergeCache(piece, tokens);
			for (let i = 0; i < tokens.length; i++) result.push(tokens[i]);
		}
		return result;
	}
	/**
	* Encode ordinary text into existing array (used by special token handling)
	*/
	encodeOrdinaryInto(text, result) {
		const regex = this.patternRegex;
		regex.lastIndex = 0;
		let m;
		while ((m = regex.exec(text)) !== null) {
			const piece = m[0];
			const directRank = this.stringRankEncoder[piece];
			if (directRank !== void 0) {
				result.push(directRank);
				continue;
			}
			const tokens = this.bytePairEncode(piece);
			for (let i = 0; i < tokens.length; i++) result.push(tokens[i]);
		}
	}
	/**
	* Decode tokens to text (optimized - handles strings directly)
	*/
	decode(tokens) {
		let result = "";
		let byteBuffer = null;
		let bufferSize = 0;
		for (let i = 0; i < tokens.length; i++) {
			const token = tokens[i];
			const value = this.decoder[token] ?? this.inverseSpecialTokens[token];
			if (value === void 0) continue;
			if (typeof value === "string") {
				if (byteBuffer !== null) {
					result += textDecoder.decode(byteBuffer.subarray(0, bufferSize));
					byteBuffer = null;
					bufferSize = 0;
				}
				result += value;
			} else {
				if (byteBuffer === null) byteBuffer = new Uint8Array(1024);
				if (bufferSize + value.length > byteBuffer.length) {
					const newBuffer = new Uint8Array(Math.max(byteBuffer.length * 2, bufferSize + value.length));
					newBuffer.set(byteBuffer.subarray(0, bufferSize));
					byteBuffer = newBuffer;
				}
				byteBuffer.set(value, bufferSize);
				bufferSize += value.length;
			}
		}
		if (byteBuffer !== null && bufferSize > 0) result += textDecoder.decode(byteBuffer.subarray(0, bufferSize));
		return result;
	}
	/**
	* Count tokens in text
	*/
	count(input) {
		return this.encode(input).length;
	}
};
const NO_RANK = 4294967295;
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8");
/**
* Fast UTF-8 validation without try/catch overhead
* Based on gpt-tokenizer's implementation
*/
function isValidUTF8(bytes) {
	let i = 0;
	while (i < bytes.length) {
		const byte1 = bytes[i];
		let numBytes = 0;
		let codePoint = 0;
		if (byte1 <= 127) {
			numBytes = 1;
			codePoint = byte1;
		} else if ((byte1 & 224) === 192) {
			numBytes = 2;
			codePoint = byte1 & 31;
			if (byte1 <= 193) return false;
		} else if ((byte1 & 240) === 224) {
			numBytes = 3;
			codePoint = byte1 & 15;
		} else if ((byte1 & 248) === 240) {
			numBytes = 4;
			codePoint = byte1 & 7;
			if (byte1 > 244) return false;
		} else return false;
		if (i + numBytes > bytes.length) return false;
		for (let j = 1; j < numBytes; j++) {
			const byte = bytes[i + j];
			if ((byte & 192) !== 128) return false;
			codePoint = codePoint << 6 | byte & 63;
		}
		if (numBytes === 2 && codePoint < 128) return false;
		if (numBytes === 3 && codePoint < 2048) return false;
		if (numBytes === 4 && codePoint < 65536) return false;
		if (codePoint >= 55296 && codePoint <= 57343) return false;
		if (codePoint > 1114111) return false;
		i += numBytes;
	}
	return true;
}
/**
* Try to convert bytes to UTF-8 string (optimized, no try/catch)
*/
function tryBytesToString(bytes) {
	if (!isValidUTF8(bytes)) return;
	return textDecoder.decode(bytes);
}
/**
* Binary search on sorted byte array pairs
*/
function binarySearchBytes(sortedArray, key) {
	let low = 0;
	let high = sortedArray.length - 1;
	while (low <= high) {
		const mid = low + high >>> 1;
		const midKey = sortedArray[mid][0];
		let cmp = 0;
		const maxLen = Math.min(midKey.length, key.length);
		for (let i = 0; i < maxLen; i++) {
			cmp = midKey[i] - key[i];
			if (cmp !== 0) break;
		}
		if (cmp === 0) cmp = midKey.length - key.length;
		if (cmp === 0) return sortedArray[mid][1];
		if (cmp < 0) low = mid + 1;
		else high = mid - 1;
	}
	return -1;
}
/**
* Escape regex special characters
*/
function escapeRegex(str) {
	return str.replace(/[\\^$*+?.()|[\]{}]/g, "\\$&");
}
/**
* Hyper-optimized BPE merge
* Matches gpt-tokenizer's approach exactly but with our optimizations
*/
function bytePairMerge(piece, stringRanks, binaryFirstByteIndex) {
	const len = piece.length;
	const getRankForSlice = (slice) => {
		const asString = tryBytesToString(slice);
		if (asString !== void 0) {
			const rank = stringRanks[asString];
			if (rank !== void 0) return rank;
		}
		const bucket = binaryFirstByteIndex[slice[0]];
		if (bucket !== null) {
			const rank = binarySearchBytes(bucket, slice);
			if (rank !== -1) return rank;
		}
		return NO_RANK;
	};
	const starts = [];
	const ranks = [];
	const getRank = (startIndex, pairStart, pairEnd) => {
		if (pairStart === void 0) pairStart = starts[startIndex];
		if (pairEnd === void 0) pairEnd = starts[startIndex + 2];
		if (pairEnd === void 0) return NO_RANK;
		return getRankForSlice(piece.subarray(pairStart, pairEnd));
	};
	for (let i = 0; i <= len; i++) {
		starts[i] = i;
		if (i < len - 1) ranks[i] = getRank(i, i, i + 2);
		else ranks[i] = NO_RANK;
	}
	while (starts.length > 1) {
		let minRank = NO_RANK;
		let minIdx = -1;
		const ranksLen = ranks.length - 1;
		for (let i = 0; i < ranksLen; i++) {
			const rank = ranks[i];
			if (rank < minRank) {
				minRank = rank;
				minIdx = i;
			}
		}
		if (minRank === NO_RANK || minIdx === -1) break;
		starts.splice(minIdx + 1, 1);
		ranks.splice(minIdx, 1);
		ranks[minIdx] = getRank(minIdx);
		if (minIdx > 0) ranks[minIdx - 1] = getRank(minIdx - 1);
	}
	const output = [];
	for (let i = 0; i < starts.length - 1; i++) {
		const pairStart = starts[i];
		const pairEnd = starts[i + 1];
		const rank = getRankForSlice(piece.subarray(pairStart, pairEnd));
		if (rank !== NO_RANK) output.push(rank);
	}
	return output;
}
//#endregion
export { Tokenizer as default };

//# sourceMappingURL=tokenizer.js.map