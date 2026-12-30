import { PP_CHARACTER_CONSTANT, PP_HEADER_NAME, PP_IDENTIFIER, PP_NUMBER, PP_OPERATOR, PP_OTHER, PP_STRING_LITERAL, type PPTokenType, type Tokens } from "./tokenizer.js";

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
export const TK_INTEGER_EXTENDED = 48;
export const TK_FLOATING_POINT = 49;
export const TK_QUESTION = 50;
export const TK_STRINGIZE = 51;
export const TK_CONCAT = 52;
export const TK_LOGICAL_NOT = 53;
export const TK_NOT_EQUAL = 54;
export const TK_MODULO = 55;
export const TK_MODULO_ASSIGN = 56;
export const TK_AMPERSAND = 57;
export const TK_BITWISE_AND_ASSIGN = 58;
export const TK_LOGICAL_AND = 59;
export const TK_LEFT_PAREN = 60;
export const TK_RIGHT_PAREN = 61;
export const TK_ASTERISK = 62;
export const TK_MULTIPLY_ASSIGN = 63;
export const TK_PLUS = 64;
export const TK_PLUS_ASSIGN = 65;
export const TK_INCREMENT = 66;
export const TK_COMMA = 67;
export const TK_MINUS = 68;
export const TK_MINUS_ASSIGN = 69;
export const TK_DECREMENT = 70;
export const TK_COLON = 71;
export const TK_SEMICOLON = 72;
export const TK_LESS_THAN = 73;
export const TK_LESS_THAN_OR_EQUAL = 74;
export const TK_LEFT_SHIFT = 75;
export const TK_LEFT_SHIFT_ASSIGN = 76;
export const TK_ASSIGN = 77;
export const TK_EQUALS = 78;
export const TK_GREATER_THAN = 79;
export const TK_GREATER_THAN_OR_EQUAL = 80;
export const TK_RIGHT_SHIFT = 81;
export const TK_RIGHT_SHIFT_ASSIGN = 82;
export const TK_LEFT_BRACKET = 83;
export const TK_RIGHT_BRACKET = 84;
export const TK_XOR = 85;
export const TK_XOR_ASSIGN = 86;
export const TK_LEFT_BRACE = 87;
export const TK_RIGHT_BRACE = 88;
export const TK_BITWISE_OR = 89;
export const TK_BITWISE_OR_ASSIGN = 90;
export const TK_LOGICAL_OR = 91;
export const TK_BITWISE_NOT = 92;
export const TK_CHARACTER = 93;
export const TK_STRING = 94;
export const TK_DIVIDE = 95;
export const TK_DIVIDE_ASSIGN = 96;
export const TK_PERIOD = 97;
export const TK_ARROW = 98;
export const TK_ELLIPSIS = 99;
export const TK_HEADER_NAME = 100;

export const TK_EOF = 9999;

export type TokenType =
	| typeof TK_NONE
	| typeof TK_WHITESPACE
	| typeof TK_COMMENT
	| typeof TK_IDENTIFIER
	| typeof TK_DO
	| typeof TK_IF
	| typeof TK_FOR
	| typeof TK_INT
	| typeof TK_AUTO
	| typeof TK_CASE
	| typeof TK_CHAR
	| typeof TK_ELIF
	| typeof TK_ELSE
	| typeof TK_ENUM
	| typeof TK_GOTO
	| typeof TK_LINE
	| typeof TK_LONG
	| typeof TK_VOID
	| typeof TK_BREAK
	| typeof TK_CONST
	| typeof TK_ENDIF
	| typeof TK_ERROR
	| typeof TK_FLOAT
	| typeof TK_IFDEF
	| typeof TK_SHORT
	| typeof TK_UNDEF
	| typeof TK_UNION
	| typeof TK_WHILE
	| typeof TK_DEFINE
	| typeof TK_DOUBLE
	| typeof TK_EXTERN
	| typeof TK_IFNDEF
	| typeof TK_PRAGMA
	| typeof TK_RETURN
	| typeof TK_SIGNED
	| typeof TK_SIZEOF
	| typeof TK_STATIC
	| typeof TK_STRUCT
	| typeof TK_SWITCH
	| typeof TK_DEFAULT
	| typeof TK_DEFINED
	| typeof TK_INCLUDE
	| typeof TK_TYPEDEF
	| typeof TK_CONTINUE
	| typeof TK_REGISTER
	| typeof TK_UNSIGNED
	| typeof TK_VOLATILE
	| typeof TK_INTEGER
	| typeof TK_INTEGER_EXTENDED
	| typeof TK_FLOATING_POINT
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
	| typeof TK_CHARACTER
	| typeof TK_STRING
	| typeof TK_DIVIDE
	| typeof TK_DIVIDE_ASSIGN
	| typeof TK_PERIOD
	| typeof TK_ARROW
	| typeof TK_ELLIPSIS
	| typeof TK_HEADER_NAME
	| typeof TK_EOF
;

export const FL_LONG = 1;
export const FL_UNSIGNED = 2;
export const FL_FLOAT = 4;
export const FL_WIDE = 8;
export const FL_LOCAL = 16;

type StringTokenType =
	| typeof TK_IDENTIFIER
	| typeof TK_ELIF
	| typeof TK_LINE
	| typeof TK_ENDIF
	| typeof TK_ERROR
	| typeof TK_IFDEF
	| typeof TK_UNDEF
	| typeof TK_DEFINE
	| typeof TK_IFNDEF
	| typeof TK_PRAGMA
	| typeof TK_DEFINED
	| typeof TK_INCLUDE
	| typeof TK_CHARACTER
	| typeof TK_STRING
	| typeof TK_HEADER_NAME;

type SimpleTokenType = Exclude<TokenType, StringTokenType | typeof TK_INTEGER | typeof TK_INTEGER_EXTENDED | typeof TK_FLOATING_POINT>;

export type Token =
	|	{
			type: SimpleTokenType;
			offset: number;
			length: number;
			flags: number;
			value: null;
		}
	|	{
			type: StringTokenType;
			offset: number;
			length: number;
			flags: number;
			value: string;
		}
	|	{
			type: typeof TK_INTEGER;
			offset: number;
			length: number;
			flags: number;
			value: number;
		}
	|	{
			type: typeof TK_INTEGER_EXTENDED;
			offset: number;
			length: number;
			flags: number;
			value: bigint;
		}
	|	{
			type: typeof TK_FLOATING_POINT;
			offset: number;
			length: number;
			flags: number;
			value: number;
		}
;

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

function isHexadecimal(c: number): boolean {
	return (c >= C_DIGIT_0 && c <= C_DIGIT_9) || (c >= C_LOWER_A && c <= C_LOWER_F) || (c >= C_UPPER_A && c <= C_UPPER_F);
}

function isOctal(c: number): boolean {
	return c >= C_DIGIT_0 && c <= C_DIGIT_7;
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

class LegacyTokens implements Tokens {
	#tokens: Array<Token>;
	readonly tokens: number;

	constructor(tokens: Array<Token>) {
		this.#tokens = tokens;
		this.tokens = tokens.length;
	}

	pp_type(i: number): PPTokenType {
		const token = this.#tokens[i];
		if (!token) {
			throw new Error(`Token at index ${i} does not exist`);
		}
		return to_pp_type(token.type);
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
		return this.#tokens.map(token => ({
			type: to_pp_type(token.type),
			offset: token.offset,
			length: token.length
		}));
	}
}

