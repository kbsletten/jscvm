import { test, expect } from 'vitest';
import {
	next,
	next_include,
	tokenize,
	TK_NONE,
	TK_AUTO,
	TK_BREAK,
	TK_CASE,
	TK_CHAR,
	TK_COMMENT,
	TK_CONST,
	TK_CONTINUE,
	TK_DEFINE,
	TK_DEFAULT,
	TK_DO,
	TK_DOUBLE,
	TK_ELIF,
	TK_ELSE,
	TK_ENDIF,
	TK_EOF,
	TK_ENUM,
	TK_ERROR,
	TK_EXTERN,
	TK_FLOAT,
	TK_FOR,
	TK_IDENTIFIER,
	TK_IF,
	TK_IFDEF,
	TK_IFNDEF,
	TK_INCLUDE,
	TK_INT,
	TK_LINE,
	TK_LONG,
	TK_GOTO,
	TK_PRAGMA,
	TK_REGISTER,
	TK_RETURN,
	TK_SHORT,
	TK_SIGNED,
	TK_SIZEOF,
	TK_STATIC,
	TK_STRUCT,
	TK_SWITCH,
	TK_TYPEDEF,
	TK_UNDEF,
	TK_UNION,
	TK_UNSIGNED,
	TK_VOLATILE,
	TK_DEFINED,
	TK_VOID,
	TK_WHILE,
	TK_WHITESPACE,
	TK_INTEGER,
	TK_INTEGER_EXTENDED,
	TK_FLOATING_POINT,
	TK_QUESTION,
	TK_STRINGIZE,
	TK_CONCAT,
	TK_LOGICAL_NOT,
	TK_NOT_EQUAL,
	TK_MODULO_ASSIGN,
	TK_MODULO,
	TK_AMPERSAND,
	TK_BITWISE_AND_ASSIGN,
	TK_LOGICAL_AND,
	TK_RIGHT_PAREN,
	TK_LEFT_PAREN,
	TK_MULTIPLY_ASSIGN,
	TK_ASTERISK,
	TK_INCREMENT,
	TK_PLUS_ASSIGN,
	TK_PLUS,
	TK_COMMA,
	TK_DECREMENT,
	TK_MINUS_ASSIGN,
	TK_MINUS,
	TK_SEMICOLON,
	TK_COLON,
	TK_LESS_THAN,
	TK_LESS_THAN_OR_EQUAL,
	TK_LEFT_SHIFT_ASSIGN,
	TK_LEFT_SHIFT,
	TK_EQUALS,
	TK_ASSIGN,
	TK_GREATER_THAN,
	TK_GREATER_THAN_OR_EQUAL,
	TK_RIGHT_SHIFT_ASSIGN,
	TK_RIGHT_SHIFT,
	TK_RIGHT_BRACKET,
	TK_LEFT_BRACKET,
	TK_XOR_ASSIGN,
	TK_XOR,
	TK_RIGHT_BRACE,
	TK_LEFT_BRACE,
	TK_LOGICAL_OR,
	TK_BITWISE_OR,
	TK_BITWISE_OR_ASSIGN,
	TK_BITWISE_NOT,
	TK_CHARACTER,
	TK_STRING,
	TK_ELLIPSIS,
	TK_ARROW,
	TK_DIVIDE,
	TK_DIVIDE_ASSIGN,
	TK_PERIOD,
	TK_HEADER_NAME,
	FL_LONG,
	FL_UNSIGNED,
	FL_FLOAT,
	FL_WIDE,
	FL_LOCAL,
	type Token,
	type TokenType,
} from './tokenizer';

function expectedToken(overrides: Partial<Token> = {}): Token {
	return {
		type: TK_NONE,
		offset: 0,
		length: 0,
		flags: 0,
		value: null,
		...overrides,
	} as Token;
}

test("next returns TK_NONE", () => {
	expect(next("/* *", 0)).toEqual(expectedToken({ length: 4 }));
	expect(next("1.2FL", 0)).toEqual(expectedToken({ length: 5 }));
	expect(next("1.2LF", 0)).toEqual(expectedToken({ length: 5 }));
	expect(next("'", 0)).toEqual(expectedToken({ length: 1 }));
	expect(next("''", 0)).toEqual(expectedToken({ length: 2 }));
	expect(next('"', 0)).toEqual(expectedToken({ length: 1 }));
	expect(next("1.e", 0)).toEqual(expectedToken({ length: 3 }));
	expect(next("0x", 0)).toEqual(expectedToken({ length: 2 }));
	expect(next("08", 0)).toEqual(expectedToken({ length: 2 }));
	expect(next("123abc", 0)).toEqual(expectedToken({ length: 6 }));
});

test("next returns TK_COMMENT", () => {
	expect(next("/* comment */", 0)).toEqual(expectedToken({ type: TK_COMMENT, length: 13 }));
	expect(next("/* multi\nline */", 0)).toEqual(expectedToken({ type: TK_COMMENT, length: 16 }));
	expect(next("/\\\n* comment *\\\n/", 0)).toEqual(expectedToken({ type: TK_COMMENT, length: 17 }));
	expect(next("/* a * b */", 0)).toEqual(expectedToken({ type: TK_COMMENT, length: 11 }));
});

test("next returns TK_WHITESPACE", () => {
	expect(next(" ", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 1 }));
	expect(next("\t", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 1 }));
	expect(next("\n", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 1 }));
	expect(next("\r\n", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 2 }));
	expect(next(" \\\n ??/\n ", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 9 }));
});

