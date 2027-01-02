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
	KEY_INCLUDE,
	KEY_STATIC,
	KEY_BREAK,
	KEY_CASE,
	KEY_CHAR,
	KEY_CONST,
	KEY_CONTINUE,
	KEY_DEFAULT,
	KEY_DEFINE,
	KEY_DEFINED,
	KEY_DO,
	KEY_DOUBLE,
	KEY_ELIF,
	KEY_ELSE,
	KEY_ENDIF,
	KEY_ENUM,
	KEY_ERROR,
	KEY_EXTERN,
	KEY_FLOAT,
	KEY_FOR,
	KEY_GOTO,
	KEY_IF,
	KEY_IFDEF,
	KEY_IFNDEF,
	KEY_INT,
	KEY_LINE,
	KEY_LONG,
	KEY_PRAGMA,
	KEY_REGISTER,
	KEY_RETURN,
	KEY_SHORT,
	KEY_SIGNED,
	KEY_SIZEOF,
	KEY_STRUCT,
	KEY_SWITCH,
	KEY_TYPEDEF,
	KEY_UNDEF,
	KEY_UNION,
	KEY_UNSIGNED,
	KEY_VOID,
	KEY_VOLATILE,
	KEY_WHILE,
	KEY_AUTO,
	TokenStore,
	ArrayTokenStore,
	BufferTokenStore,
	Token,
	StringPool,
	HashTableStringPool,
	MapStringPool,
	tokenizer,
	PP_OPERATOR,
	PP_KEYWORD,
} from './tokenizer';

const tokenStores: Array<[string, new () => TokenStore]> = [
	['array', ArrayTokenStore],
	['buffer', BufferTokenStore],
];

const stringPools: Array<[string, new () => StringPool]> = [
	['map', MapStringPool],
	['hashtable', HashTableStringPool],
];

function expectDebug(source: string, expected: Token[]) {
	for (const [name, storeCtor] of tokenStores) {
		for (const [poolName, poolCtor] of stringPools) {
			const store = new storeCtor();
			const pool = new poolCtor();
			tokenizer(store, pool, source);
			expect(store.debug(), `${name}[${poolName}](${source})`).toEqual(expected);
		}
	}
}

test("skips whitespace and comments", () => {
	expectDebug(" \r\n\t\v\f/* comment *//***//*\n*/", []);
});

test("returns header name tokens", () => {
	expectDebug('#include <header>', [{type: PP_OPERATOR, value: OP_STRINGIZE, offset: 0, length: 1}, { type: PP_KEYWORD, value: KEY_INCLUDE, offset: 1, length: 7 }, { type: PP_HEADER_NAME, value: 0, offset: 9, length: 8 }]);
	expectDebug('#include "header"', [{type: PP_OPERATOR, value: OP_STRINGIZE, offset: 0, length: 1}, { type: PP_KEYWORD, value: KEY_INCLUDE, offset: 1, length: 7 }, { type: PP_HEADER_NAME, value: 0, offset: 9, length: 8 }]);
})

test("returns identifiers", () => {
	expectDebug("abc", [{ type: PP_IDENTIFIER, value: 0, offset: 0, length: 3 }]);
	expectDebug("ABC", [{ type: PP_IDENTIFIER, value: 0, offset: 0, length: 3 }]);
	expectDebug("_", [{ type: PP_IDENTIFIER, value: 0, offset: 0, length: 1 }]);
	expectDebug("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789_", [{ type: PP_IDENTIFIER, value: 0, offset: 0, length: 62 }]);
});

