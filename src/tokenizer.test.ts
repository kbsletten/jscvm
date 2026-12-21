import { test, expect } from 'vitest';
import { next, TK_EOF, TK_WHITESPACE } from './tokenizer';

test("next returns TK_EOF", () => {
	expect(next("", 0)).toEqual({ type: TK_EOF, offset: 0, length: 0 });
	expect(next("abcdefg", 7)).toEqual({ type: TK_EOF, offset: 7, length: 0 });
});

test("next returns TK_WHITESPACE", () => {
	expect(next(" ", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\t", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\n", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 1 });
	expect(next("\r\n", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 2 });
	expect(next(" \\\n ??/\n ", 0)).toEqual({ type: TK_WHITESPACE, offset: 0, length: 9 });
});
