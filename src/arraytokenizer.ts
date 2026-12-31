import {
    type PPTokenType,
    type Tokens,
    type TokenType
} from "./tokenizer.js";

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

const PP_HEADER_NAME = 1;
const PP_IDENTIFIER = 2;
const PP_NUMBER = 3;
const PP_CHARACTER_CONSTANT = 4;
const PP_STRING_LITERAL = 5;
const PP_OTHER = 7;
const PP_MASK = 7;

const KEY_AUTO = 10;
const KEY_BREAK = 18;
const KEY_CASE = 26;
const KEY_CHAR = 34;
const KEY_CONST = 42;
const KEY_CONTINUE = 50;
const KEY_DEFAULT = 58;
const KEY_DEFINE = 66;
const KEY_DEFINED = 74;
const KEY_DO = 82;
const KEY_DOUBLE = 90;
const KEY_ELIF = 98;
const KEY_ELSE = 106;
const KEY_ENDIF = 114;
const KEY_ENUM = 122;
const KEY_ERROR = 130;
const KEY_EXTERN = 138;
const KEY_FLOAT = 146;
const KEY_FOR = 154;
const KEY_GOTO = 162;
const KEY_IF = 170;
const KEY_IFDEF = 178;
const KEY_IFNDEF = 186;
const KEY_INCLUDE = 194;
const KEY_INT = 202;
const KEY_LINE = 210;
const KEY_LONG = 218;
const KEY_PRAGMA = 226;
const KEY_REGISTER = 234;
const KEY_RETURN = 242;
const KEY_SHORT = 250;
const KEY_SIGNED = 258;
const KEY_SIZEOF = 266;
const KEY_STATIC = 274;
const KEY_STRUCT = 282;
const KEY_SWITCH = 290;
const KEY_TYPEDEF = 298;
const KEY_UNDEF = 306;
const KEY_UNION = 314;
const KEY_UNSIGNED = 322;
const KEY_VOID = 330;
const KEY_VOLATILE = 338;
const KEY_WHILE = 346;

const OP_EQUALS = 8;
const OP_DOUBLE = 16;
const OP_DOUBLE_EQUALS = 32;

const OP_PLUS = 14;

const OP_MINUS = 38;

const OP_AMPERSAND = 62;

const OP_BITWISE_OR = 86;

const OP_LESS_THAN = 110;

const OP_GREATER_THAN = 150;

const OP_LOGICAL_NOT = 190;

const OP_MODULO = 206;

const OP_ASTERISK = 222;

const OP_ASSIGN = 238;

const OP_XOR = 254;

const OP_DIVIDE = 270;

const OP_STRINGIZE = 286;
const OP_BITWISE_NOT = 294;
const OP_CONCAT = 302;

const OP_PERIOD = 310;
const OP_QUESTION = 318;
const OP_COLON = 326;
const OP_ELLIPSIS = 334;

const OP_LEFT_BRACKET = 342;
const OP_RIGHT_BRACKET = 350;
const OP_LEFT_PAREN = 358;
const OP_RIGHT_PAREN = 366;
const OP_LEFT_BRACE = 374;
const OP_RIGHT_BRACE = 382;
const OP_SEMICOLON = 390;
const OP_COMMA = 398;
const OP_ARROW = 406;

const ST_INITIAL = 0;
const ST_NEWLINE = 1;
const ST_PREPROCESSOR = 2;
const ST_INCLUDE = 3;

class ArrayTokens implements Tokens {
    #tokens: Array<{ type: TokenType, offset: number, length: number }>;
    readonly tokens: number;

    constructor(tokens: Array<{ type: TokenType, offset: number, length: number }>) {
        this.#tokens = tokens;
        this.tokens = tokens.length;
    }

    pp_type(i: number): PPTokenType {
        const token = this.#tokens[i];
        if (!token) {
            throw new Error(`Token at index ${i} does not exist`);
        }
        return (token.type & PP_MASK) as PPTokenType;
    }

