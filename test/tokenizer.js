import { tokenize } from '../dist/index.js';

function testString(name, source) {
	const start = performance.now();
	let count = 0;
	let last_index = -1;
	for (const token of tokenize(source)) {
		count++;
		if (token.index <= last_index) {
			throw new Error(`Token index out of order: ${token.index} <= ${last_index}`);
		}
		last_index = token.index;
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
testString("identifiers", "abcdefg\n".repeat(10_000_000));
testString("splices", " \\\n ??/\\\n".repeat(10_000_000));