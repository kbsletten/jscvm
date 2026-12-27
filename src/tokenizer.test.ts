import { test, expect } from 'vitest';
import {
	next,
	next_include,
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
} from './tokenizer';

test("next returns TK_NONE", () => {
	expect(next("/* *", 0)).toEqual({ type: TK_NONE, offset: 0, length: 4 });
	expect(next("1.2FL", 0)).toEqual({ type: TK_NONE, offset: 0, length: 5 });
	expect(next("1.2LF", 0)).toEqual({ type: TK_NONE, offset: 0, length: 5 });
	expect(next("'", 0)).toEqual({ type: TK_NONE, offset: 0, length: 1 });
	expect(next("''", 0)).toEqual({ type: TK_NONE, offset: 0, length: 2 });
	expect(next('"', 0)).toEqual({ type: TK_NONE, offset: 0, length: 1 });
	expect(next("1.e", 0)).toEqual({ type: TK_NONE, offset: 0, length: 3 });
	expect(next("0x", 0)).toEqual({ type: TK_NONE, offset: 0, length: 2 });
	expect(next("08", 0)).toEqual({ type: TK_NONE, offset: 0, length: 2 });
	expect(next("123abc", 0)).toEqual({ type: TK_NONE, offset: 0, length: 6 });
});

test("next returns TK_COMMENT", () => {
	expect(next("/* comment */", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 13 });
	expect(next("/* multi\nline */", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 16 });
	expect(next("/\\\n* comment *\\\n/", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 17 });
	expect(next("/* a * b */", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 11 });
});