    type(i: number): TokenType {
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

    debug() {
        return this.#tokens;
    }
}

export function array_tokenizer(source: string): ArrayTokens {
    let keywords = new Map<string, TokenType>([
          ["auto", KEY_AUTO],
          ["break", KEY_BREAK],
          ["case", KEY_CASE],
          ["char", KEY_CHAR],
          ["const", KEY_CONST],
          ["continue", KEY_CONTINUE],
          ["default", KEY_DEFAULT],
          ["define", KEY_DEFINE],
          ["defined", KEY_DEFINED],
          ["do", KEY_DO],
          ["double", KEY_DOUBLE],
          ["elif", KEY_ELIF],
          ["else", KEY_ELSE],
          ["endif", KEY_ENDIF],
          ["enum", KEY_ENUM],
          ["error", KEY_ERROR],
          ["extern", KEY_EXTERN],
          ["float", KEY_FLOAT],
          ["for", KEY_FOR],
          ["goto", KEY_GOTO],
          ["if", KEY_IF],
          ["ifdef", KEY_IFDEF],
          ["ifndef", KEY_IFNDEF],
          ["include", KEY_INCLUDE],
          ["int", KEY_INT],
          ["line", KEY_LINE],
          ["long", KEY_LONG],
          ["pragma", KEY_PRAGMA],
          ["register", KEY_REGISTER],
          ["return", KEY_RETURN],
          ["short", KEY_SHORT],
          ["signed", KEY_SIGNED],
          ["sizeof", KEY_SIZEOF],
          ["static", KEY_STATIC],
          ["struct", KEY_STRUCT],
          ["switch", KEY_SWITCH],
          ["typedef", KEY_TYPEDEF],
          ["undef", KEY_UNDEF],
          ["union", KEY_UNION],
          ["unsigned", KEY_UNSIGNED],
          ["void", KEY_VOID],
          ["volatile", KEY_VOLATILE],
          ["while", KEY_WHILE]
    ]);
	let tokens: Array<{ type: TokenType, offset: number, length: number }> = [];
	let i = 0;
    let skip_index;
	let state = ST_NEWLINE;
	while (i < source.length) {
		const offset = i;
		const c = source.charCodeAt(i++);
        let j = i;
		let type: TokenType = PP_OTHER;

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
            let contains_splice = false;
			while (j < source.length) {
				const d = source.charCodeAt(j);
				if (d === C_UNDERSCORE || d >= C_CAPITAL_A && d <= C_CAPITAL_Z || d >= C_SMALL_A && d <= C_SMALL_Z || d >= C_ZERO && d <= C_NINE) {
					j = i = j + 1;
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
            type = keywords.get(contains_splice ? extract_string(source, offset, i) : source.slice(offset, i)) ?? PP_IDENTIFIER;
            if (state == ST_PREPROCESSOR && type === KEY_INCLUDE) {
				state = ST_INCLUDE;
			} else {
				state = ST_INITIAL;
			}
			break;

		case C_PERIOD:
            type = OP_PERIOD;
            state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d >= C_ZERO && d <= C_NINE) {
                    type = PP_NUMBER;
                    j = i = j + 1;
                } else if (d === C_PERIOD) {
                    j++;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_PERIOD) {
                            j = i = j + 1;
                            type = OP_ELLIPSIS;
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
			type = OP_LEFT_PAREN;
			state = ST_INITIAL;
			break;
		case C_RPAREN:
			type = OP_RIGHT_PAREN;
			state = ST_INITIAL;
			break;
		case C_COLON:
			type = OP_COLON;
			state = ST_INITIAL;
			break;
		case C_SEMICOLON:
			type = OP_SEMICOLON;
			state = ST_INITIAL;
			break;
		case C_COMMA:
			type = OP_COMMA;
			state = ST_INITIAL;
			break;
		case C_LBRACKET:
			type = OP_LEFT_BRACKET;
			state = ST_INITIAL;
			break;
		case C_RBRACKET:
			type = OP_RIGHT_BRACKET;
			state = ST_INITIAL;
			break;
		case C_LBRACE:
			type = OP_LEFT_BRACE;
			state = ST_INITIAL;
			break;
		case C_RBRACE:
			type = OP_RIGHT_BRACE;
			state = ST_INITIAL;
			break;
		case C_TILDE:
			type = OP_BITWISE_NOT;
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
                    type = OP_STRINGIZE;
                    i += 2;
                    break;
                case C_APOSTROPHE:
                    type = OP_QUESTION;
                    i += 2;
                    break;
                case C_LPAREN:
                    type = OP_LEFT_BRACKET;
                    i += 2;
                    break;
                case C_RPAREN:
                    type = OP_RIGHT_BRACKET;
                    i += 2;
                    break;
                case C_EXCLAMATION:
                    type = OP_BITWISE_OR;
                    i += 2;
                    break;
                case C_LESS:
                    type = OP_LEFT_BRACE;
                    i += 2;
                    break;
                case C_GREATER:
                    type = OP_RIGHT_BRACE;
                    i += 2;
                    break;
                }
            }
            if (type === PP_OTHER) {
                type = OP_QUESTION;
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
			type = OP_STRINGIZE;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_HASH) {
                    i = j + 1;
                    type = OP_CONCAT;
                    state = ST_INITIAL;
                } else if (d === C_QUESTION && j + 2 < source.length && source.charCodeAt(j + 1) === C_QUESTION && source.charCodeAt(j + 2) === C_EQUALS) {
                    i = j + 3;
                    type = OP_STRINGIZE;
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
            type = c === C_PLUS ? OP_PLUS : c === C_AMPERSAND ? OP_AMPERSAND : OP_BITWISE_OR;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    i = j + 1;
                    type = (type + OP_DOUBLE) as PPTokenType;
                } else if (d === C_EQUALS) {
                    i = j + 1;
                    type = (type + OP_EQUALS) as PPTokenType;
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
			type = OP_MINUS;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
			    if (d === C_HYPHEN) {
                    i = j + 1;
			        type = (type + OP_DOUBLE) as PPTokenType;
			    } else if (d === C_EQUALS) {
			        i = j + 1;
			        type = (type + OP_EQUALS) as PPTokenType;
			    } else if (d === C_GREATER) {
			        i = j + 1;
			        type = OP_ARROW;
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
			type = c === C_GREATER ? OP_GREATER_THAN : OP_LESS_THAN;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    j = i = j + 1;
                    type = (type + OP_DOUBLE) as PPTokenType;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_EQUALS) {
                            i = j + 1;
                            type = (type + OP_DOUBLE_EQUALS) as PPTokenType;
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
                    type = (type + OP_EQUALS) as PPTokenType;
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
            type = c === C_EXCLAMATION ? OP_LOGICAL_NOT
                : c === C_PERCENT ? OP_MODULO
                : c === C_ASTERISK ? OP_ASTERISK
                : c === C_EQUALS ? OP_ASSIGN
                : OP_XOR;
			state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    type = (type + OP_EQUALS) as PPTokenType;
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
            type = OP_DIVIDE;
            state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    type = (type + OP_EQUALS) as PPTokenType;
                } else if (d == C_ASTERISK) {
                    state = PP_OTHER;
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
            if (type !== PP_OTHER) {
    			break;
            }
            continue;

		default:
			state = ST_INITIAL;
			break;
		}
		tokens.push({ type, offset, length: i - offset });
	}
	return new ArrayTokens(tokens);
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