test("next returns TK_IDENTIFIER", () => {
	expect(next("abc", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 3, value: "abc" }));
	expect(next("_abc", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 4, value: "_abc" }));
	expect(next("ABC", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 3, value: "ABC" }));
	expect(next("a1", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 2, value: "a1" }));
	expect(next("\\\na\\\n", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 5, value: "a" }));
	expect(next("\\\nL\\\nfoo", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 8, value: "Lfoo" }));
	expect(next("??/\nL??/\nfoo", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 12, value: "Lfoo" }));
});

test("next returns TK_IF", () => {
	expect(next("if", 0)).toEqual(expectedToken({ type: TK_IF, length: 2 }));
	expect(next("i\\\nf", 0)).toEqual(expectedToken({ type: TK_IF, length: 4 }));
});

test("next returns TK_DEFINE", () => {
	expect(next("define", 0)).toEqual(expectedToken({ type: TK_DEFINE, length: 6, value: "define" }));
	expect(next("de\\\nfine", 0)).toEqual(expectedToken({ type: TK_DEFINE, length: 8, value: "define" }));
});

test("next returns TK_DO", () => {
	expect(next("do", 0)).toEqual(expectedToken({ type: TK_DO, length: 2 }));
	expect(next("d\\\no", 0)).toEqual(expectedToken({ type: TK_DO, length: 4 }));
});

test("next returns TK_FOR", () => {
	expect(next("for", 0)).toEqual(expectedToken({ type: TK_FOR, length: 3 }));
	expect(next("f\\\nor", 0)).toEqual(expectedToken({ type: TK_FOR, length: 5 }));
});

test("next returns TK_INT", () => {
	expect(next("int", 0)).toEqual(expectedToken({ type: TK_INT, length: 3 }));
	expect(next("i\\\nnt", 0)).toEqual(expectedToken({ type: TK_INT, length: 5 }));
	expect(next("??/\nint", 0)).toEqual(expectedToken({ type: TK_INT, length: 7 }));
});

test("next returns TK_AUTO", () => {
	expect(next("auto", 0)).toEqual(expectedToken({ type: TK_AUTO, length: 4 }));
	expect(next("au\\\nto", 0)).toEqual(expectedToken({ type: TK_AUTO, length: 6 }));
});

test("next returns TK_CASE", () => {
	expect(next("case", 0)).toEqual(expectedToken({ type: TK_CASE, length: 4 }));
	expect(next("c\\\nase", 0)).toEqual(expectedToken({ type: TK_CASE, length: 6 }));
});

test("next returns TK_CHAR", () => {
	expect(next("char", 0)).toEqual(expectedToken({ type: TK_CHAR, length: 4 }));
	expect(next("c\\\nhar", 0)).toEqual(expectedToken({ type: TK_CHAR, length: 6 }));
});

test("next returns TK_ELSE", () => {
	expect(next("else", 0)).toEqual(expectedToken({ type: TK_ELSE, length: 4 }));
	expect(next("e\\\nlse", 0)).toEqual(expectedToken({ type: TK_ELSE, length: 6 }));
});

test("next returns TK_ENUM", () => {
	expect(next("enum", 0)).toEqual(expectedToken({ type: TK_ENUM, length: 4 }));
	expect(next("e\\\nnum", 0)).toEqual(expectedToken({ type: TK_ENUM, length: 6 }));
});

test("next returns TK_GOTO", () => {
	expect(next("goto", 0)).toEqual(expectedToken({ type: TK_GOTO, length: 4 }));
	expect(next("g\\\noto", 0)).toEqual(expectedToken({ type: TK_GOTO, length: 6 }));
});

test("next returns TK_LINE", () => {
	expect(next("line", 0)).toEqual(expectedToken({ type: TK_LINE, length: 4, value: "line" }));
	expect(next("l\\\nine", 0)).toEqual(expectedToken({ type: TK_LINE, length: 6, value: "line" }));
});

test("next returns TK_LONG", () => {
	expect(next("long", 0)).toEqual(expectedToken({ type: TK_LONG, length: 4 }));
	expect(next("l\\\nong", 0)).toEqual(expectedToken({ type: TK_LONG, length: 6 }));
});

test("next returns TK_VOID", () => {
	expect(next("void", 0)).toEqual(expectedToken({ type: TK_VOID, length: 4 }));
	expect(next("v\\\noid", 0)).toEqual(expectedToken({ type: TK_VOID, length: 6 }));
});

test("next returns TK_BREAK", () => {
	expect(next("break", 0)).toEqual(expectedToken({ type: TK_BREAK, length: 5 }));
	expect(next("b\\\nreak", 0)).toEqual(expectedToken({ type: TK_BREAK, length: 7 }));
});

test("next returns TK_CONST", () => {
	expect(next("const", 0)).toEqual(expectedToken({ type: TK_CONST, length: 5 }));
	expect(next("c\\\nonst", 0)).toEqual(expectedToken({ type: TK_CONST, length: 7 }));
});

test("next returns TK_ELIF", () => {
	expect(next("elif", 0)).toEqual(expectedToken({ type: TK_ELIF, length: 4, value: "elif" }));
	expect(next("e\\\nlif", 0)).toEqual(expectedToken({ type: TK_ELIF, length: 6, value: "elif" }));
});

test("next returns TK_ENDIF", () => {
	expect(next("endif", 0)).toEqual(expectedToken({ type: TK_ENDIF, length: 5, value: "endif" }));
	expect(next("e\\\nndif", 0)).toEqual(expectedToken({ type: TK_ENDIF, length: 7, value: "endif" }));
});

test("next returns TK_ERROR", () => {
	expect(next("error", 0)).toEqual(expectedToken({ type: TK_ERROR, length: 5, value: "error" }));
	expect(next("e\\\nrror", 0)).toEqual(expectedToken({ type: TK_ERROR, length: 7, value: "error" }));
});

