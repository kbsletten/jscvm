const PP_HEADER_NAME = 1;
const PP_IDENTIFIER = 2;
const PP_KEYWORD = 3;
const PP_NUMBER = 4;
const PP_CHARACTER_CONSTANT = 5;
const PP_STRING_LITERAL = 6;
const PP_OPERATOR = 7;
const PP_OTHER = 8;

type PPTokenType =
    | typeof PP_HEADER_NAME
    | typeof PP_IDENTIFIER
    | typeof PP_KEYWORD
    | typeof PP_NUMBER
    | typeof PP_CHARACTER_CONSTANT
    | typeof PP_STRING_LITERAL
    | typeof PP_OPERATOR
    | typeof PP_OTHER
;

const KEY_AUTO = 0;
const KEY_BREAK = 1;
const KEY_CASE = 2;
const KEY_CHAR = 3;
const KEY_CONST = 4;
const KEY_CONTINUE = 5;
const KEY_DEFAULT = 6;
const KEY_DEFINE = 7;
const KEY_DEFINED = 8;
const KEY_DO = 9;
const KEY_DOUBLE = 10;
const KEY_ELIF = 11;
const KEY_ELSE = 12;
const KEY_ENDIF = 13;
const KEY_ENUM = 14;
const KEY_ERROR = 15;
const KEY_EXTERN = 16;
const KEY_FLOAT = 17;
const KEY_FOR = 18;
const KEY_GOTO = 19;
const KEY_IF = 20;
const KEY_IFDEF = 21;
const KEY_IFNDEF = 22;
const KEY_INCLUDE = 23;
const KEY_INT = 24;
const KEY_LINE = 25;
const KEY_LONG = 26;
const KEY_PRAGMA = 27;
const KEY_REGISTER = 28;
const KEY_RETURN = 29;
const KEY_SHORT = 30;
const KEY_SIGNED = 31;
const KEY_SIZEOF = 32;
const KEY_STATIC = 33;
const KEY_STRUCT = 34;
const KEY_SWITCH = 35;
const KEY_TYPEDEF = 36;
const KEY_UNDEF = 37;
const KEY_UNION = 38;
const KEY_UNSIGNED = 39;
const KEY_VOID = 40;
const KEY_VOLATILE = 41;
const KEY_WHILE = 42;

const KEY_COUNT = 43;

type Keyword =
    | typeof KEY_AUTO
    | typeof KEY_BREAK
    | typeof KEY_CASE
    | typeof KEY_CHAR
    | typeof KEY_CONST
    | typeof KEY_CONTINUE
    | typeof KEY_DEFAULT
    | typeof KEY_DEFINE
    | typeof KEY_DEFINED
    | typeof KEY_DO
    | typeof KEY_DOUBLE
    | typeof KEY_ELIF
    | typeof KEY_ELSE
    | typeof KEY_ENDIF
    | typeof KEY_ENUM
    | typeof KEY_ERROR
    | typeof KEY_EXTERN
    | typeof KEY_FLOAT
    | typeof KEY_FOR
    | typeof KEY_GOTO
    | typeof KEY_IF
    | typeof KEY_IFDEF
    | typeof KEY_IFNDEF
    | typeof KEY_INCLUDE
    | typeof KEY_INT
    | typeof KEY_LINE
    | typeof KEY_LONG
    | typeof KEY_PRAGMA
    | typeof KEY_REGISTER
    | typeof KEY_RETURN
    | typeof KEY_SHORT
    | typeof KEY_SIGNED
    | typeof KEY_SIZEOF
    | typeof KEY_STATIC
    | typeof KEY_STRUCT
    | typeof KEY_SWITCH
    | typeof KEY_TYPEDEF
    | typeof KEY_UNDEF
    | typeof KEY_UNION
    | typeof KEY_UNSIGNED
    | typeof KEY_VOID
    | typeof KEY_VOLATILE
    | typeof KEY_WHILE
;

const OP_EQUALS = 1;
const OP_DOUBLE = 2;
const OP_DOUBLE_EQUALS = 3;

const OP_PLUS = 1;
const OP_PLUS_ASSIGN = 2;
const OP_INCREMENT = 3;

const OP_MINUS = 4;
const OP_MINUS_ASSIGN = 5;
const OP_DECREMENT = 6;
const OP_SUBTRACT = OP_MINUS;
const OP_NEGATE = OP_MINUS;

const OP_AMPERSAND = 7;
const OP_BITWISE_AND_ASSIGN = 8;
const OP_LOGICAL_AND = 9;
const OP_BITWISE_AND = OP_AMPERSAND;
const OP_ADDRESS_OF = OP_AMPERSAND;

const OP_BITWISE_OR = 10;
const OP_BITWISE_OR_ASSIGN = 11;
const OP_LOGICAL_OR = 12;

const OP_LESS_THAN = 13;
const OP_LESS_THAN_OR_EQUAL = 14;
const OP_LEFT_SHIFT = 15;
const OP_LEFT_SHIFT_ASSIGN = 16;

const OP_GREATER_THAN = 17;
const OP_GREATER_THAN_OR_EQUAL = 18;
const OP_RIGHT_SHIFT = 19;
const OP_RIGHT_SHIFT_ASSIGN = 20;

const OP_LOGICAL_NOT = 21;
const OP_NOT_EQUAL = 22;

const OP_MODULO = 23;
const OP_MODULO_ASSIGN = 24;

