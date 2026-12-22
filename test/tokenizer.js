import { tokenize } from '../dist/index.js';

function testString(name, source) {
	const start = performance.now();
	let count = 0;
	for (const token of tokenize(source)) {
		count++;
	}
	const end = performance.now();
	const elapsed = end - start;
	let rate = Math.floor(source.length / elapsed * 1000);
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
	console.log(`[${name}] ${count} ${rate}${unit}/s`);
}

testString("newlines", "\n".repeat(10_000_000));
testString("comments", "/* * */\n".repeat(10_000_000));
testString("identifiers", "abcdefg\n".repeat(10_000_000));
testString("keywords", "if define do for int auto case char else enum goto line long void break const elif".repeat(1_000_000));
testString("splices", " a\\\nb ??/\\\n".repeat(10_000_000));
testString("function", `int hash(const char *str, int start, int end) {
	int h = 0x811c9dc5;
	int i;
	for (i = start; i < end; i++) {
		h ^= str[i];
		h = h * 0x01000193;
  	}
  	return h >>> 0;
}
`.repeat(1_000_000));