test("next returns TK_FLOAT", () => {
	expect(next("float", 0)).toEqual(expectedToken({ type: TK_FLOAT, length: 5 }));
	expect(next("f\\\nloat", 0)).toEqual(expectedToken({ type: TK_FLOAT, length: 7 }));
});

test("next returns TK_IFDEF", () => {
	expect(next("ifdef", 0)).toEqual(expectedToken({ type: TK_IFDEF, length: 5, value: "ifdef" }));
	expect(next("i\\\nfdef", 0)).toEqual(expectedToken({ type: TK_IFDEF, length: 7, value: "ifdef" }));
});

test("next returns TK_SHORT", () => {
	expect(next("short", 0)).toEqual(expectedToken({ type: TK_SHORT, length: 5 }));
	expect(next("s\\\nhort", 0)).toEqual(expectedToken({ type: TK_SHORT, length: 7 }));
});

test("next returns TK_UNDEF", () => {
	expect(next("undef", 0)).toEqual(expectedToken({ type: TK_UNDEF, length: 5, value: "undef" }));
	expect(next("u\\\nndef", 0)).toEqual(expectedToken({ type: TK_UNDEF, length: 7, value: "undef" }));
});

test("next returns TK_UNION", () => {
	expect(next("union", 0)).toEqual(expectedToken({ type: TK_UNION, length: 5 }));
	expect(next("u\\\nnion", 0)).toEqual(expectedToken({ type: TK_UNION, length: 7 }));
});

test("next returns TK_WHILE", () => {
	expect(next("while", 0)).toEqual(expectedToken({ type: TK_WHILE, length: 5 }));
	expect(next("w\\\nhile", 0)).toEqual(expectedToken({ type: TK_WHILE, length: 7 }));
});

test("next returns TK_DOUBLE", () => {
	expect(next("double", 0)).toEqual(expectedToken({ type: TK_DOUBLE, length: 6 }));
	expect(next("d\\\nouble", 0)).toEqual(expectedToken({ type: TK_DOUBLE, length: 8 }));
});

test("next returns TK_EXTERN", () => {
	expect(next("extern", 0)).toEqual(expectedToken({ type: TK_EXTERN, length: 6 }));
	expect(next("e\\\nxtern", 0)).toEqual(expectedToken({ type: TK_EXTERN, length: 8 }));
});

test("next returns TK_IFNDEF", () => {
	expect(next("ifndef", 0)).toEqual(expectedToken({ type: TK_IFNDEF, length: 6, value: "ifndef" }));
	expect(next("i\\\nfndef", 0)).toEqual(expectedToken({ type: TK_IFNDEF, length: 8, value: "ifndef" }));
});

test("next returns TK_PRAGMA", () => {
	expect(next("pragma", 0)).toEqual(expectedToken({ type: TK_PRAGMA, length: 6, value: "pragma" }));
	expect(next("p\\\nragma", 0)).toEqual(expectedToken({ type: TK_PRAGMA, length: 8, value: "pragma" }));
});

test("next returns TK_RETURN", () => {
	expect(next("return", 0)).toEqual(expectedToken({ type: TK_RETURN, length: 6 }));
	expect(next("r\\\neturn", 0)).toEqual(expectedToken({ type: TK_RETURN, length: 8 }));
});

test("next returns TK_SIGNED", () => {
	expect(next("signed", 0)).toEqual(expectedToken({ type: TK_SIGNED, length: 6 }));
	expect(next("s\\\nigned", 0)).toEqual(expectedToken({ type: TK_SIGNED, length: 8 }));
});

test("next returns TK_SIZEOF", () => {
	expect(next("sizeof", 0)).toEqual(expectedToken({ type: TK_SIZEOF, length: 6 }));
	expect(next("s\\\nizeof", 0)).toEqual(expectedToken({ type: TK_SIZEOF, length: 8 }));
});

test("next returns TK_STATIC", () => {
	expect(next("static", 0)).toEqual(expectedToken({ type: TK_STATIC, length: 6 }));
	expect(next("s\\\ntatic", 0)).toEqual(expectedToken({ type: TK_STATIC, length: 8 }));
});

test("next returns TK_STRUCT", () => {
	expect(next("struct", 0)).toEqual(expectedToken({ type: TK_STRUCT, length: 6 }));
	expect(next("s\\\ntruct", 0)).toEqual(expectedToken({ type: TK_STRUCT, length: 8 }));
});

test("next returns TK_SWITCH", () => {
	expect(next("switch", 0)).toEqual(expectedToken({ type: TK_SWITCH, length: 6 }));
	expect(next("s\\\nwitch", 0)).toEqual(expectedToken({ type: TK_SWITCH, length: 8 }));
});

test("next returns TK_DEFAULT", () => {
	expect(next("default", 0)).toEqual(expectedToken({ type: TK_DEFAULT, length: 7 }));
	expect(next("d\\\nefault", 0)).toEqual(expectedToken({ type: TK_DEFAULT, length: 9 }));
});

test("next returns TK_DEFINED", () => {
	expect(next("defined", 0)).toEqual(expectedToken({ type: TK_DEFINED, length: 7, value: "defined" }));
	expect(next("d\\\nefined", 0)).toEqual(expectedToken({ type: TK_DEFINED, length: 9, value: "defined" }));
});

test("next returns TK_INCLUDE", () => {
	expect(next("include", 0)).toEqual(expectedToken({ type: TK_INCLUDE, length: 7, value: "include" }));
	expect(next("i\\\nnclude", 0)).toEqual(expectedToken({ type: TK_INCLUDE, length: 9, value: "include" }));
});

