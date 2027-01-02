import { next, next_include, tokenizer, ArrayTokenStore, BufferTokenStore, MapStringPool, HashTableStringPool, TK_WHITESPACE, TK_COMMENT, TK_INCLUDE, TK_EOF } from '../dist/index.js';

function legacy_tokenizer(source) {
	let index = 0;
	const tokens = [];
	let token = null;
	while (true) {
		token = token?.type === TK_INCLUDE ? next_include(source, index) : next(source, index);
		if (token.type === TK_EOF) {
			break;
		}
		if (token.type !== TK_WHITESPACE && token.type !== TK_COMMENT) {
			tokens.push(token);
		}
		index += token.length;
	}
	return tokens;
}


const targetSize = 1_000_000;

function formatRate(rate) {
	let unit = "B";
	if (rate > 1_000_000_000) {
		rate = Math.floor(rate / 1_000_000_000);
		unit = "GB";
	} else if (rate > 1_000_000) {
		rate = Math.floor(rate / 1_000_000);
		unit = "MB";
	} else if (rate > 1_000) {
		rate = Math.floor(rate / 1_000);
		unit = "KB";
	}
	return `${rate}${unit}/s`;
}

function benchmark(name, bytes, run) {
	let rates = [];
	let count = 0;

	for (let i = 0; i < 9; i++) {
		const start = performance.now();
		count += run();
		const end = performance.now();
		const elapsed = end - start;

		rates.push(bytes / elapsed * 1000);
	}

	const min = Math.min(...rates);
	const max = Math.max(...rates);
	const med = rates.sort((a, b) => a - b)[4];

	console.log(`${name} ${count} min: ${formatRate(min)} max: ${formatRate(max)} med: ${formatRate(med)}`);
}

function tokenizer_engine(tokenSourceCtor, stringPoolCtor) {
	return (source) => {
		const store = new tokenSourceCtor();
		const pool = new stringPoolCtor();
		tokenizer(store, pool, source);
		return store.tokens;
	}
}

const engines = [
	["legacy_tokenizer", (source) => legacy_tokenizer(source).length],
	["array_tokenizer", tokenizer_engine(ArrayTokenStore, MapStringPool)],
	["buffer_tokenizer", tokenizer_engine(BufferTokenStore, HashTableStringPool)]
]

const testCases = [
	["newlines", "\n"],
	["whitespace", " \t\v\f\r\n"],
	["comments", "/* * */\n"],
	["long comments", `/*${"comment body ".repeat(64)}*/\n`],
	["identifiers", "a ab abc abcd abcde abcdef abcdefg abcdefgh abcdefghi\n"],
	["long identifiers", `${"identifier_".repeat(32)}\n`],
	["keywords", "if define do for int auto case char else enum goto line long void break const elif"],
	["splices", " a\\\nb ??/\\\n"],
	["splice chains", "a\\\n\\\n\\\nb 12\\\n\\\n34 \"a\\\n\\\nb\"\n"],
	["trigraph splice chains", "a??/\n??/\n??/\nb <??/\n??/\nfile.h>\n"],
	["trigraphs", "??= ??( ??) ??' ??< ??> ??! ??- ??/ a??=b "],
	["decimal integers", "0 1 42 65535 4294967295UL\n"],
	["hex integers", "0x0 0x123 0xffffffff 0xabcdef0123456789UL\n"],
	["octal integers", "00 0123 0777 0123456701234567UL\n"],
	["decimal big integers", `${"9".repeat(512)}UL\n`],
	["hex big integers", `0x${"f".repeat(512)}UL\n`],
	["octal big integers", `0${"7".repeat(512)}UL\n`],
	["floating point", "0.0 1.23 .123 6.02e23F 1.2e-3L 9007199254740993.0\n"],
	["invalid numbers", "123abc 08 0xG 1.2.3 1e+foo 1ULUL\n"],
	["operators", "+ - * / % ++ -- == != > < >= <= && || !"],
	["punctuation", "()[]{},;:.->...=#+&|^~"],
	["characters", "'a' '\\n' '\\''"],
	["string contents", `"${"the quick brown fox ".repeat(32)}"\n`],
	["string escapes", String.raw`"\a\b\f\n\r\t\v\\\'\"\?\123\x1f600" L"wide\tstring"`],
	["function", `int hash(const char *str, int start, int end) {
		int h = 0x811c9dc5;
		int i;
		for (i = start; i < end; i++) {
			h ^= str[i];
			h = h * 0x01000193;
		}
		return h >>> 0;
	}
	`],
	["fizzbuzz", `for (int i = 1; i <= 100; i++) {
		if (i % 3 == 0 && i % 5 == 0) {
			printf("FizzBuzz\\n");
		} else if (i % 3 == 0) {
			printf("Fizz\\n");
		} else if (i % 5 == 0) {
			printf("Buzz\\n");
		} else {
			printf("%d\\n", i);
		}
	}`],
	["translation unit", String.raw`#include <stdint.h>
	#define MASK (UINT64_C(0xff) << 24)

	typedef struct record {
		char name[32];
		unsigned long flags;
		double score;
		struct record *next;
	} record;

	static record *find(record *head, const char *name) {
		/* Search the linked list, skipping disabled entries. */
		for (record *item = head; item != NULL; item = item->next) {
			if ((item->flags & MASK) == 0 || item->name[0] == '\0')
				continue;
			if (item->score >= 1.25e-3 && compare(item->name, name) == 0)
				return item;
		}
		return NULL;
	}`],
	["preprocessor", String.raw`#if defined(FEATURE_A) && !defined(FEATURE_B)
	# include "feature/a.h"
	# define VALUE_COUNT 8UL
	# define JOIN(a, b) a ## b
	# define QUOTE(value) #value
	#else
	# include <feature/default.h>
	# pragma message("fallback")
	#endif

	const char *path = "dir\\name\tfile";
	`]
];

for (const test of testCases) {
	// lengthen the test source
	test[1] = test[1].repeat(targetSize / test[1].length);
}

for (const [name, run] of engines) {
	let count = 0;
	for (const [, source] of testCases) {
		count += run(source);
	}
	console.log(`${name}[warmup]: ${count}`);
	for (const [test, source] of testCases) {
		benchmark(`${name}[${test}]`, source.length, () => run(source));
	}
	console.log();
}
