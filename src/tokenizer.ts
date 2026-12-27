export const TK_NONE = 0;
export const TK_WHITESPACE = 1;
export const TK_COMMENT = 2;
export const TK_IDENTIFIER = 3;
export const TK_DO = 4;
export const TK_IF = 5;
export const TK_FOR = 6;
export const TK_INT = 7;
export const TK_AUTO = 8;
export const TK_CASE = 9;
export const TK_CHAR = 10;
export const TK_ELIF = 11;
export const TK_ELSE = 12;
export const TK_ENUM = 13;
export const TK_GOTO = 14;
export const TK_LINE = 15;
export const TK_LONG = 16;
export const TK_VOID = 17;
export const TK_BREAK = 18;
export const TK_CONST = 19;
export const TK_ENDIF = 20;
export const TK_ERROR = 21;
export const TK_FLOAT = 22;
export const TK_IFDEF = 23;
export const TK_SHORT = 24;
export const TK_UNDEF = 25;
export const TK_UNION = 26;
export const TK_WHILE = 27;
export const TK_DEFINE = 28;
export const TK_DOUBLE = 29;
export const TK_EXTERN = 30;
export const TK_IFNDEF = 31;
export const TK_PRAGMA = 32;
export const TK_RETURN = 33;
export const TK_SIGNED = 34;
export const TK_SIZEOF = 35;
export const TK_STATIC = 36;
export const TK_STRUCT = 37;
export const TK_SWITCH = 38;
export const TK_DEFAULT = 39;
export const TK_DEFINED = 40;
export const TK_INCLUDE = 41;
export const TK_TYPEDEF = 42;
export const TK_CONTINUE = 43;
export const TK_REGISTER = 44;
export const TK_UNSIGNED = 45;
export const TK_VOLATILE = 46;
export const TK_INTEGER = 47;
export const TK_FLOATING_POINT = 48;
export const TK_QUESTION = 49;
export const TK_STRINGIZE = 50;
export const TK_CONCAT = 51;
export const TK_LOGICAL_NOT = 52;
export const TK_NOT_EQUAL = 53;
export const TK_MODULO = 54;
export const TK_MODULO_ASSIGN = 55;
export const TK_AMPERSAND = 56;
export const TK_BITWISE_AND_ASSIGN = 57;
export const TK_LOGICAL_AND = 58;
export const TK_LEFT_PAREN = 59;
export const TK_RIGHT_PAREN = 60;
export const TK_ASTERISK = 61;
export const TK_MULTIPLY_ASSIGN = 62;
export const TK_PLUS = 63;
export const TK_PLUS_ASSIGN = 64;
export const TK_INCREMENT = 65;
export const TK_COMMA = 66;
export const TK_MINUS = 67;
export const TK_MINUS_ASSIGN = 68;
export const TK_DECREMENT = 69;
export const TK_COLON = 70;
export const TK_SEMICOLON = 71;
export const TK_LESS_THAN = 72;
export const TK_LESS_THAN_OR_EQUAL = 73;
export const TK_LEFT_SHIFT = 74;
export const TK_LEFT_SHIFT_ASSIGN = 75;
export const TK_ASSIGN = 76;
export const TK_EQUALS = 77;
export const TK_GREATER_THAN = 78;
export const TK_GREATER_THAN_OR_EQUAL = 79;
export const TK_RIGHT_SHIFT = 80;
export const TK_RIGHT_SHIFT_ASSIGN = 81;
export const TK_LEFT_BRACKET = 82;
export const TK_RIGHT_BRACKET = 83;
export const TK_XOR = 84;
export const TK_XOR_ASSIGN = 85;
export const TK_LEFT_BRACE = 86;
export const TK_RIGHT_BRACE = 87;
export const TK_BITWISE_OR = 88;
export const TK_BITWISE_OR_ASSIGN = 89;
export const TK_LOGICAL_OR = 90;
export const TK_BITWISE_NOT = 91;
export const TK_CHARACTER = 92;
export const TK_STRING = 93;
export const TK_DIVIDE = 94;
export const TK_DIVIDE_ASSIGN = 95;
export const TK_PERIOD = 96;
export const TK_ARROW = 97;
export const TK_ELLIPSIS = 98;
export const TK_HEADER_NAME = 99;

export const TK_EOF = 9999;

export type SimpleTokenType =
	| typeof TK_NONE
	| typeof TK_WHITESPACE
	| typeof TK_COMMENT
	| typeof TK_DO
	| typeof TK_IF
	| typeof TK_FOR
	| typeof TK_INT
	| typeof TK_AUTO
	| typeof TK_CASE
	| typeof TK_CHAR
	| typeof TK_ELSE
	| typeof TK_ENUM
	| typeof TK_GOTO
	| typeof TK_LONG
	| typeof TK_VOID
	| typeof TK_BREAK
	| typeof TK_CONST
	| typeof TK_FLOAT
	| typeof TK_SHORT
	| typeof TK_UNION
	| typeof TK_WHILE
	| typeof TK_DOUBLE
	| typeof TK_EXTERN
	| typeof TK_RETURN
	| typeof TK_SIGNED
	| typeof TK_SIZEOF
	| typeof TK_STATIC
	| typeof TK_STRUCT
	| typeof TK_SWITCH
	| typeof TK_DEFAULT
	| typeof TK_TYPEDEF
	| typeof TK_CONTINUE
	| typeof TK_REGISTER
	| typeof TK_UNSIGNED
	| typeof TK_VOLATILE
	| typeof TK_QUESTION
	| typeof TK_STRINGIZE
	| typeof TK_CONCAT
	| typeof TK_LOGICAL_NOT
	| typeof TK_NOT_EQUAL
	| typeof TK_MODULO
	| typeof TK_MODULO_ASSIGN
	| typeof TK_AMPERSAND
	| typeof TK_BITWISE_AND_ASSIGN
	| typeof TK_LOGICAL_AND
	| typeof TK_LEFT_PAREN
	| typeof TK_RIGHT_PAREN
	| typeof TK_ASTERISK
	| typeof TK_MULTIPLY_ASSIGN
	| typeof TK_PLUS
	| typeof TK_PLUS_ASSIGN
	| typeof TK_INCREMENT
	| typeof TK_COMMA
	| typeof TK_MINUS
	| typeof TK_MINUS_ASSIGN
	| typeof TK_DECREMENT
	| typeof TK_COLON
	| typeof TK_SEMICOLON
	| typeof TK_LESS_THAN
	| typeof TK_LESS_THAN_OR_EQUAL
	| typeof TK_LEFT_SHIFT
	| typeof TK_LEFT_SHIFT_ASSIGN
	| typeof TK_ASSIGN
	| typeof TK_EQUALS
	| typeof TK_GREATER_THAN
	| typeof TK_GREATER_THAN_OR_EQUAL
	| typeof TK_RIGHT_SHIFT
	| typeof TK_RIGHT_SHIFT_ASSIGN
	| typeof TK_LEFT_BRACKET
	| typeof TK_RIGHT_BRACKET
	| typeof TK_XOR
	| typeof TK_XOR_ASSIGN
	| typeof TK_LEFT_BRACE
	| typeof TK_RIGHT_BRACE
	| typeof TK_BITWISE_OR
	| typeof TK_BITWISE_OR_ASSIGN
	| typeof TK_LOGICAL_OR
	| typeof TK_BITWISE_NOT
	| typeof TK_DIVIDE
	| typeof TK_DIVIDE_ASSIGN
	| typeof TK_PERIOD
	| typeof TK_ARROW
	| typeof TK_ELLIPSIS
	| typeof TK_EOF