test("next returns TK_TYPEDEF", () => {
	expect(next("typedef", 0)).toEqual(expectedToken({ type: TK_TYPEDEF, length: 7 }));
	expect(next("t\\\nypedef", 0)).toEqual(expectedToken({ type: TK_TYPEDEF, length: 9 }));
});

test("next returns TK_CONTINUE", () => {
	expect(next("continue", 0)).toEqual(expectedToken({ type: TK_CONTINUE, length: 8 }));
	expect(next("c\\\nontinue", 0)).toEqual(expectedToken({ type: TK_CONTINUE, length: 10 }));
});

test("next returns TK_REGISTER", () => {
	expect(next("register", 0)).toEqual(expectedToken({ type: TK_REGISTER, length: 8 }));
	expect(next("r\\\negister", 0)).toEqual(expectedToken({ type: TK_REGISTER, length: 10 }));
});

test("next returns TK_UNSIGNED", () => {
	expect(next("unsigned", 0)).toEqual(expectedToken({ type: TK_UNSIGNED, length: 8 }));
	expect(next("u\\\nnsigned", 0)).toEqual(expectedToken({ type: TK_UNSIGNED, length: 10 }));
});

test("next returns TK_VOLATILE", () => {
	expect(next("volatile", 0)).toEqual(expectedToken({ type: TK_VOLATILE, length: 8 }));
	expect(next("v\\\nolatile", 0)).toEqual(expectedToken({ type: TK_VOLATILE, length: 10 }));
});

test("next returns TK_INTEGER", () => {
	expect(next("0", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 1, value: 0 }));
	expect(next("123", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 3, value: 123 }));
	expect(next("123u", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 4, flags: FL_UNSIGNED, value: 123 }));
	expect(next("123l", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 4, flags: FL_LONG, value: 123 }));
	expect(next("123UL", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 5, flags: FL_UNSIGNED | FL_LONG, value: 123 }));
	expect(next("123LU", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 5, flags: FL_UNSIGNED | FL_LONG, value: 123 }));
	expect(next("0123", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 4, value: 83 }));
	expect(next("0x123", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 5, value: 0x123 }));
	expect(next("2147483647", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, value: 2147483647 }));
	expect(next("2147483648", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, value: 2147483648 }));
	expect(next("017777777777", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 12, value: 2147483647 }));
	expect(next("020000000000", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 12, value: 2147483648 }));
	expect(next("0x7fffffff", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, value: 2147483647 }));
	expect(next("0x80000000", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, value: 2147483648 }));
	expect(next("9007199254740991", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 16, value: 9007199254740991 }));
	expect(next("0377777777777777777", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 19, value: 0o377777777777777777 }));
	expect(next("0x1fffffffffffff", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 16, value: 0x1fffffffffffff }));
	expect(next("1\\\n2\\\nu\\\nl", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, flags: FL_UNSIGNED | FL_LONG, value: 12 }));
	expect(next("1\\\n2\\\nL\\\nU", 0)).toEqual(expectedToken({ type: TK_INTEGER, length: 10, flags: FL_UNSIGNED | FL_LONG, value: 12 }));
});

test("next returns TK_INTEGER_EXTENDED", () => {
	const chained_splices = `9${"0\\\n".repeat(20)}007199254740993`;
	expect(next("9007199254740992", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 16, value: 9007199254740992n }));
	expect(next("0400000000000000000UL", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 21, flags: FL_UNSIGNED | FL_LONG, value: 0o400000000000000000n }));
	expect(next("0x20000000000000L", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 17, flags: FL_LONG, value: 0x20000000000000n }));
	expect(next("9007199254740993", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 16, value: 9007199254740993n }));
	expect(next("0400000000000000001", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 19, value: 0o0400000000000000001n }));
	expect(next("0x20000000000001", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 16, value: 0x20000000000001n }));
	expect(next("9007199254740\\\n993", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 18, value: 9007199254740993n }));
	expect(next("04000000000000??/\n00001", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 23, value: 0o0400000000000000001n }));
	expect(next("0x2000000000\\\n0001", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 18, value: 0x20000000000001n }));
	expect(next("0\\\nx20000000000001", 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: 18, value: 0x20000000000001n }));
	expect(next(chained_splices, 0)).toEqual(expectedToken({ type: TK_INTEGER_EXTENDED, length: chained_splices.length, value: BigInt(`9${"0".repeat(20)}007199254740993`) }));
});

test("next returns TK_FLOATING_POINT", () => {
	const long_fraction = `0.${"1".repeat(400)}`;
	expect(next("0.5", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 3, value: 0.5 }));
	expect(next("1e2", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 3, value: 100 }));
	expect(next("1.2", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 3, value: 1.2 }));
	expect(next("1.2e3", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 5, value: 1.2e3 }));
	expect(next("1.2e-3", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 6, value: 1.2e-3 }));
	expect(next("1.2f", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 4, flags: FL_FLOAT, value: 1.2 }));
	expect(next("1.2l", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 4, flags: FL_LONG, value: 1.2 }));
	expect(next(".123", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 4, value: 0.123 }));
	expect(next("9007199254740991.", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 17, value: 9007199254740991 }));
	expect(next("9007199254740993.", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 17, value: 9007199254740992 }));
	expect(next("9007199254740\\\n993.0", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 20, value: 9007199254740992 }));
	expect(next(long_fraction, 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: long_fraction.length, value: Number(long_fraction) }));
	expect(next(".\\\n123", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 6, value: 0.123 }));
	expect(next("1\\\n.\\\n2\\\ne\\\n+\\\n3\\\nf", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 19, flags: FL_FLOAT, value: 1.2e+3 }));
	expect(next("1\\\n.\\\n2\\\ne\\\n-\\\n3\\\nl", 0)).toEqual(expectedToken({ type: TK_FLOATING_POINT, length: 19, flags: FL_LONG, value: 1.2e-3 }));
});