test("returns keywords", () => {
	expectDebug("auto", [{ type: PP_KEYWORD, value: KEY_AUTO, offset: 0, length: 4 }]);
	expectDebug("break", [{ type: PP_KEYWORD, value: KEY_BREAK, offset: 0, length: 5 }]);
	expectDebug("case", [{ type: PP_KEYWORD, value: KEY_CASE, offset: 0, length: 4 }]);
	expectDebug("char", [{ type: PP_KEYWORD, value: KEY_CHAR, offset: 0, length: 4 }]);
	expectDebug("const", [{ type: PP_KEYWORD, value: KEY_CONST, offset: 0, length: 5 }]);
	expectDebug("continue", [{ type: PP_KEYWORD, value: KEY_CONTINUE, offset: 0, length: 8 }]);
	expectDebug("default", [{ type: PP_KEYWORD, value: KEY_DEFAULT, offset: 0, length: 7 }]);
	expectDebug("define", [{ type: PP_KEYWORD, value: KEY_DEFINE, offset: 0, length: 6 }]);
	expectDebug("defined", [{ type: PP_KEYWORD, value: KEY_DEFINED, offset: 0, length: 7 }]);
	expectDebug("do", [{ type: PP_KEYWORD, value: KEY_DO, offset: 0, length: 2 }]);
	expectDebug("double", [{ type: PP_KEYWORD, value: KEY_DOUBLE, offset: 0, length: 6 }]);
	expectDebug("elif", [{ type: PP_KEYWORD, value: KEY_ELIF, offset: 0, length: 4 }]);
	expectDebug("else", [{ type: PP_KEYWORD, value: KEY_ELSE, offset: 0, length: 4 }]);
	expectDebug("endif", [{ type: PP_KEYWORD, value: KEY_ENDIF, offset: 0, length: 5 }]);
	expectDebug("enum", [{ type: PP_KEYWORD, value: KEY_ENUM, offset: 0, length: 4 }]);
	expectDebug("error", [{ type: PP_KEYWORD, value: KEY_ERROR, offset: 0, length: 5 }]);
	expectDebug("extern", [{ type: PP_KEYWORD, value: KEY_EXTERN, offset: 0, length: 6 }]);
	expectDebug("float", [{ type: PP_KEYWORD, value: KEY_FLOAT, offset: 0, length: 5 }]);
	expectDebug("for", [{ type: PP_KEYWORD, value: KEY_FOR, offset: 0, length: 3 }]);
	expectDebug("goto", [{ type: PP_KEYWORD, value: KEY_GOTO, offset: 0, length: 4 }]);
	expectDebug("if", [{ type: PP_KEYWORD, value: KEY_IF, offset: 0, length: 2 }]);
	expectDebug("ifdef", [{ type: PP_KEYWORD, value: KEY_IFDEF, offset: 0, length: 5 }]);
	expectDebug("ifndef", [{ type: PP_KEYWORD, value: KEY_IFNDEF, offset: 0, length: 6 }]);
	expectDebug("include", [{ type: PP_KEYWORD, value: KEY_INCLUDE, offset: 0, length: 7 }]);
	expectDebug("int", [{ type: PP_KEYWORD, value: KEY_INT, offset: 0, length: 3 }]);
	expectDebug("line", [{ type: PP_KEYWORD, value: KEY_LINE, offset: 0, length: 4 }]);
	expectDebug("long", [{ type: PP_KEYWORD, value: KEY_LONG, offset: 0, length: 4 }]);
	expectDebug("pragma", [{ type: PP_KEYWORD, value: KEY_PRAGMA, offset: 0, length: 6	 }]);
	expectDebug("register", [{ type: PP_KEYWORD, value: KEY_REGISTER, offset: 0, length: 8 }]);
	expectDebug("return", [{ type: PP_KEYWORD, value: KEY_RETURN, offset: 0, length: 6 }]);
	expectDebug("short", [{ type: PP_KEYWORD, value: KEY_SHORT, offset: 0, length: 5 }]);
	expectDebug("signed", [{ type: PP_KEYWORD, value: KEY_SIGNED, offset: 0, length: 6 }]);
	expectDebug("sizeof", [{ type: PP_KEYWORD, value: KEY_SIZEOF, offset: 0, length: 6 }]);
	expectDebug("static", [{ type: PP_KEYWORD, value: KEY_STATIC, offset: 0, length: 6 }]);
	expectDebug("struct", [{ type: PP_KEYWORD, value: KEY_STRUCT, offset: 0, length: 6 }]);
	expectDebug("switch", [{ type: PP_KEYWORD, value: KEY_SWITCH, offset: 0, length: 6 }]);
	expectDebug("typedef", [{ type: PP_KEYWORD, value: KEY_TYPEDEF, offset: 0, length: 7 }]);
	expectDebug("undef", [{ type: PP_KEYWORD, value: KEY_UNDEF, offset: 0, length: 5 }]);
	expectDebug("union", [{ type: PP_KEYWORD, value: KEY_UNION, offset: 0, length: 5 }]);
	expectDebug("unsigned", [{ type: PP_KEYWORD, value: KEY_UNSIGNED, offset: 0, length: 8 }]);
	expectDebug("void", [{ type: PP_KEYWORD, value: KEY_VOID, offset: 0, length: 4 }]);
	expectDebug("volatile", [{ type: PP_KEYWORD, value: KEY_VOLATILE, offset: 0, length: 8 }]);
	expectDebug("while", [{ type: PP_KEYWORD, value: KEY_WHILE, offset: 0, length: 5 }]);
});

