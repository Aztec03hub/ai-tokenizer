Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
//#endregion
let src_tokenizer = require("./tokenizer.cjs");
src_tokenizer = __toESM(src_tokenizer, 1);
//#region src/models.json
var require_models = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		"anthropic/claude-3-haiku": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 317,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3 Haiku",
			"contextWindow": 2e5,
			"maxTokens": 4096,
			"pricing": {
				"input": 25e-8,
				"output": 125e-8,
				"input_cache_read": 3e-8,
				"input_cache_write": 3e-7
			}
		},
		"anthropic/claude-3-opus": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 586,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3 Opus",
			"contextWindow": 2e5,
			"maxTokens": 4096,
			"pricing": {
				"input": 15e-6,
				"output": 75e-6,
				"input_cache_read": 15e-7,
				"input_cache_write": 1875e-8
			}
		},
		"anthropic/claude-3.5-haiku": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 317,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3.5 Haiku",
			"contextWindow": 2e5,
			"maxTokens": 8192,
			"pricing": {
				"input": 8e-7,
				"output": 4e-6,
				"input_cache_read": 8e-8,
				"input_cache_write": 1e-6
			}
		},
		"anthropic/claude-3.5-sonnet": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 366,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3.5 Sonnet",
			"contextWindow": 2e5,
			"maxTokens": 8192,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6,
				"input_cache_read": 3e-7,
				"input_cache_write": 375e-8
			}
		},
		"anthropic/claude-3.5-sonnet-20240620": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 347,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3.5 Sonnet (2024-06-20)",
			"contextWindow": 2e5,
			"maxTokens": 8192,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6
			}
		},
		"anthropic/claude-3.7-sonnet": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 366,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude 3.7 Sonnet",
			"contextWindow": 2e5,
			"maxTokens": 64e3,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6,
				"input_cache_read": 3e-7,
				"input_cache_write": 375e-8
			}
		},
		"anthropic/claude-opus-4": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 366,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude Opus 4",
			"contextWindow": 2e5,
			"maxTokens": 32e3,
			"pricing": {
				"input": 15e-6,
				"output": 75e-6,
				"input_cache_read": 15e-7,
				"input_cache_write": 1875e-8
			}
		},
		"anthropic/claude-opus-4.1": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 366,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude Opus 4.1",
			"contextWindow": 2e5,
			"maxTokens": 32e3,
			"pricing": {
				"input": 15e-6,
				"output": 75e-6,
				"input_cache_read": 15e-7,
				"input_cache_write": 1875e-8
			}
		},
		"anthropic/claude-sonnet-4": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 366,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude Sonnet 4",
			"contextWindow": 2e5,
			"maxTokens": 64e3,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6,
				"input_cache_read": 3e-7,
				"input_cache_write": 375e-8
			}
		},
		"anthropic/claude-sonnet-4.5": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 549,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13
			},
			"name": "Claude Sonnet 4.5",
			"contextWindow": 2e5,
			"maxTokens": 64e3,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6,
				"input_cache_read": 3e-7,
				"input_cache_write": 375e-8
			}
		},
		"openai/gpt-4-turbo": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 3,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-4 Turbo",
			"contextWindow": 128e3,
			"maxTokens": 4096,
			"pricing": {
				"input": 1e-5,
				"output": 3e-5
			}
		},
		"openai/gpt-4.1": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-4.1",
			"contextWindow": 1047576,
			"maxTokens": 32768,
			"pricing": {
				"input": 2e-6,
				"output": 8e-6,
				"input_cache_read": 5e-7,
				"input_cache_write": 0
			}
		},
		"openai/gpt-4.1-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-4.1 mini",
			"contextWindow": 1047576,
			"maxTokens": 32768,
			"pricing": {
				"input": 4e-7,
				"output": 16e-7,
				"input_cache_read": 1e-7,
				"input_cache_write": 0
			}
		},
		"openai/gpt-4o": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-4o",
			"contextWindow": 128e3,
			"maxTokens": 16384,
			"pricing": {
				"input": 25e-7,
				"output": 1e-5,
				"input_cache_read": 125e-8,
				"input_cache_write": 0
			}
		},
		"openai/gpt-4o-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-4o mini",
			"contextWindow": 128e3,
			"maxTokens": 16384,
			"pricing": {
				"input": 15e-8,
				"output": 6e-7,
				"input_cache_read": 75e-9,
				"input_cache_write": 0
			}
		},
		"openai/gpt-5": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 24,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-5",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 13e-8,
				"input_cache_write": 0
			}
		},
		"openai/gpt-5-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 21,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-5 mini",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 25e-8,
				"output": 2e-6,
				"input_cache_read": 3e-8,
				"input_cache_write": 0
			}
		},
		"openai/gpt-5-nano": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 21,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-5 nano",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 5e-8,
				"output": 4e-7,
				"input_cache_read": 1e-8,
				"input_cache_write": 0
			}
		},
		"openai/gpt-oss-120b": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 66,
				"perMessage": 4,
				"toolsExist": 40,
				"perTool": 9,
				"perDesc": 1,
				"perFirstProp": 3,
				"perAdditionalProp": 3,
				"perPropDesc": 1,
				"perEnum": 6,
				"perNestedObject": 11,
				"perArrayOfObjects": 9
			},
			"name": "gpt-oss-120b",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 1e-7,
				"output": 5e-7
			}
		},
		"openai/gpt-oss-20b": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 68,
				"perMessage": 4,
				"toolsExist": 38,
				"perTool": 9,
				"perDesc": -1,
				"perFirstProp": 3,
				"perAdditionalProp": 3,
				"perPropDesc": 1,
				"perEnum": 6,
				"perNestedObject": 11,
				"perArrayOfObjects": 9
			},
			"name": "gpt-oss-20b",
			"contextWindow": 128e3,
			"maxTokens": 8192,
			"pricing": {
				"input": 7e-8,
				"output": 3e-7
			}
		},
		"openai/o1": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 19,
				"perTool": 6,
				"perDesc": -28,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "o1",
			"contextWindow": 2e5,
			"maxTokens": 1e5,
			"pricing": {
				"input": 15e-6,
				"output": 6e-5,
				"input_cache_read": 75e-7,
				"input_cache_write": 0
			}
		},
		"openai/o3": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 19,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "o3",
			"contextWindow": 2e5,
			"maxTokens": 1e5,
			"pricing": {
				"input": 2e-6,
				"output": 8e-6,
				"input_cache_read": 5e-7,
				"input_cache_write": 0
			}
		},
		"openai/o3-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 19,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "o3-mini",
			"contextWindow": 2e5,
			"maxTokens": 1e5,
			"pricing": {
				"input": 11e-7,
				"output": 44e-7,
				"input_cache_read": 55e-8,
				"input_cache_write": 0
			}
		},
		"openai/o4-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 19,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "o4-mini",
			"contextWindow": 2e5,
			"maxTokens": 1e5,
			"pricing": {
				"input": 11e-7,
				"output": 44e-7,
				"input_cache_read": 275e-9,
				"input_cache_write": 0
			}
		},
		"xai/grok-2": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 107,
				"perTool": 35,
				"perDesc": 3,
				"perFirstProp": 8,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "Grok 2",
			"contextWindow": 131072,
			"maxTokens": 4e3,
			"pricing": {
				"input": 2e-6,
				"output": 1e-5
			}
		},
		"xai/grok-2-vision": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 107,
				"perTool": 35,
				"perDesc": 3,
				"perFirstProp": 8,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "Grok 2 Vision",
			"contextWindow": 32768,
			"maxTokens": 32768,
			"pricing": {
				"input": 2e-6,
				"output": 1e-5
			}
		},
		"xai/grok-3": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 240,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 3 Beta",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6
			}
		},
		"xai/grok-3-fast": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 3,
				"toolsExist": 240,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 3 Fast Beta",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 5e-6,
				"output": 25e-6
			}
		},
		"xai/grok-3-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 262,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 3 Mini Beta",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 3e-7,
				"output": 5e-7
			}
		},
		"xai/grok-3-mini-fast": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 262,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 3 Mini Fast Beta",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 6e-7,
				"output": 4e-6
			}
		},
		"xai/grok-4": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 683,
				"perMessage": 3,
				"toolsExist": 187,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 4",
			"contextWindow": 256e3,
			"maxTokens": 256e3,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6
			}
		},
		"xai/grok-4-fast-non-reasoning": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1.99,
				"baseOverhead": 167,
				"perMessage": 3,
				"toolsExist": 185,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 4 Fast Non-Reasoning",
			"contextWindow": 2e6,
			"maxTokens": 256e3,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"xai/grok-4-fast-reasoning": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 155,
				"perMessage": 3,
				"toolsExist": 186,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok 4 Fast Reasoning",
			"contextWindow": 2e6,
			"maxTokens": 256e3,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"xai/grok-code-fast-1": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 203,
				"perMessage": 61,
				"toolsExist": 167,
				"perTool": 37,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Grok Code Fast 1",
			"contextWindow": 256e3,
			"maxTokens": 256e3,
			"pricing": {
				"input": 2e-7,
				"output": 15e-7,
				"input_cache_read": 2e-8
			}
		},
		"alibaba/qwen-3-14b": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 138,
				"perTool": 56,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3-14B",
			"contextWindow": 40960,
			"maxTokens": 16384,
			"pricing": {
				"input": 6e-8,
				"output": 24e-8
			}
		},
		"alibaba/qwen-3-235b": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 142,
				"perTool": 60,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3 235B A22B Instruct 2507",
			"contextWindow": 40960,
			"maxTokens": 16384,
			"pricing": {
				"input": 13e-8,
				"output": 6e-7
			}
		},
		"alibaba/qwen-3-30b": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 138,
				"perTool": 56,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3-30B-A3B",
			"contextWindow": 40960,
			"maxTokens": 16384,
			"pricing": {
				"input": 8e-8,
				"output": 29e-8
			}
		},
		"alibaba/qwen-3-32b": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 137,
				"perTool": 55,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Qwen 3.32B",
			"contextWindow": 40960,
			"maxTokens": 16384,
			"pricing": {
				"input": 1e-7,
				"output": 3e-7
			}
		},
		"alibaba/qwen3-coder": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 229,
				"perTool": 24,
				"perDesc": -1,
				"perFirstProp": 27,
				"perAdditionalProp": 22,
				"perPropDesc": 6,
				"perEnum": 12,
				"perNestedObject": -9,
				"perArrayOfObjects": -16
			},
			"name": "Qwen3 Coder 480B A35B Instruct",
			"contextWindow": 262144,
			"maxTokens": 66536,
			"pricing": {
				"input": 38e-8,
				"output": 153e-8
			}
		},
		"alibaba/qwen3-coder-plus": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 260,
				"perTool": 52,
				"perDesc": -1,
				"perFirstProp": 27,
				"perAdditionalProp": 22,
				"perPropDesc": 6,
				"perEnum": 12,
				"perNestedObject": -9,
				"perArrayOfObjects": -15
			},
			"name": "Qwen3 Coder Plus",
			"contextWindow": 1e6,
			"maxTokens": 65536,
			"pricing": {
				"input": 1e-6,
				"output": 5e-6
			}
		},
		"alibaba/qwen3-max": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 245,
				"perTool": 56,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3 Max",
			"contextWindow": 262144,
			"maxTokens": 32768,
			"pricing": {
				"input": 12e-7,
				"output": 6e-6,
				"input_cache_read": 24e-8
			}
		},
		"alibaba/qwen3-next-80b-a3b-instruct": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 138,
				"perTool": 56,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3 Next 80B A3B Instruct",
			"contextWindow": 65536,
			"maxTokens": 65536,
			"pricing": {
				"input": 15e-8,
				"output": 15e-7
			}
		},
		"alibaba/qwen3-next-80b-a3b-thinking": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 9,
				"perMessage": 4,
				"toolsExist": 133,
				"perTool": 51,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3 Next 80B A3B Thinking",
			"contextWindow": 65536,
			"maxTokens": 65536,
			"pricing": {
				"input": 15e-8,
				"output": 15e-7
			}
		},
		"alibaba/qwen3-vl-instruct": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 137,
				"perTool": 55,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Qwen3 VL 235B A22B Instruct",
			"contextWindow": 131072,
			"maxTokens": 129024,
			"pricing": {
				"input": 7e-7,
				"output": 28e-7
			}
		},
		"amazon/nova-lite": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": -1,
				"perMessage": 2,
				"toolsExist": 394,
				"perTool": 41,
				"perDesc": 5,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Nova Lite",
			"contextWindow": 3e5,
			"maxTokens": 8192,
			"pricing": {
				"input": 6e-8,
				"output": 24e-8
			}
		},
		"amazon/nova-micro": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": -1,
				"perMessage": 2,
				"toolsExist": 394,
				"perTool": 41,
				"perDesc": 5,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Nova Micro",
			"contextWindow": 128e3,
			"maxTokens": 8192,
			"pricing": {
				"input": 35e-9,
				"output": 14e-8
			}
		},
		"amazon/nova-pro": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": -1,
				"perMessage": 2,
				"toolsExist": 394,
				"perTool": 41,
				"perDesc": 5,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Nova Pro",
			"contextWindow": 3e5,
			"maxTokens": 8192,
			"pricing": {
				"input": 8e-7,
				"output": 32e-7
			}
		},
		"deepseek/deepseek-v3": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 1,
				"toolsExist": 149,
				"perTool": 71,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "DeepSeek V3 0324",
			"contextWindow": 163840,
			"maxTokens": 16384,
			"pricing": {
				"input": 77e-8,
				"output": 77e-8
			}
		},
		"deepseek/deepseek-v3.1": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 7,
				"perMessage": 3,
				"toolsExist": 143,
				"perTool": 71,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "DeepSeek-V3.1",
			"contextWindow": 163840,
			"maxTokens": 128e3,
			"pricing": {
				"input": 3e-7,
				"output": 1e-6
			}
		},
		"deepseek/deepseek-v3.1-terminus": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 4,
				"perMessage": 1,
				"toolsExist": 144,
				"perTool": 43,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "DeepSeek V3.1 Terminus",
			"contextWindow": 131072,
			"maxTokens": 65536,
			"pricing": {
				"input": 27e-8,
				"output": 1e-6
			}
		},
		"deepseek/deepseek-v3.2-exp": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 3,
				"perMessage": 1,
				"toolsExist": 142,
				"perTool": 42,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "DeepSeek V3.2 Exp",
			"contextWindow": 163840,
			"maxTokens": 163840,
			"pricing": {
				"input": 27e-8,
				"output": 4e-7
			}
		},
		"deepseek/deepseek-v3.2-exp-thinking": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 3,
				"perMessage": 1,
				"toolsExist": 142,
				"perTool": 42,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "DeepSeek V3.2 Exp Thinking",
			"contextWindow": 163840,
			"maxTokens": 8192,
			"pricing": {
				"input": 28e-8,
				"output": 42e-8,
				"input_cache_read": 28e-9
			}
		},
		"meituan/longcat-flash-chat": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 9,
				"perMessage": 4,
				"toolsExist": 173,
				"perTool": 42,
				"perDesc": -1,
				"perFirstProp": 8,
				"perAdditionalProp": 8,
				"perPropDesc": -59,
				"perEnum": -3,
				"perNestedObject": 146,
				"perArrayOfObjects": 84
			},
			"name": "LongCat Flash Chat",
			"contextWindow": 128e3,
			"maxTokens": 8192,
			"pricing": {
				"input": 0,
				"output": 0
			}
		},
		"meta/llama-3.1-8b": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 14,
				"perMessage": 4,
				"toolsExist": 193,
				"perTool": 47,
				"perDesc": 1,
				"perFirstProp": 8,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 5,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "Llama 3.1 8B Instruct",
			"contextWindow": 131e3,
			"maxTokens": 131072,
			"pricing": {
				"input": 5e-8,
				"output": 8e-8
			}
		},
		"meta/llama-4-scout": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 34,
				"perMessage": 4,
				"toolsExist": 532,
				"perTool": 40,
				"perDesc": 1,
				"perFirstProp": 40,
				"perAdditionalProp": 17,
				"perPropDesc": 6,
				"perEnum": 16,
				"perNestedObject": -9,
				"perArrayOfObjects": -8
			},
			"name": "Llama 4 Scout 17B Instruct",
			"contextWindow": 131072,
			"maxTokens": 8192,
			"pricing": {
				"input": 8e-8,
				"output": 3e-7
			}
		},
		"mistral/codestral": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Mistral Codestral",
			"contextWindow": 128e3,
			"maxTokens": 4e3,
			"pricing": {
				"input": 3e-7,
				"output": 9e-7
			}
		},
		"mistral/devstral-small": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Devstral Small",
			"contextWindow": 128e3,
			"maxTokens": 64e3,
			"pricing": {
				"input": 1e-7,
				"output": 3e-7
			}
		},
		"mistral/magistral-medium": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Magistral Medium 2509",
			"contextWindow": 128e3,
			"maxTokens": 64e3,
			"pricing": {
				"input": 2e-6,
				"output": 5e-6
			}
		},
		"mistral/magistral-small": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Magistral Small 2509",
			"contextWindow": 128e3,
			"maxTokens": 64e3,
			"pricing": {
				"input": 5e-7,
				"output": 15e-7
			}
		},
		"moonshotai/kimi-k2": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 24,
				"perMessage": 3,
				"toolsExist": 67,
				"perTool": 54,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Kimi K2",
			"contextWindow": 131072,
			"maxTokens": 16384,
			"pricing": {
				"input": 5e-7,
				"output": 2e-6
			}
		},
		"moonshotai/kimi-k2-0905": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 24,
				"perMessage": 3,
				"toolsExist": 67,
				"perTool": 54,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Kimi K2 0905",
			"contextWindow": 131072,
			"maxTokens": 16384,
			"pricing": {
				"input": 6e-7,
				"output": 25e-7
			}
		},
		"moonshotai/kimi-k2-turbo": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 48,
				"perTool": 40,
				"perDesc": 3,
				"perFirstProp": 8,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 5,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "Kimi K2 Turbo",
			"contextWindow": 256e3,
			"maxTokens": 16384,
			"pricing": {
				"input": 24e-7,
				"output": 1e-5
			}
		},
		"stealth/sonoma-dusk-alpha": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 167,
				"perMessage": 3,
				"toolsExist": 185,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Sonoma Dusk Alpha",
			"contextWindow": 2e6,
			"maxTokens": 131072,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"stealth/sonoma-sky-alpha": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 155,
				"perMessage": 3,
				"toolsExist": 186,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8
			},
			"name": "Sonoma Sky Alpha",
			"contextWindow": 2e6,
			"maxTokens": 131072,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"vercel/v0-1.0-md": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2216,
				"perMessage": 2,
				"toolsExist": 351,
				"perTool": 37,
				"perDesc": 5,
				"perFirstProp": 9,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 16,
				"perArrayOfObjects": 17
			},
			"name": "v0-1.0-md",
			"contextWindow": 128e3,
			"maxTokens": 32e3,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6
			}
		},
		"vercel/v0-1.5-md": {
			"encoding": "p50k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2216,
				"perMessage": 2,
				"toolsExist": 351,
				"perTool": 37,
				"perDesc": 5,
				"perFirstProp": 9,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 16,
				"perArrayOfObjects": 17
			},
			"name": "v0-1.5-md",
			"contextWindow": 128e3,
			"maxTokens": 32768,
			"pricing": {
				"input": 3e-6,
				"output": 15e-6
			}
		},
		"zai/glm-4.5": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 9,
				"perMessage": 3,
				"toolsExist": 127,
				"perTool": 28,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "GLM-4.5",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 6e-7,
				"output": 22e-7
			}
		},
		"zai/glm-4.5-air": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 4,
				"perMessage": 3,
				"toolsExist": 128,
				"perTool": 28,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "GLM 4.5 Air",
			"contextWindow": 128e3,
			"maxTokens": 96e3,
			"pricing": {
				"input": 2e-7,
				"output": 11e-7
			}
		},
		"zai/glm-4.5v": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 9,
				"perMessage": 3,
				"toolsExist": 133,
				"perTool": 33,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "GLM 4.5V",
			"contextWindow": 65536,
			"maxTokens": 66e3,
			"pricing": {
				"input": 6e-7,
				"output": 18e-7
			}
		},
		"meta/llama-3.3-70b": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 34,
				"perMessage": 4,
				"toolsExist": 173,
				"perTool": 47,
				"perDesc": 1,
				"perFirstProp": 8,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 5,
				"perNestedObject": 9,
				"perArrayOfObjects": 10
			},
			"name": "Llama 3.3 70B Instruct",
			"contextWindow": 128e3,
			"maxTokens": 8192,
			"pricing": {
				"input": 72e-8,
				"output": 72e-8
			}
		},
		"mistral/mistral-large": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Mistral Large",
			"contextWindow": 32e3,
			"maxTokens": 4e3,
			"pricing": {
				"input": 2e-6,
				"output": 6e-6
			}
		},
		"mistral/mistral-medium": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Mistral Medium 3.1",
			"contextWindow": 128e3,
			"maxTokens": 64e3,
			"pricing": {
				"input": 4e-7,
				"output": 2e-6
			}
		},
		"mistral/mistral-small": {
			"encoding": "cl100k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 60,
				"perTool": 57,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11
			},
			"name": "Mistral Small",
			"contextWindow": 32e3,
			"maxTokens": 4e3,
			"pricing": {
				"input": 1e-7,
				"output": 3e-7
			}
		},
		"mistral/pixtral-large": {
			"encoding": "claude",
			"tokens": {
				"contentMultiplier": 1.1,
				"baseOverhead": 2,
				"perMessage": 1,
				"toolsExist": 63,
				"perTool": 60,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11
			},
			"name": "Pixtral Large",
			"contextWindow": 128e3,
			"maxTokens": 4e3,
			"pricing": {
				"input": 2e-6,
				"output": 6e-6
			}
		},
		"openai/gpt-5-codex": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 24,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-5-Codex",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 13e-8,
				"input_cache_write": 0
			}
		},
		"openai/gpt-5-pro": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 24,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1
			},
			"name": "GPT-5 pro",
			"contextWindow": 4e5,
			"maxTokens": 272e3,
			"pricing": {
				"input": 15e-6,
				"output": 12e-5
			}
		},
		"google/gemini-2.0-flash": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.08,
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0
			},
			"name": "Gemini 2.0 Flash",
			"contextWindow": 1e6,
			"maxTokens": 8192,
			"pricing": {
				"input": 1e-7,
				"output": 4e-7,
				"input_cache_read": 25e-9
			}
		},
		"google/gemini-2.0-flash-lite": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.08,
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0
			},
			"name": "Gemini 2.0 Flash Lite",
			"contextWindow": 1048576,
			"maxTokens": 8192,
			"pricing": {
				"input": 75e-9,
				"output": 3e-7
			}
		},
		"google/gemini-2.5-flash": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.08,
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0
			},
			"name": "Gemini 2.5 Flash",
			"contextWindow": 1e6,
			"maxTokens": 64e3,
			"pricing": {
				"input": 3e-7,
				"output": 25e-7,
				"input_cache_read": 3e-8
			}
		},
		"google/gemini-2.5-flash-lite": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.08,
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0
			},
			"name": "Gemini 2.5 Flash Lite",
			"contextWindow": 1048576,
			"maxTokens": 65536,
			"pricing": {
				"input": 1e-7,
				"output": 4e-7,
				"input_cache_read": 1e-8
			}
		},
		"google/gemini-2.5-flash-lite-preview-09-2025": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.11,
				"baseOverhead": 0,
				"perMessage": 0,
				"toolsExist": 18,
				"perTool": 18,
				"perDesc": 0,
				"perFirstProp": 10,
				"perAdditionalProp": 10,
				"perPropDesc": -1,
				"perEnum": 5,
				"perNestedObject": 29,
				"perArrayOfObjects": 29
			},
			"name": "Gemini 2.5 Flash Lite Preview 09-2025",
			"contextWindow": 1048576,
			"maxTokens": 65536,
			"pricing": {
				"input": 1e-7,
				"output": 4e-7
			}
		},
		"google/gemini-2.5-flash-preview-09-2025": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.11,
				"baseOverhead": 0,
				"perMessage": 0,
				"toolsExist": 18,
				"perTool": 18,
				"perDesc": 0,
				"perFirstProp": 10,
				"perAdditionalProp": 10,
				"perPropDesc": -1,
				"perEnum": 5,
				"perNestedObject": 29,
				"perArrayOfObjects": 29
			},
			"name": "Gemini 2.5 Flash Preview 09-2025",
			"contextWindow": 1e6,
			"maxTokens": 65536,
			"pricing": {
				"input": 3e-7,
				"output": 25e-7,
				"input_cache_read": 3e-8
			}
		},
		"google/gemini-2.5-pro": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1.08,
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0
			},
			"name": "Gemini 2.5 Pro",
			"contextWindow": 1048576,
			"maxTokens": 65536,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 125e-9
			}
		},
		"deepseek/deepseek-r1": {
			"encoding": "o200k_base",
			"tokens": {
				"contentMultiplier": 1,
				"baseOverhead": 4,
				"perMessage": 1,
				"toolsExist": -3,
				"perTool": -1,
				"perDesc": -1,
				"perFirstProp": -1,
				"perAdditionalProp": -1,
				"perPropDesc": -1,
				"perEnum": -3,
				"perNestedObject": 0,
				"perArrayOfObjects": 1
			},
			"name": "DeepSeek-R1",
			"contextWindow": 16e4,
			"maxTokens": 16384,
			"pricing": {
				"input": 5e-7,
				"output": 215e-8,
				"input_cache_read": 4e-7
			}
		},
		"anthropic/claude-haiku-4.5": {
			"encoding": "claude",
			"tokens": {
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 549,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13,
				"contentMultiplier": 1.1
			},
			"name": "Claude Haiku 4.5",
			"contextWindow": 2e5,
			"maxTokens": 64e3,
			"pricing": {
				"input": 1e-6,
				"output": 5e-6,
				"input_cache_read": 1e-7,
				"input_cache_write": 125e-8
			}
		},
		"minimax/minimax-m2": {
			"encoding": "claude",
			"tokens": {
				"baseOverhead": 40,
				"perMessage": 4,
				"toolsExist": 147,
				"perTool": 51,
				"perDesc": 1,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 10,
				"perArrayOfObjects": 11,
				"contentMultiplier": 1.1
			},
			"name": "MiniMax M2",
			"contextWindow": 262114,
			"maxTokens": 262114,
			"pricing": {
				"input": 27e-8,
				"output": 115e-8
			}
		},
		"moonshotai/kimi-k2-thinking": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 6,
				"perMessage": 4,
				"toolsExist": 33,
				"perTool": 17,
				"perDesc": 2,
				"perFirstProp": 4,
				"perAdditionalProp": 4,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 9,
				"perArrayOfObjects": 11,
				"contentMultiplier": 1
			},
			"name": "Kimi K2 Thinking",
			"contextWindow": 262114,
			"maxTokens": 262114,
			"pricing": {
				"input": 6e-7,
				"output": 25e-7
			}
		},
		"moonshotai/kimi-k2-thinking-turbo": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 6,
				"perMessage": 4,
				"toolsExist": 33,
				"perTool": 17,
				"perDesc": 2,
				"perFirstProp": 4,
				"perAdditionalProp": 4,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 9,
				"perArrayOfObjects": 11,
				"contentMultiplier": 1
			},
			"name": "Kimi K2 Thinking Turbo",
			"contextWindow": 262114,
			"maxTokens": 262114,
			"pricing": {
				"input": 115e-8,
				"output": 8e-6,
				"input_cache_read": 15e-8
			}
		},
		"openai/gpt-5-chat": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 6,
				"perMessage": 3,
				"toolsExist": 16,
				"perTool": 6,
				"perDesc": 1,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1,
				"contentMultiplier": 1
			},
			"name": "GPT-5 Chat",
			"contextWindow": 128e3,
			"maxTokens": 16384,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 125e-9
			}
		},
		"openai/gpt-oss-safeguard-20b": {
			"encoding": "p50k_base",
			"tokens": {
				"baseOverhead": 70,
				"perMessage": 4,
				"toolsExist": 42,
				"perTool": 15,
				"perDesc": 1,
				"perFirstProp": 3,
				"perAdditionalProp": 3,
				"perPropDesc": 1,
				"perEnum": 6,
				"perNestedObject": 19,
				"perArrayOfObjects": 17,
				"contentMultiplier": 1
			},
			"name": "gpt-oss-safeguard-20b",
			"contextWindow": 131072,
			"maxTokens": 65536,
			"pricing": {
				"input": 75e-9,
				"output": 3e-7,
				"input_cache_read": 37e-9
			}
		},
		"alibaba/qwen3-235b-a22b-thinking": {
			"encoding": "cl100k_base",
			"tokens": {
				"baseOverhead": 7,
				"perMessage": 4,
				"toolsExist": 138,
				"perTool": 56,
				"perDesc": 0,
				"perFirstProp": 14,
				"perAdditionalProp": 11,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 9,
				"perArrayOfObjects": 11,
				"contentMultiplier": 1
			},
			"name": "Qwen3 235B A22B Thinking 2507",
			"contextWindow": 262114,
			"maxTokens": 262114,
			"pricing": {
				"input": 3e-7,
				"output": 29e-7
			}
		},
		"anthropic/claude-opus-4.5": {
			"encoding": "claude",
			"tokens": {
				"baseOverhead": 6,
				"perMessage": 2,
				"toolsExist": 549,
				"perTool": 53,
				"perDesc": 5,
				"perFirstProp": 13,
				"perAdditionalProp": 12,
				"perPropDesc": 5,
				"perEnum": 9,
				"perNestedObject": 12,
				"perArrayOfObjects": 13,
				"contentMultiplier": 1.1
			},
			"name": "Claude Opus 4.5",
			"contextWindow": 2e5,
			"maxTokens": 64e3,
			"pricing": {
				"input": 5e-6,
				"output": 25e-6,
				"input_cache_read": 5e-7,
				"input_cache_write": 625e-8
			}
		},
		"google/gemini-3-pro-preview": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": -1,
				"perMessage": -1,
				"toolsExist": 0,
				"perTool": 0,
				"perDesc": 0,
				"perFirstProp": 3,
				"perAdditionalProp": 2,
				"perPropDesc": 0,
				"perEnum": 0,
				"perNestedObject": -1,
				"perArrayOfObjects": 0,
				"contentMultiplier": 1.08
			},
			"name": "Gemini 3 Pro Preview",
			"contextWindow": 1e6,
			"maxTokens": 64e3,
			"pricing": {
				"input": 2e-6,
				"output": 12e-6,
				"input_cache_read": 2e-7
			}
		},
		"prime-intellect/intellect-3": {
			"encoding": "cl100k_base",
			"tokens": {
				"baseOverhead": 8,
				"perMessage": 4,
				"toolsExist": 267,
				"perTool": 51,
				"perDesc": -1,
				"perFirstProp": 27,
				"perAdditionalProp": 22,
				"perPropDesc": 6,
				"perEnum": 12,
				"perNestedObject": -9,
				"perArrayOfObjects": -16,
				"contentMultiplier": 1
			},
			"name": "INTELLECT 3",
			"contextWindow": 131072,
			"maxTokens": 131072,
			"pricing": {
				"input": 2e-7,
				"output": 11e-7
			}
		},
		"xai/grok-4.1-fast-non-reasoning": {
			"encoding": "p50k_base",
			"tokens": {
				"baseOverhead": 167,
				"perMessage": 3,
				"toolsExist": 186,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8,
				"contentMultiplier": 1
			},
			"name": "Grok 4.1 Fast Non-Reasoning",
			"contextWindow": 2e6,
			"maxTokens": 2e6,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"xai/grok-4.1-fast-reasoning": {
			"encoding": "p50k_base",
			"tokens": {
				"baseOverhead": 155,
				"perMessage": 3,
				"toolsExist": 186,
				"perTool": 32,
				"perDesc": 3,
				"perFirstProp": 9,
				"perAdditionalProp": 7,
				"perPropDesc": 3,
				"perEnum": 6,
				"perNestedObject": 7,
				"perArrayOfObjects": 8,
				"contentMultiplier": 1
			},
			"name": "Grok 4.1 Fast Reasoning",
			"contextWindow": 2e6,
			"maxTokens": 2e6,
			"pricing": {
				"input": 2e-7,
				"output": 5e-7,
				"input_cache_read": 5e-8
			}
		},
		"openai/gpt-5.1-codex": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 103,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1,
				"contentMultiplier": 1
			},
			"name": "GPT-5.1-Codex",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 125e-9
			}
		},
		"openai/gpt-5.1-instant": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 103,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1,
				"contentMultiplier": 1
			},
			"name": "GPT-5.1 Instant",
			"contextWindow": 128e3,
			"maxTokens": 16384,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 125e-9
			}
		},
		"openai/gpt-5.1-thinking": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 103,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1,
				"contentMultiplier": 1
			},
			"name": "GPT 5.1 Thinking",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 125e-8,
				"output": 1e-5,
				"input_cache_read": 125e-9
			}
		},
		"openai/gpt-5.1-codex-mini": {
			"encoding": "o200k_base",
			"tokens": {
				"baseOverhead": 5,
				"perMessage": 4,
				"toolsExist": 21,
				"perTool": 6,
				"perDesc": 2,
				"perFirstProp": 5,
				"perAdditionalProp": 3,
				"perPropDesc": 2,
				"perEnum": 7,
				"perNestedObject": -3,
				"perArrayOfObjects": 1,
				"contentMultiplier": 1
			},
			"name": "GPT-5.1 Codex mini",
			"contextWindow": 4e5,
			"maxTokens": 128e3,
			"pricing": {
				"input": 25e-8,
				"output": 2e-6,
				"input_cache_read": 25e-9
			}
		}
	};
}));
//#endregion
//#region src/index.ts
var src_default = src_tokenizer.default;
let _modelsJson;
function getModelsJson() {
	if (_modelsJson === void 0) _modelsJson = require_models();
	return _modelsJson;
}
const models = new Proxy({}, {
	get(_, key) {
		return getModelsJson()[key];
	},
	has(_, key) {
		return key in getModelsJson();
	},
	ownKeys() {
		return Reflect.ownKeys(getModelsJson());
	},
	getOwnPropertyDescriptor(_, key) {
		const m = getModelsJson();
		if (key in m) return {
			configurable: true,
			enumerable: true,
			value: m[key]
		};
	}
});
//#endregion
exports.Tokenizer = src_tokenizer.default;
exports.default = src_default;
exports.models = models;

//# sourceMappingURL=index.cjs.map