test("next returns TK_STRINGIZE", () => {
	expect(next("#", 0)).toEqual(expectedToken({ type: TK_STRINGIZE, length: 1 }));
	expect(next("??=", 0)).toEqual(expectedToken({ type: TK_STRINGIZE, length: 3 }));
});

test("next returns TK_CONCAT", () => {
	expect(next("##", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 2 }));
	expect(next("??=#", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 4 }));
	expect(next("#??=", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 4 }));
	expect(next("??=??=", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 6 }));
	expect(next("#\\\n#", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 4 }));
	expect(next("??=??/\n??=", 0)).toEqual(expectedToken({ type: TK_CONCAT, length: 10 }));
});

test("next returns TK_QUESTION", () => {
	expect(next("??x", 0)).toEqual(expectedToken({ type: TK_QUESTION, length: 1 }));
});

test("next returns TK_LOGICAL_NOT", () => {
	expect(next("!", 0)).toEqual(expectedToken({ type: TK_LOGICAL_NOT, length: 1 }));
});

test("next returns TK_NOT_EQUAL", () => {
	expect(next("!=", 0)).toEqual(expectedToken({ type: TK_NOT_EQUAL, length: 2 }));
	expect(next("!\\\n=", 0)).toEqual(expectedToken({ type: TK_NOT_EQUAL, length: 4 }));
});

test("next returns TK_MODULO", () => {
	expect(next("%", 0)).toEqual(expectedToken({ type: TK_MODULO, length: 1 }));
});

test("next returns TK_MODULO_ASSIGN", () => {
	expect(next("%=", 0)).toEqual(expectedToken({ type: TK_MODULO_ASSIGN, length: 2 }));
	expect(next("%\\\n=", 0)).toEqual(expectedToken({ type: TK_MODULO_ASSIGN, length: 4 }));
});

test("next returns TK_AMPERSAND", () => {
	expect(next("&", 0)).toEqual(expectedToken({ type: TK_AMPERSAND, length: 1 }));
});

test("next returns TK_BITWISE_AND_ASSIGN", () => {
	expect(next("&=", 0)).toEqual(expectedToken({ type: TK_BITWISE_AND_ASSIGN, length: 2 }));
	expect(next("&\\\n=", 0)).toEqual(expectedToken({ type: TK_BITWISE_AND_ASSIGN, length: 4 }));
});

test("next returns TK_LOGICAL_AND", () => {
	expect(next("&&", 0)).toEqual(expectedToken({ type: TK_LOGICAL_AND, length: 2 }));
	expect(next("&\\\n&", 0)).toEqual(expectedToken({ type: TK_LOGICAL_AND, length: 4 }));
});

test("next returns TK_LEFT_PAREN", () => {
	expect(next("(", 0)).toEqual(expectedToken({ type: TK_LEFT_PAREN, length: 1 }));
});

test("next returns TK_RIGHT_PAREN", () => {
	expect(next(")", 0)).toEqual(expectedToken({ type: TK_RIGHT_PAREN, length: 1 }));
});

test("next returns TK_ASTERISK", () => {
	expect(next("*", 0)).toEqual(expectedToken({ type: TK_ASTERISK, length: 1 }));
});

test("next returns TK_DIVIDE", () => {
	expect(next("/", 0)).toEqual(expectedToken({ type: TK_DIVIDE, length: 1 }));
});

test("next returns TK_DIVIDE_ASSIGN", () => {
	expect(next("/=", 0)).toEqual(expectedToken({ type: TK_DIVIDE_ASSIGN, length: 2 }));
	expect(next("/\\\n=", 0)).toEqual(expectedToken({ type: TK_DIVIDE_ASSIGN, length: 4 }));
});

test("next returns TK_PERIOD", () => {
	expect(next(".", 0)).toEqual(expectedToken({ type: TK_PERIOD, length: 1 }));
});

test("next returns TK_MULTIPLY_ASSIGN", () => {
	expect(next("*=", 0)).toEqual(expectedToken({ type: TK_MULTIPLY_ASSIGN, length: 2 }));
	expect(next("*\\\n=", 0)).toEqual(expectedToken({ type: TK_MULTIPLY_ASSIGN, length: 4 }));
});

test("next returns TK_PLUS", () => {
	expect(next("+", 0)).toEqual(expectedToken({ type: TK_PLUS, length: 1 }));
});

test("next returns TK_PLUS_ASSIGN", () => {
	expect(next("+=", 0)).toEqual(expectedToken({ type: TK_PLUS_ASSIGN, length: 2 }));
	expect(next("+\\\n=", 0)).toEqual(expectedToken({ type: TK_PLUS_ASSIGN, length: 4 }));
});

test("next returns TK_INCREMENT", () => {
	expect(next("++", 0)).toEqual(expectedToken({ type: TK_INCREMENT, length: 2 }));
	expect(next("+\\\n+", 0)).toEqual(expectedToken({ type: TK_INCREMENT, length: 4 }));
});

test("next returns TK_COMMA", () => {
	expect(next(",", 0)).toEqual(expectedToken({ type: TK_COMMA, length: 1 }));
});

test("next returns TK_MINUS", () => {
	expect(next("-", 0)).toEqual(expectedToken({ type: TK_MINUS, length: 1 }));
});

test("next returns TK_MINUS_ASSIGN", () => {
	expect(next("-=", 0)).toEqual(expectedToken({ type: TK_MINUS_ASSIGN, length: 2 }));
	expect(next("-\\\n=", 0)).toEqual(expectedToken({ type: TK_MINUS_ASSIGN, length: 4 }));
});