;

export type IdentifierTokenType =
	| typeof TK_IDENTIFIER
	| typeof TK_LINE
	| typeof TK_ELIF
	| typeof TK_ENDIF
	| typeof TK_ERROR
	| typeof TK_IFDEF
	| typeof TK_UNDEF
	| typeof TK_DEFINE
	| typeof TK_IFNDEF
	| typeof TK_PRAGMA
	| typeof TK_DEFINED
	| typeof TK_INCLUDE
;

export type Token =
	|	{
			type: SimpleTokenType;
			offset: number;
			length: number;
		}
	|	{
			type: IdentifierTokenType;
			offset: number;
			length: number;
			id: string;
		}
	|	{
			type: typeof TK_INTEGER;
			offset: number;
			length: number;
			value: number | bigint;
			long: boolean;
			unsigned: boolean;
		}
	|	{
			type: typeof TK_FLOATING_POINT;
			offset: number;
			length: number;
			value: number;
			long: boolean;
			float: boolean;
		}
	|	{
			type: typeof TK_CHARACTER;
			offset: number;
			length: number;
			character: number;
			characters: number[] | null;
			wide: boolean;
		}
	|	{
			type: typeof TK_STRING;
			offset: number;
			length: number;
			value: string;
			wide: boolean;
		}
	|	{
			type: typeof TK_HEADER_NAME;
			offset: number;
			length: number;
			value: string;
			local: boolean;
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
	return (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z) || (c >= C_DIGIT_0 && c <= C_DIGIT_9) || c == C_UNDERSCORE;
}

function isDecimal(c: number): boolean {
	return c >= C_DIGIT_0 && c <= C_DIGIT_9;
}

function isHexadecimalPrefix(c: number): boolean {
	return c == C_LOWER_X || c == C_UPPER_X;
}

function isHexadecimal(c: number): boolean {
	return (c >= C_DIGIT_0 && c <= C_DIGIT_9) || (c >= C_LOWER_A && c <= C_LOWER_F) || (c >= C_UPPER_A && c <= C_UPPER_F);
}

function hexValue(c: number): number {
	if (c >= C_DIGIT_0 && c <= C_DIGIT_9) return c - C_DIGIT_0;
	if (c >= C_LOWER_A && c <= C_LOWER_F) return c - C_LOWER_A + 10;
	if (c >= C_UPPER_A && c <= C_UPPER_F) return c - C_UPPER_A + 10;
	return 0;
}

function isOctal(c: number): boolean {
	return c >= C_DIGIT_0 && c <= C_DIGIT_7;
}

function isUnsignedSuffix(c: number): boolean {
	return c == C_LOWER_U || c == C_UPPER_U;
}

function isLongSuffix(c: number): boolean {
	return c == C_LOWER_L || c == C_UPPER_L;
}

function isExponentPrefix(c: number): boolean {
	return c == C_LOWER_E || c == C_UPPER_E;
}

function isFloatSuffix(c: number): boolean {
	return c == C_LOWER_F || c == C_UPPER_F;
}

function isHighSurrogate(c: number): boolean {
	return c >= 0xD800 && c <= 0xDBFF;
}

function isLowSurrogate(c: number): boolean {
	return c >= 0xDC00 && c <= 0xDFFF;
}

function combineSurrogates(high: number, low: number): number {
	return ((high - 0xD800) << 10) + (low - 0xDC00) + 0x10000;
}