const OP_ASTERISK = 25;
const OP_MULTIPLY_ASSIGN = 26;
const OP_MULTIPLY = OP_ASTERISK;
const OP_DEREFERENCE = OP_ASTERISK;

const OP_ASSIGN = 27;
const OP_EQUAL = 28;

const OP_XOR = 29;
const OP_XOR_ASSIGN = 30;

const OP_DIVIDE = 31;
const OP_DIVIDE_ASSIGN = 32;

const OP_STRINGIZE = 33;
const OP_BITWISE_NOT = 34;
const OP_CONCAT = 35;

const OP_PERIOD = 36;
const OP_QUESTION = 37;
const OP_COLON = 38;
const OP_ELLIPSIS = 39;

const OP_LEFT_BRACKET = 40;
const OP_RIGHT_BRACKET = 41;
const OP_LEFT_PAREN = 42;
const OP_RIGHT_PAREN = 43;
const OP_LEFT_BRACE = 44;
const OP_RIGHT_BRACE = 45;
const OP_SEMICOLON = 46;
const OP_COMMA = 47;
const OP_ARROW = 48;

const OP_COUNT = 49;

type Operator =
    | typeof OP_PLUS
    | typeof OP_PLUS_ASSIGN
    | typeof OP_INCREMENT
    | typeof OP_MINUS
    | typeof OP_MINUS_ASSIGN
    | typeof OP_DECREMENT
    | typeof OP_AMPERSAND
    | typeof OP_BITWISE_AND_ASSIGN
    | typeof OP_LOGICAL_AND
    | typeof OP_BITWISE_OR
    | typeof OP_BITWISE_OR_ASSIGN
    | typeof OP_LOGICAL_OR
    | typeof OP_LESS_THAN
    | typeof OP_LESS_THAN_OR_EQUAL
    | typeof OP_LEFT_SHIFT
    | typeof OP_LEFT_SHIFT_ASSIGN
    | typeof OP_GREATER_THAN
    | typeof OP_GREATER_THAN_OR_EQUAL
    | typeof OP_RIGHT_SHIFT
    | typeof OP_RIGHT_SHIFT_ASSIGN
    | typeof OP_LOGICAL_NOT
    | typeof OP_NOT_EQUAL
    | typeof OP_MODULO
    | typeof OP_MODULO_ASSIGN
    | typeof OP_ASTERISK
    | typeof OP_MULTIPLY_ASSIGN
    | typeof OP_ASSIGN
    | typeof OP_EQUAL
    | typeof OP_XOR
    | typeof OP_XOR_ASSIGN
    | typeof OP_DIVIDE
    | typeof OP_DIVIDE_ASSIGN
    | typeof OP_STRINGIZE
    | typeof OP_BITWISE_NOT
    | typeof OP_CONCAT
    | typeof OP_PERIOD
    | typeof OP_QUESTION
    | typeof OP_COLON
    | typeof OP_ELLIPSIS
    | typeof OP_LEFT_BRACKET
    | typeof OP_RIGHT_BRACKET
    | typeof OP_LEFT_PAREN
    | typeof OP_RIGHT_PAREN
    | typeof OP_LEFT_BRACE
    | typeof OP_RIGHT_BRACE
    | typeof OP_SEMICOLON
    | typeof OP_COMMA
    | typeof OP_ARROW
;

type Token =
    | { type: typeof PP_HEADER_NAME, value: number, offset: number, length: number }
    | { type: typeof PP_IDENTIFIER, value: number, offset: number, length: number }
    | { type: typeof PP_KEYWORD, value: Keyword, offset: number, length: number }
    | { type: typeof PP_CHARACTER_CONSTANT, value: number, offset: number, length: number }
    | { type: typeof PP_NUMBER, value: number, offset: number, length: number }
    | { type: typeof PP_STRING_LITERAL, value: number, offset: number, length: number }
    | { type: typeof PP_OPERATOR, value: Operator, offset: number, length: number }
    | { type: typeof PP_OTHER, value: number, offset: number, length: number }
;

interface TokenStore {
    readonly tokens: number;

    add(type: typeof PP_HEADER_NAME, value: number, offset: number, length: number): void;
    add(type: typeof PP_IDENTIFIER, value: number, offset: number, length: number): void;
    add(type: typeof PP_KEYWORD, value: Keyword, offset: number, length: number): void;
    add(type: typeof PP_CHARACTER_CONSTANT, value: number, offset: number, length: number): void;
    add(type: typeof PP_NUMBER, value: number, offset: number, length: number): void;
    add(type: typeof PP_STRING_LITERAL, value: number, offset: number, length: number): void;
    add(type: typeof PP_OPERATOR, value: Operator, offset: number, length: number): void;
    add(type: typeof PP_OTHER, value: number, offset: number, length: number): void;

    add(type: PPTokenType, value: number, offset: number, length: number): void;

    type(i: number): PPTokenType;
    value(i: number): number;
    offset(i: number): number;
    length(i: number): number;

    debug(): Array<Token>;
}

const FNV_OFFSET = 0x811c9dc5 | 0;
const FNV_PRIME = 0x01000193 | 0;

function hash_string(source: string, offset: number, i: number): number {
    let hash = FNV_OFFSET;
    for (let k = offset; k < i; k++) hash = Math.imul(hash ^ source.charCodeAt(k), FNV_PRIME);
    return hash;
}

class HashTable {
    #table: Int32Array;
    #mask: number;

    constructor(size: number = 4096) {
        this.#table = new Int32Array(2 * size);
        this.#mask = size - 1;
    }