function to_pp_type(type: TokenType): PPTokenType {
	switch (type) {
	case TK_IDENTIFIER:
	case TK_DO:
	case TK_IF:
	case TK_FOR:
	case TK_INT:
	case TK_AUTO:
	case TK_CASE:
	case TK_CHAR:
	case TK_ELIF:
	case TK_ELSE:
	case TK_ENUM:
	case TK_GOTO:
	case TK_LINE:
	case TK_LONG:
	case TK_VOID:
	case TK_BREAK:
	case TK_CONST:
	case TK_ENDIF:
	case TK_ERROR:
	case TK_FLOAT:
	case TK_IFDEF:
	case TK_SHORT:
	case TK_UNDEF:
	case TK_UNION:
	case TK_WHILE:
	case TK_DEFINE:
	case TK_DOUBLE:
	case TK_EXTERN:
	case TK_IFNDEF:
	case TK_PRAGMA:
	case TK_RETURN:
	case TK_SIGNED:
	case TK_SIZEOF:
	case TK_STATIC:
	case TK_STRUCT:
	case TK_SWITCH:
	case TK_DEFAULT:
	case TK_DEFINED:
	case TK_INCLUDE:
	case TK_TYPEDEF:
	case TK_CONTINUE:
	case TK_REGISTER:
	case TK_UNSIGNED:
	case TK_VOLATILE:
		return PP_IDENTIFIER;
	case TK_INTEGER:
	case TK_INTEGER_EXTENDED:
	case TK_FLOATING_POINT:
		return PP_NUMBER;
	case TK_QUESTION:
	case TK_STRINGIZE:
	case TK_CONCAT:
	case TK_LOGICAL_NOT:
	case TK_NOT_EQUAL:
	case TK_MODULO:
	case TK_MODULO_ASSIGN:
	case TK_AMPERSAND:
	case TK_BITWISE_AND_ASSIGN:
	case TK_LOGICAL_AND:
	case TK_LEFT_PAREN:
	case TK_RIGHT_PAREN:
	case TK_ASTERISK:
	case TK_MULTIPLY_ASSIGN:
	case TK_PLUS:
	case TK_PLUS_ASSIGN:
	case TK_INCREMENT:
	case TK_COMMA:
	case TK_MINUS:
	case TK_MINUS_ASSIGN:
	case TK_DECREMENT:
	case TK_COLON:
	case TK_SEMICOLON:
	case TK_LESS_THAN:
	case TK_LESS_THAN_OR_EQUAL:
	case TK_LEFT_SHIFT:
	case TK_LEFT_SHIFT_ASSIGN:
	case TK_ASSIGN:
	case TK_EQUALS:
	case TK_GREATER_THAN:
	case TK_GREATER_THAN_OR_EQUAL:
	case TK_RIGHT_SHIFT:
	case TK_RIGHT_SHIFT_ASSIGN:
	case TK_LEFT_BRACKET:
	case TK_RIGHT_BRACKET:
	case TK_XOR:
	case TK_XOR_ASSIGN:
	case TK_LEFT_BRACE:
	case TK_RIGHT_BRACE:
	case TK_BITWISE_OR:
	case TK_BITWISE_OR_ASSIGN:
	case TK_LOGICAL_OR:
	case TK_BITWISE_NOT:
	case TK_DIVIDE:
	case TK_DIVIDE_ASSIGN:
	case TK_PERIOD:
	case TK_ARROW:
	case TK_ELLIPSIS:
		return PP_OPERATOR;
	case TK_CHARACTER:
		return PP_CHARACTER_CONSTANT;
	case TK_STRING:
		return PP_STRING_LITERAL;
	case TK_HEADER_NAME:
		return PP_HEADER_NAME;
	}

	return PP_OTHER;
}

export function legacy_tokenize(source: string): LegacyTokens {
	let index = 0;
	const tokens = [];
	let token;
	while (true) {
		token = next(source, index);
		if (token.type === TK_EOF) {
			break;
		}
		if (token.type !== TK_WHITESPACE && token.type !== TK_COMMENT) {
			tokens.push(token);
		}
		index += token.length;
	}
	return new LegacyTokens(tokens);
}

export function next(source: string, index: number): Token {
	let i = index;
	let j: number;
	let c = source.charCodeAt(i);
	let splice_index: number;
	main:
	while (true) {
		switch ((c & ~0x7F) ? C_ERR : c & 0x7F)
		{
		case C_NUL:
			if (i === source.length) {
				return simple_token(TK_EOF, index, i - index);
			}
			i++;
			return simple_token(TK_NONE, index, i - index);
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
			return simple_token(TK_NONE, index, i - index);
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
			return simple_token(TK_NONE, index, i - index);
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
					return simple_token(TK_NOT_EQUAL, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_LOGICAL_NOT, index, i - index);
		case C_DOUBLE_QUOTE:
			i++;
			c = source.charCodeAt(i);
			return next_string(source, index, i, c, 0);
		case C_HASH:
			i++;
			c = source.charCodeAt(i);
			return next_hash(source, index, i, c);
		case C_DOLLAR:
			i++;
			return simple_token(TK_NONE, index, i - index);
		case C_PERCENT:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return simple_token(TK_MODULO_ASSIGN, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_MODULO, index, i - index);
		case C_AMPERSAND:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return simple_token(TK_BITWISE_AND_ASSIGN, index, i - index);
				} else if (c === C_AMPERSAND) {
					i++;
					return simple_token(TK_LOGICAL_AND, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_AMPERSAND, index, i - index);
		case C_SINGLE_QUOTE:
			i++;
			c = source.charCodeAt(i);
			return next_character(source, index, i, c, 0);
		case C_LEFT_PAREN:
			i++;
			return simple_token(TK_LEFT_PAREN, index, i - index);
		case C_RIGHT_PAREN:
			i++;
			return simple_token(TK_RIGHT_PAREN, index, i - index);
		case C_ASTERISK:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return simple_token(TK_MULTIPLY_ASSIGN, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_ASTERISK, index, i - index);
		case C_PLUS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return simple_token(TK_PLUS_ASSIGN, index, i - index);
				} else if (c === C_PLUS) {
					i++;
					return simple_token(TK_INCREMENT, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_PLUS, index, i - index);
		case C_COMMA:
			i++;
			return simple_token(TK_COMMA, index, i - index);
		case C_MINUS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					return simple_token(TK_MINUS_ASSIGN, index, i - index);
				} else if (c === C_MINUS) {
					i++;
					return simple_token(TK_DECREMENT, index, i - index);
				} else if (c === C_GREATER_THAN) {
					i++;
					return simple_token(TK_ARROW, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_MINUS, index, i - index);
		case C_PERIOD:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (isDecimal(c)) {
					return next_number(source, index, index, C_PERIOD);
				} else if (c === C_PERIOD) {
					i++;
					c = source.charCodeAt(i);
					while (true) {
						if (c === C_PERIOD) {
							i++;
							return simple_token(TK_ELLIPSIS, index, i - index);
						}
						if (c !== C_BACKSLASH && c !== C_QUESTION) {
							break;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					return simple_token(TK_PERIOD, index, 1);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_PERIOD, index, i - index);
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
					return simple_token(TK_DIVIDE_ASSIGN, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_DIVIDE, index, i - index);
		case C_DIGIT_0:
			return next_number(source, index, i, c);
		case C_DIGIT_1:
		case C_DIGIT_2:
		case C_DIGIT_3:
		case C_DIGIT_4:
		case C_DIGIT_5:
		case C_DIGIT_6:
		case C_DIGIT_7:
		case C_DIGIT_8:
		case C_DIGIT_9:
			return next_number(source, index, i, c);
		case C_COLON:
			i++;
			return simple_token(TK_COLON, index, i - index);
		case C_SEMICOLON:
			i++;
			return simple_token(TK_SEMICOLON, index, i - index);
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
							return simple_token(TK_LEFT_SHIFT_ASSIGN, index, i - index);
						}
						if (c !== C_BACKSLASH && c !== C_QUESTION) {
							break;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					return simple_token(TK_LEFT_SHIFT, index, i - index);
				} else if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return simple_token(TK_LESS_THAN_OR_EQUAL, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_LESS_THAN, index, i - index);
		case C_EQUALS:
			i++;
			c = source.charCodeAt(i);
			while (true) {
				if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return simple_token(TK_EQUALS, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_ASSIGN, index, i - index);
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
							return simple_token(TK_RIGHT_SHIFT_ASSIGN, index, i - index);
						}
						if (c !== C_BACKSLASH && c !== C_QUESTION) {
							break;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							i = splice_index;
							c = source.charCodeAt(i);
							continue;
						}
						break;
					}
					return simple_token(TK_RIGHT_SHIFT, index, i - index);
				} else if (c === C_EQUALS) {
					i++;
					c = source.charCodeAt(i);
					return simple_token(TK_GREATER_THAN_OR_EQUAL, index, i - index);
				}
				if (c !== C_BACKSLASH && c !== C_QUESTION) {
					break;
				}
				if ((splice_index = skip_splice(source, i, c)) !== i) {
					i = splice_index;
					c = source.charCodeAt(i);
					continue;
				}
				break;
			}
			return simple_token(TK_GREATER_THAN, index, i - index);
		case C_QUESTION:
			switch (trigraph_replacement(source, i)) {
			case TR_HASH:
				i += 3;
				c = source.charCodeAt(i);
				return next_hash(source, index, i, c);
			case TR_LEFT_BRACKET:
				i += 3;
				c = source.charCodeAt(i);
				return simple_token(TK_LEFT_BRACKET, index, i - index);
			case TR_RIGHT_BRACKET:
				i += 3;
				c = source.charCodeAt(i);
				return simple_token(TK_RIGHT_BRACKET, index, i - index);
			case TR_CARET:
				i += 3;
				c = source.charCodeAt(i);
				return next_xor(source, index, i, c);
			case TR_LEFT_BRACE:
				i += 3;
				c = source.charCodeAt(i);
				return simple_token(TK_LEFT_BRACE, index, i - index);
			case TR_RIGHT_BRACE:
				i += 3;
				c = source.charCodeAt(i);
				return simple_token(TK_RIGHT_BRACE, index, i - index);
			case TR_PIPE:
				i += 3;
				c = source.charCodeAt(i);
				return next_pipe(source, index, i, c);
			case TR_TILDE:
				i += 3;
				c = source.charCodeAt(i);
				return simple_token(TK_BITWISE_NOT, index, i - index);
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
				return simple_token(TK_NONE, index, i - index);
			}
			return simple_token(TK_QUESTION, index, 1);
		case C_AT:
			i++;
			return simple_token(TK_NONE, index, i - index);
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
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_UPPER_L:
			i++;
			c = source.charCodeAt(i);
			j = i;
			while (true) {
				if (c === C_SINGLE_QUOTE) {
					i = j + 1;
					c = source.charCodeAt(i);
					return next_character(source, index, i, c, FL_WIDE);
				} else if (c === C_DOUBLE_QUOTE) {
					i = j + 1;
					c = source.charCodeAt(i);
					return next_string(source, index, i, c, FL_WIDE);
				}
				if ((splice_index = skip_splice(source, j, c)) !== j) {
					j = splice_index;
					c = source.charCodeAt(j);
					continue;
				}
				/* roll back to i, since we can't handle jumping into a splice */
				c = source.charCodeAt(i);
				break;
			}
			return next_identifier(source, index, i, ST_IDENTIFIER);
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
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LEFT_BRACKET:
			i++;
			return simple_token(TK_LEFT_BRACKET, index, i - index);
		case C_BACKSLASH:
			if ((splice_index = skip_splice(source, i, c)) !== i) {
				i = splice_index;
				c = source.charCodeAt(i);
				continue;
			}
			i++;
			return simple_token(TK_NONE, index, i - index);
		case C_RIGHT_BRACKET:
			i++;
			return simple_token(TK_RIGHT_BRACKET, index, i - index);
		case C_CARET:
			i++;
			c = source.charCodeAt(i);
			return next_xor(source, index, i, c);
		case C_UNDERSCORE:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_BACKTICK:
			i++;
			return simple_token(TK_NONE, index, i - index);
		case C_LOWER_A:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_A);
		case C_LOWER_B:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_B);
		case C_LOWER_C:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_C);
		case C_LOWER_D:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_D);
		case C_LOWER_E:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_E);
		case C_LOWER_F:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_F);
		case C_LOWER_G:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_G);
		case C_LOWER_H:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LOWER_I:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_I);
		case C_LOWER_J:
		case C_LOWER_K:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LOWER_L:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_L);
		case C_LOWER_M:
		case C_LOWER_N:
		case C_LOWER_O:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LOWER_P:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_P);
		case C_LOWER_Q:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LOWER_R:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_R);
		case C_LOWER_S:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_S);
		case C_LOWER_T:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_T);
		case C_LOWER_U:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_U);
		case C_LOWER_V:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_V);
		case C_LOWER_W:
			i++;
			return next_identifier(source, index, i, ST_KEYWORD_W);
		case C_LOWER_X:
		case C_LOWER_Y:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LOWER_Z:
			i++;
			return next_identifier(source, index, i, ST_IDENTIFIER);
		case C_LEFT_BRACE:
			i++;
			return simple_token(TK_LEFT_BRACE, index, i - index);
		case C_PIPE:
			i++;
			c = source.charCodeAt(i);
			return next_pipe(source, index, i, c);
		case C_RIGHT_BRACE:
			i++;
			return simple_token(TK_RIGHT_BRACE, index, i - index);
		case C_TILDE:
			i++;
			return simple_token(TK_BITWISE_NOT, index, i - index);
		case C_DEL:
			i++;
			return simple_token(TK_NONE, index, i - index);
		case C_ERR:
			if (c === -1) {
				return simple_token(TK_EOF, index, i - index);
			}
			i++;
			return simple_token(TK_NONE, index, i - index);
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
			return simple_token(TK_NONE, index, i - index);
		}
		if (c === closing_delimiter) {
			if (value.length === 0 && i === slice_start) {
				return simple_token(TK_NONE, index, i + 1 - index);
			}
			value += source.slice(slice_start, i);
			return string_token(TK_HEADER_NAME, index, i + 1 - index, closing_delimiter === C_DOUBLE_QUOTE ? FL_LOCAL : 0, value);
		}
		if (c === C_CARRIAGE_RETURN || c === C_LINE_FEED) {
			i++;
			return simple_token(TK_NONE, index, i - index);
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
		return simple_token(TK_WHITESPACE, index, i - index);
	}
}