export function next(source: string, index: number): Token {
	let i = index;
	let c = source.charCodeAt(i);
	let splice_index: number;
	let value: number;
	main:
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
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c == C_EQUALS) {
					i++;
					return { type: TK_NOT_EQUAL, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_LOGICAL_NOT, offset: index, length: i - index };
		case C_DOUBLE_QUOTE:
			i++;
			c = source.charCodeAt(i);
			return next_string(source, index, i, c, false);
		case C_HASH:
			i++;
			c = source.charCodeAt(i);
			return next_hash(source, index, i, c);
		case C_DOLLAR:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_PERCENT:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return { type: TK_MODULO_ASSIGN, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_MODULO, offset: index, length: i - index };
		case C_AMPERSAND:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return { type: TK_BITWISE_AND_ASSIGN, offset: index, length: i - index };
				} else if (c === C_AMPERSAND) {
					i++;
					return { type: TK_LOGICAL_AND, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_AMPERSAND, offset: index, length: i - index };
		case C_SINGLE_QUOTE:
			i++;
			c = source.charCodeAt(i);
			return next_character(source, index, i, c, false);
		case C_LEFT_PAREN:
			i++;
			return { type: TK_LEFT_PAREN, offset: index, length: i - index };
		case C_RIGHT_PAREN:
			i++;
			return { type: TK_RIGHT_PAREN, offset: index, length: i - index };
		case C_ASTERISK:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return { type: TK_MULTIPLY_ASSIGN, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_ASTERISK, offset: index, length: i - index };
		case C_PLUS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return { type: TK_PLUS_ASSIGN, offset: index, length: i - index };
				} else if (c === C_PLUS) {
					i++;
					return { type: TK_INCREMENT, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_PLUS, offset: index, length: i - index };
		case C_COMMA:
			i++;
			return { type: TK_COMMA, offset: index, length: i - index };
		case C_MINUS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return { type: TK_MINUS_ASSIGN, offset: index, length: i - index };
				} else if (c === C_MINUS) {
					i++;
					return { type: TK_DECREMENT, offset: index, length: i - index };
				} else if (c === C_GREATER_THAN) {
					i++;
					return { type: TK_ARROW, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_MINUS, offset: index, length: i - index };
		case C_PERIOD:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (isDecimal(c)) {
					return next_float(source, index, i, c, 0);
				} else if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				} else if (c === C_PERIOD) {
					i++;
					c = source.charCodeAt(i);
					while (true) {
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
						}
						if (c === C_PERIOD) {
							i++;
							return { type: TK_ELLIPSIS, offset: index, length: i - index };
						}
						break;
					}
					return { type: TK_PERIOD, offset: index, length: 1 };
				}
				break;
			}
			return { type: TK_PERIOD, offset: index, length: i - index };
		case C_SLASH:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c == C_ASTERISK) {
					i++;
					c = source.charCodeAt(i);
					return next_comment(source, index, i, c);
				} else if (c === C_EQUALS) {
					i++;
					return { type: TK_DIVIDE_ASSIGN, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_DIVIDE, offset: index, length: i - index };
		case C_DIGIT_0:
			i++;
			c = source.charCodeAt(i);
			return next_octal(source, index, i, c);
		case C_DIGIT_1:
		case C_DIGIT_2:
		case C_DIGIT_3:
		case C_DIGIT_4:
		case C_DIGIT_5:
		case C_DIGIT_6:
		case C_DIGIT_7:
		case C_DIGIT_8:
		case C_DIGIT_9:
			value = c - C_DIGIT_0;
			i++;
			c = source.charCodeAt(i);
			return next_decimal(source, index, i, c, value);
		case C_COLON:
			i++;
			return { type: TK_COLON, offset: index, length: i - index };
		case C_SEMICOLON:
			i++;
			return { type: TK_SEMICOLON, offset: index, length: i - index };
		case C_LESS_THAN:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_LESS_THAN) {
					i++;
					c = source.charCodeAt(i);
					while (true) {
						if (c === C_EQUALS) {
							i++;
							c = source.charCodeAt(i);
							return { type: TK_LEFT_SHIFT_ASSIGN, offset: index, length: i - index };
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					return { type: TK_LEFT_SHIFT, offset: index, length: i - index };
				} else if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return { type: TK_LESS_THAN_OR_EQUAL, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_LESS_THAN, offset: index, length: i - index };
		case C_EQUALS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return { type: TK_EQUALS, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_ASSIGN, offset: index, length: i - index };
		case C_GREATER_THAN:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_GREATER_THAN) {
					i++;
					c = source.charCodeAt(i);
					while (true) {
						if (c === C_EQUALS) {
							i++;
							c = source.charCodeAt(i);
							return { type: TK_RIGHT_SHIFT_ASSIGN, offset: index, length: i - index };
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					return { type: TK_RIGHT_SHIFT, offset: index, length: i - index };
				} else if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return { type: TK_GREATER_THAN_OR_EQUAL, offset: index, length: i - index };
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return { type: TK_GREATER_THAN, offset: index, length: i - index };
		case C_QUESTION:
			switch (trigraph_replacement(source, i)) {
			case TR_HASH:
				i += 3;
				c = source.charCodeAt(i);
				return next_hash(source, index, i, c);
			case TR_LEFT_BRACKET:
				i += 3;
				c = source.charCodeAt(i);
				return { type: TK_LEFT_BRACKET, offset: index, length: i - index };
			case TR_RIGHT_BRACKET:
				i += 3;
				c = source.charCodeAt(i);
				return { type: TK_RIGHT_BRACKET, offset: index, length: i - index };
			case TR_CARET:
				i += 3;
				c = source.charCodeAt(i);
				return next_xor(source, index, i, c);
			case TR_LEFT_BRACE:
				i += 3;
				c = source.charCodeAt(i);
				return { type: TK_LEFT_BRACE, offset: index, length: i - index };
			case TR_RIGHT_BRACE:
				i += 3;
				c = source.charCodeAt(i);
				return { type: TK_RIGHT_BRACE, offset: index, length: i - index };
			case TR_PIPE:
				i += 3;
				c = source.charCodeAt(i);
				return next_pipe(source, index, i, c);
			case TR_TILDE:
				i += 3;
				c = source.charCodeAt(i);
				return { type: TK_BITWISE_NOT, offset: index, length: i - index };
			case TR_BACKSLASH:
				i += 3;
				c = source.charCodeAt(i);
				if (c === C_LINE_FEED) {
					i++;
					c = source.charCodeAt(i);
					continue main;
				} else if (c === C_CARRIAGE_RETURN) {
					i++;
					c = source.charCodeAt(i);
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
					}
					continue main;
				}
				return { type: TK_NONE, offset: index, length: i - index };
			}
			return { type: TK_QUESTION, offset: index, length: 1 };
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
			i++;
			c = source.charCodeAt(i);
			return next_identifier(source, index, i, c);
		case C_UPPER_L:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_SINGLE_QUOTE) {
					i++;
					c = source.charCodeAt(i);
					return next_character(source, index, i, c, true);
				} else if (c === C_DOUBLE_QUOTE) {
					i++;
					c = source.charCodeAt(i);
					return next_string(source, index, i, c, true);
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return next_identifier(source, index, i, c);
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
			return { type: TK_LEFT_BRACKET, offset: index, length: i - index };
		case C_BACKSLASH:
			if ((splice_index = skip_splice(source, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
				continue;
			}
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		case C_RIGHT_BRACKET:
			i++;
			return { type: TK_RIGHT_BRACKET, offset: index, length: i - index };
		case C_CARET:
			i++;
			c = source.charCodeAt(i);
			return next_xor(source, index, i, c);
		case C_UNDERSCORE:
			i++;
			c = source.charCodeAt(i);
			return next_identifier(source, index, i, c);
		case C_BACKTICK:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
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
			i++;
			return { type: TK_LEFT_BRACE, offset: index, length: i - index };
		case C_PIPE:
			i++;
			c = source.charCodeAt(i);
			return next_pipe(source, index, i, c);
		case C_RIGHT_BRACE:
			i++;
			return { type: TK_RIGHT_BRACE, offset: index, length: i - index };
		case C_TILDE:
			i++;
			return { type: TK_BITWISE_NOT, offset: index, length: i - index };
		case C_DEL:
		case C_ERR:
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		}
	}
}

export function next_include(source: string, index: number): Token {
	let i = index;
	let c = source.charCodeAt(i);
	let splice_index: number;
	while (true) {
		if (c === C_LESS_THAN) {
			i++;
			c = source.charCodeAt(i);
			return next_header_name(source, index, i, c, C_GREATER_THAN);
		}
		if (c === C_DOUBLE_QUOTE) {
			i++;
			c = source.charCodeAt(i);
			return next_header_name(source, index, i, c, C_DOUBLE_QUOTE);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return next(source, index);
}

function next_header_name(source: string, index: number, i: number, c: number, closing_delimiter: number): Token {
	let value = "";
	let slice_start = i;
	let splice_index: number;

	while (true) {
		if (i >= source.length) {
			return { type: TK_NONE, offset: index, length: i - index };
		}
		if (c === closing_delimiter) {
			value += source.slice(slice_start, i);
			return {
				type: TK_HEADER_NAME,
				offset: index,
				length: i + 1 - index,
				value,
				local: closing_delimiter === C_DOUBLE_QUOTE,
			};
		}
		if (c === C_CARRIAGE_RETURN || c === C_LINE_FEED) {
			i++;
			return { type: TK_NONE, offset: index, length: i - index };
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			value += source.slice(slice_start, i);
			slice_start = i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		if (c === C_QUESTION) {
			const trigraph = trigraph_replacement(source, i);
			if (trigraph !== TR_NONE) {
				value += source.slice(slice_start, i);
				i += 3;
				value += TRIGRAPHS[trigraph];
				slice_start = i;
				c = source.charCodeAt(i);
				continue;
			}
		}
		i++;
		c = source.charCodeAt(i);
	}
}

function next_whitespace(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		while (isWhitespace(c)) {
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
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
		if (i >= source.length) {
			return { type: TK_NONE, offset: index, length: i - index };
		}
		if (c === C_ASTERISK) {
			i++;
			c = source.charCodeAt(i);
			if ((splice_index = skip_splice(source, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
			}
			if (c === C_SLASH) {
				i++;
				return { type: TK_COMMENT, offset: index, length: i - index };
			}
			if (i >= source.length) {
				return { type: TK_NONE, offset: index, length: i - index };
			}
		} else {
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
		}
	}
}

function next_identifier(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	let last_slice_start = i - 1;
	let slices: [number, number][] | null = last_slice_start > index ? [] : null;
	while (true) {
		while (isIdentifier(c)) {
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			(slices ?? (slices = [])).push([last_slice_start, i]);
			last_slice_start = i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		if (slices) {
			const id = slices.map(([start, end]) => source.slice(start, end)).join('') + source.slice(last_slice_start, i);	
			return identify_keyword(id, 0, id.length, index, i) ?? { type: TK_IDENTIFIER, offset: index, length: i - index, id };
		}
		return identify_keyword(source, index, i - index, index, i) ?? { type: TK_IDENTIFIER, offset: index, length: i - index, id: source.slice(index, i) };
	}
}

function identify_keyword(source: string, source_index: number, source_length: number, index: number, i: number): Token | null {
	switch (source_length) {
	case 2:
		if (source.startsWith("do", source_index)) return { type: TK_DO, offset: index, length: i - index };
		if (source.startsWith("if", source_index)) return { type: TK_IF, offset: index, length: i - index };
		break;
	case 3:
		if (source.startsWith("for", source_index)) return { type: TK_FOR, offset: index, length: i - index };
		if (source.startsWith("int", source_index)) return { type: TK_INT, offset: index, length: i - index };
		break;
	case 4:
		if (source.startsWith("auto", source_index)) return { type: TK_AUTO, offset: index, length: i - index };
		if (source.startsWith("case", source_index)) return { type: TK_CASE, offset: index, length: i - index };
		if (source.startsWith("char", source_index)) return { type: TK_CHAR, offset: index, length: i - index };
		if (source.startsWith("elif", source_index)) return { type: TK_ELIF, offset: index, length: i - index, id: "elif" };
		if (source.startsWith("else", source_index)) return { type: TK_ELSE, offset: index, length: i - index };
		if (source.startsWith("enum", source_index)) return { type: TK_ENUM, offset: index, length: i - index };
		if (source.startsWith("goto", source_index)) return { type: TK_GOTO, offset: index, length: i - index };
		if (source.startsWith("line", source_index)) return { type: TK_LINE, offset: index, length: i - index, id: "line" };
		if (source.startsWith("long", source_index)) return { type: TK_LONG, offset: index, length: i - index };
		if (source.startsWith("void", source_index)) return { type: TK_VOID, offset: index, length: i - index };
		break;
	case 5:
		if (source.startsWith("break", source_index)) return { type: TK_BREAK, offset: index, length: i - index };
		if (source.startsWith("const", source_index)) return { type: TK_CONST, offset: index, length: i - index };
		if (source.startsWith("endif", source_index)) return { type: TK_ENDIF, offset: index, length: i - index, id: "endif" };
		if (source.startsWith("error", source_index)) return { type: TK_ERROR, offset: index, length: i - index, id: "error" };
		if (source.startsWith("float", source_index)) return { type: TK_FLOAT, offset: index, length: i - index };
		if (source.startsWith("ifdef", source_index)) return { type: TK_IFDEF, offset: index, length: i - index, id: "ifdef" };
		if (source.startsWith("short", source_index)) return { type: TK_SHORT, offset: index, length: i - index };
		if (source.startsWith("undef", source_index)) return { type: TK_UNDEF, offset: index, length: i - index, id: "undef" };
		if (source.startsWith("union", source_index)) return { type: TK_UNION, offset: index, length: i - index };
		if (source.startsWith("while", source_index)) return { type: TK_WHILE, offset: index, length: i - index };
		break;
	case 6:
		if (source.startsWith("define", source_index)) return { type: TK_DEFINE, offset: index, length: i - index, id: "define" };
		if (source.startsWith("double", source_index)) return { type: TK_DOUBLE, offset: index, length: i - index };
		if (source.startsWith("extern", source_index)) return { type: TK_EXTERN, offset: index, length: i - index };
		if (source.startsWith("ifndef", source_index)) return { type: TK_IFNDEF, offset: index, length: i - index, id: "ifndef" };
		if (source.startsWith("pragma", source_index)) return { type: TK_PRAGMA, offset: index, length: i - index, id: "pragma" };
		if (source.startsWith("return", source_index)) return { type: TK_RETURN, offset: index, length: i - index };
		if (source.startsWith("signed", source_index)) return { type: TK_SIGNED, offset: index, length: i - index };
		if (source.startsWith("sizeof", source_index)) return { type: TK_SIZEOF, offset: index, length: i - index };
		if (source.startsWith("static", source_index)) return { type: TK_STATIC, offset: index, length: i - index };
		if (source.startsWith("struct", source_index)) return { type: TK_STRUCT, offset: index, length: i - index };
		if (source.startsWith("switch", source_index)) return { type: TK_SWITCH, offset: index, length: i - index };
		break;
	case 7:
		if (source.startsWith("default", source_index)) return { type: TK_DEFAULT, offset: index, length: i - index };
		if (source.startsWith("defined", source_index)) return { type: TK_DEFINED, offset: index, length: i - index, id: "defined" };
		if (source.startsWith("include", source_index)) return { type: TK_INCLUDE, offset: index, length: i - index, id: "include" };
		if (source.startsWith("typedef", source_index)) return { type: TK_TYPEDEF, offset: index, length: i - index };
		break;
	case 8:
		if (source.startsWith("continue", source_index)) return { type: TK_CONTINUE, offset: index, length: i - index };
		if (source.startsWith("register", source_index)) return { type: TK_REGISTER, offset: index, length: i - index };
		if (source.startsWith("unsigned", source_index)) return { type: TK_UNSIGNED, offset: index, length: i - index };
		if (source.startsWith("volatile", source_index)) return { type: TK_VOLATILE, offset: index, length: i - index };
		break;
	}
	return null;
}

function next_decimal(source: string, index: number, i: number, c: number, value: number): Token {
	let start = index;
	let splice_index: number;
	while (true) {
		while (isDecimal(c)) {
			const next_value = value * 10 + (c - C_DIGIT_0);
			if (next_value > Number.MAX_SAFE_INTEGER) {
				return next_decimal_bigint(source, start, i, c, BigInt(value));
			}
			value = next_value;
			i++;
			c = source.charCodeAt(i);
		}
		if (c === C_PERIOD) {
			i++;
			c = source.charCodeAt(i);
			return next_float(source, start, i, c, value);
		}
		if (isExponentPrefix(c)) {
			i++;
			c = source.charCodeAt(i);
			return next_exponent(source, start, i, c, value);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (isUnsignedSuffix(c) || isLongSuffix(c)) {
		return next_integer(source, start, i, c, value);
	}
	if (isIdentifier(c)) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	return next_integer(source, start, i, c, value);
}

function next_decimal_bigint(source: string, index: number, i: number, c: number, value: bigint): Token {
	let start = index;
	let splice_index: number;
	while (true) {
		while (isDecimal(c)) {
			value = value * 10n + BigInt(c - C_DIGIT_0);
			i++;
			c = source.charCodeAt(i);
		}
		if (c === C_PERIOD) {
			i++;
			c = source.charCodeAt(i);
			return next_float(source, start, i, c, Number(value));
		}
		if (isExponentPrefix(c)) {
			i++;
			c = source.charCodeAt(i);
			return next_exponent(source, start, i, c, Number(value));
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (isUnsignedSuffix(c) || isLongSuffix(c)) {
		return next_integer(source, start, i, c, value);
	}
	if (isIdentifier(c)) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	return next_integer(source, start, i, c, value);
}

function next_octal_decimal_tail(source: string, index: number, i: number, c: number, value: number): Token {
	let splice_index: number;
	while (true) {
		while (isDecimal(c)) {
			value = value * 10 + (c - C_DIGIT_0);
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (c === C_PERIOD) {
		i++;
		c = source.charCodeAt(i);
		return next_float(source, index, i, c, value);
	}
	if (isExponentPrefix(c)) {
		i++;
		c = source.charCodeAt(i);
		return next_exponent(source, index, i, c, value);
	}
	return next_invalid_preprocessing_number(source, index, i, c);
}

function next_invalid_preprocessing_number(source: string, index: number, i: number, c: number): Token {
	let previous_was_exponent = false;
	let splice_index: number;
	while (true) {
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		if (isDecimal(c) || isIdentifier(c) || c === C_UNDERSCORE || c === C_PERIOD) {
			previous_was_exponent = c === C_LOWER_E || c === C_UPPER_E;
			i++;
			c = source.charCodeAt(i);
			continue;
		}
		if (previous_was_exponent && (c === C_PLUS || c === C_MINUS)) {
			previous_was_exponent = false;
			i++;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return { type: TK_NONE, offset: index, length: i - index };
}

function next_float(source: string, index: number, i: number, c: number, value: number): Token {
	let splice_index: number;
	let fraction: number = 0;
	let fraction_digits = 0;
	while (true) {
		while (isDecimal(c)) {
			fraction = fraction * 10 + (c - C_DIGIT_0);
			fraction_digits++;
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	value += fraction / Math.pow(10, fraction_digits);
	if (isExponentPrefix(c)) {
		i++;
		c = source.charCodeAt(i);
		return next_exponent(source, index, i, c, value);
	}
	return next_float_suffix(source, index, i, c, value);
}

function next_exponent(source: string, index: number, i: number, c: number, value: number): Token {
	let splice_index: number;
	let exponent = 0;
	let exponent_sign = 1;
	if ((splice_index = skip_splice(source, i, c)) !== i) {
		i = splice_index;
		c = source.charCodeAt(i);
	}
	if (c === C_PLUS) {
		i++;
		c = source.charCodeAt(i);
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
		}
	} else if (c === C_MINUS) {
		exponent_sign = -1;
		i++;
		c = source.charCodeAt(i);
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
		}
	}
	let digits = 0;
	while (true) {
		while (isDecimal(c)) {
			exponent = exponent * 10 + (c - C_DIGIT_0);
			digits++;
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (digits === 0) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	return next_float_suffix(source, index, i, c, value * Math.pow(10, exponent_sign * exponent));
}

function next_float_suffix(source: string, index: number, i: number, c: number, value: number): Token {
	let splice_index: number;
	let float = false;
	let long = false;
	if (isFloatSuffix(c)) {
		float = true;
		i++;
		c = source.charCodeAt(i);
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
		}
	} else if (isLongSuffix(c)) {
		long = true;
		i++;
		c = source.charCodeAt(i);
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
		}
	}
	if (isFloatSuffix(c) || isLongSuffix(c)) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	if (c === C_PERIOD || c === C_UNDERSCORE || (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z)) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	return { type: TK_FLOATING_POINT, offset: index, length: i - index, value, float, long };
}

function next_hexadecimal(source: string, index: number, i: number, c: number): Token {
	let start = index;
	let value = 0;
	let splice_index: number;
	let digits = 0;
	while (true) {
		while (isHexadecimal(c)) {
			let next_value = value * 16 + hexValue(c);
			if (next_value > Number.MAX_SAFE_INTEGER) {
				return next_hexidecimal_bigint(source, start, i, c, BigInt(value));
			}
			value = next_value;
			digits++;
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (digits === 0) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	if (c === C_PERIOD || c === C_UNDERSCORE || (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z)) {
		if (!isUnsignedSuffix(c) && !isLongSuffix(c)) {
			return next_invalid_preprocessing_number(source, index, i, c);
		}
	}
	return next_integer(source, start, i, c, value);
}

function next_hexidecimal_bigint(source: string, index: number, i: number, c: number, value: bigint): Token {
	let splice_index: number;
	let digits = 1;
	while (true) {
		while (isHexadecimal(c)) {
			value = value * 16n + BigInt(hexValue(c));
			digits++;
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (c === C_PERIOD || c === C_UNDERSCORE || (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z)) {
		if (!isUnsignedSuffix(c) && !isLongSuffix(c)) {
			return next_invalid_preprocessing_number(source, index, i, c);
		}
	}
	return next_integer(source, index, i, c, value);
}

function next_octal(source: string, index: number, i: number, c: number): Token {
	let value = 0;
	let decimal_value = 0;
	let splice_index: number;
	while (true) {
		if (isHexadecimalPrefix(c)) {
			i++;
			c = source.charCodeAt(i);
			return next_hexadecimal(source, index, i, c);
		}
		while (isOctal(c)) {
			const next_value = value * 8 + (c - C_DIGIT_0);
			if (next_value > Number.MAX_SAFE_INTEGER) {
				return next_octal_bigint(source, index, i, c, BigInt(value), decimal_value);
			}
			decimal_value = decimal_value * 10 + (c - C_DIGIT_0);
			i++;
			c = source.charCodeAt(i);
			value = next_value;
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (c >= C_DIGIT_8 && c <= C_DIGIT_9) {
		return next_octal_decimal_tail(source, index, i, c, decimal_value);
	}
	if (c === C_PERIOD) {
		i++;
		c = source.charCodeAt(i);
		return next_float(source, index, i, c, decimal_value);
	}
	if (isExponentPrefix(c)) {
		i++;
		c = source.charCodeAt(i);
		return next_exponent(source, index, i, c, decimal_value);
	}
	if (c === C_UNDERSCORE || (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z)) {
		if (!isUnsignedSuffix(c) && !isLongSuffix(c)) {
			return next_invalid_preprocessing_number(source, index, i, c);
		}
	}
	return next_integer(source, index, i, c, value);
}

function next_octal_bigint(source: string, index: number, i: number, c: number, value: bigint, decimal_value: number): Token {
	let splice_index: number;
	while (true) {
		while (isOctal(c)) {
			value = value * 8n + BigInt(c - C_DIGIT_0);
			decimal_value = decimal_value * 10 + (c - C_DIGIT_0);
			i++;
			c = source.charCodeAt(i);
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (c >= C_DIGIT_8 && c <= C_DIGIT_9) {
		return next_octal_decimal_tail(source, index, i, c, decimal_value);
	}
	if (c === C_PERIOD) {
		i++;
		c = source.charCodeAt(i);
		return next_float(source, index, i, c, decimal_value);
	}
	if (isExponentPrefix(c)) {
		i++;
		c = source.charCodeAt(i);
		return next_exponent(source, index, i, c, decimal_value);
	}
	if (c === C_UNDERSCORE || (c >= C_UPPER_A && c <= C_UPPER_Z) || (c >= C_LOWER_A && c <= C_LOWER_Z)) {
		if (!isUnsignedSuffix(c) && !isLongSuffix(c)) {
			return next_invalid_preprocessing_number(source, index, i, c);
		}
	}
	return next_integer(source, index, i, c, value);
}

function next_integer(source: string, index: number, i: number, c: number, value: number | bigint): Token {
	let unsigned = false;
	let long = false;
	let splice_index: number;
	let suffix_count = 0;
	while (true) {
		if (isUnsignedSuffix(c)) {
			if (unsigned) {
				return next_invalid_preprocessing_number(source, index, i, c);
			}
			unsigned = true;
			suffix_count++;
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (isLongSuffix(c)) {
					long = true;
					suffix_count++;
					i++;
					c = source.charCodeAt(i);
				} else if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
		} else if (isLongSuffix(c)) {
			if (long) {
				return next_invalid_preprocessing_number(source, index, i, c);
			}
			long = true;
			suffix_count++;
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (isUnsignedSuffix(c)) {
					unsigned = true;
					suffix_count++;
					i++;
					c = source.charCodeAt(i);
				} else if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
		} else if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	if (suffix_count > 2) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	if (c === C_PERIOD || isIdentifier(c)) {
		return next_invalid_preprocessing_number(source, index, i, c);
	}
	return { type: TK_INTEGER, offset: index, length: i - index, value, unsigned, long };
}

function next_hash(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_HASH) {
			i++;
			return { type: TK_CONCAT, offset: index, length: i - index };
		} else if (source.startsWith("??=", i)) {
			i += 3;
			return { type: TK_CONCAT, offset: index, length: i - index };
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return { type: TK_STRINGIZE, offset: index, length: i - index };
}

function next_xor(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_EQUALS) {
			i++;
			c = source.charCodeAt(i);
			return { type: TK_XOR_ASSIGN, offset: index, length: i - index };
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return { type: TK_XOR, offset: index, length: i - index };
}

function next_pipe(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_PIPE) {
			i++;
			c = source.charCodeAt(i);
			return { type: TK_LOGICAL_OR, offset: index, length: i - index };
		} else if (source.startsWith("??!", i)) {
			i += 3;
			return { type: TK_LOGICAL_OR, offset: index, length: i - index };
		} else if (c === C_EQUALS) {
			i++;
			c = source.charCodeAt(i);
			return { type: TK_BITWISE_OR_ASSIGN, offset: index, length: i - index };
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return { type: TK_BITWISE_OR, offset: index, length: i - index };
}

function next_string(source: string, index: number, i: number, c: number, wide: boolean): Token {
	const ST_STRING = 0;
	const ST_ESCAPE = 1;
	const ST_END = 2;

	let splice_index: number;
	let character = 0;
	let value = "";
	let slice_start = i;
	let state = ST_STRING;

	state_loop:
	while (true) {
		switch (state) {
		case ST_STRING:
			while (true) {
				if (i >= source.length) {
					return { type: TK_NONE, offset: index, length: i - index };
				} else if (c === C_DOUBLE_QUOTE) {
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					i++;
					return { type: TK_STRING, offset: index, length: i - index, value: value, wide: wide };
				} else if (c === C_CARRIAGE_RETURN || c === C_LINE_FEED) {
					i++;
					return { type: TK_NONE, offset: index, length: i - index };
				} else if ((splice_index = skip_splice(source, i, c)) !== i) {
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					slice_start = i = splice_index;
					c = source.charCodeAt(i);
					continue;
				} else if (c === C_BACKSLASH) {
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					i++;
					c = source.charCodeAt(i);
					state = ST_ESCAPE;
					continue state_loop;
				} else if (isHighSurrogate(c)) {
					i++;
					c = source.charCodeAt(i);
					if (!isLowSurrogate(c)) {
						return { type: TK_NONE, offset: index, length: i - index };
					}
					i++;
					c = source.charCodeAt(i);
				} else if (isLowSurrogate(c)) {
					return { type: TK_NONE, offset: index, length: i - index };
				} else if (c !== C_QUESTION) {
					i++;
					c = source.charCodeAt(i);
				} else {
					const trigraph = trigraph_replacement(source, i);
					if (trigraph === TR_NONE) {
						i++;
						c = source.charCodeAt(i);
						continue;
					}
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					i += 3;
					c = source.charCodeAt(i);
					if (trigraph === TR_BACKSLASH) {
						if (c === C_LINE_FEED) {
							i++;
							c = source.charCodeAt(i);
							slice_start = i;
							continue;
						} else if (c === C_CARRIAGE_RETURN) {
							i++;
							if (source.charCodeAt(i) === C_LINE_FEED) i++;
							c = source.charCodeAt(i);
							slice_start = i;
							continue;
						}
					} else {
						value += TRIGRAPHS[trigraph];
						slice_start = i;
					}
					state = trigraph === TR_BACKSLASH ? ST_ESCAPE : ST_STRING;
					continue state_loop;
				}
			}
		case ST_ESCAPE:
			while (true) {
				if (isOctal(c)) {
					let digits = 1;
					character = c - C_DIGIT_0;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (digits < 3 && isOctal(c)) {
							character = (character << 3) + (c - C_DIGIT_0);
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					state = ST_END;
					continue state_loop;
				} else if (c == C_LOWER_X) {
					let digits = 0;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (isHexadecimal(c)) {
							character = (character << 4) + hexValue(c);
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					if (!digits) {
						return { type: TK_NONE, offset: index, length: i - index };
					}
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_A) {
					character = 0x07;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_B) {
					character = 0x08;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_F) {
					character = 0x0C;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_N) {
					character = 0x0A;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_R) {
					character = 0x0D;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_T) {
					character = 0x09;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_V) {
					character = 0x0B;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_BACKSLASH || c === C_SINGLE_QUOTE || c === C_DOUBLE_QUOTE || c === C_QUESTION) {
					character = c;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				if (c !== C_QUESTION) {
					break;
				}
				const trigraph = trigraph_replacement(source, i);
				if (trigraph === TR_NONE) {
					character = C_QUESTION;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				}
				i += 3;
				c = source.charCodeAt(i);
				if (trigraph === TR_BACKSLASH) {
					character = C_BACKSLASH;
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						c = source.charCodeAt(i);
						if (c === C_LINE_FEED) {
							i++;
							c = source.charCodeAt(i);
						}
					}
				} else {
					character = TRIGRAPHS.charCodeAt(trigraph);
				}
				state = ST_END;
				continue state_loop;
			}
			return { type: TK_NONE, offset: index, length: i - index };
		case ST_END:
			value += character <= 0xFFFF || character > 0x10FFFF ? String.fromCharCode(character) : String.fromCodePoint(character);
			character = 0;
			slice_start = i;
			state = ST_STRING;
			continue state_loop;
		}
	}
}

function next_character(source: string, index: number, i: number, c: number, wide: boolean): Token {
	const ST_CHAR = 0;
	const ST_ESCAPE = 1;
	const ST_END = 2;

	let splice_index: number;
	let character = 0;
	let characters: number[] | null = null;
	let state = ST_CHAR;

	state_loop:
	while (true) {
		switch (state) {
		case ST_CHAR:
			if (i >= source.length) {
				return { type: TK_NONE, offset: index, length: i - index };
			}
			if (c === C_BACKSLASH) {
				i++;
				c = source.charCodeAt(i);
				state = ST_ESCAPE;
				continue state_loop;
			} else if (c === C_SINGLE_QUOTE) {
				i++;
				return { type: TK_NONE, offset: index, length: i - index };
			} else if (isHighSurrogate(c)) {
				const c1 = c;
				i++;
				c = source.charCodeAt(i);
				if (!isLowSurrogate(c)) {
					return { type: TK_NONE, offset: index, length: i - index };
				}
				const c2 = c;
				character = combineSurrogates(c1, c2);
				i++;
				c = source.charCodeAt(i);
			} else if (isLowSurrogate(c)) {
				return { type: TK_NONE, offset: index, length: i - index };
			} else if (c === C_CARRIAGE_RETURN || c === C_LINE_FEED) {
				i++;
				return { type: TK_NONE, offset: index, length: i - index };
			} else if ((splice_index = skip_splice(source, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
				continue;
			} else if (c !== C_QUESTION) {
				character = c;
				i++;
				c = source.charCodeAt(i);
			} else {
				const trigraph = trigraph_replacement(source, i);
				if (trigraph === TR_NONE) {
					character = C_QUESTION;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				}
				i += 3;
				c = source.charCodeAt(i);
				if (trigraph === TR_BACKSLASH) {
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
						continue state_loop;
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						if (source.charCodeAt(i) === C_LINE_FEED) i++;
						c = source.charCodeAt(i);
						continue state_loop;
					}
					state = ST_ESCAPE;
					continue state_loop;
				}
				character = TRIGRAPHS.charCodeAt(trigraph);
			}
			state = ST_END;
			continue state_loop;
		case ST_ESCAPE:
			while (true) {
				if (isOctal(c)) {
					let digits = 1;
					character = c - C_DIGIT_0;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (digits < 3 && isOctal(c)) {
							character = (character << 3) + (c - C_DIGIT_0);
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					state = ST_END;
					continue state_loop;
				} else if (c == C_LOWER_X) {
					let digits = 0;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (isHexadecimal(c)) {
							character = (character << 4) + hexValue(c);
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					if (!digits) {
						return { type: TK_NONE, offset: index, length: i - index };
					}
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_A) {
					character = 0x07;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_B) {
					character = 0x08;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_F) {
					character = 0x0C;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_N) {
					character = 0x0A;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_R) {
					character = 0x0D;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_T) {
					character = 0x09;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_LOWER_V) {
					character = 0x0B;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				} else if (c === C_BACKSLASH || c === C_SINGLE_QUOTE || c === C_DOUBLE_QUOTE || c === C_QUESTION) {
					character = c;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				if (c !== C_QUESTION) {
					break;
				}
				const trigraph = trigraph_replacement(source, i);
				if (trigraph === TR_NONE) {
					character = C_QUESTION;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
				}
				i += 3;
				c = source.charCodeAt(i);
				if (trigraph === TR_BACKSLASH) {
					character = C_BACKSLASH;
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						if (source.charCodeAt(i) === C_LINE_FEED) i++;
						c = source.charCodeAt(i);
					}
				} else {
					character = TRIGRAPHS.charCodeAt(trigraph);
				}
				state = ST_END;
				continue state_loop;
			}
			return { type: TK_NONE, offset: index, length: i - index };
		case ST_END:
			while (true) {
				if (i >= source.length) {
					return { type: TK_NONE, offset: index, length: i - index };
				}
				if (c === C_SINGLE_QUOTE) {
					i++;
					if (characters === null) {
						return { type: TK_CHARACTER, offset: index, length: i - index, character: character, characters: characters, wide: wide };
					} else {
						characters.push(character);
						return { type: TK_CHARACTER, offset: index, length: i - index, character: -1, characters: characters, wide: wide };
					}
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				if (characters === null) {
					characters = [];
				}
				characters.push(character);
				character = 0;
				state = ST_CHAR;
				continue state_loop;
			}
		}
	}
}

const TR_NONE = 0;
const TR_HASH = 1;
const TR_LEFT_BRACKET = 2;
const TR_RIGHT_BRACKET = 3;
const TR_CARET = 4;
const TR_LEFT_BRACE = 5;
const TR_RIGHT_BRACE = 6;
const TR_PIPE = 7;
const TR_TILDE = 8;
const TR_BACKSLASH = 9;

const TRIGRAPHS = "?#[]^{}|~\\"

function trigraph_replacement(source: string, i: number): typeof TR_NONE | typeof TR_HASH | typeof TR_LEFT_BRACKET | typeof TR_RIGHT_BRACKET | typeof TR_CARET | typeof TR_LEFT_BRACE | typeof TR_RIGHT_BRACE | typeof TR_PIPE | typeof TR_TILDE | typeof TR_BACKSLASH {
	if (source.charCodeAt(i) !== C_QUESTION || source.charCodeAt(i + 1) !== C_QUESTION) {
		return TR_NONE;
	}
	switch (source.charCodeAt(i + 2)) {
	case C_EQUALS:
		return TR_HASH;
	case C_LEFT_PAREN:
		return TR_LEFT_BRACKET;
	case C_RIGHT_PAREN:
		return TR_RIGHT_BRACKET;
	case C_SINGLE_QUOTE:
		return TR_CARET;
	case C_LESS_THAN:
		return TR_LEFT_BRACE;
	case C_GREATER_THAN:
		return TR_RIGHT_BRACE;
	case C_EXCLAMATION:
		return TR_PIPE;
	case C_MINUS:
		return TR_TILDE;
	case C_SLASH:
		return TR_BACKSLASH;
	default:
		return TR_NONE;
	}
}

function skip_splice(source: string, i: number, c: number): number {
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
		} else if (c === C_QUESTION && trigraph_replacement(source, i) === TR_BACKSLASH) {
			i += 3;
			c = source.charCodeAt(i);
			if (c === C_LINE_FEED) {
				i++;
				skip_index = i;
				c = source.charCodeAt(i);
				continue;
			} else if (c === C_CARRIAGE_RETURN) {
				i++;
				if (source.charCodeAt(i) === C_LINE_FEED) {
					i++;
					c = source.charCodeAt(i);
				}
				skip_index = i;
				continue;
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