    mask(): number {
        return this.#mask;
    }

    add(hash: number, index: number): void {
        let slot = hash & this.#mask;
        while (this.#table[2 * slot + 1] ?? 0 !== 0) {
            slot = (slot + 1) & this.#mask;
        }
        this.#table[2 * slot] = hash;
        this.#table[2 * slot + 1] = index + 1;
    }

    hash(slot: number): number {
        const hash = this.#table[2 * (slot & this.#mask)];
        if (hash === undefined) throw new Error("Hash not found");
        return hash;
    }

    index(slot: number): number {
        const index = this.#table[2 * (slot & this.#mask) + 1];
        if (index === undefined) throw new Error("Index not found");
        return index - 1;
    }

    grow(): void {
        const old = this.#table;
        this.#table = new Int32Array(old.length * 2);
        this.#mask = this.#table.length / 2 - 1;
        for (let slot = 0; slot < old.length / 2; slot++) {
            const hash = old[2 * slot];
            const index = old[2 * slot + 1];
            if (index === undefined || hash === undefined) throw new Error("Invalid old table entry");
            if (index === 0) continue;
            let newSlot = hash & this.#mask;
            while (this.#table[2 * newSlot + 1] !== 0) {
                newSlot = (newSlot + 1) & this.#mask;
            }
            this.#table[2 * newSlot] = hash;
            this.#table[2 * newSlot + 1] = index;
        }
    }
}

const C_TAB = 0x09;
const C_LINE_FEED = 0x0A;
const C_VERTICAL_TAB = 0x0B;
const C_FORM_FEED = 0x0C;
const C_CARRIAGE_RETURN = 0x0D;
const C_SPACE = 0x20;
const C_EXCLAMATION = 0x21;
const C_QUOTE = 0x22;
const C_HASH = 0x23;
const C_PERCENT = 0x25;
const C_AMPERSAND = 0x26;
const C_APOSTROPHE = 0x27;
const C_LPAREN = 0x28;
const C_RPAREN = 0x29;
const C_ASTERISK = 0x2A;
const C_PLUS = 0x2B;
const C_COMMA = 0x2C;
const C_HYPHEN = 0x2D;
const C_PERIOD = 0x2E;
const C_SLASH = 0x2F;
const C_ZERO = 0x30;
const C_ONE = 0x31;
const C_TWO = 0x32;
const C_THREE = 0x33;
const C_FOUR = 0x34;
const C_FIVE = 0x35;
const C_SIX = 0x36;
const C_SEVEN = 0x37;
const C_EIGHT = 0x38;
const C_NINE = 0x39;
const C_COLON = 0x3A;
const C_SEMICOLON = 0x3B;
const C_LESS = 0x3C;
const C_EQUALS = 0x3D;
const C_GREATER = 0x3E;
const C_QUESTION = 0x3F;
const C_CAPITAL_A = 0x41;
const C_CAPITAL_B = 0x42;
const C_CAPITAL_C = 0x43;
const C_CAPITAL_D = 0x44;
const C_CAPITAL_E = 0x45;
const C_CAPITAL_F = 0x46;
const C_CAPITAL_G = 0x47;
const C_CAPITAL_H = 0x48;
const C_CAPITAL_I = 0x49;
const C_CAPITAL_J = 0x4A;
const C_CAPITAL_K = 0x4B;
const C_CAPITAL_L = 0x4C;
const C_CAPITAL_M = 0x4D;
const C_CAPITAL_N = 0x4E;
const C_CAPITAL_O = 0x4F;
const C_CAPITAL_P = 0x50;
const C_CAPITAL_Q = 0x51;
const C_CAPITAL_R = 0x52;
const C_CAPITAL_S = 0x53;
const C_CAPITAL_T = 0x54;
const C_CAPITAL_U = 0x55;
const C_CAPITAL_V = 0x56;
const C_CAPITAL_W = 0x57;
const C_CAPITAL_X = 0x58;
const C_CAPITAL_Y = 0x59;
const C_CAPITAL_Z = 0x5A;
const C_LBRACKET = 0x5B;
const C_BACKSLASH = 0x5C;
const C_RBRACKET = 0x5D;
const C_CARET = 0x5E;
const C_UNDERSCORE = 0x5F;
const C_SMALL_A = 0x61;
const C_SMALL_B = 0x62;
const C_SMALL_C = 0x63;
const C_SMALL_D = 0x64;
const C_SMALL_E = 0x65;
const C_SMALL_F = 0x66;
const C_SMALL_G = 0x67;
const C_SMALL_H = 0x68;
const C_SMALL_I = 0x69;
const C_SMALL_J = 0x6A;
const C_SMALL_K = 0x6B;
const C_SMALL_L = 0x6C;
const C_SMALL_M = 0x6D;
const C_SMALL_N = 0x6E;
const C_SMALL_O = 0x6F;
const C_SMALL_P = 0x70;
const C_SMALL_Q = 0x71;
const C_SMALL_R = 0x72;
const C_SMALL_S = 0x73;
const C_SMALL_T = 0x74;
const C_SMALL_U = 0x75;
const C_SMALL_V = 0x76;
const C_SMALL_W = 0x77;
const C_SMALL_X = 0x78;
const C_SMALL_Y = 0x79;
const C_SMALL_Z = 0x7A;
const C_LBRACE = 0x7B;
const C_BAR = 0x7C;
const C_RBRACE = 0x7D;
const C_TILDE = 0x7E;