test("returns number tokens", () => {
	expectDebug("123", [{ type: PP_NUMBER, value: 0, offset: 0, length: 3 }]);
	expectDebug("0123", [{ type: PP_NUMBER, value: 0, offset: 0, length: 4 }]);
	expectDebug("0x123", [{ type: PP_NUMBER, value: 0, offset: 0, length: 5 }]);
	expectDebug("0.123", [{ type: PP_NUMBER, value: 0, offset: 0, length: 5 }]);
	expectDebug(".123", [{ type: PP_NUMBER, value: 0, offset: 0, length: 4 }]);
	expectDebug("0x012345679.123456789e+123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", [{ type: PP_NUMBER, value: 0, offset: 0, length: 84 }]);
});

test("returns character literal tokens", () => {
	expectDebug("'a'", [{ type: PP_CHARACTER_CONSTANT, value: 0, offset: 0, length: 3 }]);
	expectDebug("L'a'", [{ type: PP_CHARACTER_CONSTANT, value: 0, offset: 0, length: 4 }]);
	expectDebug("'\\n'", [{ type: PP_CHARACTER_CONSTANT, value: 0, offset: 0, length: 4 }]);
	expectDebug("L'\\n'", [{ type: PP_CHARACTER_CONSTANT, value: 0, offset: 0, length: 5 }]);
});

test("returns string literal tokens", () => {
	expectDebug('"a"', [{ type: PP_STRING_LITERAL, value: 0, offset: 0, length: 3 }]);
	expectDebug('L"a"', [{ type: PP_STRING_LITERAL, value: 0, offset: 0, length: 4 }]);
	expectDebug('"\\n"', [{ type: PP_STRING_LITERAL, value: 0, offset: 0, length: 4 }]);
	expectDebug('L"\\n"', [{ type: PP_STRING_LITERAL, value: 0, offset: 0, length: 5 }]);
});

test("returns operator tokens", () => {
	expectDebug("()[]{};:,....?~", [
		{ type: PP_OPERATOR, value: OP_LEFT_PAREN, offset: 0, length: 1 },
		{ type: PP_OPERATOR, value: OP_RIGHT_PAREN, offset: 1, length: 1 },
		{ type: PP_OPERATOR, value: OP_LEFT_BRACKET, offset: 2, length: 1 },
		{ type: PP_OPERATOR, value: OP_RIGHT_BRACKET, offset: 3, length: 1 },
		{ type: PP_OPERATOR, value: OP_LEFT_BRACE, offset: 4, length: 1 },
		{ type: PP_OPERATOR, value: OP_RIGHT_BRACE, offset: 5, length: 1 },
		{ type: PP_OPERATOR, value: OP_SEMICOLON, offset: 6, length: 1 },
		{ type: PP_OPERATOR, value: OP_COLON, offset: 7, length: 1 },
		{ type: PP_OPERATOR, value: OP_COMMA, offset: 8, length: 1 },
		{ type: PP_OPERATOR, value: OP_ELLIPSIS, offset: 9, length: 3 },
		{ type: PP_OPERATOR, value: OP_PERIOD, offset: 12, length: 1 },
		{ type: PP_OPERATOR, value: OP_QUESTION, offset: 13, length: 1 },
		{ type: PP_OPERATOR, value: OP_BITWISE_NOT, offset: 14, length: 1 }
	]);
	expectDebug("+++=+", [{ type: PP_OPERATOR, value: OP_INCREMENT, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_PLUS_ASSIGN, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_PLUS, offset: 4, length: 1 }]);
	expectDebug("->---=-", [{ type: PP_OPERATOR, value: OP_ARROW, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_DECREMENT, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_MINUS_ASSIGN, offset: 4, length: 2 }, { type: PP_OPERATOR, value: OP_MINUS, offset: 6, length: 1 }]);
	expectDebug("*=*", [{ type: PP_OPERATOR, value: OP_MULTIPLY_ASSIGN, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_ASTERISK, offset: 2, length: 1 }]);
	expectDebug("/=/", [{ type: PP_OPERATOR, value: OP_DIVIDE_ASSIGN, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_DIVIDE, offset: 2, length: 1 }]);
	expectDebug("%=%", [{ type: PP_OPERATOR, value: OP_MODULO_ASSIGN, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_MODULO, offset: 2, length: 1 }]);
	expectDebug("!=!", [{ type: PP_OPERATOR, value: OP_NOT_EQUAL, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_LOGICAL_NOT, offset: 2, length: 1 }]);
	expectDebug("&&&=&", [{ type: PP_OPERATOR, value: OP_LOGICAL_AND, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_BITWISE_AND_ASSIGN, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_AMPERSAND, offset: 4, length: 1 }]);
	expectDebug("|||=|", [{ type: PP_OPERATOR, value: OP_LOGICAL_OR, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_BITWISE_OR_ASSIGN, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_BITWISE_OR, offset: 4, length: 1 }]);
	expectDebug("<<<<<=<< <=<", [{ type: PP_OPERATOR, value: OP_LEFT_SHIFT, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_LEFT_SHIFT, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_LESS_THAN_OR_EQUAL, offset: 4, length: 2 }, { type: PP_OPERATOR, value: OP_LEFT_SHIFT, offset: 6, length: 2 }, { type: PP_OPERATOR, value: OP_LESS_THAN_OR_EQUAL, offset: 9, length: 2 }, { type: PP_OPERATOR, value: OP_LESS_THAN, offset: 11, length: 1 }]);
	expectDebug(">>>>>=>> >=>", [{ type: PP_OPERATOR, value: OP_RIGHT_SHIFT, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_RIGHT_SHIFT, offset: 2, length: 2 }, { type: PP_OPERATOR, value: OP_GREATER_THAN_OR_EQUAL, offset: 4, length: 2 }, { type: PP_OPERATOR, value: OP_RIGHT_SHIFT, offset: 6, length: 2 }, { type: PP_OPERATOR, value: OP_GREATER_THAN_OR_EQUAL, offset: 9, length: 2 }, { type: PP_OPERATOR, value: OP_GREATER_THAN, offset: 11, length: 1 }]);
	expectDebug("^=^", [{ type: PP_OPERATOR, value: OP_XOR_ASSIGN, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_XOR, offset: 2, length: 1 }]);
	expectDebug("===", [{ type: PP_OPERATOR, value: OP_EQUAL, offset: 0, length: 2 }, { type: PP_OPERATOR, value: OP_ASSIGN, offset: 2, length: 1 }]);
});

