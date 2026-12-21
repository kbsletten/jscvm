import { test, expect } from 'vitest';
import { next, TK_COMMENT, TK_EOF, TK_ID, TK_IF, TK_WHITESPACE } from './tokenizer';

test("next returns TK_EOF", () => {
	expect(next("", 0)).toEqual({ type: TK_EOF, offset: 0, length: 0 });
	expect(next("abcdefg", 7)).toEqual({ type: TK_EOF, offset: 7, length: 0 });
	expect(next("\\\n", 0)).toEqual({ type: TK_EOF, offset: 0, length: 2 });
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

test("next returns TK_ID", () => {
	expect(next("abc", 0)).toEqual({ type: TK_ID, offset: 0, length: 3, id: "abc" });
	expect(next("_abc", 0)).toEqual({ type: TK_ID, offset: 0, length: 4, id: "_abc" });
	expect(next("ABC", 0)).toEqual({ type: TK_ID, offset: 0, length: 3, id: "ABC" });
	expect(next("\\\na\\\n", 0)).toEqual({ type: TK_ID, offset: 0, length: 5, id: "a" });
});

test("next returns TK_IF", () => {
	expect(next("if", 0)).toEqual({ type: TK_IF, offset: 0, length: 2 });
	expect(next("i\\\nf", 0)).toEqual({ type: TK_IF, offset: 0, length: 4 });
});