const KEYWORDS = [
    "auto",
    "break",
    "case",
    "char",
    "const",
    "continue",
    "default",
    "define",
    "defined",
    "do",
    "double",
    "elif",
    "else",
    "endif",
    "enum",
    "error",
    "extern",
    "float",
    "for",
    "goto",
    "if",
    "ifdef",
    "ifndef",
    "include",
    "int",
    "line",
    "long",
    "pragma",
    "register",
    "return",
    "short",
    "signed",
    "sizeof",
    "static",
    "struct",
    "switch",
    "typedef",
    "undef",
    "union",
    "unsigned",
    "void",
    "volatile",
    "while",
];

const keywordHash = new HashTable(256);
KEYWORDS.forEach((kw, i) => keywordHash.add(hash_string(kw, 0, kw.length), i));

function tokenizer(store: TokenStore, pool: StringPool, source: string) {
    const ST_INITIAL = 0;
    const ST_NEWLINE = 1;
    const ST_PREPROCESSOR = 2;
    const ST_INCLUDE = 3;
    
	let i = 0;
    let skip_index;
	let state = ST_NEWLINE;
	while (i < source.length) {
		const offset = i;
		const c = source.charCodeAt(i++);
        let j = i;
		let type: PPTokenType = PP_OTHER;
        let value = 0;

		switch (c) {
		case C_LINE_FEED:
		case C_CARRIAGE_RETURN:
			state = ST_NEWLINE;
			
            /* continue into whitespace */

		case C_SPACE:
		case C_TAB:
		case C_VERTICAL_TAB:
		case C_FORM_FEED:
			while (i < source.length) {
				const d = source.charCodeAt(i);
                if (d === C_LINE_FEED || d === C_CARRIAGE_RETURN) {
                    state = ST_NEWLINE;
                    i++;
                    continue;
				} else if (d === C_SPACE || d >= C_TAB && d <= C_CARRIAGE_RETURN) {
					i++;
					continue;
				} else if (d === C_SLASH) {
					if (i + 1 < source.length && source.charCodeAt(i + 1) === C_ASTERISK) {
						i += 2;
						while (i < source.length) {
							const e = source.charCodeAt(i++);
							if (e === C_ASTERISK) {
								if (i < source.length && source.charCodeAt(i) === C_SLASH) {
									i++;
									break;
								}
							}
						}
						continue;
					}
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, i)) !== i) {
                        i = skip_index;
                        continue;
                    }
                }
                break;
			}

            /* restart the loop, skipping the whitespace */
			continue;

		case C_CAPITAL_L:
            if (i < source.length) {
                const d = source.charCodeAt(i);
                if (d === C_APOSTROPHE || d === C_QUOTE) {
                    i++;
                    type = d === C_APOSTROPHE ? PP_CHARACTER_CONSTANT : PP_STRING_LITERAL;
                    state = ST_INITIAL;
                    while (i < source.length) {
                        const e = source.charCodeAt(i++);
                        if (e === C_BACKSLASH) {
                            if (i < source.length) {
                                i++;
                            }
                        } else if (e === d) {
                            break;
                        }
                    }
                    break;
                }
            }

            /* continue into identifier */

		case C_UNDERSCORE:
		case C_CAPITAL_A:
		case C_CAPITAL_B:
		case C_CAPITAL_C:
		case C_CAPITAL_D:
		case C_CAPITAL_E:
		case C_CAPITAL_F:
		case C_CAPITAL_G:
		case C_CAPITAL_H:
		case C_CAPITAL_I:
		case C_CAPITAL_J:
		case C_CAPITAL_K:
		case C_CAPITAL_M:
		case C_CAPITAL_N:
		case C_CAPITAL_O:
		case C_CAPITAL_P:
		case C_CAPITAL_Q:
		case C_CAPITAL_R:
		case C_CAPITAL_S:
		case C_CAPITAL_T:
		case C_CAPITAL_U:
		case C_CAPITAL_V:
		case C_CAPITAL_W:
		case C_CAPITAL_X:
		case C_CAPITAL_Y:
		case C_CAPITAL_Z:
		case C_SMALL_A:
		case C_SMALL_B:
		case C_SMALL_C:
		case C_SMALL_D:
		case C_SMALL_E:
		case C_SMALL_F:
		case C_SMALL_G:
		case C_SMALL_H:
		case C_SMALL_I:
		case C_SMALL_J:
		case C_SMALL_K:
		case C_SMALL_L:
		case C_SMALL_M:
		case C_SMALL_N:
		case C_SMALL_O:
		case C_SMALL_P:
		case C_SMALL_Q:
		case C_SMALL_R:
		case C_SMALL_S:
		case C_SMALL_T:
		case C_SMALL_U:
		case C_SMALL_V:
		case C_SMALL_W:
		case C_SMALL_X:
		case C_SMALL_Y:
		case C_SMALL_Z:
            type = PP_IDENTIFIER;
            let contains_splice = false;
            let hash = Math.imul(FNV_OFFSET ^ c, FNV_PRIME);
			while (j < source.length) {
				const d = source.charCodeAt(j);
				if (d === C_UNDERSCORE || d >= C_CAPITAL_A && d <= C_CAPITAL_Z || d >= C_SMALL_A && d <= C_SMALL_Z || d >= C_ZERO && d <= C_NINE) {
					j = i = j + 1;
                    hash = Math.imul(hash ^ d, FNV_PRIME);
                    continue;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        contains_splice = true;
                        continue;
                    }
                }
                break;
			}
            let slot = hash;
            let index = keywordHash.index(slot);
            while (index !== -1) {
                if (hash === keywordHash.hash(slot)) {
                    const keyword = KEYWORDS[index];
                    if (keyword === undefined) throw new Error("Keyword not found in KEYWORDS array");
                    if (contains_splice ? splice_equals(source, offset, i, keyword) : i - offset === keyword.length && source.startsWith(keyword, offset)) {
                        type = PP_KEYWORD;
                        value = index;
                        break;
                    }
                }
                slot++;
                index = keywordHash.index(slot);
            }

            if (type === PP_IDENTIFIER) {
                value = pool.intern(source, offset, i, hash, contains_splice);
            }

            if (state == ST_PREPROCESSOR && value === KEY_INCLUDE) {
				state = ST_INCLUDE;
			} else {
				state = ST_INITIAL;
			}
			break;

		case C_PERIOD:
            type = PP_OPERATOR;
            value = OP_PERIOD;
            state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d >= C_ZERO && d <= C_NINE) {
                    type = PP_NUMBER;
                    value = 0;
                    j = i = j + 1;
                } else if (d === C_PERIOD) {
                    j++;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_PERIOD) {
                            j = i = j + 1;
                            value = OP_ELLIPSIS;
                        } else if (e === C_BACKSLASH || e === C_QUESTION) {
                            if ((skip_index = skip_splice(source, j)) !== j) {
                                j = skip_index;
                                continue;
                            }
                        }
                        break;
                    }
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                }
                break;
            }

            if (type !== PP_NUMBER) {
                break;
            }

			/* continue into number */

		case C_ZERO:
		case C_ONE:
		case C_TWO:
		case C_THREE:
		case C_FOUR:
		case C_FIVE:
		case C_SIX:
		case C_SEVEN:
		case C_EIGHT:
		case C_NINE:
			type = PP_NUMBER;
			state = ST_INITIAL;
			while (j < source.length) {
				const d = source.charCodeAt(j);
				if (d === C_PERIOD || d >= C_ZERO && d <= C_NINE) {
					j = i = j + 1;
				} else if (d === C_CAPITAL_E || d === C_SMALL_E) {
					j = i = j + 1;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_PLUS || e === C_HYPHEN) {
                            j = i = j + 1;
                        } else if (e === C_BACKSLASH || e === C_QUESTION) {
                            if ((skip_index = skip_splice(source, j)) !== j) {
                                j = skip_index;
                                continue;
                            }
                        }
                        break;
                    }
				} else if (d >= C_CAPITAL_A && d <= C_CAPITAL_Z || d >= C_SMALL_A && d <= C_SMALL_Z) {
					j = i = j + 1;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                    break;
                } else {
					break;
				}
			}
			break;

		case C_QUOTE:
			if (state === ST_INCLUDE) {
				type = PP_HEADER_NAME;
				state = ST_INITIAL;
				while (i < source.length) {
					const d = source.charCodeAt(i++);
					if (d === C_QUOTE) {
						break;
					}
				}
				break;
			}

			/* continue into string literal */

		case C_APOSTROPHE:
			type = c === C_APOSTROPHE ? PP_CHARACTER_CONSTANT : PP_STRING_LITERAL;
			state = ST_INITIAL;
			while (i < source.length) {
				const d = source.charCodeAt(i++);
				if (d === C_BACKSLASH) {
					if (i < source.length) {
						i++;
					}
				} else if (d === c) {
					break;
				}
			}
			break;

		case C_LPAREN:
			type = PP_OPERATOR;
			value = OP_LEFT_PAREN;
			state = ST_INITIAL;
			break;
		case C_RPAREN:
			type = PP_OPERATOR;
			value = OP_RIGHT_PAREN;
			state = ST_INITIAL;
			break;
		case C_COLON:
			type = PP_OPERATOR;
			value = OP_COLON;
			state = ST_INITIAL;
			break;
		case C_SEMICOLON:
			type = PP_OPERATOR;
			value = OP_SEMICOLON;
			state = ST_INITIAL;
			break;
		case C_COMMA:
			type = PP_OPERATOR;
			value = OP_COMMA;
			state = ST_INITIAL;
			break;
		case C_LBRACKET:
			type = PP_OPERATOR;
			value = OP_LEFT_BRACKET;
			state = ST_INITIAL;
			break;
		case C_RBRACKET:
			type = PP_OPERATOR;
			value = OP_RIGHT_BRACKET;
			state = ST_INITIAL;
			break;
		case C_LBRACE:
			type = PP_OPERATOR;
			value = OP_LEFT_BRACE;
			state = ST_INITIAL;
			break;
		case C_RBRACE:
			type = PP_OPERATOR;
			value = OP_RIGHT_BRACE;
			state = ST_INITIAL;
			break;
		case C_TILDE:
			type = PP_OPERATOR;
			value = OP_BITWISE_NOT;
			state = ST_INITIAL;
			break;

		case C_QUESTION:
            if (i + 1 < source.length && source.charCodeAt(i) === C_QUESTION) {
                const d = source.charCodeAt(i + 1);
                if (d === C_SLASH) {
                    if (i + 2 < source.length) {
                        const e = source.charCodeAt(i + 2);
                        if (e === C_LINE_FEED) {
                            i += 3;
                            /* line splice, skip the backslash and newline */
                            continue;
                        } else if (e === C_CARRIAGE_RETURN) {
                            if (i + 3 < source.length && source.charCodeAt(i + 3) === C_LINE_FEED) {
                                i += 4;
                                /* line splice, skip the backslash and newline */
                                continue;
                            }
                            i += 3;
                            /* line splice, skip the backslash and newline */
                            continue;
                        }
                    }
                    i += 2;
                    state = ST_INITIAL;
                    break;
                }
                switch (d) {
                case C_EQUALS:
                    type = PP_OPERATOR;
                    value = OP_STRINGIZE;
                    i += 2;
                    break;
                case C_APOSTROPHE:
                    type = PP_OPERATOR;
                    value = OP_QUESTION;
                    i += 2;
                    break;
                case C_LPAREN:
                    type = PP_OPERATOR;
                    value = OP_LEFT_BRACKET;
                    i += 2;
                    break;
                case C_RPAREN:
                    type = PP_OPERATOR;
                    value = OP_RIGHT_BRACKET;
                    i += 2;
                    break;
                case C_EXCLAMATION:
                    type = PP_OPERATOR;
                    value = OP_BITWISE_OR;
                    i += 2;
                    break;
                case C_LESS:
                    type = PP_OPERATOR;
                    value = OP_LEFT_BRACE;
                    i += 2;
                    break;
                case C_GREATER:
                    type = PP_OPERATOR;
                    value = OP_RIGHT_BRACE;
                    i += 2;
                    break;
                }
            }
            if (type === PP_OTHER) {
                type = PP_OPERATOR;
                value = OP_QUESTION;
            }
            state = ST_INITIAL;
			break;
        
        case C_BACKSLASH:
            if ((skip_index = skip_splice(source, i - 1)) !== i - 1) {
                i = skip_index;
                continue;
            }
            break;

		case C_HASH:
			type = PP_OPERATOR;
			value = OP_STRINGIZE;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_HASH) {
                    i = j + 1;
                    value = OP_CONCAT;
                    state = ST_INITIAL;
                } else if (d === C_QUESTION && j + 2 < source.length && source.charCodeAt(j + 1) === C_QUESTION && source.charCodeAt(j + 2) === C_EQUALS) {
                    i = j + 3;
                    value = OP_CONCAT;
                    state = ST_INITIAL;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                } else if (state === ST_NEWLINE) {
                    state = ST_PREPROCESSOR;
                } else {
                    state = ST_INITIAL;
                }
                break;
            }
			break;

        /* x, xx, or x= */
		case C_AMPERSAND:
		case C_BAR:
		case C_PLUS:
            type = PP_OPERATOR;
            value = c === C_PLUS ? OP_PLUS : c === C_AMPERSAND ? OP_AMPERSAND : OP_BITWISE_OR;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    i = j + 1;
                    value = value + OP_DOUBLE;
                } else if (d === C_EQUALS) {
                    i = j + 1;
                    value = value + OP_EQUALS;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                }
                break;
            }
			break;
		
		case C_HYPHEN:
            type = PP_OPERATOR;
			value = OP_MINUS;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
			    if (d === C_HYPHEN) {
                    i = j + 1;
			        value = value + OP_DOUBLE;
			    } else if (d === C_EQUALS) {
			        i = j + 1;
			        value = value + OP_EQUALS;
			    } else if (d === C_GREATER) {
			        i = j + 1;
			        value = OP_ARROW;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                }
                break;
            }
			break;	

		case C_LESS:
			if (state === ST_INCLUDE) {
				type = PP_HEADER_NAME;
				state = ST_INITIAL;
				while (i < source.length) {
					const d = source.charCodeAt(i++);
					if (d === C_GREATER) {
						break;
					}
				}
				break;
			}

			/* continue into less-than operator */

        /* x, xx, x=, or xx= */
		case C_GREATER:
			type = PP_OPERATOR;
			value = c === C_GREATER ? OP_GREATER_THAN : OP_LESS_THAN;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    j = i = j + 1;
                    value = (value + OP_DOUBLE) as PPTokenType;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_EQUALS) {
                            i = j + 1;
                            value = (value + OP_DOUBLE_EQUALS) as PPTokenType;
                        } else if (e === C_BACKSLASH || e === C_QUESTION) {
                            if ((skip_index = skip_splice(source, j)) !== j) {
                                j = skip_index;
                                continue;
                            }
                        }
                        break;
                    }
                } else if (d === C_EQUALS) {
                    i = j + 1;
                    value = (value + OP_EQUALS) as PPTokenType;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                }
                break;
            }
			break;

        /* x or x= */
		case C_EXCLAMATION:
		case C_PERCENT:
		case C_ASTERISK:
		case C_EQUALS:
        case C_CARET:
            type = PP_OPERATOR;
            value = c === C_EXCLAMATION ? OP_LOGICAL_NOT
                : c === C_PERCENT ? OP_MODULO
                : c === C_ASTERISK ? OP_ASTERISK
                : c === C_EQUALS ? OP_ASSIGN
                : OP_XOR;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    value = (value + OP_EQUALS) as PPTokenType;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                }
                break;
			}
			break;

		case C_SLASH:
            type = PP_OPERATOR;
            value = OP_DIVIDE;
            state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    value = (value + OP_EQUALS) as PPTokenType;
                } else if (d == C_ASTERISK) {
                    type = PP_OTHER;
                    while (i < source.length) {
                        const e = source.charCodeAt(i++);
                        if (e === C_ASTERISK) {
                            if (i < source.length && source.charCodeAt(i) === C_SLASH) {
                                i++;
                                break;
                            }
                        }
                    }
                    break;
                } else if ((d === C_BACKSLASH || d === C_QUESTION) && (skip_index = skip_splice(source, j)) !== j) {
                    j = skip_index;
                    continue;
                }
                break;
			}
            if (type === PP_OTHER) {
                continue;
            }
            break;

		default:
			state = ST_INITIAL;
			break;
		}
		store.add(type, value, offset, i - offset);
	}
}