test("next returns TK_DECREMENT", () => {
	expect(next("--", 0)).toEqual(expectedToken({ type: TK_DECREMENT, length: 2 }));
	expect(next("-\\\n-", 0)).toEqual(expectedToken({ type: TK_DECREMENT, length: 4 }));
});

test("next returns TK_ARROW", () => {
	expect(next("->", 0)).toEqual(expectedToken({ type: TK_ARROW, length: 2 }));
	expect(next("-\\\n>", 0)).toEqual(expectedToken({ type: TK_ARROW, length: 4 }));
});

test("next returns TK_ELLIPSIS", () => {
	expect(next("...", 0)).toEqual(expectedToken({ type: TK_ELLIPSIS, length: 3 }));
	expect(next(".\\\n.\\\n.", 0)).toEqual(expectedToken({ type: TK_ELLIPSIS, length: 7 }));
});

test("next returns TK_COLON", () => {
	expect(next(":", 0)).toEqual(expectedToken({ type: TK_COLON, length: 1 }));
});

test("next returns TK_SEMICOLON", () => {
	expect(next(";", 0)).toEqual(expectedToken({ type: TK_SEMICOLON, length: 1 }));
});

test("next returns TK_LESS_THAN", () => {
	expect(next("<", 0)).toEqual(expectedToken({ type: TK_LESS_THAN, length: 1 }));
});

test("next returns TK_LESS_THAN_OR_EQUAL", () => {
	expect(next("<=", 0)).toEqual(expectedToken({ type: TK_LESS_THAN_OR_EQUAL, length: 2 }));
	expect(next("<\\\n=", 0)).toEqual(expectedToken({ type: TK_LESS_THAN_OR_EQUAL, length: 4 }));
});

test("next returns TK_LEFT_SHIFT", () => {
	expect(next("<<", 0)).toEqual(expectedToken({ type: TK_LEFT_SHIFT, length: 2 }));
	expect(next("<\\\n<", 0)).toEqual(expectedToken({ type: TK_LEFT_SHIFT, length: 4 }));
});

test("next returns TK_LEFT_SHIFT_ASSIGN", () => {
	expect(next("<<=", 0)).toEqual(expectedToken({ type: TK_LEFT_SHIFT_ASSIGN, length: 3 }));
	expect(next("<\\\n<\\\n=", 0)).toEqual(expectedToken({ type: TK_LEFT_SHIFT_ASSIGN, length: 7 }));
});

test("next returns TK_ASSIGN", () => {
	expect(next("=", 0)).toEqual(expectedToken({ type: TK_ASSIGN, length: 1 }));
});

test("next returns TK_EQUALS", () => {
	expect(next("==", 0)).toEqual(expectedToken({ type: TK_EQUALS, length: 2 }));
	expect(next("=\\\n=", 0)).toEqual(expectedToken({ type: TK_EQUALS, length: 4 }));
});

test("next returns TK_GREATER_THAN", () => {
	expect(next(">", 0)).toEqual(expectedToken({ type: TK_GREATER_THAN, length: 1 }));
});

test("next returns TK_GREATER_THAN_OR_EQUAL", () => {
	expect(next(">=", 0)).toEqual(expectedToken({ type: TK_GREATER_THAN_OR_EQUAL, length: 2 }));
	expect(next(">\\\n=", 0)).toEqual(expectedToken({ type: TK_GREATER_THAN_OR_EQUAL, length: 4 }));
});

test("next returns TK_RIGHT_SHIFT", () => {
	expect(next(">>", 0)).toEqual(expectedToken({ type: TK_RIGHT_SHIFT, length: 2 }));
	expect(next(">\\\n>", 0)).toEqual(expectedToken({ type: TK_RIGHT_SHIFT, length: 4 }));
});

test("next returns TK_RIGHT_SHIFT_ASSIGN", () => {
	expect(next(">>=", 0)).toEqual(expectedToken({ type: TK_RIGHT_SHIFT_ASSIGN, length: 3 }));
	expect(next(">\\\n>\\\n=", 0)).toEqual(expectedToken({ type: TK_RIGHT_SHIFT_ASSIGN, length: 7 }));
});

test("next returns TK_LEFT_BRACKET", () => {
	expect(next("[", 0)).toEqual(expectedToken({ type: TK_LEFT_BRACKET, length: 1 }));
	expect(next("??(", 0)).toEqual(expectedToken({ type: TK_LEFT_BRACKET, length: 3 }));
});

test("next returns TK_RIGHT_BRACKET", () => {
	expect(next("]", 0)).toEqual(expectedToken({ type: TK_RIGHT_BRACKET, length: 1 }));
	expect(next("??)", 0)).toEqual(expectedToken({ type: TK_RIGHT_BRACKET, length: 3 }));
});

test("next returns TK_XOR", () => {
	expect(next("^", 0)).toEqual(expectedToken({ type: TK_XOR, length: 1 }));
	expect(next("??'", 0)).toEqual(expectedToken({ type: TK_XOR, length: 3 }));
});

test("next returns TK_XOR_ASSIGN", () => {
	expect(next("^=", 0)).toEqual(expectedToken({ type: TK_XOR_ASSIGN, length: 2 }));
	expect(next("^\\\n=", 0)).toEqual(expectedToken({ type: TK_XOR_ASSIGN, length: 4 }));
	expect(next("??'=", 0)).toEqual(expectedToken({ type: TK_XOR_ASSIGN, length: 4 }));
});

