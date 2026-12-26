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
	let count = 0;

	source = source.repeat(Math.ceil(10_000_000 / source.length));
	for (let i = 0; i < 3; i++) {
		for (const token of tokenize(source)) {
			count++;
		}
	}
	for (let i = 0; i < 7; i++) {
		const start = performance.now();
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

	console.log(`[${name}] ${count} min: ${formatRate(min)} max: ${formatRate(max)} med: ${formatRate(med)}`);
}

testString("newlines", "\n");
testString("comments", "/* * */\n");
testString("identifiers", "a ab abc abcd abcde abcdef abcdefg abcdefgh abcdefghi\n");
testString("keywords", "if define do for int auto case char else enum goto line long void break const elif");
testString("splices", " a\\\nb ??/\\\n");
testString("numbers", "123 0123 0x123 1.23 .123");
testString("function", `int hash(const char *str, int start, int end) {
	int h = 0x811c9dc5;
	int i;
	for (i = start; i < end; i++) {
		h ^= str[i];
		h = h * 0x01000193;
  	}
  	return h >>> 0;
}
`);
testString("fizzbuzz", `for (int i = 1; i <= 100; i++) {
	if (i % 3 == 0 && i % 5 == 0) {
		printf("FizzBuzz\\n");
	} else if (i % 3 == 0) {
		printf("Fizz\\n");
	} else if (i % 5 == 0) {
		printf("Buzz\\n");
	} else {
		printf("%d\\n", i);
	}
}`);