function splice_equals(source: string, offset: number, i: number, str: string) {
    let j = offset, k = 0;
    let skip_index;
    while (j < i && k < str.length) {
        const c = source.charCodeAt(j);
        if (c === str.charCodeAt(k)) {    
            j++;
            k++;
        } else if ((c === C_BACKSLASH || c === C_QUESTION) && ((skip_index = skip_splice(source, j)) !== j)) {
            j = skip_index;
            continue;
        } else {
            break;
        }
    }
    return j === i && k === str.length;
}

function extract_string(source: string, offset: number, i: number): string {
    let result = '';
    let skip_index;
    let slice_start = offset;
    while (offset < i) {
        const c = source.charCodeAt(offset);
        if (c === C_BACKSLASH || c === C_QUESTION) {
            if ((skip_index = skip_splice(source, offset)) !== offset) {
                result += source.slice(slice_start, offset);
                slice_start = skip_index;
                offset = skip_index;
                continue;
            }
        }
        offset++;
    }
    result += source.slice(slice_start, offset);
    return result;
}

function skip_splice(source: string, i: number): number {
    const ST_SPLICE_INITIAL = 0;
    const ST_SPLICE_BACKSLASH = 1;

    let skip_index = i;
    let state = ST_SPLICE_INITIAL;
	while (i < source.length) {
        const c = source.charCodeAt(i++);
        if (state == ST_SPLICE_INITIAL) {
            if (c === C_BACKSLASH) {
                state = ST_SPLICE_BACKSLASH;
                continue;
            } else if (c === C_QUESTION && i + 1 < source.length) {
                if (source.charCodeAt(i) === C_QUESTION && source.charCodeAt(i + 1) === C_SLASH) {
                    i += 2;
                    state = ST_SPLICE_BACKSLASH;
                    continue;
                }
            }
            break;
        } else {
			if (c === C_LINE_FEED) {
				skip_index = i;
                state = ST_SPLICE_INITIAL;
				continue;
			} else if (c === C_CARRIAGE_RETURN) {
				if (i < source.length && source.charCodeAt(i) === C_LINE_FEED) {
					i++;
				}
				skip_index = i;
                state = ST_SPLICE_INITIAL;
				continue;
			}
            break;
        }
	}
	return skip_index;
}

