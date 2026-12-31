import { expect, test } from 'vitest';
import {
	OP_AMPERSAND,
	OP_ARROW,
	OP_ASTERISK,
	OP_ASSIGN,
	OP_BITWISE_AND_ASSIGN,
	OP_BITWISE_NOT,
	OP_BITWISE_OR,
	OP_BITWISE_OR_ASSIGN,
	OP_COLON,
	OP_COMMA,
	OP_DECREMENT,
	OP_DIVIDE,
	OP_DIVIDE_ASSIGN,
	OP_EQUAL,
	OP_GREATER_THAN,
	OP_GREATER_THAN_OR_EQUAL,
	OP_INCREMENT,
	OP_LEFT_BRACE,
	OP_LEFT_BRACKET,
	OP_LEFT_PAREN,
	OP_LEFT_SHIFT,
	OP_LEFT_SHIFT_ASSIGN,
	OP_LESS_THAN,
	OP_LESS_THAN_OR_EQUAL,
	OP_LOGICAL_AND,
	OP_LOGICAL_NOT,
	OP_LOGICAL_OR,
	OP_MINUS,
	OP_MINUS_ASSIGN,
	OP_MODULO,
	OP_MODULO_ASSIGN,
	OP_MULTIPLY_ASSIGN,
	OP_NOT_EQUAL,
	OP_PERIOD,
	OP_QUESTION,
	OP_RIGHT_BRACE,
	OP_RIGHT_BRACKET,
	OP_RIGHT_PAREN,
	OP_RIGHT_SHIFT,
	OP_RIGHT_SHIFT_ASSIGN,
	OP_SEMICOLON,
	OP_STRINGIZE,
	OP_ELLIPSIS,
	OP_PLUS,
	OP_PLUS_ASSIGN,
	OP_XOR,
	OP_XOR_ASSIGN,
	PP_CHARACTER_CONSTANT,
	PP_HEADER_NAME,
	PP_IDENTIFIER,
	PP_NUMBER,
	PP_OTHER,
	PP_STRING_LITERAL,
	type PPTokenType,
	TokenType,
} from './tokenizer';
import { array_tokenizer } from './arraytokenizer';
import { buffer_tokenizer } from './buffertokenizer';

