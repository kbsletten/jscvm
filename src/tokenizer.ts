export const TK_IGNORE = 0b01000000;
export const TK_KEYWORD = 0b001000000;

export const TK_NONE = 0;
export const TK_WHITESPACE = TK_IGNORE | 1;
export const TK_COMMENT = TK_IGNORE | 2;
export const TK_ID = 3;
export const TK_IF = TK_KEYWORD | 4;
export const TK_EOF = 9999;

export type SimpleTokenType =
	| typeof TK_NONE
	| typeof TK_WHITESPACE
	| typeof TK_COMMENT
	| typeof TK_IF
	| typeof TK_EOF
;

export type Token =
	|	{
			type: SimpleTokenType;
			offset: number;
			length: number;
		}
	|	{
			type: typeof TK_ID;
			offset: number;
			length: number;
			id: string;
		}
;

export type TokenType = Token["type"];

// Control characters
const C_NUL = 0x00;
const C_SOH = 0x01;
const C_STX = 0x02;
const C_ETX = 0x03;
const C_EOT = 0x04;
const C_ENQ = 0x05;
const C_ACK = 0x06;
const C_BEL = 0x07;
const C_BACKSPACE = 0x08;
const C_TAB = 0x09;
const C_LINE_FEED = 0x0A;
const C_VERTICAL_TAB = 0x0B;
const C_FORM_FEED = 0x0C;
const C_CARRIAGE_RETURN = 0x0D;
const C_SHIFT_OUT = 0x0E;
const C_SHIFT_IN = 0x0F;
const C_DLE = 0x10;
const C_DC1 = 0x11;
const C_DC2 = 0x12;
const C_DC3 = 0x13;
const C_DC4 = 0x14;
const C_NAK = 0x15;
const C_SYN = 0x16;
const C_ETB = 0x17;
const C_CAN = 0x18;
const C_EM = 0x19;
const C_SUB = 0x1A;
const C_ESCAPE = 0x1B;
const C_FS = 0x1C;
const C_GS = 0x1D;
const C_RS = 0x1E;
const C_US = 0x1F;

// Punctuation and symbols
const C_SPACE = 0x20;
const C_EXCLAMATION = 0x21;
const C_DOUBLE_QUOTE = 0x22;
const C_HASH = 0x23;
const C_DOLLAR = 0x24;
const C_PERCENT = 0x25;
const C_AMPERSAND = 0x26;
const C_SINGLE_QUOTE = 0x27;
const C_LEFT_PAREN = 0x28;
const C_RIGHT_PAREN = 0x29;
const C_ASTERISK = 0x2A;
const C_PLUS = 0x2B;
const C_COMMA = 0x2C;
const C_MINUS = 0x2D;
const C_PERIOD = 0x2E;
const C_SLASH = 0x2F;

// Digits
const C_DIGIT_0 = 0x30;
const C_DIGIT_1 = 0x31;
const C_DIGIT_2 = 0x32;
const C_DIGIT_3 = 0x33;
const C_DIGIT_4 = 0x34;
const C_DIGIT_5 = 0x35;
const C_DIGIT_6 = 0x36;
const C_DIGIT_7 = 0x37;
const C_DIGIT_8 = 0x38;
const C_DIGIT_9 = 0x39;

// Punctuation and symbols
const C_COLON = 0x3A;
const C_SEMICOLON = 0x3B;
const C_LESS_THAN = 0x3C;
const C_EQUALS = 0x3D;
const C_GREATER_THAN = 0x3E;
const C_QUESTION = 0x3F;
const C_AT = 0x40;

// Uppercase letters
const C_UPPER_A = 0x41;
const C_UPPER_B = 0x42;
const C_UPPER_C = 0x43;
const C_UPPER_D = 0x44;
const C_UPPER_E = 0x45;
const C_UPPER_F = 0x46;
const C_UPPER_G = 0x47;
const C_UPPER_H = 0x48;
const C_UPPER_I = 0x49;
const C_UPPER_J = 0x4A;
const C_UPPER_K = 0x4B;
const C_UPPER_L = 0x4C;
const C_UPPER_M = 0x4D;
const C_UPPER_N = 0x4E;
const C_UPPER_O = 0x4F;
const C_UPPER_P = 0x50;
const C_UPPER_Q = 0x51;
const C_UPPER_R = 0x52;
const C_UPPER_S = 0x53;
const C_UPPER_T = 0x54;
const C_UPPER_U = 0x55;
const C_UPPER_V = 0x56;
const C_UPPER_W = 0x57;
const C_UPPER_X = 0x58;
const C_UPPER_Y = 0x59;
const C_UPPER_Z = 0x5A;

