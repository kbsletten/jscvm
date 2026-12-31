export const PP_HEADER_NAME = 1;
export const PP_IDENTIFIER = 2;
export const PP_NUMBER = 3;
export const PP_CHARACTER_CONSTANT = 4;
export const PP_STRING_LITERAL = 5;
export const PP_OPERATOR = 6;
export const PP_OTHER = 7;
export const PP_MASK = 7;

export type PPTokenType = typeof PP_HEADER_NAME | typeof PP_IDENTIFIER | typeof PP_NUMBER | typeof PP_CHARACTER_CONSTANT | typeof PP_STRING_LITERAL | typeof PP_OPERATOR | typeof PP_OTHER;

export const KEY_AUTO = 10;
export const KEY_BREAK = 18;
export const KEY_CASE = 26;
export const KEY_CHAR = 34;
export const KEY_CONST = 42;
export const KEY_CONTINUE = 50;
export const KEY_DEFAULT = 58;
export const KEY_DEFINE = 66;
export const KEY_DEFINED = 74;
export const KEY_DO = 82;
export const KEY_DOUBLE = 90;
export const KEY_ELIF = 98;
export const KEY_ELSE = 106;
export const KEY_ENDIF = 114;
export const KEY_ENUM = 122;
export const KEY_ERROR = 130;
export const KEY_EXTERN = 138;
export const KEY_FLOAT = 146;
export const KEY_FOR = 154;
export const KEY_GOTO = 162;
export const KEY_IF = 170;
export const KEY_IFDEF = 178;
export const KEY_IFNDEF = 186;
export const KEY_INCLUDE = 194;
export const KEY_INT = 202;
export const KEY_LINE = 210;
export const KEY_LONG = 218;
export const KEY_PRAGMA = 226;
export const KEY_REGISTER = 234;
export const KEY_RETURN = 242;
export const KEY_SHORT = 250;
export const KEY_SIGNED = 258;
export const KEY_SIZEOF = 266;
export const KEY_STATIC = 274;
export const KEY_STRUCT = 282;
export const KEY_SWITCH = 290;
export const KEY_TYPEDEF = 298;
export const KEY_UNDEF = 306;
export const KEY_UNION = 314;
export const KEY_UNSIGNED = 322;
export const KEY_VOID = 330;
export const KEY_VOLATILE = 338;
export const KEY_WHILE = 346;

export const KEY_START = KEY_AUTO;
export const KEY_END = KEY_WHILE;
export const KEY_COUNT = 43;

export type IdentifierTokenType =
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

export type TokenType = PPTokenType | IdentifierTokenType | OperatorTokenType;

export interface Tokens {
    readonly tokens: number;

    pp_type(i: number): PPTokenType;
    type(i: number): TokenType;
    offset(i: number): number;
    length(i: number): number;
    value(i: number): number;

    debug(): Array<{ type: TokenType, offset: number, length: number }>;
}