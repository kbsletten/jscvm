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
	TokenType,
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
	expectDebug('#include <header>', [{type: OP_STRINGIZE, offset: 0, length: 1}, { type: KEY_INCLUDE, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
	expectDebug('#include "header"', [{type: OP_STRINGIZE, offset: 0, length: 1}, { type: KEY_INCLUDE, offset: 1, length: 7 }, { type: PP_HEADER_NAME, offset: 9, length: 8 }]);
})

test("returns identifiers", () => {
	expectDebug("abc", [{ type: PP_IDENTIFIER, offset: 0, length: 3 }]);
	expectDebug("ABC", [{ type: PP_IDENTIFIER, offset: 0, length: 3 }]);
	expectDebug("_", [{ type: PP_IDENTIFIER, offset: 0, length: 1 }]);
	expectDebug("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789_", [{ type: PP_IDENTIFIER, offset: 0, length: 62 }]);
});

test("returns keywords", () => {
	expectDebug("auto", [{ type: KEY_AUTO, offset: 0, length: 4 }]);
	expectDebug("break", [{ type: KEY_BREAK, offset: 0, length: 5 }]);
	expectDebug("case", [{ type: KEY_CASE, offset: 0, length: 4 }]);
	expectDebug("char", [{ type: KEY_CHAR, offset: 0, length: 4 }]);
	expectDebug("const", [{ type: KEY_CONST, offset: 0, length: 5 }]);
	expectDebug("continue", [{ type: KEY_CONTINUE, offset: 0, length: 8 }]);
	expectDebug("default", [{ type: KEY_DEFAULT, offset: 0, length: 7 }]);
	expectDebug("define", [{ type: KEY_DEFINE, offset: 0, length: 6 }]);
	expectDebug("defined", [{ type: KEY_DEFINED, offset: 0, length: 7 }]);
	expectDebug("do", [{ type: KEY_DO, offset: 0, length: 2 }]);
	expectDebug("double", [{ type: KEY_DOUBLE, offset: 0, length: 6 }]);
	expectDebug("elif", [{ type: KEY_ELIF, offset: 0, length: 4 }]);
	expectDebug("else", [{ type: KEY_ELSE, offset: 0, length: 4 }]);
	expectDebug("endif", [{ type: KEY_ENDIF, offset: 0, length: 5 }]);
	expectDebug("enum", [{ type: KEY_ENUM, offset: 0, length: 4 }]);
	expectDebug("error", [{ type: KEY_ERROR, offset: 0, length: 5 }]);
	expectDebug("extern", [{ type: KEY_EXTERN, offset: 0, length: 6 }]);
	expectDebug("float", [{ type: KEY_FLOAT, offset: 0, length: 5 }]);
	expectDebug("for", [{ type: KEY_FOR, offset: 0, length: 3 }]);
	expectDebug("goto", [{ type: KEY_GOTO, offset: 0, length: 4 }]);
	expectDebug("if", [{ type: KEY_IF, offset: 0, length: 2 }]);
	expectDebug("ifdef", [{ type: KEY_IFDEF, offset: 0, length: 5 }]);
	expectDebug("ifndef", [{ type: KEY_IFNDEF, offset: 0, length: 6 }]);
	expectDebug("include", [{ type: KEY_INCLUDE, offset: 0, length: 7 }]);
	expectDebug("int", [{ type: KEY_INT, offset: 0, length: 3 }]);
	expectDebug("line", [{ type: KEY_LINE, offset: 0, length: 4 }]);
	expectDebug("long", [{ type: KEY_LONG, offset: 0, length: 4 }]);
	expectDebug("pragma", [{ type: KEY_PRAGMA, offset: 0, length: 6	 }]);
	expectDebug("register", [{ type: KEY_REGISTER, offset: 0, length: 8 }]);
	expectDebug("return", [{ type: KEY_RETURN, offset: 0, length: 6 }]);
	expectDebug("short", [{ type: KEY_SHORT, offset: 0, length: 5 }]);
	expectDebug("signed", [{ type: KEY_SIGNED, offset: 0, length: 6 }]);
	expectDebug("sizeof", [{ type: KEY_SIZEOF, offset: 0, length: 6 }]);
	expectDebug("static", [{ type: KEY_STATIC, offset: 0, length: 6 }]);
	expectDebug("struct", [{ type: KEY_STRUCT, offset: 0, length: 6 }]);
	expectDebug("switch", [{ type: KEY_SWITCH, offset: 0, length: 6 }]);
	expectDebug("typedef", [{ type: KEY_TYPEDEF, offset: 0, length: 7 }]);
	expectDebug("undef", [{ type: KEY_UNDEF, offset: 0, length: 5 }]);
	expectDebug("union", [{ type: KEY_UNION, offset: 0, length: 5 }]);
	expectDebug("unsigned", [{ type: KEY_UNSIGNED, offset: 0, length: 8 }]);
	expectDebug("void", [{ type: KEY_VOID, offset: 0, length: 4 }]);
	expectDebug("volatile", [{ type: KEY_VOLATILE, offset: 0, length: 8 }]);
	expectDebug("while", [{ type: KEY_WHILE, offset: 0, length: 5 }]);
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