// Punctuation and symbols
const C_LEFT_BRACKET = 0x5B;
const C_BACKSLASH = 0x5C;
const C_RIGHT_BRACKET = 0x5D;
const C_CARET = 0x5E;
const C_UNDERSCORE = 0x5F;
const C_BACKTICK = 0x60;

// Lowercase letters
const C_LOWER_A = 0x61;
const C_LOWER_B = 0x62;
const C_LOWER_C = 0x63;
const C_LOWER_D = 0x64;
const C_LOWER_E = 0x65;
const C_LOWER_F = 0x66;
const C_LOWER_G = 0x67;
const C_LOWER_H = 0x68;
const C_LOWER_I = 0x69;
const C_LOWER_J = 0x6A;
const C_LOWER_K = 0x6B;
const C_LOWER_L = 0x6C;
const C_LOWER_M = 0x6D;
const C_LOWER_N = 0x6E;
const C_LOWER_O = 0x6F;
const C_LOWER_P = 0x70;
const C_LOWER_Q = 0x71;
const C_LOWER_R = 0x72;
const C_LOWER_S = 0x73;
const C_LOWER_T = 0x74;
const C_LOWER_U = 0x75;
const C_LOWER_V = 0x76;
const C_LOWER_W = 0x77;
const C_LOWER_X = 0x78;
const C_LOWER_Y = 0x79;
const C_LOWER_Z = 0x7A;

// Punctuation and symbols
const C_LEFT_BRACE = 0x7B;
const C_PIPE = 0x7C;
const C_RIGHT_BRACE = 0x7D;
const C_TILDE = 0x7E;

// Control character
const C_DEL = 0x7F;

// Sentinel
const C_ERR = 0x80;

function isWhitespace(c: number): boolean {
	return c == C_SPACE || c >= C_TAB && c <= C_CARRIAGE_RETURN;
}

function isIdentifier(c: number): boolean {
	return (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z) || c == C_UNDERSCORE;
}