test("returns other tokens", () => {
	expectDebug("`@$\\", [
		{ type: PP_OTHER, value: 0, offset: 0, length: 1 },
		{ type: PP_OTHER, value: 0, offset: 1, length: 1 },
		{ type: PP_OTHER, value: 0, offset: 2, length: 1 },
		{ type: PP_OTHER, value: 0, offset: 3, length: 1 }
	]);
})

test("handles trigraph replacement in operators", () => {
	expectDebug("??=", [{ type: PP_OPERATOR, value: OP_STRINGIZE, offset: 0, length: 3 }]);
	// expectDebug("??=??=", [{ type: PP_OPERATOR, value: OP_STRINGIZE, offset: 0, length: 6 }]);
	expectDebug("??/", [{ type: PP_OTHER, value: 0, offset: 0, length: 3 }]);
	expectDebug("??'", [{ type: PP_OPERATOR, value: OP_QUESTION, offset: 0, length: 3 }]);
	expectDebug("??(", [{ type: PP_OPERATOR, value: OP_LEFT_BRACKET, offset: 0, length: 3 }]);
	expectDebug("??)", [{ type: PP_OPERATOR, value: OP_RIGHT_BRACKET, offset: 0, length: 3 }]);
	expectDebug("??!", [{ type: PP_OPERATOR, value: OP_BITWISE_OR, offset: 0, length: 3 }]);
	expectDebug("??<", [{ type: PP_OPERATOR, value: OP_LEFT_BRACE, offset: 0, length: 3 }]);
	expectDebug("??>", [{ type: PP_OPERATOR, value: OP_RIGHT_BRACE, offset: 0, length: 3 }]);
});

test("handles line splices", () => {
	expectDebug("\\\nauto", [{ type: PP_KEYWORD, value: KEY_AUTO, offset: 2, length: 4 }]);
	expectDebug("a\\\nuto", [{ type: PP_KEYWORD, value: KEY_AUTO, offset: 0, length: 6 }]);
	expectDebug("au\\\nto", [{ type: PP_KEYWORD, value: KEY_AUTO, offset: 0, length: 6 }]);
});
