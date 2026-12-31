export const PP_HEADER_NAME = 1;
export const PP_IDENTIFIER = 2;
export const PP_NUMBER = 3;
export const PP_CHARACTER_CONSTANT = 4;
export const PP_STRING_LITERAL = 5;
export const PP_OPERATOR = 6;
export const PP_OTHER = 7;
export const PP_MASK = 7;

export type PPTokenType = typeof PP_HEADER_NAME | typeof PP_IDENTIFIER | typeof PP_NUMBER | typeof PP_CHARACTER_CONSTANT | typeof PP_STRING_LITERAL | typeof PP_OPERATOR | typeof PP_OTHER;

export const OP_EQUALS = 8;
export const OP_DOUBLE = 16;
export const OP_DOUBLE_EQUALS = 32;

export const OP_PLUS = 14;
export const OP_PLUS_ASSIGN = 22;
export const OP_INCREMENT = 30;

export const OP_MINUS = 38;
export const OP_MINUS_ASSIGN = 46;
export const OP_DECREMENT = 54;
export const OP_SUBTRACT = OP_MINUS;
export const OP_NEGATE = OP_MINUS;

export const OP_AMPERSAND = 62;
export const OP_BITWISE_AND_ASSIGN = 70;
export const OP_LOGICAL_AND = 78;
export const OP_BITWISE_AND = OP_AMPERSAND;
export const OP_ADDRESS_OF = OP_AMPERSAND;

export const OP_BITWISE_OR = 86;
export const OP_BITWISE_OR_ASSIGN = 94;
export const OP_LOGICAL_OR = 102;

export const OP_LESS_THAN = 110;
export const OP_LESS_THAN_OR_EQUAL = 118;
export const OP_LEFT_SHIFT = 126;
export const OP_LEFT_SHIFT_ASSIGN = 142;

export const OP_GREATER_THAN = 150;
export const OP_GREATER_THAN_OR_EQUAL = 158;
export const OP_RIGHT_SHIFT = 166;
export const OP_RIGHT_SHIFT_ASSIGN = 182;

export const OP_LOGICAL_NOT = 190;
export const OP_NOT_EQUAL = 198;

export const OP_MODULO = 206;
export const OP_MODULO_ASSIGN = 214;

export const OP_ASTERISK = 222;
export const OP_MULTIPLY_ASSIGN = 230;
export const OP_MULTIPLY = OP_ASTERISK;
export const OP_DEREFERENCE = OP_ASTERISK;

export const OP_ASSIGN = 238;
export const OP_EQUAL = 246;

export const OP_XOR = 254;
export const OP_XOR_ASSIGN = 262;

export const OP_DIVIDE = 270;
export const OP_DIVIDE_ASSIGN = 278;

export const OP_STRINGIZE = 286;
export const OP_BITWISE_NOT = 294;
export const OP_CONCAT = 302;

export const OP_PERIOD = 310;
export const OP_QUESTION = 318;
export const OP_COLON = 326;
export const OP_ELLIPSIS = 334;

export const OP_LEFT_BRACKET = 342;
export const OP_RIGHT_BRACKET = 350;
export const OP_LEFT_PAREN = 358;
export const OP_RIGHT_PAREN = 366;
export const OP_LEFT_BRACE = 374;
export const OP_RIGHT_BRACE = 382;
export const OP_SEMICOLON = 390;
export const OP_COMMA = 398;
export const OP_ARROW = 406;

export const OP_FIRST = OP_PLUS;
export const OP_LAST = OP_ARROW;
export const OP_COUNT = 48;

export type OperatorTokenType =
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

export type TokenType = PPTokenType | OperatorTokenType;

export interface Tokens {
    readonly tokens: number;

    pp_type(i: number): PPTokenType;
    type(i: number): TokenType;
    offset(i: number): number;
    length(i: number): number;

    debug(): Array<{ type: TokenType, offset: number, length: number }>;
}