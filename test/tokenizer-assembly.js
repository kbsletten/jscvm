import { tokenizer } from "../dist/tokenizer.js";

class AssemblyTokenStore {
	tokens = 0;

	add() {}
}

class AssemblyStringPool {
	strings = [];

	keyword() {}

	intern() {
		return 43;
	}
}

const source = `
#define VALUE 0x2a
static int parse(const char *text, unsigned long count) {
	return text[0] == 'a' ? count + VALUE : count - 1;
}
`;

const store = new AssemblyTokenStore();
const pool = new AssemblyStringPool();

for (let i = 0; i < 100; i++) {
	tokenizer(store, pool, source);
}

%OptimizeFunctionOnNextCall(tokenizer);
tokenizer(store, pool, source);