function next_comment(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (i >= source.length) {
			return simple_token(TK_NONE, index, i - index);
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
				return simple_token(TK_COMMENT, index, i - index);
			}
			if (i >= source.length) {
				return simple_token(TK_NONE, index, i - index);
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

const ST_INITIAL = 0;
const ST_IDENTIFIER = -1;
const ST_KEYWORD_A = 1;
const ST_KEYWORD_B = 2;
const ST_KEYWORD_C = 3;
const ST_KEYWORD_D = 4;
const ST_KEYWORD_E = 5;
const ST_KEYWORD_F = 6;
const ST_KEYWORD_G = 7;
const ST_KEYWORD_I = 8;
const ST_KEYWORD_L = 9;
const ST_KEYWORD_P = 10;
const ST_KEYWORD_R = 11;
const ST_KEYWORD_S = 12;
const ST_KEYWORD_T = 13;
const ST_KEYWORD_U = 14;
const ST_KEYWORD_V = 15;
const ST_KEYWORD_W = 16;
const ST_KEYWORD_AU = 17;
const ST_KEYWORD_BR = 18;
const ST_KEYWORD_CA = 19;
const ST_KEYWORD_CH = 20;
const ST_KEYWORD_CO = 21;
const ST_KEYWORD_DE = 22;
const ST_KEYWORD_DO = 23;
const ST_KEYWORD_EL = 24;
const ST_KEYWORD_EN = 25;
const ST_KEYWORD_ER = 26;
const ST_KEYWORD_EX = 27;
const ST_KEYWORD_FL = 28;
const ST_KEYWORD_FO = 29;
const ST_KEYWORD_GO = 30;
const ST_KEYWORD_IF = 31;
const ST_KEYWORD_IN = 32;
const ST_KEYWORD_LI = 33;
const ST_KEYWORD_LO = 34;
const ST_KEYWORD_PR = 35;
const ST_KEYWORD_RE = 36;
const ST_KEYWORD_SH = 37;
const ST_KEYWORD_SI = 38;
const ST_KEYWORD_ST = 39;
const ST_KEYWORD_SW = 40;
const ST_KEYWORD_TY = 41;
const ST_KEYWORD_UN = 42;
const ST_KEYWORD_VO = 43;
const ST_KEYWORD_WH = 44;
const ST_KEYWORD_AUT = 45;
const ST_KEYWORD_BRE = 46;
const ST_KEYWORD_CAS = 47;
const ST_KEYWORD_CHA = 48;
const ST_KEYWORD_CON = 49;
const ST_KEYWORD_DEF = 50;
const ST_KEYWORD_DOU = 51;
const ST_KEYWORD_ELI = 52;
const ST_KEYWORD_ELS = 53;
const ST_KEYWORD_END = 54;
const ST_KEYWORD_ENU = 55;
const ST_KEYWORD_ERR = 56;
const ST_KEYWORD_EXT = 57;
const ST_KEYWORD_FLO = 58;
const ST_KEYWORD_FOR = 59;
const ST_KEYWORD_GOT = 60;
const ST_KEYWORD_IFD = 61;
const ST_KEYWORD_IFN = 62;
const ST_KEYWORD_INC = 63;
const ST_KEYWORD_INT = 64;
const ST_KEYWORD_LIN = 65;
const ST_KEYWORD_LON = 66;
const ST_KEYWORD_PRA = 67;
const ST_KEYWORD_REG = 68;
const ST_KEYWORD_RET = 69;
const ST_KEYWORD_SHO = 70;
const ST_KEYWORD_SIG = 71;
const ST_KEYWORD_SIZ = 72;
const ST_KEYWORD_STA = 73;
const ST_KEYWORD_STR = 74;
const ST_KEYWORD_SWI = 75;
const ST_KEYWORD_TYP = 76;
const ST_KEYWORD_UND = 77;
const ST_KEYWORD_UNI = 78;
const ST_KEYWORD_UNS = 79;
const ST_KEYWORD_VOI = 80;
const ST_KEYWORD_VOL = 81;
const ST_KEYWORD_WHI = 82;
const ST_KEYWORD_AUTO = 83;
const ST_KEYWORD_BREA = 84;
const ST_KEYWORD_CASE = 85;
const ST_KEYWORD_CHAR = 86;
const ST_KEYWORD_CONS = 87;
const ST_KEYWORD_CONT = 88;
const ST_KEYWORD_DEFA = 89;
const ST_KEYWORD_DEFI = 90;
const ST_KEYWORD_DOUB = 91;
const ST_KEYWORD_ELIF = 92;
const ST_KEYWORD_ELSE = 93;
const ST_KEYWORD_ENDI = 94;
const ST_KEYWORD_ENUM = 95;
const ST_KEYWORD_ERRO = 96;
const ST_KEYWORD_EXTE = 97;
const ST_KEYWORD_FLOA = 98;
const ST_KEYWORD_GOTO = 99;
const ST_KEYWORD_IFDE = 100;
const ST_KEYWORD_IFND = 101;
const ST_KEYWORD_INCL = 102;
const ST_KEYWORD_LINE = 103;
const ST_KEYWORD_LONG = 104;
const ST_KEYWORD_PRAG = 105;
const ST_KEYWORD_REGI = 106;
const ST_KEYWORD_RETU = 107;
const ST_KEYWORD_SHOR = 108;
const ST_KEYWORD_SIGN = 109;
const ST_KEYWORD_SIZE = 110;
const ST_KEYWORD_STAT = 111;
const ST_KEYWORD_STRU = 112;
const ST_KEYWORD_SWIT = 113;
const ST_KEYWORD_TYPE = 114;
const ST_KEYWORD_UNDE = 115;
const ST_KEYWORD_UNIO = 116;
const ST_KEYWORD_UNSI = 117;
const ST_KEYWORD_VOID = 118;
const ST_KEYWORD_VOLA = 119;
const ST_KEYWORD_WHIL = 120;
const ST_KEYWORD_BREAK = 121;
const ST_KEYWORD_CONST = 122;
const ST_KEYWORD_CONTI = 123;
const ST_KEYWORD_DEFAU = 124;
const ST_KEYWORD_DEFIN = 125;
const ST_KEYWORD_DOUBL = 126;
const ST_KEYWORD_ENDIF = 127;
const ST_KEYWORD_ERROR = 128;
const ST_KEYWORD_EXTER = 129;
const ST_KEYWORD_FLOAT = 130;
const ST_KEYWORD_IFDEF = 131;
const ST_KEYWORD_IFNDE = 132;
const ST_KEYWORD_INCLU = 133;
const ST_KEYWORD_PRAGM = 134;
const ST_KEYWORD_REGIS = 135;
const ST_KEYWORD_RETUR = 136;
const ST_KEYWORD_SHORT = 137;
const ST_KEYWORD_SIGNE = 138;
const ST_KEYWORD_SIZEO = 139;
const ST_KEYWORD_STATI = 140;
const ST_KEYWORD_STRUC = 141;
const ST_KEYWORD_SWITC = 142;
const ST_KEYWORD_TYPED = 143;
const ST_KEYWORD_UNDEF = 144;
const ST_KEYWORD_UNION = 145;
const ST_KEYWORD_UNSIG = 146;
const ST_KEYWORD_VOLAT = 147;
const ST_KEYWORD_WHILE = 148;
const ST_KEYWORD_CONTIN = 149;
const ST_KEYWORD_DEFAUL = 150;
const ST_KEYWORD_DEFINE = 151;
const ST_KEYWORD_DOUBLE = 152;
const ST_KEYWORD_EXTERN = 153;
const ST_KEYWORD_IFNDEF = 154;
const ST_KEYWORD_INCLUD = 155;
const ST_KEYWORD_PRAGMA = 156;
const ST_KEYWORD_REGIST = 157;
const ST_KEYWORD_RETURN = 158;
const ST_KEYWORD_SIGNED = 159;
const ST_KEYWORD_SIZEOF = 160;
const ST_KEYWORD_STATIC = 161;
const ST_KEYWORD_STRUCT = 162;
const ST_KEYWORD_SWITCH = 163;
const ST_KEYWORD_TYPEDE = 164;
const ST_KEYWORD_UNSIGN = 165;
const ST_KEYWORD_VOLATI = 166;
const ST_KEYWORD_CONTINU = 167;
const ST_KEYWORD_DEFAULT = 168;
const ST_KEYWORD_DEFINED = 169;
const ST_KEYWORD_INCLUDE = 170;
const ST_KEYWORD_REGISTE = 171;
const ST_KEYWORD_TYPEDEF = 172;
const ST_KEYWORD_UNSIGNE = 173;
const ST_KEYWORD_VOLATIL = 174;
const ST_KEYWORD_CONTINUE = 175;
const ST_KEYWORD_REGISTER = 176;
const ST_KEYWORD_UNSIGNED = 177;
const ST_KEYWORD_VOLATILE = 178;

function next_identifier(source: string, index: number, i: number, state: number): Token {
    let slice_start = i - 1;
    let identifier_start = i - 1;
    let splice_end;
    let identifier: string | null = null;

identifier_loop:
    while (i < source.length)
    {
        let c = source.charCodeAt(i);
        switch (c)
        {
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
            state = ST_IDENTIFIER;
            i++;
            break;
        case C_QUESTION:
            if (!source.startsWith("??/", i)) {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            splice_end = i + 3;
            c = source.charCodeAt(splice_end);
            if (c === C_LINE_FEED) {
                splice_end++;
            } else if (c === C_CARRIAGE_RETURN) {
                splice_end += source.startsWith("\n", splice_end + 1) ? 2 : 1;
            } else {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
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
            state = ST_IDENTIFIER;
            i++;
            break;
        case C_BACKSLASH:
            splice_end = i + 1;
            c = source.charCodeAt(splice_end);
            if (c === C_LINE_FEED) {
                splice_end++;
            } else if (c === C_CARRIAGE_RETURN) {
                splice_end += source.startsWith("\n", splice_end + 1) ? 2 : 1;
            } else {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
        case C_UNDERSCORE:
            state = ST_IDENTIFIER;
            i++;
            break;
        case C_LOWER_A:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_A; break;
            case ST_KEYWORD_C: state = ST_KEYWORD_CA; break;
            case ST_KEYWORD_CH: state = ST_KEYWORD_CHA; break;
            case ST_KEYWORD_PR: state = ST_KEYWORD_PRA; break;
            case ST_KEYWORD_ST: state = ST_KEYWORD_STA; break;
            case ST_KEYWORD_BRE: state = ST_KEYWORD_BREA; break;
            case ST_KEYWORD_DEF: state = ST_KEYWORD_DEFA; break;
            case ST_KEYWORD_FLO: state = ST_KEYWORD_FLOA; break;
            case ST_KEYWORD_VOL: state = ST_KEYWORD_VOLA; break;
            case ST_KEYWORD_PRAGM: state = ST_KEYWORD_PRAGMA; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_B:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_B; break;
            case ST_KEYWORD_DOU: state = ST_KEYWORD_DOUB; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_C:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_C; break;
            case ST_KEYWORD_IN: state = ST_KEYWORD_INC; break;
            case ST_KEYWORD_STRU: state = ST_KEYWORD_STRUC; break;
            case ST_KEYWORD_SWIT: state = ST_KEYWORD_SWITC; break;
            case ST_KEYWORD_STATI: state = ST_KEYWORD_STATIC; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_D:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_D; break;
            case ST_KEYWORD_EN: state = ST_KEYWORD_END; break;
            case ST_KEYWORD_IF: state = ST_KEYWORD_IFD; break;
            case ST_KEYWORD_UN: state = ST_KEYWORD_UND; break;
            case ST_KEYWORD_IFN: state = ST_KEYWORD_IFND; break;
            case ST_KEYWORD_VOI: state = ST_KEYWORD_VOID; break;
            case ST_KEYWORD_TYPE: state = ST_KEYWORD_TYPED; break;
            case ST_KEYWORD_INCLU: state = ST_KEYWORD_INCLUD; break;
            case ST_KEYWORD_SIGNE: state = ST_KEYWORD_SIGNED; break;
            case ST_KEYWORD_DEFINE: state = ST_KEYWORD_DEFINED; break;
            case ST_KEYWORD_UNSIGNE: state = ST_KEYWORD_UNSIGNED; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_E:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_E; break;
            case ST_KEYWORD_D: state = ST_KEYWORD_DE; break;
            case ST_KEYWORD_R: state = ST_KEYWORD_RE; break;
            case ST_KEYWORD_BR: state = ST_KEYWORD_BRE; break;
            case ST_KEYWORD_CAS: state = ST_KEYWORD_CASE; break;
            case ST_KEYWORD_ELS: state = ST_KEYWORD_ELSE; break;
            case ST_KEYWORD_EXT: state = ST_KEYWORD_EXTE; break;
            case ST_KEYWORD_IFD: state = ST_KEYWORD_IFDE; break;
            case ST_KEYWORD_LIN: state = ST_KEYWORD_LINE; break;
            case ST_KEYWORD_SIZ: state = ST_KEYWORD_SIZE; break;
            case ST_KEYWORD_TYP: state = ST_KEYWORD_TYPE; break;
            case ST_KEYWORD_UND: state = ST_KEYWORD_UNDE; break;
            case ST_KEYWORD_IFND: state = ST_KEYWORD_IFNDE; break;
            case ST_KEYWORD_SIGN: state = ST_KEYWORD_SIGNE; break;
            case ST_KEYWORD_WHIL: state = ST_KEYWORD_WHILE; break;
            case ST_KEYWORD_DEFIN: state = ST_KEYWORD_DEFINE; break;
            case ST_KEYWORD_DOUBL: state = ST_KEYWORD_DOUBLE; break;
            case ST_KEYWORD_TYPED: state = ST_KEYWORD_TYPEDE; break;
            case ST_KEYWORD_INCLUD: state = ST_KEYWORD_INCLUDE; break;
            case ST_KEYWORD_REGIST: state = ST_KEYWORD_REGISTE; break;
            case ST_KEYWORD_UNSIGN: state = ST_KEYWORD_UNSIGNE; break;
            case ST_KEYWORD_CONTINU: state = ST_KEYWORD_CONTINUE; break;
            case ST_KEYWORD_VOLATIL: state = ST_KEYWORD_VOLATILE; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_F:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_F; break;
            case ST_KEYWORD_I: state = ST_KEYWORD_IF; break;
            case ST_KEYWORD_DE: state = ST_KEYWORD_DEF; break;
            case ST_KEYWORD_ELI: state = ST_KEYWORD_ELIF; break;
            case ST_KEYWORD_ENDI: state = ST_KEYWORD_ENDIF; break;
            case ST_KEYWORD_IFDE: state = ST_KEYWORD_IFDEF; break;
            case ST_KEYWORD_UNDE: state = ST_KEYWORD_UNDEF; break;
            case ST_KEYWORD_IFNDE: state = ST_KEYWORD_IFNDEF; break;
            case ST_KEYWORD_SIZEO: state = ST_KEYWORD_SIZEOF; break;
            case ST_KEYWORD_TYPEDE: state = ST_KEYWORD_TYPEDEF; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_G:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_G; break;
            case ST_KEYWORD_RE: state = ST_KEYWORD_REG; break;
            case ST_KEYWORD_SI: state = ST_KEYWORD_SIG; break;
            case ST_KEYWORD_LON: state = ST_KEYWORD_LONG; break;
            case ST_KEYWORD_PRA: state = ST_KEYWORD_PRAG; break;
            case ST_KEYWORD_UNSI: state = ST_KEYWORD_UNSIG; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_H:
            switch (state) {
            case ST_KEYWORD_C: state = ST_KEYWORD_CH; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_SH; break;
            case ST_KEYWORD_W: state = ST_KEYWORD_WH; break;
            case ST_KEYWORD_SWITC: state = ST_KEYWORD_SWITCH; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_I:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_I; break;
            case ST_KEYWORD_L: state = ST_KEYWORD_LI; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_SI; break;
            case ST_KEYWORD_EL: state = ST_KEYWORD_ELI; break;
            case ST_KEYWORD_SW: state = ST_KEYWORD_SWI; break;
            case ST_KEYWORD_UN: state = ST_KEYWORD_UNI; break;
            case ST_KEYWORD_VO: state = ST_KEYWORD_VOI; break;
            case ST_KEYWORD_WH: state = ST_KEYWORD_WHI; break;
            case ST_KEYWORD_DEF: state = ST_KEYWORD_DEFI; break;
            case ST_KEYWORD_END: state = ST_KEYWORD_ENDI; break;
            case ST_KEYWORD_REG: state = ST_KEYWORD_REGI; break;
            case ST_KEYWORD_UNS: state = ST_KEYWORD_UNSI; break;
            case ST_KEYWORD_CONT: state = ST_KEYWORD_CONTI; break;
            case ST_KEYWORD_STAT: state = ST_KEYWORD_STATI; break;
            case ST_KEYWORD_VOLAT: state = ST_KEYWORD_VOLATI; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_J:
            switch (state) {
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_K:
            switch (state) {
            case ST_KEYWORD_BREA: state = ST_KEYWORD_BREAK; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_L:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_L; break;
            case ST_KEYWORD_E: state = ST_KEYWORD_EL; break;
            case ST_KEYWORD_F: state = ST_KEYWORD_FL; break;
            case ST_KEYWORD_VO: state = ST_KEYWORD_VOL; break;
            case ST_KEYWORD_INC: state = ST_KEYWORD_INCL; break;
            case ST_KEYWORD_WHI: state = ST_KEYWORD_WHIL; break;
            case ST_KEYWORD_DOUB: state = ST_KEYWORD_DOUBL; break;
            case ST_KEYWORD_DEFAU: state = ST_KEYWORD_DEFAUL; break;
            case ST_KEYWORD_VOLATI: state = ST_KEYWORD_VOLATIL; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_M:
            switch (state) {
            case ST_KEYWORD_ENU: state = ST_KEYWORD_ENUM; break;
            case ST_KEYWORD_PRAG: state = ST_KEYWORD_PRAGM; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_N:
            switch (state) {
            case ST_KEYWORD_E: state = ST_KEYWORD_EN; break;
            case ST_KEYWORD_I: state = ST_KEYWORD_IN; break;
            case ST_KEYWORD_U: state = ST_KEYWORD_UN; break;
            case ST_KEYWORD_CO: state = ST_KEYWORD_CON; break;
            case ST_KEYWORD_IF: state = ST_KEYWORD_IFN; break;
            case ST_KEYWORD_LI: state = ST_KEYWORD_LIN; break;
            case ST_KEYWORD_LO: state = ST_KEYWORD_LON; break;
            case ST_KEYWORD_SIG: state = ST_KEYWORD_SIGN; break;
            case ST_KEYWORD_DEFI: state = ST_KEYWORD_DEFIN; break;
            case ST_KEYWORD_UNIO: state = ST_KEYWORD_UNION; break;
            case ST_KEYWORD_CONTI: state = ST_KEYWORD_CONTIN; break;
            case ST_KEYWORD_EXTER: state = ST_KEYWORD_EXTERN; break;
            case ST_KEYWORD_RETUR: state = ST_KEYWORD_RETURN; break;
            case ST_KEYWORD_UNSIG: state = ST_KEYWORD_UNSIGN; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_O:
            switch (state) {
            case ST_KEYWORD_C: state = ST_KEYWORD_CO; break;
            case ST_KEYWORD_D: state = ST_KEYWORD_DO; break;
            case ST_KEYWORD_F: state = ST_KEYWORD_FO; break;
            case ST_KEYWORD_G: state = ST_KEYWORD_GO; break;
            case ST_KEYWORD_L: state = ST_KEYWORD_LO; break;
            case ST_KEYWORD_V: state = ST_KEYWORD_VO; break;
            case ST_KEYWORD_FL: state = ST_KEYWORD_FLO; break;
            case ST_KEYWORD_SH: state = ST_KEYWORD_SHO; break;
            case ST_KEYWORD_AUT: state = ST_KEYWORD_AUTO; break;
            case ST_KEYWORD_ERR: state = ST_KEYWORD_ERRO; break;
            case ST_KEYWORD_GOT: state = ST_KEYWORD_GOTO; break;
            case ST_KEYWORD_UNI: state = ST_KEYWORD_UNIO; break;
            case ST_KEYWORD_SIZE: state = ST_KEYWORD_SIZEO; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_P:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_P; break;
            case ST_KEYWORD_TY: state = ST_KEYWORD_TYP; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_Q:
            switch (state) {
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_R:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_R; break;
            case ST_KEYWORD_B: state = ST_KEYWORD_BR; break;
            case ST_KEYWORD_E: state = ST_KEYWORD_ER; break;
            case ST_KEYWORD_P: state = ST_KEYWORD_PR; break;
            case ST_KEYWORD_ER: state = ST_KEYWORD_ERR; break;
            case ST_KEYWORD_FO: state = ST_KEYWORD_FOR; break;
            case ST_KEYWORD_ST: state = ST_KEYWORD_STR; break;
            case ST_KEYWORD_CHA: state = ST_KEYWORD_CHAR; break;
            case ST_KEYWORD_SHO: state = ST_KEYWORD_SHOR; break;
            case ST_KEYWORD_ERRO: state = ST_KEYWORD_ERROR; break;
            case ST_KEYWORD_EXTE: state = ST_KEYWORD_EXTER; break;
            case ST_KEYWORD_RETU: state = ST_KEYWORD_RETUR; break;
            case ST_KEYWORD_REGISTE: state = ST_KEYWORD_REGISTER; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_S:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_S; break;
            case ST_KEYWORD_CA: state = ST_KEYWORD_CAS; break;
            case ST_KEYWORD_EL: state = ST_KEYWORD_ELS; break;
            case ST_KEYWORD_UN: state = ST_KEYWORD_UNS; break;
            case ST_KEYWORD_CON: state = ST_KEYWORD_CONS; break;
            case ST_KEYWORD_REGI: state = ST_KEYWORD_REGIS; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_T:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_T; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_ST; break;
            case ST_KEYWORD_AU: state = ST_KEYWORD_AUT; break;
            case ST_KEYWORD_EX: state = ST_KEYWORD_EXT; break;
            case ST_KEYWORD_GO: state = ST_KEYWORD_GOT; break;
            case ST_KEYWORD_IN: state = ST_KEYWORD_INT; break;
            case ST_KEYWORD_RE: state = ST_KEYWORD_RET; break;
            case ST_KEYWORD_CON: state = ST_KEYWORD_CONT; break;
            case ST_KEYWORD_STA: state = ST_KEYWORD_STAT; break;
            case ST_KEYWORD_SWI: state = ST_KEYWORD_SWIT; break;
            case ST_KEYWORD_CONS: state = ST_KEYWORD_CONST; break;
            case ST_KEYWORD_FLOA: state = ST_KEYWORD_FLOAT; break;
            case ST_KEYWORD_SHOR: state = ST_KEYWORD_SHORT; break;
            case ST_KEYWORD_VOLA: state = ST_KEYWORD_VOLAT; break;
            case ST_KEYWORD_REGIS: state = ST_KEYWORD_REGIST; break;
            case ST_KEYWORD_STRUC: state = ST_KEYWORD_STRUCT; break;
            case ST_KEYWORD_DEFAUL: state = ST_KEYWORD_DEFAULT; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_U:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_U; break;
            case ST_KEYWORD_A: state = ST_KEYWORD_AU; break;
            case ST_KEYWORD_DO: state = ST_KEYWORD_DOU; break;
            case ST_KEYWORD_EN: state = ST_KEYWORD_ENU; break;
            case ST_KEYWORD_RET: state = ST_KEYWORD_RETU; break;
            case ST_KEYWORD_STR: state = ST_KEYWORD_STRU; break;
            case ST_KEYWORD_DEFA: state = ST_KEYWORD_DEFAU; break;
            case ST_KEYWORD_INCL: state = ST_KEYWORD_INCLU; break;
            case ST_KEYWORD_CONTIN: state = ST_KEYWORD_CONTINU; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_V:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_V; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_W:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_W; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_SW; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_X:
            switch (state) {
            case ST_KEYWORD_E: state = ST_KEYWORD_EX; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_Y:
            switch (state) {
            case ST_KEYWORD_T: state = ST_KEYWORD_TY; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case C_LOWER_Z:
            switch (state) {
            case ST_KEYWORD_SI: state = ST_KEYWORD_SIZ; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        default:
            break identifier_loop;
        }
    }

    switch (state) {
    case ST_KEYWORD_DO: return simple_token(TK_DO, index, i - index);
    case ST_KEYWORD_IF: return simple_token(TK_IF, index, i - index);
    case ST_KEYWORD_FOR: return simple_token(TK_FOR, index, i - index);
    case ST_KEYWORD_INT: return simple_token(TK_INT, index, i - index);
    case ST_KEYWORD_AUTO: return simple_token(TK_AUTO, index, i - index);
    case ST_KEYWORD_CASE: return simple_token(TK_CASE, index, i - index);
    case ST_KEYWORD_CHAR: return simple_token(TK_CHAR, index, i - index);
    case ST_KEYWORD_ELIF: return string_token(TK_ELIF, index, i - index, 0, "elif");
    case ST_KEYWORD_ELSE: return simple_token(TK_ELSE, index, i - index);
    case ST_KEYWORD_ENUM: return simple_token(TK_ENUM, index, i - index);
    case ST_KEYWORD_GOTO: return simple_token(TK_GOTO, index, i - index);
    case ST_KEYWORD_LINE: return string_token(TK_LINE, index, i - index, 0, "line");
    case ST_KEYWORD_LONG: return simple_token(TK_LONG, index, i - index);
    case ST_KEYWORD_VOID: return simple_token(TK_VOID, index, i - index);
    case ST_KEYWORD_BREAK: return simple_token(TK_BREAK, index, i - index);
    case ST_KEYWORD_CONST: return simple_token(TK_CONST, index, i - index);
    case ST_KEYWORD_ENDIF: return string_token(TK_ENDIF, index, i - index, 0, "endif");
    case ST_KEYWORD_ERROR: return string_token(TK_ERROR, index, i - index, 0, "error");
    case ST_KEYWORD_FLOAT: return simple_token(TK_FLOAT, index, i - index);
    case ST_KEYWORD_IFDEF: return string_token(TK_IFDEF, index, i - index, 0, "ifdef");
    case ST_KEYWORD_SHORT: return simple_token(TK_SHORT, index, i - index);
    case ST_KEYWORD_UNDEF: return string_token(TK_UNDEF, index, i - index, 0, "undef");
    case ST_KEYWORD_UNION: return simple_token(TK_UNION, index, i - index);
    case ST_KEYWORD_WHILE: return simple_token(TK_WHILE, index, i - index);
    case ST_KEYWORD_DEFINE: return string_token(TK_DEFINE, index, i - index, 0, "define");
    case ST_KEYWORD_DOUBLE: return simple_token(TK_DOUBLE, index, i - index);
    case ST_KEYWORD_EXTERN: return simple_token(TK_EXTERN, index, i - index);
    case ST_KEYWORD_IFNDEF: return string_token(TK_IFNDEF, index, i - index, 0, "ifndef");
    case ST_KEYWORD_PRAGMA: return string_token(TK_PRAGMA, index, i - index, 0, "pragma");
    case ST_KEYWORD_RETURN: return simple_token(TK_RETURN, index, i - index);
    case ST_KEYWORD_SIGNED: return simple_token(TK_SIGNED, index, i - index);
    case ST_KEYWORD_SIZEOF: return simple_token(TK_SIZEOF, index, i - index);
    case ST_KEYWORD_STATIC: return simple_token(TK_STATIC, index, i - index);
    case ST_KEYWORD_STRUCT: return simple_token(TK_STRUCT, index, i - index);
    case ST_KEYWORD_SWITCH: return simple_token(TK_SWITCH, index, i - index);
    case ST_KEYWORD_DEFAULT: return simple_token(TK_DEFAULT, index, i - index);
    case ST_KEYWORD_DEFINED: return string_token(TK_DEFINED, index, i - index, 0, "defined");
    case ST_KEYWORD_INCLUDE: return string_token(TK_INCLUDE, index, i - index, 0, "include");
    case ST_KEYWORD_TYPEDEF: return simple_token(TK_TYPEDEF, index, i - index);
    case ST_KEYWORD_CONTINUE: return simple_token(TK_CONTINUE, index, i - index);
    case ST_KEYWORD_REGISTER: return simple_token(TK_REGISTER, index, i - index);
    case ST_KEYWORD_UNSIGNED: return simple_token(TK_UNSIGNED, index, i - index);
    case ST_KEYWORD_VOLATILE: return simple_token(TK_VOLATILE, index, i - index);
    default:
        return string_token(
            TK_IDENTIFIER,
            index,
            i - index,
            0,
            identifier === null ? source.slice(identifier_start, i) : identifier + source.slice(slice_start, i)
        );
    }
}

const MAX_SAFE_DECIMAL_SMI = 214748364;
const MAX_SAFE_OCTAL_SMI = 0x0FFFFFFF;
const MAX_SAFE_HEXADECIMAL_SMI = 0x07FFFFFF;

function next_number(source: string, index: number, i: number, c: number): Token {
	const ST_INITIAL = 0;
	const ST_LEADING_ZERO = 1;
	const ST_OCTAL = 2;
	const ST_DECIMAL = 3;
	const ST_NON_OCTAL_DECIMAL = 4;
	const ST_HEX_PREFIX = 5;
	const ST_HEX = 6;
	const ST_LEADING_PERIOD = 7;
	const ST_FRACTION = 8;
	const ST_EXPONENT_SIGN = 9;
	const ST_EXPONENT_REQUIRED = 10;
	const ST_EXPONENT = 11;
	const ST_INTEGER_UNSIGNED = 12;
	const ST_INTEGER_LONG = 13;
	const ST_INTEGER_SUFFIX = 14;
	const ST_FLOAT_SUFFIX = 15;

	let state = ST_INITIAL;
	let radix = 10;
	let value = -1;
	let number_end = i;
	let digits: string | null = null;
	let slice_start = index;
	let flags = 0;
	let splice_index: number;

	if (state === ST_INITIAL) {
		const first_digit = c - C_DIGIT_0;
		if (isDecimal(c)) {
			if (first_digit === 0) {
				radix = 8;
				state = ST_LEADING_ZERO;
				value = 0;
			} else {
				radix = 10;
				state = ST_DECIMAL;
				value = first_digit;
			}
			i++;
			c = source.charCodeAt(i);
		} else if (c === C_PERIOD) {
			state = ST_LEADING_PERIOD;
		}
	}

	while (i < source.length) {
		c = source.charCodeAt(i);
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			if (state < ST_INTEGER_UNSIGNED) {
				digits = (digits ?? "") + source.slice(slice_start, i);
				slice_start = splice_index;
			}
			i = splice_index;
			continue;
		}
		switch (c) {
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
			{
				const digit = c - C_DIGIT_0;
				switch (state) {
				case ST_INITIAL:
					if (digit === 0) {
						radix = 8;
						state = ST_LEADING_ZERO;
						value = 0;
					} else {
						radix = 10;
						state = ST_DECIMAL;
						value = digit;
					}
					break;
				case ST_LEADING_ZERO:
				case ST_OCTAL:
					if (digit < 8) {
						radix = 8;
						state = ST_OCTAL;
						if (value !== -1) {
							value = value <= MAX_SAFE_OCTAL_SMI
								? value * 8 + digit
								: -1;
						}
					} else {
						radix = 10;
						state = ST_NON_OCTAL_DECIMAL;
						value = -1;
					}
					break;
				case ST_DECIMAL:
					if (value !== -1) {
						value = value < MAX_SAFE_DECIMAL_SMI || value === MAX_SAFE_DECIMAL_SMI && digit <= 7
							? value * 10 + digit
							: -1;
					}
					break;
				case ST_NON_OCTAL_DECIMAL:
					break;
				case ST_HEX_PREFIX:
				case ST_HEX:
					radix = 16;
					state = ST_HEX;
					if (value !== -1) {
						value = value <= MAX_SAFE_HEXADECIMAL_SMI
							? value * 16 + digit
							: -1;
					}
					break;
				case ST_LEADING_PERIOD:
				case ST_FRACTION:
					state = ST_FRACTION;
					break;
				case ST_EXPONENT_SIGN:
				case ST_EXPONENT_REQUIRED:
				case ST_EXPONENT:
					state = ST_EXPONENT;
					break;
				default:
					return next_invalid(source, index, i, c);
				}
				i++;
			}
			break;

		case C_UPPER_A:
		case C_UPPER_B:
		case C_UPPER_C:
		case C_UPPER_D:
		case C_LOWER_A:
		case C_LOWER_B:
		case C_LOWER_C:
		case C_LOWER_D:
			if (state !== ST_HEX_PREFIX && state !== ST_HEX) {
				return next_invalid(source, index, i, c);
			}
			state = ST_HEX;
			if (value !== -1) {
				value = value <= MAX_SAFE_HEXADECIMAL_SMI
					? value * 16 + (c & 31) + 9
					: -1;
			}
			i++;
			break;

		case C_UPPER_E:
		case C_LOWER_E:
			if (state === ST_HEX_PREFIX || state === ST_HEX) {
				state = ST_HEX;
				if (value !== -1) {
					value = value <= MAX_SAFE_HEXADECIMAL_SMI
						? value * 16 + 14
						: -1;
				}
			} else if (state === ST_LEADING_ZERO || state === ST_OCTAL
				|| state === ST_DECIMAL || state === ST_FRACTION) {
				state = ST_EXPONENT_SIGN;
			} else {
				return next_invalid(source, index, i, c);
			}
			i++;
			break;

		case C_UPPER_X:
		case C_LOWER_X:
			if (state !== ST_LEADING_ZERO) {
				return next_invalid(source, index, i, c);
			}
			state = ST_HEX_PREFIX;
			radix = 16;
			value = 0;
			i++;
			break;

		case C_UPPER_F:
		case C_LOWER_F:
			if (state === ST_HEX_PREFIX || state === ST_HEX) {
				state = ST_HEX;
				if (value !== -1) {
					value = value <= MAX_SAFE_HEXADECIMAL_SMI
						? value * 16 + 15
						: -1;
				}
				i++;
			} else if (state === ST_FRACTION || state === ST_EXPONENT) {
				number_end = i++;
				flags |= FL_FLOAT;
				state = ST_FLOAT_SUFFIX;
			} else {
				return next_invalid(source, index, i, c);
			}
			break;

		case C_PERIOD:
			if (state === ST_INITIAL) {
				state = ST_LEADING_PERIOD;
				i++;
			} else if (state === ST_LEADING_PERIOD) {
				state = ST_FRACTION;
				i++;
			} else if (state === ST_LEADING_ZERO || state === ST_OCTAL || state === ST_DECIMAL) {
				state = ST_FRACTION;
				i++;
			} else {
				return next_invalid(source, index, i, c);
			}
			break;

		case C_PLUS:
		case C_MINUS:
			if (state !== ST_EXPONENT_SIGN) {
				return next_invalid(source, index, i, c);
			}
			state = ST_EXPONENT_REQUIRED;
			i++;
			break;

		case C_UPPER_U:
		case C_LOWER_U:
			switch (state) {
			case ST_LEADING_ZERO:
			case ST_OCTAL:
			case ST_DECIMAL:
			case ST_HEX:
				number_end = i++;
				flags |= FL_UNSIGNED;
				state = ST_INTEGER_UNSIGNED;
				break;
			case ST_INTEGER_LONG:
				i++;
				flags |= FL_UNSIGNED;
				state = ST_INTEGER_SUFFIX;
				break;
			default:
				return next_invalid(source, index, i, c);
			}
			break;

		case C_UPPER_L:
		case C_LOWER_L:
			switch (state) {
			case ST_LEADING_ZERO:
			case ST_OCTAL:
			case ST_DECIMAL:
			case ST_HEX:
				number_end = i++;
				flags |= FL_LONG;
				state = ST_INTEGER_LONG;
				break;
			case ST_INTEGER_UNSIGNED:
				i++;
				flags |= FL_LONG;
				state = ST_INTEGER_SUFFIX;
				break;
			case ST_FRACTION:
			case ST_EXPONENT:
				number_end = i++;
				flags |= FL_LONG;
				state = ST_FLOAT_SUFFIX;
				break;
			default:
				return next_invalid(source, index, i, c);
			}
			break;

		default:
			return next_invalid(source, index, i, c);
		}
	}

	switch (state) {
	case ST_LEADING_ZERO:
	case ST_OCTAL:
	case ST_DECIMAL:
	case ST_HEX:
	case ST_INTEGER_UNSIGNED:
	case ST_INTEGER_LONG:
	case ST_INTEGER_SUFFIX:
		if (value !== -1 && digits === null) {
			return integer_token(index, i - index, flags, value);
		}
		const integer_end = state === ST_INTEGER_UNSIGNED || state === ST_INTEGER_LONG || state === ST_INTEGER_SUFFIX
			? number_end
			: i;
		let integer_number = digits === null
			? source.slice(index, integer_end)
			: digits + source.slice(slice_start, integer_end);
		if (radix === 8 && integer_number.length > 1) {
			integer_number = `0o${integer_number.slice(1)}`;
		}
		const integer_value = Number(integer_number);
		return integer_value > Number.MAX_SAFE_INTEGER
			? integer_extended_token(index, i - index, flags, BigInt(integer_number))
			: integer_token(index, i - index, flags, integer_value);

	case ST_FRACTION:
	case ST_EXPONENT:
	case ST_FLOAT_SUFFIX:
		const float_end = state === ST_FLOAT_SUFFIX ? number_end : i;
		const float_number = digits === null
			? source.slice(index, float_end)
			: digits + source.slice(slice_start, float_end);
		return floating_token(index, i - index, flags, Number(float_number));

	case ST_HEX_PREFIX:
	case ST_EXPONENT_SIGN:
	case ST_EXPONENT_REQUIRED:
	case ST_NON_OCTAL_DECIMAL:
	case ST_INITIAL:
	default:
		return next_invalid(source, index, i, c);
	}
}

function next_invalid(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	let previous_was_exponent = false;
	c = source.charCodeAt(i);
	while (true) {
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		if (isDecimal(c) || isIdentifier(c) || c === C_PERIOD) {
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
	return simple_token(TK_NONE, index, i - index);
}

function next_hash(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_HASH) {
			i++;
			return simple_token(TK_CONCAT, index, i - index);
		} else if (c === C_QUESTION
			&& source.charCodeAt(i + 1) === C_QUESTION
			&& source.charCodeAt(i + 2) === C_EQUALS) {
			i += 3;
			return simple_token(TK_CONCAT, index, i - index);
		}
		if (c !== C_BACKSLASH && c !== C_QUESTION) {
			break;
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return simple_token(TK_STRINGIZE, index, i - index);
}

function next_xor(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_EQUALS) {
			i++;
			c = source.charCodeAt(i);
			return simple_token(TK_XOR_ASSIGN, index, i - index);
		}
		if (c !== C_BACKSLASH && c !== C_QUESTION) {
			break;
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return simple_token(TK_XOR, index, i - index);
}

function next_pipe(source: string, index: number, i: number, c: number): Token {
	let splice_index: number;
	while (true) {
		if (c === C_PIPE) {
			i++;
			c = source.charCodeAt(i);
			return simple_token(TK_LOGICAL_OR, index, i - index);
		} else if (c === C_QUESTION
			&& source.charCodeAt(i + 1) === C_QUESTION
			&& source.charCodeAt(i + 2) === C_EXCLAMATION) {
			i += 3;
			return simple_token(TK_LOGICAL_OR, index, i - index);
		} else if (c === C_EQUALS) {
			i++;
			c = source.charCodeAt(i);
			return simple_token(TK_BITWISE_OR_ASSIGN, index, i - index);
		}
		if (c !== C_BACKSLASH && c !== C_QUESTION) {
			break;
		}
		if ((splice_index = skip_splice(source, i, c)) !== i) {
			i = splice_index;
			c = source.charCodeAt(i);
			continue;
		}
		break;
	}
	return simple_token(TK_BITWISE_OR, index, i - index);
}

function next_string(source: string, index: number, i: number, c: number, flags: number): Token {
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
					return simple_token(TK_NONE, index, i - index);
				}
				switch (c) {
				case C_DOUBLE_QUOTE:
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					i++;
					return string_token(TK_STRING, index, i - index, flags, value);
				case C_CARRIAGE_RETURN:
				case C_LINE_FEED:
					i++;
					return simple_token(TK_NONE, index, i - index);
				case C_BACKSLASH:
					if (slice_start !== i) {
						value += source.substring(slice_start, i);
					}
					i++;
					c = source.charCodeAt(i);
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
						slice_start = i;
						continue;
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						if (source.startsWith("\n", i)) i++;
						c = source.charCodeAt(i);
						slice_start = i;
						continue;
					}
					state = ST_ESCAPE;
					continue state_loop;
				case C_QUESTION: {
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
							if (source.startsWith("\n", i)) i++;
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
				default:
					if (c < 0xD800 || c > 0xDFFF) {
						i++;
						c = source.charCodeAt(i);
						continue;
					}
					if (c <= 0xDBFF) {
						i++;
						c = source.charCodeAt(i);
						if (!isLowSurrogate(c)) {
							return simple_token(TK_NONE, index, i - index);
						}
						i++;
						c = source.charCodeAt(i);
					} else {
						return simple_token(TK_NONE, index, i - index);
					}
				}
			}
		case ST_ESCAPE:
			while (true) {
				if (isOctal(c)) {
					let digits = 1;
					let escape_digits: string | null = null;
					let escape_slice_start = i;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (digits < 3 && isOctal(c)) {
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							escape_digits = (escape_digits ?? "") + source.substring(escape_slice_start, i);
							i = splice_index;
							c = source.charCodeAt(i);
							escape_slice_start = i;
							continue;
						}
						break;
					}
					const number = escape_digits === null
						? source.substring(escape_slice_start, i)
						: escape_digits + source.substring(escape_slice_start, i);
					character = Number(`0o${number}`);
					state = ST_END;
					continue state_loop;
				} else if (c == C_LOWER_X) {
					let digits = 0;
					let escape_digits: string | null = null;
					i++;
					c = source.charCodeAt(i);
					let escape_slice_start = i;
					while (true) {
						while (isHexadecimal(c)) {
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							escape_digits = (escape_digits ?? "") + source.substring(escape_slice_start, i);
							i = splice_index;
							c = source.charCodeAt(i);
							escape_slice_start = i;
							continue;
						}
						break;
					}
					if (!digits) {
						return simple_token(TK_NONE, index, i - index);
					}
					const number = escape_digits === null
						? source.substring(escape_slice_start, i)
						: escape_digits + source.substring(escape_slice_start, i);
					character = Number(`0x${number}`);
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
				} else if (c === C_BACKSLASH || c === C_SINGLE_QUOTE || c === C_DOUBLE_QUOTE) {
					character = c;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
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
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
						continue;
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						c = source.charCodeAt(i);
						if (c === C_LINE_FEED) {
							i++;
							c = source.charCodeAt(i);
						}
						continue;
					}
					character = C_BACKSLASH;
				} else {
					character = TRIGRAPHS.charCodeAt(trigraph);
				}
				state = ST_END;
				continue state_loop;
			}
			return simple_token(TK_NONE, index, i - index);
		case ST_END:
			value += character <= 0xFFFF || character > 0x10FFFF ? String.fromCharCode(character) : String.fromCodePoint(character);
			character = 0;
			slice_start = i;
			state = ST_STRING;
			continue state_loop;
		}
	}
}

function next_character(source: string, index: number, i: number, c: number, flags: number): Token {
	const ST_CHAR = 0;
	const ST_ESCAPE = 1;
	const ST_END = 2;

	let splice_index: number;
	let character = 0;
	let value = "";
	let state = ST_CHAR;

	state_loop:
	while (true) {
		switch (state) {
		case ST_CHAR:
			if (i >= source.length) {
				return simple_token(TK_NONE, index, i - index);
			}
			if (c === C_BACKSLASH) {
				i++;
				c = source.charCodeAt(i);
				if (c === C_LINE_FEED) {
					i++;
					c = source.charCodeAt(i);
					continue;
				} else if (c === C_CARRIAGE_RETURN) {
					i++;
					if (source.startsWith("\n", i)) i++;
					c = source.charCodeAt(i);
					continue;
				}
				state = ST_ESCAPE;
				continue state_loop;
			} else if (c === C_SINGLE_QUOTE) {
				i++;
				return simple_token(TK_NONE, index, i - index);
			} else if (isHighSurrogate(c)) {
				const c1 = c;
				i++;
				c = source.charCodeAt(i);
				if (!isLowSurrogate(c)) {
					return simple_token(TK_NONE, index, i - index);
				}
				const c2 = c;
				character = combineSurrogates(c1, c2);
				i++;
				c = source.charCodeAt(i);
			} else if (isLowSurrogate(c)) {
				return simple_token(TK_NONE, index, i - index);
			} else if (c === C_CARRIAGE_RETURN || c === C_LINE_FEED) {
				i++;
				return simple_token(TK_NONE, index, i - index);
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
						if (source.startsWith("\n", i)) i++;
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
					let escape_digits: string | null = null;
					let escape_slice_start = i;
					i++;
					c = source.charCodeAt(i);
					while (true) {
						while (digits < 3 && isOctal(c)) {
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							escape_digits = (escape_digits ?? "") + source.substring(escape_slice_start, i);
							i = splice_index;
							c = source.charCodeAt(i);
							escape_slice_start = i;
							continue;
						}
						break;
					}
					const number = escape_digits === null
						? source.substring(escape_slice_start, i)
						: escape_digits + source.substring(escape_slice_start, i);
					character = Number(`0o${number}`);
					state = ST_END;
					continue state_loop;
				} else if (c == C_LOWER_X) {
					let digits = 0;
					let escape_digits: string | null = null;
					i++;
					c = source.charCodeAt(i);
					let escape_slice_start = i;
					while (true) {
						while (isHexadecimal(c)) {
							i++;
							c = source.charCodeAt(i);
							digits++;
						}
						if ((splice_index = skip_splice(source, i, c)) !== i) {
							escape_digits = (escape_digits ?? "") + source.substring(escape_slice_start, i);
							i = splice_index;
							c = source.charCodeAt(i);
							escape_slice_start = i;
							continue;
						}
						break;
					}
					if (!digits) {
						return simple_token(TK_NONE, index, i - index);
					}
					const number = escape_digits === null
						? source.substring(escape_slice_start, i)
						: escape_digits + source.substring(escape_slice_start, i);
					character = Number(`0x${number}`);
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
				} else if (c === C_BACKSLASH || c === C_SINGLE_QUOTE || c === C_DOUBLE_QUOTE) {
					character = c;
					i++;
					c = source.charCodeAt(i);
					state = ST_END;
					continue state_loop;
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
					if (c === C_LINE_FEED) {
						i++;
						c = source.charCodeAt(i);
						continue;
					} else if (c === C_CARRIAGE_RETURN) {
						i++;
						if (source.startsWith("\n", i)) i++;
						c = source.charCodeAt(i);
						continue;
					}
					character = C_BACKSLASH;
				} else {
					character = TRIGRAPHS.charCodeAt(trigraph);
				}
				state = ST_END;
				continue state_loop;
			}
			return simple_token(TK_NONE, index, i - index);
		case ST_END:
			value += character <= 0xFFFF || character > 0x10FFFF ? String.fromCharCode(character) : String.fromCodePoint(character);
			character = 0;
			while (true) {
				if (i >= source.length) {
					return simple_token(TK_NONE, index, i - index);
				}
				if (c === C_SINGLE_QUOTE) {
					i++;
					return string_token(TK_CHARACTER, index, i - index, flags, value);
				}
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
	if (source.charCodeAt(i + 1) !== C_QUESTION) {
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
	if (c !== C_BACKSLASH && c !== C_QUESTION) {
		return i;
	}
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

function simple_token(type: SimpleTokenType, offset: number, length: number): Token {
	return { type, offset, length, flags: 0, value: null };
}

function string_token(type: StringTokenType, offset: number, length: number, flags: number, svalue: string): Token {
	return { type, offset, length, flags, value: svalue };
}

function integer_token(offset: number, length: number, flags: number, ivalue: number): Token {
	return { type: TK_INTEGER, offset, length, flags, value: ivalue };
}

function integer_extended_token(offset: number, length: number, flags: number, lvalue: bigint): Token {
	return { type: TK_INTEGER_EXTENDED, offset, length, flags, value: lvalue };
}

function floating_token(offset: number, length: number, flags: number, fvalue: number): Token {
	return { type: TK_FLOATING_POINT, offset, length, flags, value: fvalue };
}
