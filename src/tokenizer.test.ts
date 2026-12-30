import { expect, test } from 'vitest';
import { PP_CHARACTER_CONSTANT, PP_HEADER_NAME, PP_IDENTIFIER, PP_NUMBER, PP_OPERATOR, PP_OTHER, PP_STRING_LITERAL, type PPTokenType } from './tokenizer';
import { array_tokenizer } from './arraytokenizer';
import { buffer_tokenizer } from './buffertokenizer';

type DebugToken = { type: PPTokenType; offset: number; length: number };
type Tokenizer = (source: string) => { debug(): DebugToken[] };

const implementations: Array<[string, Tokenizer]> = [
	['array', array_tokenizer],
	['buffer', buffer_tokenizer],
];

function expectDebug(source: string, expected: DebugToken[]) {
	for (const [name, tokenize] of implementations) {
		expect(tokenize(source).debug(), `${name}(${source})`).toEqual(expected);
	}
}


test("skips whitespace and comments", () => {
	expectDebug(" \r\n\t\v\f/* comment *//***//*\n*/", []);
});

test("returns header name tokens", () => {
	expectDebug('#include <header>', [{type: PP_OPERATOR, offset: 0, length: 1}, { type: PP_IDENTIFIER, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
	expectDebug('#include "header"', [{type: PP_OPERATOR, offset: 0, length: 1}, { type: PP_IDENTIFIER, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
})

test("returns identifiers", () => {
	expectDebug("abc", [{ type: PP_IDENTIFIER, offset: 0, length: 3 }]);
	expectDebug("ABC", [{ type: PP_IDENTIFIER, offset: 0, length: 3 }]);
	expectDebug("_", [{ type: PP_IDENTIFIER, offset: 0, length: 1 }]);
	expectDebug("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789_", [{ type: PP_IDENTIFIER, offset: 0, length: 62 }]);
});

test("returns number tokens", () => {
	expectDebug("123", [{ type: PP_NUMBER, offset: 0, length: 3 }]);
	expectDebug("0123", [{ type: PP_NUMBER, offset: 0, length: 4 }]);
	expectDebug("0x123", [{ type: PP_NUMBER, offset: 0, length: 5 }]);
	expectDebug("0.123", [{ type: PP_NUMBER, offset: 0, length: 5 }]);
	expectDebug(".123", [{ type: PP_NUMBER, offset: 0, length: 4 }]);
	expectDebug("0x012345679.123456789e+123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", [{ type: PP_NUMBER, offset: 0, length: 84 }]);
});

test("returns character literal tokens", () => {
	expectDebug("'a'", [{ type: PP_CHARACTER_CONSTANT, offset: 0, length: 3 }]);
	expectDebug("L'a'", [{ type: PP_CHARACTER_CONSTANT, offset: 0, length: 4 }]);
	expectDebug("'\\n'", [{ type: PP_CHARACTER_CONSTANT, offset: 0, length: 4 }]);
	expectDebug("L'\\n'", [{ type: PP_CHARACTER_CONSTANT, offset: 0, length: 5 }]);
});

test("returns string literal tokens", () => {
	expectDebug('"a"', [{ type: PP_STRING_LITERAL, offset: 0, length: 3 }]);
	expectDebug('L"a"', [{ type: PP_STRING_LITERAL, offset: 0, length: 4 }]);
	expectDebug('"\\n"', [{ type: PP_STRING_LITERAL, offset: 0, length: 4 }]);
	expectDebug('L"\\n"', [{ type: PP_STRING_LITERAL, offset: 0, length: 5 }]);
});

test("returns operator tokens", () => {
	expectDebug("()[]{};:,....?~", [
		{ type: PP_OPERATOR, offset: 0, length: 1 },
		{ type: PP_OPERATOR, offset: 1, length: 1 },
		{ type: PP_OPERATOR, offset: 2, length: 1 },
		{ type: PP_OPERATOR, offset: 3, length: 1 },
		{ type: PP_OPERATOR, offset: 4, length: 1 },
		{ type: PP_OPERATOR, offset: 5, length: 1 },
		{ type: PP_OPERATOR, offset: 6, length: 1 },
		{ type: PP_OPERATOR, offset: 7, length: 1 },
		{ type: PP_OPERATOR, offset: 8, length: 1 },
		{ type: PP_OPERATOR, offset: 9, length: 3 },
		{ type: PP_OPERATOR, offset: 12, length: 1 },
		{ type: PP_OPERATOR, offset: 13, length: 1 },
		{ type: PP_OPERATOR, offset: 14, length: 1 }
	]);
	expectDebug("+++=+", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 2 }, { type: PP_OPERATOR, offset: 4, length: 1 }]);
	expectDebug("->---=-", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 2 }, { type: PP_OPERATOR, offset: 4, length: 2 }, { type: PP_OPERATOR, offset: 6, length: 1 }]);
	expectDebug("*=*", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 1 }]);
	expectDebug("/=/", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 1 }]);
	expectDebug("%=%", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 1 }]);
	expectDebug("!=!", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 1 }]);
	expectDebug("&&&=&", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 2 }, { type: PP_OPERATOR, offset: 4, length: 1 }]);
	expectDebug("|||=|", [{ type: PP_OPERATOR, offset: 0, length: 2 }, { type: PP_OPERATOR, offset: 2, length: 2 }, { type: PP_OPERATOR, offset: 4, length: 1 }]);
	expectDebug("<<<<<=<< <=<", [{ type: PP_OPERATOR, offset: 0, length: 3 }, { type: PP_OPERATOR, offset: 3, length: 3 }, { type: PP_OPERATOR, offset: 6, length: 2 }, { type: PP_OPERATOR, offset: 9, length: 2 }, { type: PP_OPERATOR, offset: 11, length: 1 }]);
	expectDebug(">>>>>=>> >=>", [{ type: PP_OPERATOR, offset: 0, length: 3 }, { type: PP_OPERATOR, offset: 3, length: 3 }, { type: PP_OPERATOR, offset: 6, length: 2 }, { type: PP_OPERATOR, offset: 9, length: 2 }, { type: PP_OPERATOR, offset: 11, length: 1 }]);
});

test("returns other tokens", () => {
	expectDebug("`@$\\", [
		{ type: PP_OTHER, offset: 0, length: 1 },
		{ type: PP_OTHER, offset: 1, length: 1 },
		{ type: PP_OTHER, offset: 2, length: 1 },
		{ type: PP_OTHER, offset: 3, length: 1 }
	]);
})

test("handles trigraph replacement in operators", () => {
	expectDebug("??=", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	// expectDebug("??=??=", [{ type: PP_OPERATOR, offset: 0, length: 6 }]);
	expectDebug("??/", [{ type: PP_OTHER, offset: 0, length: 3 }]);
	expectDebug("??'", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	expectDebug("??(", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	expectDebug("??)", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	expectDebug("??!", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	expectDebug("??<", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
	expectDebug("??>", [{ type: PP_OPERATOR, offset: 0, length: 3 }]);
});