class ArrayTokenStore implements TokenStore {
    #tokens: Array<Token>;
    tokens: number;

    constructor() {
        this.#tokens = [];
        this.tokens = 0;
    }

    add(type: PPTokenType, value: number, offset: number, length: number): void {
        this.#tokens.push({ type, value, offset, length } as Token);
        this.tokens = this.#tokens.length;
    }

    type(i: number): PPTokenType {
        const token = this.#tokens[i];
        if (!token) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return token.type;
    }

    offset(i: number): number {
        const token = this.#tokens[i];
        if (!token) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return token.offset;
    }

    length(i: number): number {
        const token = this.#tokens[i];
        if (!token) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return token.length;
    }

    value(i: number): number {
        const token = this.#tokens[i];
        if (!token) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return token.value;
    }

    debug() {
        return this.#tokens;
    }
}

class BufferTokenStore implements TokenStore {
    #array: Int32Array<ArrayBuffer>;
    tokens: number;

    constructor() {
        const elementSize = Int32Array.BYTES_PER_ELEMENT * 3;
        this.#array = new Int32Array(new ArrayBuffer(1024 * elementSize, { maxByteLength: 10 * 1024 * 1024 * elementSize }));
        this.tokens = 0;
    }

    add(type: PPTokenType, value: number, offset: number, length: number): void {
        if (this.tokens * 3 === this.#array.length) {
            this.#array.buffer.resize(this.#array.buffer.byteLength * 2);
        }
        // ttttttttttttttttllllllllllllllll
        this.#array[this.tokens * 3] = (type & 0xFFFF) << 16 | (length & 0xFFFF);
        this.#array[this.tokens * 3 + 1] = offset;
        this.#array[this.tokens * 3 + 2] = value | 0;
        this.tokens++;
    }

