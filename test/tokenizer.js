import { tokenize } from '../dist/index.js';

function formatRate(rate) {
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
	return `${rate}${unit}/s`;
}

function testString(name, source) {
	let rates = [];
	for (let i = 0; i < 3; i++) {
		let count = 0;
		for (const token of tokenize(source)) {
			count++;
		}
	}
	for (let i = 0; i < 7; i++) {
		const start = performance.now();
		let count = 0;
		for (const token of tokenize(source)) {
			count++;
		}
		const end = performance.now();
		const elapsed = end - start;

		rates.push(source.length / elapsed * 1000);
	}

	const min = Math.min(...rates);
	const max = Math.max(...rates);
	const med = rates.sort((a, b) => a - b)[3];

	console.log(`[${name}] min: ${formatRate(min)} max: ${formatRate(max)} med: ${formatRate(med)}`);
}

testString("newlines", "\n".repeat(10_000_000));
testString("comments", "/* * */\n".repeat(10_000_000));
testString("identifiers", "a ab abc abcd abcde abcdef abcdefg abcdefgh abcdefghi\n".repeat(1_000_000));
testString("keywords", "if define do for int auto case char else enum goto line long void break const elif".repeat(1_000_000));
testString("splices", " a\\\nb ??/\\\n".repeat(10_000_000));
testString("numbers", "123 0123 0x123 1.23 .123".repeat(10_000_000));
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