test("next returns TK_WHITESPACE", () => {
	expect(next(" ", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\t", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\n", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\r\n", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 2 });
	expect(next(" \\\n ??/\n ", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 9 });
});

test("next returns TK_IDENTIFIER", () => {
	expect(next("abc", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 3, id: "abc" });
	expect(next("_abc", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 4, id: "_abc" });
	expect(next("ABC", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 3, id: "ABC" });
	expect(next("a1", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 2, id: "a1" });
	expect(next("\\\na\\\n", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 5, id: "a" });
});

test("next returns TK_IF", () => {
	expect(next("if", 0)).toEqual({ type: TK_IF, offset: 0, length: 2 });
	expect(next("i\\\nf", 0)).toEqual({ type: TK_IF, offset: 0, length: 4 });
});

test("next returns TK_DEFINE", () => {
	expect(next("define", 0)).toEqual({ type: TK_DEFINE, offset: 0, length: 6, id: "define" });
	expect(next("de\\\nfine", 0)).toEqual({ type: TK_DEFINE, offset: 0, length: 8, id: "define" });
});

test("next returns TK_DO", () => {
	expect(next("do", 0)).toEqual({ type: TK_DO, offset: 0, length: 2 });
	expect(next("d\\\no", 0)).toEqual({ type: TK_DO, offset: 0, length: 4 });
});

test("next returns TK_FOR", () => {
	expect(next("for", 0)).toEqual({ type: TK_FOR, offset: 0, length: 3 });
	expect(next("f\\\nor", 0)).toEqual({ type: TK_FOR, offset: 0, length: 5 });
});

test("next returns TK_INT", () => {
	expect(next("int", 0)).toEqual({ type: TK_INT, offset: 0, length: 3 });
	expect(next("i\\\nnt", 0)).toEqual({ type: TK_INT, offset: 0, length: 5 });
	expect(next("??/\nint", 0)).toEqual({ type: TK_INT, offset: 0, length: 7 });
});

test("next returns TK_AUTO", () => {
	expect(next("auto", 0)).toEqual({ type: TK_AUTO, offset: 0, length: 4 });
	expect(next("au\\\nto", 0)).toEqual({ type: TK_AUTO, offset: 0, length: 6 });
});

test("next returns TK_CASE", () => {
	expect(next("case", 0)).toEqual({ type: TK_CASE, offset: 0, length: 4 });
	expect(next("c\\\nase", 0)).toEqual({ type: TK_CASE, offset: 0, length: 6 });
});

test("next returns TK_CHAR", () => {
	expect(next("char", 0)).toEqual({ type: TK_CHAR, offset: 0, length: 4 });
	expect(next("c\\\nhar", 0)).toEqual({ type: TK_CHAR, offset: 0, length: 6 });
});

test("next returns TK_ELSE", () => {
	expect(next("else", 0)).toEqual({ type: TK_ELSE, offset: 0, length: 4 });
	expect(next("e\\\nlse", 0)).toEqual({ type: TK_ELSE, offset: 0, length: 6 });
});

test("next returns TK_ENUM", () => {
	expect(next("enum", 0)).toEqual({ type: TK_ENUM, offset: 0, length: 4 });
	expect(next("e\\\nnum", 0)).toEqual({ type: TK_ENUM, offset: 0, length: 6 });
});

test("next returns TK_GOTO", () => {
	expect(next("goto", 0)).toEqual({ type: TK_GOTO, offset: 0, length: 4 });
	expect(next("g\\\noto", 0)).toEqual({ type: TK_GOTO, offset: 0, length: 6 });
});

test("next returns TK_LINE", () => {
	expect(next("line", 0)).toEqual({ type: TK_LINE, offset: 0, length: 4, id: "line" });
	expect(next("l\\\nine", 0)).toEqual({ type: TK_LINE, offset: 0, length: 6, id: "line" });
});

test("next returns TK_LONG", () => {
	expect(next("long", 0)).toEqual({ type: TK_LONG, offset: 0, length: 4 });
	expect(next("l\\\nong", 0)).toEqual({ type: TK_LONG, offset: 0, length: 6 });
});

test("next returns TK_VOID", () => {
	expect(next("void", 0)).toEqual({ type: TK_VOID, offset: 0, length: 4 });
	expect(next("v\\\noid", 0)).toEqual({ type: TK_VOID, offset: 0, length: 6 });
});

test("next returns TK_BREAK", () => {
	expect(next("break", 0)).toEqual({ type: TK_BREAK, offset: 0, length: 5 });
	expect(next("b\\\nreak", 0)).toEqual({ type: TK_BREAK, offset: 0, length: 7 });
});

test("next returns TK_CONST", () => {
	expect(next("const", 0)).toEqual({ type: TK_CONST, offset: 0, length: 5 });
	expect(next("c\\\nonst", 0)).toEqual({ type: TK_CONST, offset: 0, length: 7 });
});

test("next returns TK_ELIF", () => {
	expect(next("elif", 0)).toEqual({ type: TK_ELIF, offset: 0, length: 4, id: "elif" });
	expect(next("e\\\nlif", 0)).toEqual({ type: TK_ELIF, offset: 0, length: 6, id: "elif" });
});

test("next returns TK_ENDIF", () => {
	expect(next("endif", 0)).toEqual({ type: TK_ENDIF, offset: 0, length: 5, id: "endif" });
	expect(next("e\\\nndif", 0)).toEqual({ type: TK_ENDIF, offset: 0, length: 7, id: "endif" });
});

test("next returns TK_ERROR", () => {
	expect(next("error", 0)).toEqual({ type: TK_ERROR, offset: 0, length: 5, id: "error" });
	expect(next("e\\\nrror", 0)).toEqual({ type: TK_ERROR, offset: 0, length: 7, id: "error" });
});

test("next returns TK_FLOAT", () => {
	expect(next("float", 0)).toEqual({ type: TK_FLOAT, offset: 0, length: 5 });
	expect(next("f\\\nloat", 0)).toEqual({ type: TK_FLOAT, offset: 0, length: 7 });
});

test("next returns TK_IFDEF", () => {
	expect(next("ifdef", 0)).toEqual({ type: TK_IFDEF, offset: 0, length: 5, id: "ifdef" });
	expect(next("i\\\nfdef", 0)).toEqual({ type: TK_IFDEF, offset: 0, length: 7, id: "ifdef" });
});

test("next returns TK_SHORT", () => {
	expect(next("short", 0)).toEqual({ type: TK_SHORT, offset: 0, length: 5 });
	expect(next("s\\\nhort", 0)).toEqual({ type: TK_SHORT, offset: 0, length: 7 });
});

test("next returns TK_UNDEF", () => {
	expect(next("undef", 0)).toEqual({ type: TK_UNDEF, offset: 0, length: 5, id: "undef" });
	expect(next("u\\\nndef", 0)).toEqual({ type: TK_UNDEF, offset: 0, length: 7, id: "undef" });
});

test("next returns TK_UNION", () => {
	expect(next("union", 0)).toEqual({ type: TK_UNION, offset: 0, length: 5 });
	expect(next("u\\\nnion", 0)).toEqual({ type: TK_UNION, offset: 0, length: 7 });
});

test("next returns TK_WHILE", () => {
	expect(next("while", 0)).toEqual({ type: TK_WHILE, offset: 0, length: 5 });
	expect(next("w\\\nhile", 0)).toEqual({ type: TK_WHILE, offset: 0, length: 7 });
});

test("next returns TK_DOUBLE", () => {
	expect(next("double", 0)).toEqual({ type: TK_DOUBLE, offset: 0, length: 6 });
	expect(next("d\\\nouble", 0)).toEqual({ type: TK_DOUBLE, offset: 0, length: 8 });
});

test("next returns TK_EXTERN", () => {
	expect(next("extern", 0)).toEqual({ type: TK_EXTERN, offset: 0, length: 6 });
	expect(next("e\\\nxtern", 0)).toEqual({ type: TK_EXTERN, offset: 0, length: 8 });
});

test("next returns TK_IFNDEF", () => {
	expect(next("ifndef", 0)).toEqual({ type: TK_IFNDEF, offset: 0, length: 6, id: "ifndef" });
	expect(next("i\\\nfndef", 0)).toEqual({ type: TK_IFNDEF, offset: 0, length: 8, id: "ifndef" });
});

test("next returns TK_PRAGMA", () => {
	expect(next("pragma", 0)).toEqual({ type: TK_PRAGMA, offset: 0, length: 6, id: "pragma" });
	expect(next("p\\\nragma", 0)).toEqual({ type: TK_PRAGMA, offset: 0, length: 8, id: "pragma" });
});

test("next returns TK_RETURN", () => {
	expect(next("return", 0)).toEqual({ type: TK_RETURN, offset: 0, length: 6 });
	expect(next("r\\\neturn", 0)).toEqual({ type: TK_RETURN, offset: 0, length: 8 });
});

test("next returns TK_SIGNED", () => {
	expect(next("signed", 0)).toEqual({ type: TK_SIGNED, offset: 0, length: 6 });
	expect(next("s\\\nigned", 0)).toEqual({ type: TK_SIGNED, offset: 0, length: 8 });
});

test("next returns TK_SIZEOF", () => {
	expect(next("sizeof", 0)).toEqual({ type: TK_SIZEOF, offset: 0, length: 6 });
	expect(next("s\\\nizeof", 0)).toEqual({ type: TK_SIZEOF, offset: 0, length: 8 });
});

test("next returns TK_STATIC", () => {
	expect(next("static", 0)).toEqual({ type: TK_STATIC, offset: 0, length: 6 });
	expect(next("s\\\ntatic", 0)).toEqual({ type: TK_STATIC, offset: 0, length: 8 });
});

test("next returns TK_STRUCT", () => {
	expect(next("struct", 0)).toEqual({ type: TK_STRUCT, offset: 0, length: 6 });
	expect(next("s\\\ntruct", 0)).toEqual({ type: TK_STRUCT, offset: 0, length: 8 });
});

test("next returns TK_SWITCH", () => {
	expect(next("switch", 0)).toEqual({ type: TK_SWITCH, offset: 0, length: 6 });
	expect(next("s\\\nwitch", 0)).toEqual({ type: TK_SWITCH, offset: 0, length: 8 });
});

test("next returns TK_DEFAULT", () => {
	expect(next("default", 0)).toEqual({ type: TK_DEFAULT, offset: 0, length: 7 });
	expect(next("d\\\nefault", 0)).toEqual({ type: TK_DEFAULT, offset: 0, length: 9 });
});

test("next returns TK_DEFINED", () => {
	expect(next("defined", 0)).toEqual({ type: TK_DEFINED, offset: 0, length: 7, id: "defined" });
	expect(next("d\\\nefined", 0)).toEqual({ type: TK_DEFINED, offset: 0, length: 9, id: "defined" });
});

test("next returns TK_INCLUDE", () => {
	expect(next("include", 0)).toEqual({ type: TK_INCLUDE, offset: 0, length: 7, id: "include" });
	expect(next("i\\\nnclude", 0)).toEqual({ type: TK_INCLUDE, offset: 0, length: 9, id: "include" });
});

test("next returns TK_TYPEDEF", () => {
	expect(next("typedef", 0)).toEqual({ type: TK_TYPEDEF, offset: 0, length: 7 });
	expect(next("t\\\nypedef", 0)).toEqual({ type: TK_TYPEDEF, offset: 0, length: 9 });
});

test("next returns TK_CONTINUE", () => {
	expect(next("continue", 0)).toEqual({ type: TK_CONTINUE, offset: 0, length: 8 });
	expect(next("c\\\nontinue", 0)).toEqual({ type: TK_CONTINUE, offset: 0, length: 10 });
});

test("next returns TK_REGISTER", () => {
	expect(next("register", 0)).toEqual({ type: TK_REGISTER, offset: 0, length: 8 });
	expect(next("r\\\negister", 0)).toEqual({ type: TK_REGISTER, offset: 0, length: 10 });
});

test("next returns TK_UNSIGNED", () => {
	expect(next("unsigned", 0)).toEqual({ type: TK_UNSIGNED, offset: 0, length: 8 });
	expect(next("u\\\nnsigned", 0)).toEqual({ type: TK_UNSIGNED, offset: 0, length: 10 });
});

test("next returns TK_VOLATILE", () => {
	expect(next("volatile", 0)).toEqual({ type: TK_VOLATILE, offset: 0, length: 8 });
	expect(next("v\\\nolatile", 0)).toEqual({ type: TK_VOLATILE, offset: 0, length: 10 });
});

test("next returns TK_INTEGER", () => {
	expect(next("123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 3, value: 123, unsigned: false, long: false });
	expect(next("123u", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 123, unsigned: true, long: false });
	expect(next("123l", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 123, unsigned: false, long: true });
	expect(next("123UL", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 123, unsigned: true, long: true });
	expect(next("123LU", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 123, unsigned: true, long: true });
	expect(next("0123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 83, unsigned: false, long: false });
	expect(next("0x123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 0x123, unsigned: false, long: false });
	expect(next("9007199254740991", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 9007199254740991, unsigned: false, long: false });
	expect(next("9007199254740993", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 9007199254740993n, unsigned: false, long: false });
	expect(next("0377777777777777777", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 19, value: 0o377777777777777777, unsigned: false, long: false });
	expect(next("0400000000000000001", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 19, value: 0o0400000000000000001n, unsigned: false, long: false });
	expect(next("0x1fffffffffffff", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 0x1fffffffffffff, unsigned: false, long: false });
	expect(next("0x20000000000001", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 0x20000000000001n, unsigned: false, long: false });
	expect(next("1\\\n2\\\nu\\\nl", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 10, value: 12, unsigned: true, long: true });
	expect(next("1\\\n2\\\nL\\\nU", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 10, value: 12, unsigned: true, long: true });
});

test("next returns TK_FLOATING_POINT", () => {
	expect(next("0.5", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 3, value: 0.5, float: false, long: false });
	expect(next("1e2", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 3, value: 100, float: false, long: false });
	expect(next("1.2", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 3, value: 1.2, float: false, long: false });
	expect(next("1.2e3", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 5, value: 1.2e3, float: false, long: false });
	expect(next("1.2e-3", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 6, value: 1.2e-3, float: false, long: false });
	expect(next("1.2f", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 1.2, float: true, long: false });
	expect(next("1.2l", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 1.2, float: false, long: true });
	expect(next(".123", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 0.123, float: false, long: false });
	expect(next("9007199254740991.", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 17, value: 9007199254740991, float: false, long: false });
	expect(next("9007199254740993.", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 17, value: 9007199254740992, float: false, long: false });
	expect(next("1\\\n.\\\n2\\\ne\\\n+\\\n3\\\nf", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 19, value: 1.2e+3, float: true, long: false });
	expect(next("1\\\n.\\\n2\\\ne\\\n-\\\n3\\\nl", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 19, value: 1.2e-3, float: false, long: true });
});

test("next returns TK_STRINGIZE", () => {
	expect(next("#", 0)).toEqual({ type: TK_STRINGIZE, offset: 0, length: 1 });
	expect(next("??=", 0)).toEqual({ type: TK_STRINGIZE, offset: 0, length: 3 });
});

test("next returns TK_CONCAT", () => {
	expect(next("##", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 2 });
	expect(next("??=#", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 4 });
	expect(next("#??=", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 4 });
	expect(next("??=??=", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 6 });
	expect(next("#\\\n#", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 4 });
	expect(next("??=??/\n??=", 0)).toEqual({ type: TK_CONCAT, offset: 0, length: 10 });
});

test("next returns TK_QUESTION", () => {
	expect(next("??x", 0)).toEqual({ type: TK_QUESTION, offset: 0, length: 1 });
});

test("next returns TK_LOGICAL_NOT", () => {
	expect(next("!", 0)).toEqual({ type: TK_LOGICAL_NOT, offset: 0, length: 1 });
});

test("next returns TK_NOT_EQUAL", () => {
	expect(next("!=", 0)).toEqual({ type: TK_NOT_EQUAL, offset: 0, length: 2 });
	expect(next("!\\\n=", 0)).toEqual({ type: TK_NOT_EQUAL, offset: 0, length: 4 });
});

test("next returns TK_MODULO", () => {
	expect(next("%", 0)).toEqual({ type: TK_MODULO, offset: 0, length: 1 });
});

test("next returns TK_MODULO_ASSIGN", () => {
	expect(next("%=", 0)).toEqual({ type: TK_MODULO_ASSIGN, offset: 0, length: 2 });
	expect(next("%\\\n=", 0)).toEqual({ type: TK_MODULO_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_AMPERSAND", () => {
	expect(next("&", 0)).toEqual({ type: TK_AMPERSAND, offset: 0, length: 1 });
});

test("next returns TK_BITWISE_AND_ASSIGN", () => {
	expect(next("&=", 0)).toEqual({ type: TK_BITWISE_AND_ASSIGN, offset: 0, length: 2 });
	expect(next("&\\\n=", 0)).toEqual({ type: TK_BITWISE_AND_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_LOGICAL_AND", () => {
	expect(next("&&", 0)).toEqual({ type: TK_LOGICAL_AND, offset: 0, length: 2 });
	expect(next("&\\\n&", 0)).toEqual({ type: TK_LOGICAL_AND, offset: 0, length: 4 });
});

test("next returns TK_LEFT_PAREN", () => {
	expect(next("(", 0)).toEqual({ type: TK_LEFT_PAREN, offset: 0, length: 1 });
});

test("next returns TK_RIGHT_PAREN", () => {
	expect(next(")", 0)).toEqual({ type: TK_RIGHT_PAREN, offset: 0, length: 1 });
});

test("next returns TK_ASTERISK", () => {
	expect(next("*", 0)).toEqual({ type: TK_ASTERISK, offset: 0, length: 1 });
});

test("next returns TK_DIVIDE", () => {
	expect(next("/", 0)).toEqual({ type: TK_DIVIDE, offset: 0, length: 1 });
});

test("next returns TK_DIVIDE_ASSIGN", () => {
	expect(next("/=", 0)).toEqual({ type: TK_DIVIDE_ASSIGN, offset: 0, length: 2 });
	expect(next("/\\\n=", 0)).toEqual({ type: TK_DIVIDE_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_PERIOD", () => {
	expect(next(".", 0)).toEqual({ type: TK_PERIOD, offset: 0, length: 1 });
});

test("next returns TK_MULTIPLY_ASSIGN", () => {
	expect(next("*=", 0)).toEqual({ type: TK_MULTIPLY_ASSIGN, offset: 0, length: 2 });
	expect(next("*\\\n=", 0)).toEqual({ type: TK_MULTIPLY_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_PLUS", () => {
	expect(next("+", 0)).toEqual({ type: TK_PLUS, offset: 0, length: 1 });
});

test("next returns TK_PLUS_ASSIGN", () => {
	expect(next("+=", 0)).toEqual({ type: TK_PLUS_ASSIGN, offset: 0, length: 2 });
	expect(next("+\\\n=", 0)).toEqual({ type: TK_PLUS_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_INCREMENT", () => {
	expect(next("++", 0)).toEqual({ type: TK_INCREMENT, offset: 0, length: 2 });
	expect(next("+\\\n+", 0)).toEqual({ type: TK_INCREMENT, offset: 0, length: 4 });
});

test("next returns TK_COMMA", () => {
	expect(next(",", 0)).toEqual({ type: TK_COMMA, offset: 0, length: 1 });
});

test("next returns TK_MINUS", () => {
	expect(next("-", 0)).toEqual({ type: TK_MINUS, offset: 0, length: 1 });
});

test("next returns TK_MINUS_ASSIGN", () => {
	expect(next("-=", 0)).toEqual({ type: TK_MINUS_ASSIGN, offset: 0, length: 2 });
	expect(next("-\\\n=", 0)).toEqual({ type: TK_MINUS_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_DECREMENT", () => {
	expect(next("--", 0)).toEqual({ type: TK_DECREMENT, offset: 0, length: 2 });
	expect(next("-\\\n-", 0)).toEqual({ type: TK_DECREMENT, offset: 0, length: 4 });
});

test("next returns TK_ARROW", () => {
	expect(next("->", 0)).toEqual({ type: TK_ARROW, offset: 0, length: 2 });
	expect(next("-\\\n>", 0)).toEqual({ type: TK_ARROW, offset: 0, length: 4 });
});

test("next returns TK_ELLIPSIS", () => {
	expect(next("...", 0)).toEqual({ type: TK_ELLIPSIS, offset: 0, length: 3 });
	expect(next(".\\\n.\\\n.", 0)).toEqual({ type: TK_ELLIPSIS, offset: 0, length: 7 });
});

test("next returns TK_COLON", () => {
	expect(next(":", 0)).toEqual({ type: TK_COLON, offset: 0, length: 1 });
});

test("next returns TK_SEMICOLON", () => {
	expect(next(";", 0)).toEqual({ type: TK_SEMICOLON, offset: 0, length: 1 });
});

test("next returns TK_LESS_THAN", () => {
	expect(next("<", 0)).toEqual({ type: TK_LESS_THAN, offset: 0, length: 1 });
});

test("next returns TK_LESS_THAN_OR_EQUAL", () => {
	expect(next("<=", 0)).toEqual({ type: TK_LESS_THAN_OR_EQUAL, offset: 0, length: 2 });
	expect(next("<\\\n=", 0)).toEqual({ type: TK_LESS_THAN_OR_EQUAL, offset: 0, length: 4 });
});

test("next returns TK_LEFT_SHIFT", () => {
	expect(next("<<", 0)).toEqual({ type: TK_LEFT_SHIFT, offset: 0, length: 2 });
	expect(next("<\\\n<", 0)).toEqual({ type: TK_LEFT_SHIFT, offset: 0, length: 4 });
});

test("next returns TK_LEFT_SHIFT_ASSIGN", () => {
	expect(next("<<=", 0)).toEqual({ type: TK_LEFT_SHIFT_ASSIGN, offset: 0, length: 3 });
	expect(next("<\\\n<\\\n=", 0)).toEqual({ type: TK_LEFT_SHIFT_ASSIGN, offset: 0, length: 7 });
});

test("next returns TK_ASSIGN", () => {
	expect(next("=", 0)).toEqual({ type: TK_ASSIGN, offset: 0, length: 1 });
});

test("next returns TK_EQUALS", () => {
	expect(next("==", 0)).toEqual({ type: TK_EQUALS, offset: 0, length: 2 });
	expect(next("=\\\n=", 0)).toEqual({ type: TK_EQUALS, offset: 0, length: 4 });
});

test("next returns TK_GREATER_THAN", () => {
	expect(next(">", 0)).toEqual({ type: TK_GREATER_THAN, offset: 0, length: 1 });
});

test("next returns TK_GREATER_THAN_OR_EQUAL", () => {
	expect(next(">=", 0)).toEqual({ type: TK_GREATER_THAN_OR_EQUAL, offset: 0, length: 2 });
	expect(next(">\\\n=", 0)).toEqual({ type: TK_GREATER_THAN_OR_EQUAL, offset: 0, length: 4 });
});

test("next returns TK_RIGHT_SHIFT", () => {
	expect(next(">>", 0)).toEqual({ type: TK_RIGHT_SHIFT, offset: 0, length: 2 });
	expect(next(">\\\n>", 0)).toEqual({ type: TK_RIGHT_SHIFT, offset: 0, length: 4 });
});

test("next returns TK_RIGHT_SHIFT_ASSIGN", () => {
	expect(next(">>=", 0)).toEqual({ type: TK_RIGHT_SHIFT_ASSIGN, offset: 0, length: 3 });
	expect(next(">\\\n>\\\n=", 0)).toEqual({ type: TK_RIGHT_SHIFT_ASSIGN, offset: 0, length: 7 });
});

test("next returns TK_LEFT_BRACKET", () => {
	expect(next("[", 0)).toEqual({ type: TK_LEFT_BRACKET, offset: 0, length: 1 });
	expect(next("??(", 0)).toEqual({ type: TK_LEFT_BRACKET, offset: 0, length: 3 });
});

test("next returns TK_RIGHT_BRACKET", () => {
	expect(next("]", 0)).toEqual({ type: TK_RIGHT_BRACKET, offset: 0, length: 1 });
	expect(next("??)", 0)).toEqual({ type: TK_RIGHT_BRACKET, offset: 0, length: 3 });
});

test("next returns TK_XOR", () => {
	expect(next("^", 0)).toEqual({ type: TK_XOR, offset: 0, length: 1 });
	expect(next("??'", 0)).toEqual({ type: TK_XOR, offset: 0, length: 3 });
});

test("next returns TK_XOR_ASSIGN", () => {
	expect(next("^=", 0)).toEqual({ type: TK_XOR_ASSIGN, offset: 0, length: 2 });
	expect(next("^\\\n=", 0)).toEqual({ type: TK_XOR_ASSIGN, offset: 0, length: 4 });
	expect(next("??'=", 0)).toEqual({ type: TK_XOR_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_LEFT_BRACE", () => {
	expect(next("{", 0)).toEqual({ type: TK_LEFT_BRACE, offset: 0, length: 1 });
	expect(next("??<", 0)).toEqual({ type: TK_LEFT_BRACE, offset: 0, length: 3 });
});

test("next returns TK_RIGHT_BRACE", () => {
	expect(next("}", 0)).toEqual({ type: TK_RIGHT_BRACE, offset: 0, length: 1 });
	expect(next("??>", 0)).toEqual({ type: TK_RIGHT_BRACE, offset: 0, length: 3 });
});

test("next returns TK_BITWISE_OR", () => {
	expect(next("|", 0)).toEqual({ type: TK_BITWISE_OR, offset: 0, length: 1 });
});

test("next returns TK_BITWISE_OR_ASSIGN", () => {
	expect(next("|=", 0)).toEqual({ type: TK_BITWISE_OR_ASSIGN, offset: 0, length: 2 });
	expect(next("|\\\n=", 0)).toEqual({ type: TK_BITWISE_OR_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_LOGICAL_OR", () => {
	expect(next("||", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 2 });
	expect(next("|\\\n|", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 4 });
});

test("next returns TK_BITWISE_OR", () => {
	expect(next("|", 0)).toEqual({ type: TK_BITWISE_OR, offset: 0, length: 1 });
	expect(next("??!", 0)).toEqual({ type: TK_BITWISE_OR, offset: 0, length: 3 });
});

test("next returns TK_LOGICAL_OR", () => {
	expect(next("||", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 2 });
	expect(next("|\\\n|", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 4 });
	expect(next("??!??!", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 6 });
	expect(next("??!|", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 4 });
	expect(next("|??!", 0)).toEqual({ type: TK_LOGICAL_OR, offset: 0, length: 4 });
});

test("next returns TK_BITWISE_OR_ASSIGN", () => {
	expect(next("|=", 0)).toEqual({ type: TK_BITWISE_OR_ASSIGN, offset: 0, length: 2 });
	expect(next("|\\\n=", 0)).toEqual({ type: TK_BITWISE_OR_ASSIGN, offset: 0, length: 4 });
	expect(next("??!=", 0)).toEqual({ type: TK_BITWISE_OR_ASSIGN, offset: 0, length: 4 });
});

test("next returns TK_BITWISE_NOT", () => {
	expect(next("~", 0)).toEqual({ type: TK_BITWISE_NOT, offset: 0, length: 1 });
	expect(next("??-", 0)).toEqual({ type: TK_BITWISE_NOT, offset: 0, length: 3 });
});

test("next returns TK_CHARACTER", () => {
	expect(next("'a'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 3, character: 97, characters: null, wide: false });
	expect(next("L'a'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 97, characters: null, wide: true });
	expect(next("'\\0'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 0, characters: null, wide: false });
	expect(next("L'\\0'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 0, characters: null, wide: true });
	expect(next("'??/0'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 6, character: 0, characters: null, wide: false });
	expect(next("L'??/0'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 7, character: 0, characters: null, wide: true });
	expect(next("'\\123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 6, character: 83, characters: null, wide: false });
	expect(next("L'\\123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 7, character: 83, characters: null, wide: true });
	expect(next("'??/123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 8, character: 83, characters: null, wide: false });
	expect(next("L'??/123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 9, character: 83, characters: null, wide: true });
	expect(next("'\\x123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 7, character: 0x123, characters: null, wide: false });
	expect(next("L'\\x123'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 8, character: 0x123, characters: null, wide: true });
	expect(next("'\\xFF'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 6, character: 0xFF, characters: null, wide: false });
	expect(next("L'\\xFF'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 7, character: 0xFF, characters: null, wide: true });
	expect(next("'😀'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 0x1F600, characters: null, wide: false });
	expect(next("L'😀'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 0x1F600, characters: null, wide: true });
	expect(next("'\\a'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 7, characters: null, wide: false });
	expect(next("L'\\a'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 7, characters: null, wide: true });
	expect(next("'\\b'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 8, characters: null, wide: false });
	expect(next("L'\\b'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 8, characters: null, wide: true });
	expect(next("'\\f'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 12, characters: null, wide: false });
	expect(next("L'\\f'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 12, characters: null, wide: true });
	expect(next("'\\n'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 10, characters: null, wide: false });
	expect(next("L'\\n'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 10, characters: null, wide: true });
	expect(next("'\\r'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 13, characters: null, wide: false });
	expect(next("L'\\r'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 13, characters: null, wide: true });
	expect(next("'\\t'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 9, characters: null, wide: false });
	expect(next("L'\\t'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 9, characters: null, wide: true });
	expect(next("'\\v'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 11, characters: null, wide: false });
	expect(next("L'\\v'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 11, characters: null, wide: true });
	expect(next("'\\''", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 39, characters: null, wide: false });
	expect(next("L'\\''", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 39, characters: null, wide: true });
	expect(next("'\\\"'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 34, characters: null, wide: false });
	expect(next("L'\\\"'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 34, characters: null, wide: true });
	expect(next("'\\?'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: 63, characters: null, wide: false });
	expect(next("L'\\?'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 63, characters: null, wide: true });

	expect(next("'ab'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 4, character: -1, characters: [97, 98], wide: false });
	expect(next("L'ab'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: -1, characters: [97, 98], wide: true });
	expect(next("'a\\142c'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 8, character: -1, characters: [97, 98, 99], wide: false });
	expect(next("L'a\\142c'", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 9, character: -1, characters: [97, 98, 99], wide: true });
	expect(next("'??='", 0)).toEqual({ type: TK_CHARACTER, offset: 0, length: 5, character: 0x23, characters: null, wide: false });
});

test("next returns TK_STRING", () => {
	expect(next('""', 0)).toEqual({ type: TK_STRING, offset: 0, length: 2, value: "", wide: false });
	expect(next('"ABC"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 5, value: "ABC", wide: false });
	expect(next('L""', 0)).toEqual({ type: TK_STRING, offset: 0, length: 3, value: "", wide: true });
	expect(next('L"ABC"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 6, value: "ABC", wide: true });
	expect(next('"😀"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 4, value: "😀", wide: false });
	expect(next('"A\\142C"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 8, value: "AbC", wide: false });
	expect(next('"A\\x1F600"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 10, value: "A😀", wide: false });
	expect(next('"\\a\\b\\f\\n\\r\\t\\v"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 16, value: "\x07\b\f\n\r\t\v", wide: false });
	expect(next('"\\\\\\\'\\"\\?"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 10, value: "\\'\"?", wide: false });
	expect(next('"??/n"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 6, value: "\n", wide: false });
	expect(next('"A\\\nBC"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 7, value: "ABC", wide: false });
	expect(next('L"AB??/\r\nC"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 11, value: "ABC", wide: true });
	expect(next('"\\x4\\\n1"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 8, value: "A", wide: false });
	expect(next('L\\\n"ABC"', 0)).toEqual({ type: TK_STRING, offset: 0, length: 8, value: "ABC", wide: true });
	expect(next('"??="', 0)).toEqual({ type: TK_STRING, offset: 0, length: 5, value: "#", wide: false });
});

test("next returns TK_EOF", () => {
	expect(next("", 0)).toEqual({ type: TK_EOF, offset: 0, length: 0 });
	expect(next("abcdefg", 7)).toEqual({ type: TK_EOF, offset: 7, length: 0 });
	expect(next("\\\n", 0)).toEqual({ type: TK_EOF, offset: 0, length: 2 });
	expect(next("\\\r", 0)).toEqual({ type: TK_EOF, offset: 0, length: 2 });
	expect(next("\\\r\n", 0)).toEqual({ type: TK_EOF, offset: 0, length: 3 });
	expect(next("??/\n", 0)).toEqual({ type: TK_EOF, offset: 0, length: 4 });
	expect(next("??/\r", 0)).toEqual({ type: TK_EOF, offset: 0, length: 4 });
	expect(next("??/\r\n", 0)).toEqual({ type: TK_EOF, offset: 0, length: 5 });
});

test("next_include returns TK_HEADER_NAME", () => {
	expect(next_include("<stdio.h>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 9, value: "stdio.h", local: false });
	expect(next_include('"local/path.h"', 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 14, value: "local/path.h", local: true });
	expect(next_include("<>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 2, value: "", local: false });
	expect(next_include('""', 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 2, value: "", local: true });
	expect(next_include("\\\n<local.h>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 11, value: "local.h", local: false });
	expect(next_include("<local\\\n/path.h>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 16, value: "local/path.h", local: false });
	expect(next_include("<local??/\n/path.h>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 18, value: "local/path.h", local: false });
	expect(next_include("<hash??=table>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 14, value: "hash#table", local: false });
	expect(next_include("<foo/*comment*/bar>", 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 19, value: "foo/*comment*/bar", local: false });
	expect(next_include('"foo\\bar"', 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 9, value: "foo\\bar", local: true });
	expect(next_include('"foo\\"bar"', 0)).toEqual({ type: TK_HEADER_NAME, offset: 0, length: 6, value: "foo\\", local: true });
});

test("next_include falls back to ordinary preprocessing tokens", () => {
	expect(next_include("HEADER", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 6, id: "HEADER" });
	expect(next_include(" <stdio.h>", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next_include("L<stdio.h>", 0)).toEqual({ type: TK_IDENTIFIER, offset: 0, length: 1, id: "L" });
});

test("next_include reports malformed header names as TK_NONE", () => {
	expect(next_include("<stdio.h", 0)).toEqual({ type: TK_NONE, offset: 0, length: 8 });
	expect(next_include('"local.h\nrest', 0)).toEqual({ type: TK_NONE, offset: 0, length: 9 });
});