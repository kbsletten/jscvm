import { test, expect } from 'vitest';
import {
	next,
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
	TK_NUMBER,
	TK_INTEGER,
	TK_FLOATING_POINT,
} from './tokenizer';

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

test("next returns TK_COMMENT", () => {
	expect(next("/* comment */", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 13 });
	expect(next("/* multi\nline */", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 16 });
	expect(next("/\\\n* comment *\\\n/", 0)).toEqual({ type: TK_COMMENT, offset: 0, length: 17 });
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

test("next returns TK_NUMBER", () => {
	expect(next("123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 3, value: 123, unsigned: false, long: false });
	expect(next("123u", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 123, unsigned: true, long: false });
	expect(next("123l", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 123, unsigned: false, long: true });
	expect(next("123UL", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 123, unsigned: true, long: true });
	expect(next("123LU", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 123, unsigned: true, long: true });
	expect(next("0123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 4, value: 83, unsigned: false, long: false });
	expect(next("0x123", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 5, value: 0x123, unsigned: false, long: false });
	expect(next("1.2", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 3, value: 1.2, float: false, long: false });
	expect(next("1.2e3", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 5, value: 1.2e3, float: false, long: false });
	expect(next("1.2e-3", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 6, value: 1.2e-3, float: false, long: false });
	expect(next("1.2f", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 1.2, float: true, long: false });
	expect(next("1.2l", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 1.2, float: false, long: true });
	expect(next("1.2FL", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 5, value: 1.2, float: true, long: true });
	expect(next("1.2LF", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 5, value: 1.2, float: true, long: true });
	expect(next(".123", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 4, value: 0.123, float: false, long: false });
	expect(next("9007199254740991", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 9007199254740991, unsigned: false, long: false });
	expect(next("9007199254740993", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 9007199254740993n, unsigned: false, long: false });
	expect(next("0377777777777777777", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 19, value: 0o377777777777777777, unsigned: false, long: false });
	expect(next("0400000000000000001", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 19, value: 0o0400000000000000001n, unsigned: false, long: false });
	expect(next("0x1fffffffffffff", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 0x1fffffffffffff, unsigned: false, long: false });
	expect(next("0x20000000000001", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 16, value: 0x20000000000001n, unsigned: false, long: false });
	expect(next("9007199254740991.", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 17, value: 9007199254740991, float: false, long: false });
	expect(next("9007199254740993.", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 17, value: 9007199254740992, float: false, long: false });
	expect(next("1\\\n2\\\nu\\\nl", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 10, value: 12, unsigned: true, long: true });
	expect(next("1\\\n2\\\nL\\\nU", 0)).toEqual({ type: TK_INTEGER, offset: 0, length: 10, value: 12, unsigned: true, long: true });
	expect(next("1\\\n.\\\n2\\\ne\\\n+\\\n3\\\nf", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 19, value: 1.2e+3, float: true, long: false });
	expect(next("1\\\n.\\\n2\\\ne\\\n-\\\n3\\\nl", 0)).toEqual({ type: TK_FLOATING_POINT, offset: 0, length: 19, value: 1.2e-3, float: false, long: true });
});