    type(i: number): PPTokenType {
        const b0 = this.#array[i * 3];
        if (b0 === undefined) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return (b0 >>> 16) as PPTokenType;
    }

    offset(i: number): number {
        const b1 = this.#array[i * 3 + 1];
        if (b1 === undefined) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return b1;
    }

    length(i: number): number {
        const b0 = this.#array[i * 3];
        if (b0 === undefined) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return b0 & 0xFFFF;
    }
    
    value(i: number): number {
        const b2 = this.#array[i * 3 + 2];
        if (b2 === undefined) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return b2;
    }

    debug(): Token[] {
        const result: Token[] = [];
        for (let i = 0; i < this.tokens; i++) {
            result.push({
                type: this.type(i),
                value: this.value(i),
                offset: this.offset(i),
                length: this.length(i),
            } as Token);
        }
        return result;
    }
}

interface StringPool {
    readonly strings: ReadonlyArray<string>;

    intern(source: string, offset: number, i: number, hash: number, contains_splice: boolean): number;
}

class MapStringPool implements StringPool {
    strings: string[];
    map: Map<string, number>;

    constructor() {
        this.strings = [];
        this.map = new Map();
    }

    intern(source: string, offset: number, i: number, hash: number, contains_splice: boolean): number {
        const str = contains_splice ? extract_string(source, offset, i) : source.slice(offset, i);
        if (this.map.has(str)) {
            return this.map.get(str)!;
        }
        const index = this.strings.push(str) - 1;
        this.map.set(str, index);
        return index;
    }
}