test("next returns TK_LEFT_BRACE", () => {
	expect(next("{", 0)).toEqual(expectedToken({ type: TK_LEFT_BRACE, length: 1 }));
	expect(next("??<", 0)).toEqual(expectedToken({ type: TK_LEFT_BRACE, length: 3 }));
});

test("next returns TK_RIGHT_BRACE", () => {
	expect(next("}", 0)).toEqual(expectedToken({ type: TK_RIGHT_BRACE, length: 1 }));
	expect(next("??>", 0)).toEqual(expectedToken({ type: TK_RIGHT_BRACE, length: 3 }));
});

test("next returns TK_BITWISE_OR", () => {
	expect(next("|", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR, length: 1 }));
});

test("next returns TK_BITWISE_OR_ASSIGN", () => {
	expect(next("|=", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR_ASSIGN, length: 2 }));
	expect(next("|\\\n=", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR_ASSIGN, length: 4 }));
});

test("next returns TK_LOGICAL_OR", () => {
	expect(next("||", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 2 }));
	expect(next("|\\\n|", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 4 }));
});

test("next returns TK_BITWISE_OR", () => {
	expect(next("|", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR, length: 1 }));
	expect(next("??!", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR, length: 3 }));
});

test("next returns TK_LOGICAL_OR", () => {
	expect(next("||", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 2 }));
	expect(next("|\\\n|", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 4 }));
	expect(next("??!??!", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 6 }));
	expect(next("??!|", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 4 }));
	expect(next("|??!", 0)).toEqual(expectedToken({ type: TK_LOGICAL_OR, length: 4 }));
});

test("next returns TK_BITWISE_OR_ASSIGN", () => {
	expect(next("|=", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR_ASSIGN, length: 2 }));
	expect(next("|\\\n=", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR_ASSIGN, length: 4 }));
	expect(next("??!=", 0)).toEqual(expectedToken({ type: TK_BITWISE_OR_ASSIGN, length: 4 }));
});

test("next returns TK_BITWISE_NOT", () => {
	expect(next("~", 0)).toEqual(expectedToken({ type: TK_BITWISE_NOT, length: 1 }));
	expect(next("??-", 0)).toEqual(expectedToken({ type: TK_BITWISE_NOT, length: 3 }));
});