export function next(source: string, index: number): Token {
	let i = index;
	let c = source.charCodeAt(i);
	let splice_index: number;
	while (true) {
		switch ((c & ~0x7F) ? C_ERR : c & 0x7F)
		{
		case C_NUL:
			if (i === source.length) {
				return { type: TK_EOF, offset: index, length: i - index };
			}
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_SOH:
		case C_STX:
		case C_ETX:
		case C_EOT:
		case C_ENQ:
		case C_ACK:
		case C_BEL:
		case C_SOH:
		case C_BACKSPACE:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_TAB:
		case C_LINE_FEED:
		case C_VERTICAL_TAB:
		case C_FORM_FEED:
		case C_CARRIAGE_RETURN:
			i++;
			c = source.charCodeAt(i);
			return next_whitespace(source, index, i, c);
		case C_SHIFT_OUT:
		case C_SHIFT_IN:
		case C_DLE:
		case C_DC1:
		case C_DC2:
		case C_DC3:
		case C_DC4:
		case C_NAK:
		case C_SYN:
		case C_ETB:
		case C_CAN:
		case C_EM:
		case C_SUB:
		case C_ESCAPE:
		case C_FS:
		case C_GS:
		case C_RS:
		case C_US:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_SPACE:
			i++;
			c = source.charCodeAt(i);
			return next_whitespace(source, index, i, c);
		case C_EXCLAMATION:
		case C_DOUBLE_QUOTE:
		case C_HASH:
		case C_DOLLAR:
		case C_PERCENT:
		case C_AMPERSAND:
		case C_SINGLE_QUOTE:
		case C_LEFT_PAREN:
		case C_RIGHT_PAREN:
		case C_ASTERISK:
		case C_PLUS:
		case C_COMMA:
		case C_MINUS:
		case C_PERIOD:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_SLASH:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c == C_ASTERISK) {
					i++;
					c = source.charCodeAt(i);
					return next_comment(source, index, i, c);
				}
				if ((splice_index = skip_splice(source, index, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_NONE, offset: index, length: i - index };
		case C_DIGIT_0:
		case C_DIGIT_1:
		case C_DIGIT_2:
		case C_DIGIT_3:
		case C_DIGIT_4:
		case C_DIGIT_5:
		case C_DIGIT_6:
		case C_DIGIT_7:
		case C_DIGIT_8:
		case C_DIGIT_9:
		case C_COLON:
		case C_SEMICOLON:
		case C_LESS_THAN:
		case C_EQUALS:
		case C_GREATER_THAN:
		case C_QUESTION:
		case C_AT:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_UPPER_A:
		case C_UPPER_B:
		case C_UPPER_C:
		case C_UPPER_D:
		case C_UPPER_E:
		case C_UPPER_F:
		case C_UPPER_G:
		case C_UPPER_H:
		case C_UPPER_I:
		case C_UPPER_J:
		case C_UPPER_K:
		case C_UPPER_L:
		case C_UPPER_M:
		case C_UPPER_N:
		case C_UPPER_O:
		case C_UPPER_P:
		case C_UPPER_Q:
		case C_UPPER_R:
		case C_UPPER_S:
		case C_UPPER_T:
		case C_UPPER_U:
		case C_UPPER_V:
		case C_UPPER_W:
		case C_UPPER_X:
		case C_UPPER_Y:
		case C_UPPER_Z:
			i++;
			c = source.charCodeAt(i);
			return next_identifier(source, index, i, c);
		case C_LEFT_BRACKET:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_BACKSLASH:
			if ((splice_index = skip_splice(source, index, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
				continue;
			}
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_RIGHT_BRACKET:
		case C_CARET:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_UNDERSCORE:
			i++;
			c = source.charCodeAt(i);
			return next_identifier(source, index, i, c);
		case C_BACKTICK:
		case C_LOWER_A:
		case C_LOWER_B:
		case C_LOWER_C:
		case C_LOWER_D:
		case C_LOWER_E:
		case C_LOWER_F:
		case C_LOWER_G:
		case C_LOWER_H:
		case C_LOWER_I:
		case C_LOWER_J:
		case C_LOWER_K:
		case C_LOWER_L:
		case C_LOWER_M:
		case C_LOWER_N:
		case C_LOWER_O:
		case C_LOWER_P:
		case C_LOWER_Q:
		case C_LOWER_R:
		case C_LOWER_S:
		case C_LOWER_T:
		case C_LOWER_U:
		case C_LOWER_V:
		case C_LOWER_W:
		case C_LOWER_X:
		case C_LOWER_Y:
		case C_LOWER_Z:
			i++;
			c = source.charCodeAt(i);
			return next_identifier(source, index, i, c);
		case C_LEFT_BRACE:
		case C_PIPE:
		case C_RIGHT_BRACE:
		case C_TILDE:
		case C_DEL:
		case C_ERR:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		}
	}
}

function next_whitespace(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		while (isWhitespace(c)) {
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, index, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		return { type: TK_WHITESPACE, offset: index, length: i - index };
	}
}

function next_comment(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		while (c !== C_ASTERISK) {
			i++;
			c = source.charCodeAt(i);
		}
		i++;
		c = source.charCodeAt(i);
		while (true) {
			if (c === C_SLASH) {
				i++;
				return { type: TK_COMMENT, offset: index, length: i - index };
			}
			if ((splice_index = skip_splice(source, index, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
				continue;
			}
			break;
		}
		return { type: TK_COMMENT, offset: index, length: i - index };
	}
}

function next_identifier(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	let slices: [number, number][] | null = null;
	let last_slice_start = i - 1;
	while (true) {
		while (isIdentifier(c)) {
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, index, i, c)) !== i) {
			(slices ?? (slices = [])).push([last_slice_start, i]);
			last_slice_start = i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		if (slices) {
			const id = slices.map(([start, end]) => source.slice(start, end)).join('') + source.slice(last_slice_start, i);
			if (id === "if") {
				return { type: TK_IF, offset: index, length: i - index };
			}
			return { type: TK_ID, offset: index, length: i - index, id };
		}
		if (i - index === 2) {
			if (source.startsWith("if", index)) {
				return { type: TK_IF, offset: index, length: i - index };
			}
		}
		return { type: TK_ID, offset: index, length: i - index, id: source.slice(index, i) };
	}
}

function skip_splice(source: string, index: number, i: number, c: number): number {
	let skip_index = i;
	while (true) {
		if (c === C_BACKSLASH) {
			i++;
			c = source.charCodeAt(i);
			if (c === C_LINE_FEED) {
				i++;
				skip_index = i;
				continue;
			} else if (c === C_CARRIAGE_RETURN) {
				i++;
				if (source.charCodeAt(i) === C_LINE_FEED) {
					i++;
				}
				skip_index = i;
				continue;
			}
		} else if (c === C_QUESTION) {
			i++;
			c = source.charCodeAt(i);
			if (c === C_QUESTION) {
				i++;
				c = source.charCodeAt(i);
				if (c === C_SLASH) {
					i++;
					c = source.charCodeAt(i);
					if (c === C_LINE_FEED) {
						i++;
						skip_index = i;
						continue;
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						if (source.charCodeAt(i) === C_LINE_FEED) {
							i++;
						}
						skip_index = i;
						continue;
					}
				}
			}
		}
		break;
	}
	return skip_index;
}

export function* tokenize(source: string): Generator<Token> {
	let index = 0;
	let token: Token;
	do {
		token = next(source, index);
		index += token.length;
		yield token;
	} while (token.type !== TK_EOF);
}