class HashTableStringPool implements StringPool {
    strings: string[];
    #table: HashTable;

    constructor() {
        this.strings = [];
        this.#table = new HashTable(4096);
    }

    intern(source: string, offset: number, i: number, hash: number, contains_splice: boolean): number {
        const length = i - offset;
        let slot = hash;
        let entry: number;
        while ((entry = this.#table.index(slot) ?? -1) !== -1) {
            if (this.#table.hash(slot) === hash) {
                const str = this.strings[entry];
                if (str === undefined) throw new Error("Interned name not found");
                if (contains_splice) {
                    if (splice_equals(source, offset, i, str)) return entry;
                } else {
                    if (str.length === length && source.startsWith(str, offset)) return entry;
                }
            }
            slot = slot + 1;
        }
        return this.#insert(contains_splice ? extract_string(source, offset, i) : source.slice(offset, i), hash);
    }

    #insert(str: string, hash: number): number {
        const index = this.strings.push(str) - 1;
        if (this.strings.length * 2 > this.#table.mask()) this.#table.grow();
        this.#table.add(hash, index);
        return index;
    }
}

export {
    PP_HEADER_NAME,
    PP_IDENTIFIER,
    PP_KEYWORD,
    PP_NUMBER,
    PP_CHARACTER_CONSTANT,
    PP_STRING_LITERAL,
    PP_OPERATOR,
    PP_OTHER,
    type PPTokenType,
    KEY_AUTO,
    KEY_BREAK,
    KEY_CASE,
    KEY_CHAR,
    KEY_CONST,
    KEY_CONTINUE,
    KEY_DEFAULT,
    KEY_DEFINE,
    KEY_DEFINED,
    KEY_DO,
    KEY_DOUBLE,
    KEY_ELIF,
    KEY_ELSE,
    KEY_ENDIF,
    KEY_ENUM,
    KEY_ERROR,
    KEY_EXTERN,
    KEY_FLOAT,
    KEY_FOR,
    KEY_GOTO,
    KEY_IF,
    KEY_IFDEF,
    KEY_IFNDEF,
    KEY_INCLUDE,
    KEY_INT,
    KEY_LINE,
    KEY_LONG,
    KEY_PRAGMA,
    KEY_REGISTER,
    KEY_RETURN,
    KEY_SHORT,
    KEY_SIGNED,
    KEY_SIZEOF,
    KEY_STATIC,
    KEY_STRUCT,
    KEY_SWITCH,
    KEY_TYPEDEF,
    KEY_UNDEF,
    KEY_UNION,
    KEY_UNSIGNED,
    KEY_VOID,
    KEY_VOLATILE,
    KEY_WHILE,
    KEY_COUNT,
    type Keyword,
    OP_EQUALS,
    OP_DOUBLE,
    OP_DOUBLE_EQUALS,
    OP_PLUS,
    OP_PLUS_ASSIGN,
    OP_INCREMENT,
    OP_MINUS,
    OP_MINUS_ASSIGN,
    OP_DECREMENT,
    OP_SUBTRACT,
    OP_NEGATE,
    OP_AMPERSAND,
    OP_BITWISE_AND_ASSIGN,
    OP_LOGICAL_AND,
    OP_BITWISE_AND,
    OP_ADDRESS_OF,
    OP_BITWISE_OR,
    OP_BITWISE_OR_ASSIGN,
    OP_LOGICAL_OR,
    OP_LESS_THAN,
    OP_LESS_THAN_OR_EQUAL,
    OP_LEFT_SHIFT,
    OP_LEFT_SHIFT_ASSIGN,
    OP_GREATER_THAN,
    OP_GREATER_THAN_OR_EQUAL,
    OP_RIGHT_SHIFT,
    OP_RIGHT_SHIFT_ASSIGN,
    OP_LOGICAL_NOT,
    OP_NOT_EQUAL,
    OP_MODULO,
    OP_MODULO_ASSIGN,
    OP_ASTERISK,
    OP_MULTIPLY_ASSIGN,
    OP_MULTIPLY,
    OP_DEREFERENCE,
    OP_ASSIGN,
    OP_EQUAL,
    OP_XOR,
    OP_XOR_ASSIGN,
    OP_DIVIDE,
    OP_DIVIDE_ASSIGN,
    OP_STRINGIZE,
    OP_BITWISE_NOT,
    OP_CONCAT,
    OP_PERIOD,
    OP_QUESTION,
    OP_COLON,
    OP_ELLIPSIS,
    OP_LEFT_BRACKET,
    OP_RIGHT_BRACKET,
    OP_LEFT_PAREN,
    OP_RIGHT_PAREN,
    OP_LEFT_BRACE,
    OP_RIGHT_BRACE,
    OP_SEMICOLON,
    OP_COMMA,
    OP_ARROW,
    OP_COUNT,
    type Operator,
    type Token,
    type TokenStore,
    tokenizer,
    ArrayTokenStore,
    BufferTokenStore,
    type StringPool,
    MapStringPool,
    HashTableStringPool,
};