test("next returns TK_CHARACTER", () => {
	expect(next("'a'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 3, value: String.fromCodePoint(97) }));
	expect(next("L'a'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, flags: FL_WIDE, value: String.fromCodePoint(97) }));
	expect(next("'\\0'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(0) }));
	expect(next("L'\\0'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(0) }));
	expect(next("'??/0'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 6, value: String.fromCodePoint(0) }));
	expect(next("L'??/0'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, flags: FL_WIDE, value: String.fromCodePoint(0) }));
	expect(next("'\\123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 6, value: String.fromCodePoint(83) }));
	expect(next("L'\\123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, flags: FL_WIDE, value: String.fromCodePoint(83) }));
	expect(next("'??/123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, value: String.fromCodePoint(83) }));
	expect(next("L'??/123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 9, flags: FL_WIDE, value: String.fromCodePoint(83) }));
	expect(next("'\\x123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, value: String.fromCodePoint(0x123) }));
	expect(next("L'\\x123'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, flags: FL_WIDE, value: String.fromCodePoint(0x123) }));
	expect(next("'\\xFF'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 6, value: String.fromCodePoint(0xFF) }));
	expect(next("L'\\xFF'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, flags: FL_WIDE, value: String.fromCodePoint(0xFF) }));
	expect(next("'😀'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(0x1F600) }));
	expect(next("L'😀'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(0x1F600) }));
	expect(next("'\\a'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(7) }));
	expect(next("L'\\a'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(7) }));
	expect(next("'\\b'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(8) }));
	expect(next("L'\\b'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(8) }));
	expect(next("'\\f'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(12) }));
	expect(next("L'\\f'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(12) }));
	expect(next("'\\n'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(10) }));
	expect(next("L'\\n'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(10) }));
	expect(next("'\\r'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(13) }));
	expect(next("L'\\r'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(13) }));
	expect(next("'\\t'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(9) }));
	expect(next("L'\\t'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(9) }));
	expect(next("'\\v'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(11) }));
	expect(next("L'\\v'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(11) }));
	expect(next("'\\''", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(39) }));
	expect(next("L'\\''", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(39) }));
	expect(next("'\\\"'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(34) }));
	expect(next("L'\\\"'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(34) }));
	expect(next("'\\?'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(63) }));
	expect(next("L'\\?'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(63) }));

	expect(next("'ab'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 4, value: String.fromCodePoint(...[97, 98]) }));
	expect(next("L'ab'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, flags: FL_WIDE, value: String.fromCodePoint(...[97, 98]) }));
	expect(next("'a\\142c'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, value: String.fromCodePoint(...[97, 98, 99]) }));
	expect(next("L'a\\142c'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 9, flags: FL_WIDE, value: String.fromCodePoint(...[97, 98, 99]) }));
	expect(next("'\\1\\\n42'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, value: String.fromCodePoint(0o142) }));
	expect(next("'\\x1\\\nF600'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 11, value: String.fromCodePoint(0x1F600) }));
	expect(next("'\\x20000000000000'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 18, value: String.fromCharCode(Number("0x20000000000000")) }));
	expect(next("'??='", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, value: String.fromCodePoint(0x23) }));
	expect(next("'\\\na'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 5, value: "a" }));
	expect(next("'\\\r\na'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 6, value: "a" }));
	expect(next("'??/\na'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, value: "a" }));
	expect(next("'a\\\n\\\nb'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, value: "ab" }));
	expect(next("'\\??/\nn'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 8, value: "\n" }));
	expect(next("'\\??/n'", 0)).toEqual(expectedToken({ type: TK_CHARACTER, length: 7, value: "\\n" }));
});

test("next returns TK_STRING", () => {
	expect(next('""', 0)).toEqual(expectedToken({ type: TK_STRING, length: 2, value: "" }));
	expect(next('"ABC"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 5, value: "ABC" }));
	expect(next('L""', 0)).toEqual(expectedToken({ type: TK_STRING, length: 3, flags: FL_WIDE, value: "" }));
	expect(next('L"ABC"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 6, flags: FL_WIDE, value: "ABC" }));
	expect(next('"😀"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 4, value: "😀" }));
	expect(next('"A\\142C"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, value: "AbC" }));
	expect(next('"A\\x1F600"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 10, value: "A😀" }));
	expect(next('"\\1\\\n42"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, value: "b" }));
	expect(next('"\\x1\\\nF600"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 11, value: "😀" }));
	expect(next('"\\x20000000000000"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 18, value: String.fromCharCode(Number("0x20000000000000")) }));
	expect(next('"\\a\\b\\f\\n\\r\\t\\v"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 16, value: "\x07\b\f\n\r\t\v" }));
	expect(next('"\\\\\\\'\\"\\?"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 10, value: "\\'\"?" }));
	expect(next('"??/n"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 6, value: "\n" }));
	expect(next('"A\\\nBC"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 7, value: "ABC" }));
	expect(next('L"AB??/\r\nC"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 11, flags: FL_WIDE, value: "ABC" }));
	expect(next('"\\x4\\\n1"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, value: "A" }));
	expect(next('L\\\n"ABC"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, flags: FL_WIDE, value: "ABC" }));
	expect(next('"??="', 0)).toEqual(expectedToken({ type: TK_STRING, length: 5, value: "#" }));
	expect(next('"\\\nA"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 5, value: "A" }));
	expect(next('"A\\\n\\\nB"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, value: "AB" }));
	expect(next('"\\??/\nn"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 8, value: "\n" }));
	expect(next('"\\??/n"', 0)).toEqual(expectedToken({ type: TK_STRING, length: 7, value: "\\n" }));
});

test("next returns TK_EOF", () => {
	expect(next("", 0)).toEqual(expectedToken({ type: TK_EOF }));
	expect(next("abcdefg", 7)).toEqual(expectedToken({ type: TK_EOF, offset: 7 }));
	expect(next("\\\n", 0)).toEqual(expectedToken({ type: TK_EOF, length: 2 }));
	expect(next("\\\r", 0)).toEqual(expectedToken({ type: TK_EOF, length: 2 }));
	expect(next("\\\r\n", 0)).toEqual(expectedToken({ type: TK_EOF, length: 3 }));
	expect(next("??/\n", 0)).toEqual(expectedToken({ type: TK_EOF, length: 4 }));
	expect(next("??/\r", 0)).toEqual(expectedToken({ type: TK_EOF, length: 4 }));
	expect(next("??/\r\n", 0)).toEqual(expectedToken({ type: TK_EOF, length: 5 }));
});

test("next_include returns TK_NONE", () => {
	expect(next_include("<stdio.h", 0)).toEqual(expectedToken({ length: 8 }));
	expect(next_include('"local.h\nrest', 0)).toEqual(expectedToken({ length: 9 }));
	expect(next_include("<>", 0)).toEqual(expectedToken({ length: 2 }));
	expect(next_include('""', 0)).toEqual(expectedToken({ length: 2 }));
});

test("next_include returns TK_HEADER_NAME", () => {
	expect(next_include("<stdio.h>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 9, value: "stdio.h" }));
	expect(next_include('"local/path.h"', 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 14, flags: FL_LOCAL, value: "local/path.h" }));
	expect(next_include("\\\n<local.h>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 11, value: "local.h" }));
	expect(next_include("<local\\\n/path.h>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 16, value: "local/path.h" }));
	expect(next_include("<local.h\\\n>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 11, value: "local.h" }));
	expect(next_include("<local??/\n/path.h>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 18, value: "local/path.h" }));
	expect(next_include("<hash??=table>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 14, value: "hash#table" }));
	expect(next_include("<foo/*comment*/bar>", 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 19, value: "foo/*comment*/bar" }));
	expect(next_include('"foo\\bar"', 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 9, flags: FL_LOCAL, value: "foo\\bar" }));
	expect(next_include('"foo\\"bar"', 0)).toEqual(expectedToken({ type: TK_HEADER_NAME, length: 6, flags: FL_LOCAL, value: "foo\\" }));
});

test("next_include falls back to ordinary preprocessing tokens", () => {
	expect(next_include("HEADER", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 6, value: "HEADER" }));
	expect(next_include(" <stdio.h>", 0)).toEqual(expectedToken({ type: TK_WHITESPACE, length: 1 }));
	expect(next_include("L<stdio.h>", 0)).toEqual(expectedToken({ type: TK_IDENTIFIER, length: 1, value: "L" }));
});

test("tokenize iterates through EOF and closes", () => {
	const iterator = tokenize("a");
	expect(iterator.next()).toEqual({ done: false, value: expectedToken({ type: TK_IDENTIFIER, length: 1, value: "a" }) });
	expect(iterator.next()).toEqual({ done: false, value: expectedToken({ type: TK_EOF, offset: 1 }) });
	expect(iterator.next()).toEqual({ done: true, value: undefined });

	const closed = tokenize("a b");
	expect(closed.next().done).toBe(false);
	expect(closed.return()).toEqual({ done: true, value: undefined });
	expect(closed.next()).toEqual({ done: true, value: undefined });
});