type DebugToken = { type: TokenType; offset: number; length: number };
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
	expectDebug('#include <header>', [{type: OP_STRINGIZE, offset: 0, length: 1}, { type: PP_IDENTIFIER, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
	expectDebug('#include "header"', [{type: OP_STRINGIZE, offset: 0, length: 1}, { type: PP_IDENTIFIER, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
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
		{ type: OP_LEFT_PAREN, offset: 0, length: 1 },
		{ type: OP_RIGHT_PAREN, offset: 1, length: 1 },
		{ type: OP_LEFT_BRACKET, offset: 2, length: 1 },
		{ type: OP_RIGHT_BRACKET, offset: 3, length: 1 },
		{ type: OP_LEFT_BRACE, offset: 4, length: 1 },
		{ type: OP_RIGHT_BRACE, offset: 5, length: 1 },
		{ type: OP_SEMICOLON, offset: 6, length: 1 },
		{ type: OP_COLON, offset: 7, length: 1 },
		{ type: OP_COMMA, offset: 8, length: 1 },
		{ type: OP_ELLIPSIS, offset: 9, length: 3 },
		{ type: OP_PERIOD, offset: 12, length: 1 },
		{ type: OP_QUESTION, offset: 13, length: 1 },
		{ type: OP_BITWISE_NOT, offset: 14, length: 1 }
	]);
	expectDebug("+++=+", [{ type: OP_INCREMENT, offset: 0, length: 2 }, { type: OP_PLUS_ASSIGN, offset: 2, length: 2 }, { type: OP_PLUS, offset: 4, length: 1 }]);
	expectDebug("->---=-", [{ type: OP_ARROW, offset: 0, length: 2 }, { type: OP_DECREMENT, offset: 2, length: 2 }, { type: OP_MINUS_ASSIGN, offset: 4, length: 2 }, { type: OP_MINUS, offset: 6, length: 1 }]);
	expectDebug("*=*", [{ type: OP_MULTIPLY_ASSIGN, offset: 0, length: 2 }, { type: OP_ASTERISK, offset: 2, length: 1 }]);
	expectDebug("/=/", [{ type: OP_DIVIDE_ASSIGN, offset: 0, length: 2 }, { type: OP_DIVIDE, offset: 2, length: 1 }]);
	expectDebug("%=%", [{ type: OP_MODULO_ASSIGN, offset: 0, length: 2 }, { type: OP_MODULO, offset: 2, length: 1 }]);
	expectDebug("!=!", [{ type: OP_NOT_EQUAL, offset: 0, length: 2 }, { type: OP_LOGICAL_NOT, offset: 2, length: 1 }]);
	expectDebug("&&&=&", [{ type: OP_LOGICAL_AND, offset: 0, length: 2 }, { type: OP_BITWISE_AND_ASSIGN, offset: 2, length: 2 }, { type: OP_AMPERSAND, offset: 4, length: 1 }]);
	expectDebug("|||=|", [{ type: OP_LOGICAL_OR, offset: 0, length: 2 }, { type: OP_BITWISE_OR_ASSIGN, offset: 2, length: 2 }, { type: OP_BITWISE_OR, offset: 4, length: 1 }]);
	expectDebug("<<<<<=<< <=<", [{ type: OP_LEFT_SHIFT, offset: 0, length: 2 }, { type: OP_LEFT_SHIFT, offset: 2, length: 2 }, { type: OP_LESS_THAN_OR_EQUAL, offset: 4, length: 2 }, { type: OP_LEFT_SHIFT, offset: 6, length: 2 }, { type: OP_LESS_THAN_OR_EQUAL, offset: 9, length: 2 }, { type: OP_LESS_THAN, offset: 11, length: 1 }]);
	expectDebug(">>>>>=>> >=>", [{ type: OP_RIGHT_SHIFT, offset: 0, length: 2 }, { type: OP_RIGHT_SHIFT, offset: 2, length: 2 }, { type: OP_GREATER_THAN_OR_EQUAL, offset: 4, length: 2 }, { type: OP_RIGHT_SHIFT, offset: 6, length: 2 }, { type: OP_GREATER_THAN_OR_EQUAL, offset: 9, length: 2 }, { type: OP_GREATER_THAN, offset: 11, length: 1 }]);
	expectDebug("^=^", [{ type: OP_XOR_ASSIGN, offset: 0, length: 2 }, { type: OP_XOR, offset: 2, length: 1 }]);
	expectDebug("===", [{ type: OP_EQUAL, offset: 0, length: 2 }, { type: OP_ASSIGN, offset: 2, length: 1 }]);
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
	expectDebug("??=", [{ type: OP_STRINGIZE, offset: 0, length: 3 }]);
	// expectDebug("??=??=", [{ type: OP_STRINGIZE, offset: 0, length: 6 }]);
	expectDebug("??/", [{ type: PP_OTHER, offset: 0, length: 3 }]);
	expectDebug("??'", [{ type: OP_QUESTION, offset: 0, length: 3 }]);
	expectDebug("??(", [{ type: OP_LEFT_BRACKET, offset: 0, length: 3 }]);
	expectDebug("??)", [{ type: OP_RIGHT_BRACKET, offset: 0, length: 3 }]);
	expectDebug("??!", [{ type: OP_BITWISE_OR, offset: 0, length: 3 }]);
	expectDebug("??<", [{ type: OP_LEFT_BRACE, offset: 0, length: 3 }]);
	expectDebug("??>", [{ type: OP_RIGHT_BRACE, offset: 0, length: 3 }]);
});
