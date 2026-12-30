import { next, next_include, array_tokenizer, buffer_tokenizer, TK_EOF, TK_WHITESPACE, TK_COMMENT, TK_INCLUDE } from '../dist/index.js';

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

	for (let i = 0; i < 3; i++) {
		count += run();
	}
	for (let i = 0; i < 7; i++) {
		const start = performance.now();
		count += run();
		const end = performance.now();
		const elapsed = end - start;

		rates.push(bytes / elapsed * 1000);
	}

	const min = Math.min(...rates);
	const max = Math.max(...rates);
	const med = rates.sort((a, b) => a - b)[3];

	console.log(`${name} ${count} min: ${formatRate(min)} max: ${formatRate(max)} med: ${formatRate(med)}`);
}

function testString(name, source) {
	source = source.repeat(Math.ceil(targetSize / source.length));
	benchmark(`${name}[tokenizer]`, source.length, () => {
		return legacy_tokenizer(source).length;
	});
	benchmark(`${name}[arraytokenizer]`, source.length, () => {
		return array_tokenizer(source).tokens;
	});
	benchmark(`${name}[buffer_tokenizer]`, source.length, () => {
		return buffer_tokenizer(source).tokens;
	});
	console.log();
}

testString("newlines", "\n");
testString("whitespace", " \t\v\f\r\n");
testString("comments", "/* * */\n");
testString("long comments", `/*${"comment body ".repeat(64)}*/\n`);
testString("identifiers", "a ab abc abcd abcde abcdef abcdefg abcdefgh abcdefghi\n");
testString("long identifiers", `${"identifier_".repeat(32)}\n`);
testString("keywords", "if define do for int auto case char else enum goto line long void break const elif");
testString("splices", " a\\\nb ??/\\\n");
testString("splice chains", "a\\\n\\\n\\\nb 12\\\n\\\n34 \"a\\\n\\\nb\"\n");
testString("trigraph splice chains", "a??/\n??/\n??/\nb <??/\n??/\nfile.h>\n");
testString("trigraphs", "??= ??( ??) ??' ??< ??> ??! ??- ??/ a??=b ");
testString("decimal integers", "0 1 42 65535 4294967295UL\n");
testString("hex integers", "0x0 0x123 0xffffffff 0xabcdef0123456789UL\n");
testString("octal integers", "00 0123 0777 0123456701234567UL\n");
testString("decimal big integers", `${"9".repeat(512)}UL\n`);
testString("hex big integers", `0x${"f".repeat(512)}UL\n`);
testString("octal big integers", `0${"7".repeat(512)}UL\n`);
testString("floating point", "0.0 1.23 .123 6.02e23F 1.2e-3L 9007199254740993.0\n");
testString("invalid numbers", "123abc 08 0xG 1.2.3 1e+foo 1ULUL\n");
testString("operators", "+ - * / % ++ -- == != > < >= <= && || !");
testString("punctuation", "()[]{},;:.->...=#+&|^~");
testString("characters", "'a' '\\n' '\\''");
testString("string contents", `"${"the quick brown fox ".repeat(32)}"\n`);
testString("string escapes", String.raw`"\a\b\f\n\r\t\v\\\'\"\?\123\x1f600" L"wide\tstring"`);
testString("function", `int hash(const char *str, int start, int end) {
	int h = 0x811c9dc5;
	int i;
	for (i = start; i < end; i++) {
		h ^= str[i];
		h = h * 0x01000193;
  	}
  	return h >>> 0;
}
`);
testString("fizzbuzz", `for (int i = 1; i <= 100; i++) {
	if (i % 3 == 0 && i % 5 == 0) {
		printf("FizzBuzz\\n");
	} else if (i % 3 == 0) {
		printf("Fizz\\n");
	} else if (i % 5 == 0) {
		printf("Buzz\\n");
	} else {
		printf("%d\\n", i);
	}
}`);
testString("translation unit", String.raw`#include <stdint.h>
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
}
`);
testString("preprocessor", String.raw`#if defined(FEATURE_A) && !defined(FEATURE_B)
# include "feature/a.h"
# define VALUE_COUNT 8UL
# define JOIN(a, b) a ## b
# define QUOTE(value) #value
#else
# include <feature/default.h>
# pragma message("fallback")
#endif

const char *path = "dir\\name\tfile";
`);