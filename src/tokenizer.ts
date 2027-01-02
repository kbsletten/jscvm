const _PP_HEADER_NAME = 1;
export const PP_HEADER_NAME = _PP_HEADER_NAME;
const _PP_IDENTIFIER = 2;
export const PP_IDENTIFIER = _PP_IDENTIFIER;
const _PP_KEYWORD = 3;
export const PP_KEYWORD = _PP_KEYWORD;
const _PP_NUMBER = 4;
export const PP_NUMBER = _PP_NUMBER;
const _PP_CHARACTER_CONSTANT = 5;
export const PP_CHARACTER_CONSTANT = _PP_CHARACTER_CONSTANT;
const _PP_STRING_LITERAL = 6;
export const PP_STRING_LITERAL = _PP_STRING_LITERAL;
const _PP_OPERATOR = 7;
export const PP_OPERATOR = _PP_OPERATOR;
const _PP_OTHER = 8;
export const PP_OTHER = _PP_OTHER;

export type PPTokenType =
    | typeof PP_HEADER_NAME
    | typeof PP_IDENTIFIER
    | typeof PP_KEYWORD
    | typeof PP_NUMBER
    | typeof PP_CHARACTER_CONSTANT
    | typeof PP_STRING_LITERAL
    | typeof PP_OPERATOR
    | typeof PP_OTHER
;

const _KEY_AUTO = 0;
export const KEY_AUTO = _KEY_AUTO;
const _KEY_BREAK = 1;
export const KEY_BREAK = _KEY_BREAK;
const _KEY_CASE = 2;
export const KEY_CASE = _KEY_CASE;
const _KEY_CHAR = 3;
export const KEY_CHAR = _KEY_CHAR;
const _KEY_CONST = 4;
export const KEY_CONST = _KEY_CONST;
const _KEY_CONTINUE = 5;
export const KEY_CONTINUE = _KEY_CONTINUE;
const _KEY_DEFAULT = 6;
export const KEY_DEFAULT = _KEY_DEFAULT;
const _KEY_DEFINE = 7;
export const KEY_DEFINE = _KEY_DEFINE;
const _KEY_DEFINED = 8;
export const KEY_DEFINED = _KEY_DEFINED;
const _KEY_DO = 9;
export const KEY_DO = _KEY_DO;
const _KEY_DOUBLE = 10;
export const KEY_DOUBLE = _KEY_DOUBLE;
const _KEY_ELIF = 11;
export const KEY_ELIF = _KEY_ELIF;
const _KEY_ELSE = 12;
export const KEY_ELSE = _KEY_ELSE;
const _KEY_ENDIF = 13;
export const KEY_ENDIF = _KEY_ENDIF;
const _KEY_ENUM = 14;
export const KEY_ENUM = _KEY_ENUM;
const _KEY_ERROR = 15;
export const KEY_ERROR = _KEY_ERROR;
const _KEY_EXTERN = 16;
export const KEY_EXTERN = _KEY_EXTERN;
const _KEY_FLOAT = 17;
export const KEY_FLOAT = _KEY_FLOAT;
const _KEY_FOR = 18;
export const KEY_FOR = _KEY_FOR;
const _KEY_GOTO = 19;
export const KEY_GOTO = _KEY_GOTO;
const _KEY_IF = 20;
export const KEY_IF = _KEY_IF;
const _KEY_IFDEF = 21;
export const KEY_IFDEF = _KEY_IFDEF;
const _KEY_IFNDEF = 22;
export const KEY_IFNDEF = _KEY_IFNDEF;
const _KEY_INCLUDE = 23;
export const KEY_INCLUDE = _KEY_INCLUDE;
const _KEY_INT = 24;
export const KEY_INT = _KEY_INT;
const _KEY_LINE = 25;
export const KEY_LINE = _KEY_LINE;
const _KEY_LONG = 26;
export const KEY_LONG = _KEY_LONG;
const _KEY_PRAGMA = 27;
export const KEY_PRAGMA = _KEY_PRAGMA;
const _KEY_REGISTER = 28;
export const KEY_REGISTER = _KEY_REGISTER;
const _KEY_RETURN = 29;
export const KEY_RETURN = _KEY_RETURN;
const _KEY_SHORT = 30;
export const KEY_SHORT = _KEY_SHORT;
const _KEY_SIGNED = 31;
export const KEY_SIGNED = _KEY_SIGNED;
const _KEY_SIZEOF = 32;
export const KEY_SIZEOF = _KEY_SIZEOF;
const _KEY_STATIC = 33;
export const KEY_STATIC = _KEY_STATIC;
const _KEY_STRUCT = 34;
export const KEY_STRUCT = _KEY_STRUCT;
const _KEY_SWITCH = 35;
export const KEY_SWITCH = _KEY_SWITCH;
const _KEY_TYPEDEF = 36;
export const KEY_TYPEDEF = _KEY_TYPEDEF;
const _KEY_UNDEF = 37;
export const KEY_UNDEF = _KEY_UNDEF;
const _KEY_UNION = 38;
export const KEY_UNION = _KEY_UNION;
const _KEY_UNSIGNED = 39;
export const KEY_UNSIGNED = _KEY_UNSIGNED;
const _KEY_VOID = 40;
export const KEY_VOID = _KEY_VOID;
const _KEY_VOLATILE = 41;
export const KEY_VOLATILE = _KEY_VOLATILE;
const _KEY_WHILE = 42;
export const KEY_WHILE = _KEY_WHILE;

export const KEY_COUNT = 43;

export type Keyword =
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

const _OP_EQUALS = 1;
export const OP_EQUALS = _OP_EQUALS;
const _OP_DOUBLE = 2;
export const OP_DOUBLE = _OP_DOUBLE;
const _OP_DOUBLE_EQUALS = 3;
export const OP_DOUBLE_EQUALS = _OP_DOUBLE_EQUALS;

const _OP_PLUS = 1;
export const OP_PLUS = _OP_PLUS;
const _OP_PLUS_ASSIGN = 2;
export const OP_PLUS_ASSIGN = _OP_PLUS_ASSIGN;
const _OP_INCREMENT = 3;
export const OP_INCREMENT = _OP_INCREMENT;

const _OP_MINUS = 4;
export const OP_MINUS = _OP_MINUS;
const _OP_MINUS_ASSIGN = 5;
export const OP_MINUS_ASSIGN = _OP_MINUS_ASSIGN;
const _OP_DECREMENT = 6;
export const OP_DECREMENT = _OP_DECREMENT;
const _OP_SUBTRACT = _OP_MINUS;
export const OP_SUBTRACT = _OP_SUBTRACT;
const _OP_NEGATE = _OP_MINUS;
export const OP_NEGATE = _OP_NEGATE;

const _OP_AMPERSAND = 7;
export const OP_AMPERSAND = _OP_AMPERSAND;
const _OP_BITWISE_AND_ASSIGN = 8;
export const OP_BITWISE_AND_ASSIGN = _OP_BITWISE_AND_ASSIGN;
const _OP_LOGICAL_AND = 9;
export const OP_LOGICAL_AND = _OP_LOGICAL_AND;
const _OP_BITWISE_AND = _OP_AMPERSAND;
export const OP_BITWISE_AND = _OP_BITWISE_AND;
const _OP_ADDRESS_OF = _OP_AMPERSAND;
export const OP_ADDRESS_OF = _OP_ADDRESS_OF;

const _OP_BITWISE_OR = 10;
export const OP_BITWISE_OR = _OP_BITWISE_OR;
const _OP_BITWISE_OR_ASSIGN = 11;
export const OP_BITWISE_OR_ASSIGN = _OP_BITWISE_OR_ASSIGN;
const _OP_LOGICAL_OR = 12;
export const OP_LOGICAL_OR = _OP_LOGICAL_OR;

const _OP_LESS_THAN = 13;
export const OP_LESS_THAN = _OP_LESS_THAN;
const _OP_LESS_THAN_OR_EQUAL = 14;
export const OP_LESS_THAN_OR_EQUAL = _OP_LESS_THAN_OR_EQUAL;
const _OP_LEFT_SHIFT = 15;
export const OP_LEFT_SHIFT = _OP_LEFT_SHIFT;
const _OP_LEFT_SHIFT_ASSIGN = 16;
export const OP_LEFT_SHIFT_ASSIGN = _OP_LEFT_SHIFT_ASSIGN;

const _OP_GREATER_THAN = 17;
export const OP_GREATER_THAN = _OP_GREATER_THAN;
const _OP_GREATER_THAN_OR_EQUAL = 18;
export const OP_GREATER_THAN_OR_EQUAL = _OP_GREATER_THAN_OR_EQUAL;
const _OP_RIGHT_SHIFT = 19;
export const OP_RIGHT_SHIFT = _OP_RIGHT_SHIFT;
const _OP_RIGHT_SHIFT_ASSIGN = 20;
export const OP_RIGHT_SHIFT_ASSIGN = _OP_RIGHT_SHIFT_ASSIGN;

const _OP_LOGICAL_NOT = 21;
export const OP_LOGICAL_NOT = _OP_LOGICAL_NOT;
const _OP_NOT_EQUAL = 22;
export const OP_NOT_EQUAL = _OP_NOT_EQUAL;

const _OP_MODULO = 23;
export const OP_MODULO = _OP_MODULO;
const _OP_MODULO_ASSIGN = 24;
export const OP_MODULO_ASSIGN = _OP_MODULO_ASSIGN;

const _OP_ASTERISK = 25;
export const OP_ASTERISK = _OP_ASTERISK;
const _OP_MULTIPLY_ASSIGN = 26;
export const OP_MULTIPLY_ASSIGN = _OP_MULTIPLY_ASSIGN;
const _OP_MULTIPLY = _OP_ASTERISK;
export const OP_MULTIPLY = _OP_MULTIPLY;
const _OP_DEREFERENCE = _OP_ASTERISK;
export const OP_DEREFERENCE = _OP_DEREFERENCE;

const _OP_ASSIGN = 27;
export const OP_ASSIGN = _OP_ASSIGN;
const _OP_EQUAL = 28;
export const OP_EQUAL = _OP_EQUAL;

const _OP_XOR = 29;
export const OP_XOR = _OP_XOR;
const _OP_XOR_ASSIGN = 30;
export const OP_XOR_ASSIGN = _OP_XOR_ASSIGN;

const _OP_DIVIDE = 31;
export const OP_DIVIDE = _OP_DIVIDE;
const _OP_DIVIDE_ASSIGN = 32;
export const OP_DIVIDE_ASSIGN = _OP_DIVIDE_ASSIGN;

const _OP_STRINGIZE = 33;
export const OP_STRINGIZE = _OP_STRINGIZE;
const _OP_BITWISE_NOT = 34;
export const OP_BITWISE_NOT = _OP_BITWISE_NOT;
const _OP_CONCAT = 35;
export const OP_CONCAT = _OP_CONCAT;

const _OP_PERIOD = 36;
export const OP_PERIOD = _OP_PERIOD;
const _OP_QUESTION = 37;
export const OP_QUESTION = _OP_QUESTION;
const _OP_COLON = 38;
export const OP_COLON = _OP_COLON;
const _OP_ELLIPSIS = 39;
export const OP_ELLIPSIS = _OP_ELLIPSIS;

const _OP_LEFT_BRACKET = 40;
export const OP_LEFT_BRACKET = _OP_LEFT_BRACKET;
const _OP_RIGHT_BRACKET = 41;
export const OP_RIGHT_BRACKET = _OP_RIGHT_BRACKET;
const _OP_LEFT_PAREN = 42;
export const OP_LEFT_PAREN = _OP_LEFT_PAREN;
const _OP_RIGHT_PAREN = 43;
export const OP_RIGHT_PAREN = _OP_RIGHT_PAREN;
const _OP_LEFT_BRACE = 44;
export const OP_LEFT_BRACE = _OP_LEFT_BRACE;
const _OP_RIGHT_BRACE = 45;
export const OP_RIGHT_BRACE = _OP_RIGHT_BRACE;
const _OP_SEMICOLON = 46;
export const OP_SEMICOLON = _OP_SEMICOLON;
const _OP_COMMA = 47;
export const OP_COMMA = _OP_COMMA;
const _OP_ARROW = 48;
export const OP_ARROW = _OP_ARROW;

export const OP_COUNT = 49;

export type Operator =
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

export type Token =
    | { type: typeof PP_HEADER_NAME, value: number, offset: number, length: number }
    | { type: typeof PP_IDENTIFIER, value: number, offset: number, length: number }
    | { type: typeof PP_KEYWORD, value: Keyword, offset: number, length: number }
    | { type: typeof PP_CHARACTER_CONSTANT, value: number, offset: number, length: number }
    | { type: typeof PP_NUMBER, value: number, offset: number, length: number }
    | { type: typeof PP_STRING_LITERAL, value: number, offset: number, length: number }
    | { type: typeof PP_OPERATOR, value: Operator, offset: number, length: number }
    | { type: typeof PP_OTHER, value: number, offset: number, length: number }
;

export interface TokenStore {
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

function hash_string_splice(source: string, offset: number, i: number): number {
    let skip_index: number;
    let hash = FNV_OFFSET;
    for (let k = offset; k < i; k++) {
        const c = source.charCodeAt(k);
        if ((c === C_BACKSLASH || c === C_QUESTION) && (skip_index = skip_splice(source, k)) !== k) {
            k = skip_index;
            continue;
        }
        hash = Math.imul(hash ^ c, FNV_PRIME);
    }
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

export function tokenizer(store: TokenStore, pool: StringPool, source: string) {
    const ST_INITIAL = 0;

    const ST_NEWLINE = 1;
    const ST_PREPROCESSOR = 2;
    const ST_INCLUDE = 3;
    
    const ST_IDENTIFIER = -1;
    const ST_KEYWORD_A = -2;
    const ST_KEYWORD_B = -3;
    const ST_KEYWORD_C = -4;
    const ST_KEYWORD_D = -5;
    const ST_KEYWORD_E = -6;
    const ST_KEYWORD_F = -7;
    const ST_KEYWORD_G = -8;
    const ST_KEYWORD_I = -9;
    const ST_KEYWORD_L = -10;
    const ST_KEYWORD_P = -11;
    const ST_KEYWORD_R = -12;
    const ST_KEYWORD_S = -13;
    const ST_KEYWORD_T = -14;
    const ST_KEYWORD_U = -15;
    const ST_KEYWORD_V = -16;
    const ST_KEYWORD_W = -17;
    const ST_KEYWORD_AU = -18;
    const ST_KEYWORD_BR = -19;
    const ST_KEYWORD_CA = -20;
    const ST_KEYWORD_CH = -21;
    const ST_KEYWORD_CO = -22;
    const ST_KEYWORD_DE = -23;
    const ST_KEYWORD_DO = _KEY_DO + 1;
    const ST_KEYWORD_EL = -25;
    const ST_KEYWORD_EN = -26;
    const ST_KEYWORD_ER = -27;
    const ST_KEYWORD_EX = -28;
    const ST_KEYWORD_FL = -29;
    const ST_KEYWORD_FO = -30;
    const ST_KEYWORD_GO = -31;
    const ST_KEYWORD_IF = _KEY_IF + 1;
    const ST_KEYWORD_IN = -33;
    const ST_KEYWORD_LI = -34;
    const ST_KEYWORD_LO = -35;
    const ST_KEYWORD_PR = -36;
    const ST_KEYWORD_RE = -37;
    const ST_KEYWORD_SH = -38;
    const ST_KEYWORD_SI = -39;
    const ST_KEYWORD_ST = -40;
    const ST_KEYWORD_SW = -41;
    const ST_KEYWORD_TY = -42;
    const ST_KEYWORD_UN = -43;
    const ST_KEYWORD_VO = -44;
    const ST_KEYWORD_WH = -45;
    const ST_KEYWORD_AUT = -46;
    const ST_KEYWORD_BRE = -47;
    const ST_KEYWORD_CAS = -48;
    const ST_KEYWORD_CHA = -49;
    const ST_KEYWORD_CON = -50;
    const ST_KEYWORD_DEF = -51;
    const ST_KEYWORD_DOU = -52;
    const ST_KEYWORD_ELI = -53;
    const ST_KEYWORD_ELS = -54;
    const ST_KEYWORD_END = -55;
    const ST_KEYWORD_ENU = -56;
    const ST_KEYWORD_ERR = -57;
    const ST_KEYWORD_EXT = -58;
    const ST_KEYWORD_FLO = -59;
    const ST_KEYWORD_FOR = _KEY_FOR + 1;
    const ST_KEYWORD_GOT = -61;
    const ST_KEYWORD_IFD = -62;
    const ST_KEYWORD_IFN = -63;
    const ST_KEYWORD_INC = -64;
    const ST_KEYWORD_INT = _KEY_INT + 1;
    const ST_KEYWORD_LIN = -66;
    const ST_KEYWORD_LON = -67;
    const ST_KEYWORD_PRA = -68;
    const ST_KEYWORD_REG = -69;
    const ST_KEYWORD_RET = -70;
    const ST_KEYWORD_SHO = -71;
    const ST_KEYWORD_SIG = -72;
    const ST_KEYWORD_SIZ = -73;
    const ST_KEYWORD_STA = -74;
    const ST_KEYWORD_STR = -75;
    const ST_KEYWORD_SWI = -76;
    const ST_KEYWORD_TYP = -77;
    const ST_KEYWORD_UND = -78;
    const ST_KEYWORD_UNI = -79;
    const ST_KEYWORD_UNS = -80;
    const ST_KEYWORD_VOI = -81;
    const ST_KEYWORD_VOL = -82;
    const ST_KEYWORD_WHI = -83;
    const ST_KEYWORD_AUTO = _KEY_AUTO + 1;
    const ST_KEYWORD_BREA = -85;
    const ST_KEYWORD_CASE = _KEY_CASE + 1;
    const ST_KEYWORD_CHAR = _KEY_CHAR + 1;
    const ST_KEYWORD_CONS = -88;
    const ST_KEYWORD_CONT = -89;
    const ST_KEYWORD_DEFA = -90;
    const ST_KEYWORD_DEFI = -91;
    const ST_KEYWORD_DOUB = -92;
    const ST_KEYWORD_ELIF = _KEY_ELIF + 1;
    const ST_KEYWORD_ELSE = _KEY_ELSE + 1;
    const ST_KEYWORD_ENDI = -95;
    const ST_KEYWORD_ENUM = _KEY_ENUM + 1;
    const ST_KEYWORD_ERRO = -97;
    const ST_KEYWORD_EXTE = -98;
    const ST_KEYWORD_FLOA = -99;
    const ST_KEYWORD_GOTO = _KEY_GOTO + 1;
    const ST_KEYWORD_IFDE = -101;
    const ST_KEYWORD_IFND = -102;
    const ST_KEYWORD_INCL = -103;
    const ST_KEYWORD_LINE = _KEY_LINE + 1;
    const ST_KEYWORD_LONG = _KEY_LONG + 1;
    const ST_KEYWORD_PRAG = -106;
    const ST_KEYWORD_REGI = -107;
    const ST_KEYWORD_RETU = -108;
    const ST_KEYWORD_SHOR = -109;
    const ST_KEYWORD_SIGN = -110;
    const ST_KEYWORD_SIZE = -111;
    const ST_KEYWORD_STAT = -112;
    const ST_KEYWORD_STRU = -113;
    const ST_KEYWORD_SWIT = -114;
    const ST_KEYWORD_TYPE = -115;
    const ST_KEYWORD_UNDE = -116;
    const ST_KEYWORD_UNIO = -117;
    const ST_KEYWORD_UNSI = -118;
    const ST_KEYWORD_VOID = _KEY_VOID + 1;
    const ST_KEYWORD_VOLA = -120;
    const ST_KEYWORD_WHIL = -121;
    const ST_KEYWORD_BREAK = _KEY_BREAK + 1;
    const ST_KEYWORD_CONST = _KEY_CONST + 1;
    const ST_KEYWORD_CONTI = -124;
    const ST_KEYWORD_DEFAU = -125;
    const ST_KEYWORD_DEFIN = -126;
    const ST_KEYWORD_DOUBL = -127;
    const ST_KEYWORD_ENDIF = _KEY_ENDIF + 1;
    const ST_KEYWORD_ERROR = _KEY_ERROR + 1;
    const ST_KEYWORD_EXTER = -130;
    const ST_KEYWORD_FLOAT = _KEY_FLOAT + 1;
    const ST_KEYWORD_IFDEF = _KEY_IFDEF + 1;
    const ST_KEYWORD_IFNDE = -133;
    const ST_KEYWORD_INCLU = -134;
    const ST_KEYWORD_PRAGM = -135;
    const ST_KEYWORD_REGIS = -136;
    const ST_KEYWORD_RETUR = -137;
    const ST_KEYWORD_SHORT = _KEY_SHORT + 1;
    const ST_KEYWORD_SIGNE = -139;
    const ST_KEYWORD_SIZEO = -140;
    const ST_KEYWORD_STATI = -141;
    const ST_KEYWORD_STRUC = -142;
    const ST_KEYWORD_SWITC = -143;
    const ST_KEYWORD_TYPED = -144;
    const ST_KEYWORD_UNDEF = _KEY_UNDEF + 1;
    const ST_KEYWORD_UNION = _KEY_UNION + 1;
    const ST_KEYWORD_UNSIG = -147;
    const ST_KEYWORD_VOLAT = -148;
    const ST_KEYWORD_WHILE = _KEY_WHILE + 1;
    const ST_KEYWORD_CONTIN = -150;
    const ST_KEYWORD_DEFAUL = -151;
    const ST_KEYWORD_DEFINE = _KEY_DEFINE + 1;
    const ST_KEYWORD_DOUBLE = _KEY_DOUBLE + 1;
    const ST_KEYWORD_EXTERN = _KEY_EXTERN + 1;
    const ST_KEYWORD_IFNDEF = _KEY_IFNDEF + 1;
    const ST_KEYWORD_INCLUD = -156;
    const ST_KEYWORD_PRAGMA = _KEY_PRAGMA + 1;
    const ST_KEYWORD_REGIST = -158;
    const ST_KEYWORD_RETURN = _KEY_RETURN + 1;
    const ST_KEYWORD_SIGNED = _KEY_SIGNED + 1;
    const ST_KEYWORD_SIZEOF = _KEY_SIZEOF + 1;
    const ST_KEYWORD_STATIC = _KEY_STATIC + 1;
    const ST_KEYWORD_STRUCT = _KEY_STRUCT + 1;
    const ST_KEYWORD_SWITCH = _KEY_SWITCH + 1;
    const ST_KEYWORD_TYPEDE = -165;
    const ST_KEYWORD_UNSIGN = -166;
    const ST_KEYWORD_VOLATI = -167;
    const ST_KEYWORD_CONTINU = -168;
    const ST_KEYWORD_DEFAULT = _KEY_DEFAULT + 1;
    const ST_KEYWORD_DEFINED = _KEY_DEFINED + 1;
    const ST_KEYWORD_INCLUDE = _KEY_INCLUDE + 1;
    const ST_KEYWORD_REGISTE = -172;
    const ST_KEYWORD_TYPEDEF = _KEY_TYPEDEF + 1;
    const ST_KEYWORD_UNSIGNE = -174;
    const ST_KEYWORD_VOLATIL = -175;
    const ST_KEYWORD_CONTINUE = _KEY_CONTINUE + 1;
    const ST_KEYWORD_REGISTER = _KEY_REGISTER + 1;
    const ST_KEYWORD_UNSIGNED = _KEY_UNSIGNED + 1;
    const ST_KEYWORD_VOLATILE = _KEY_VOLATILE + 1;
    
	let i = 0;
    let skip_index;
	let tokenizer_state = ST_NEWLINE;
	while (i < source.length) {
		const offset = i;
		const c = source.charCodeAt(i++);
        let j = i;
		let type: PPTokenType = _PP_OTHER;
        let value = 0;
        let contains_splice = false;
        let state = ST_INITIAL;

		switch (c) {
		case C_LINE_FEED:
		case C_CARRIAGE_RETURN:
			tokenizer_state = ST_NEWLINE;
			
            /* continue into whitespace */

		case C_SPACE:
		case C_TAB:
		case C_VERTICAL_TAB:
		case C_FORM_FEED:
			while (i < source.length) {
				const d = source.charCodeAt(i);
                if (d === C_LINE_FEED || d === C_CARRIAGE_RETURN) {
                    tokenizer_state = ST_NEWLINE;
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
            type = _PP_IDENTIFIER;
            state = ST_IDENTIFIER;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_APOSTROPHE || d === C_QUOTE) {
                    j = i = j + 1;
                    type = d === C_APOSTROPHE ? _PP_CHARACTER_CONSTANT : _PP_STRING_LITERAL;
                    tokenizer_state = ST_INITIAL;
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
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        contains_splice = true;
                        continue;
                    }
                }
                break;
            }

            if (type !== _PP_IDENTIFIER) {
                break;
            }

            /* continue into identifier */

        case C_SMALL_A:
            state = state || ST_KEYWORD_A;
        case C_SMALL_B:
            state = state || ST_KEYWORD_B;
        case C_SMALL_C:
            state = state || ST_KEYWORD_C;
        case C_SMALL_D:
            state = state || ST_KEYWORD_D;
        case C_SMALL_E:
            state = state || ST_KEYWORD_E;
        case C_SMALL_F:
            state = state || ST_KEYWORD_F;
        case C_SMALL_G:
            state = state || ST_KEYWORD_G;
        case C_SMALL_I:
            state = state || ST_KEYWORD_I;
        case C_SMALL_L:
            state = state || ST_KEYWORD_L;
        case C_SMALL_P:
            state = state || ST_KEYWORD_P;
        case C_SMALL_R:
            state = state || ST_KEYWORD_R;
        case C_SMALL_S:
            state = state || ST_KEYWORD_S;
        case C_SMALL_T:
            state = state || ST_KEYWORD_T;
        case C_SMALL_U:
            state = state || ST_KEYWORD_U;
        case C_SMALL_V:
            state = state || ST_KEYWORD_V;
        case C_SMALL_W:
            state = state || ST_KEYWORD_W;

            let d: number;
            while (state !== ST_IDENTIFIER && j < source.length) {
                d = source.charCodeAt(j);
                if (d < C_SMALL_A || d > C_SMALL_Z) {
                    if (d >= C_CAPITAL_A && d <= C_CAPITAL_Z || d === C_UNDERSCORE || d >= C_ZERO && d <= C_NINE) {
                        state = ST_IDENTIFIER;
                        j = i = j + 1;
                        break;
                    }
                    if (d === C_QUESTION || d === C_BACKSLASH) {
                        if ((skip_index = skip_splice(source, j)) !== j) {
                            j = skip_index;
                            contains_splice = true;
                            continue;
                        }
                    }
                    break;
                }
                j = i = j + 1;
                switch (d)
                {
                case C_SMALL_A:
                    switch (state) {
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
                    break;
                case C_SMALL_B:
                    switch (state) {
                    case ST_KEYWORD_DOU: state = ST_KEYWORD_DOUB; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_C:
                    switch (state) {
                    case ST_KEYWORD_IN: state = ST_KEYWORD_INC; break;
                    case ST_KEYWORD_STRU: state = ST_KEYWORD_STRUC; break;
                    case ST_KEYWORD_SWIT: state = ST_KEYWORD_SWITC; break;
                    case ST_KEYWORD_STATI: state = ST_KEYWORD_STATIC; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_D:
                    switch (state) {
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
                    break;
                case C_SMALL_E:
                    switch (state) {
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
                    break;
                case C_SMALL_F:
                    switch (state) {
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
                    break;
                case C_SMALL_G:
                    switch (state) {
                    case ST_KEYWORD_RE: state = ST_KEYWORD_REG; break;
                    case ST_KEYWORD_SI: state = ST_KEYWORD_SIG; break;
                    case ST_KEYWORD_LON: state = ST_KEYWORD_LONG; break;
                    case ST_KEYWORD_PRA: state = ST_KEYWORD_PRAG; break;
                    case ST_KEYWORD_UNSI: state = ST_KEYWORD_UNSIG; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_H:
                    switch (state) {
                    case ST_KEYWORD_C: state = ST_KEYWORD_CH; break;
                    case ST_KEYWORD_S: state = ST_KEYWORD_SH; break;
                    case ST_KEYWORD_W: state = ST_KEYWORD_WH; break;
                    case ST_KEYWORD_SWITC: state = ST_KEYWORD_SWITCH; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_I:
                    switch (state) {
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
                    break;
                case C_SMALL_K:
                    switch (state) {
                    case ST_KEYWORD_BREA: state = ST_KEYWORD_BREAK; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_L:
                    switch (state) {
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
                    break;
                case C_SMALL_M:
                    switch (state) {
                    case ST_KEYWORD_ENU: state = ST_KEYWORD_ENUM; break;
                    case ST_KEYWORD_PRAG: state = ST_KEYWORD_PRAGM; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_N:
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
                    break;
                case C_SMALL_O:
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
                    break;
                case C_SMALL_P:
                    switch (state) {
                    case ST_KEYWORD_TY: state = ST_KEYWORD_TYP; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_R:
                    switch (state) {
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
                    break;
                case C_SMALL_S:
                    switch (state) {
                    case ST_KEYWORD_CA: state = ST_KEYWORD_CAS; break;
                    case ST_KEYWORD_EL: state = ST_KEYWORD_ELS; break;
                    case ST_KEYWORD_UN: state = ST_KEYWORD_UNS; break;
                    case ST_KEYWORD_CON: state = ST_KEYWORD_CONS; break;
                    case ST_KEYWORD_REGI: state = ST_KEYWORD_REGIS; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_T:
                    switch (state) {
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
                    break;
                case C_SMALL_U:
                    switch (state) {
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
                    break;
                case C_SMALL_W:
                    switch (state) {
                    case ST_KEYWORD_S: state = ST_KEYWORD_SW; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_X:
                    switch (state) {
                    case ST_KEYWORD_E: state = ST_KEYWORD_EX; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_Y:
                    switch (state) {
                    case ST_KEYWORD_T: state = ST_KEYWORD_TY; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                case C_SMALL_Z:
                    switch (state) {
                    case ST_KEYWORD_SI: state = ST_KEYWORD_SIZ; break;
                    default: state = ST_IDENTIFIER; break;
                    }
                    break;
                default:
                    state = ST_IDENTIFIER;
                    break;
                }
            }

            if (state > ST_INITIAL) {
                type = _PP_KEYWORD;
                value = state - 1;

                if (tokenizer_state == ST_PREPROCESSOR && value === _KEY_INCLUDE) {
                    tokenizer_state = ST_INCLUDE;
                } else {
                    tokenizer_state = ST_INITIAL;
                }

                break;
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
		case C_SMALL_H:
		case C_SMALL_J:
		case C_SMALL_K:
		case C_SMALL_M:
		case C_SMALL_N:
		case C_SMALL_O:
		case C_SMALL_Q:
		case C_SMALL_X:
		case C_SMALL_Y:
		case C_SMALL_Z:
            type = _PP_IDENTIFIER;
            tokenizer_state = ST_INITIAL;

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

            value = pool.intern(source, offset, i, contains_splice);
			break;

		case C_PERIOD:
            type = _PP_OPERATOR;
            value = _OP_PERIOD;
            tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d >= C_ZERO && d <= C_NINE) {
                    type = _PP_NUMBER;
                    value = 0;
                    j = i = j + 1;
                } else if (d === C_PERIOD) {
                    j++;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_PERIOD) {
                            j = i = j + 1;
                            value = _OP_ELLIPSIS;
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

            if (type !== _PP_NUMBER) {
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
			type = _PP_NUMBER;
			tokenizer_state = ST_INITIAL;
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
			if (tokenizer_state === ST_INCLUDE) {
				type = _PP_HEADER_NAME;
				tokenizer_state = ST_INITIAL;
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
			type = c === C_APOSTROPHE ? _PP_CHARACTER_CONSTANT : _PP_STRING_LITERAL;
			tokenizer_state = ST_INITIAL;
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
			type = _PP_OPERATOR;
			value = _OP_LEFT_PAREN;
			tokenizer_state = ST_INITIAL;
			break;
		case C_RPAREN:
			type = _PP_OPERATOR;
			value = _OP_RIGHT_PAREN;
			tokenizer_state = ST_INITIAL;
			break;
		case C_COLON:
			type = _PP_OPERATOR;
			value = _OP_COLON;
			tokenizer_state = ST_INITIAL;
			break;
		case C_SEMICOLON:
			type = _PP_OPERATOR;
			value = _OP_SEMICOLON;
			tokenizer_state = ST_INITIAL;
			break;
		case C_COMMA:
			type = _PP_OPERATOR;
			value = _OP_COMMA;
			tokenizer_state = ST_INITIAL;
			break;
		case C_LBRACKET:
			type = _PP_OPERATOR;
			value = _OP_LEFT_BRACKET;
			tokenizer_state = ST_INITIAL;
			break;
		case C_RBRACKET:
			type = _PP_OPERATOR;
			value = _OP_RIGHT_BRACKET;
			tokenizer_state = ST_INITIAL;
			break;
		case C_LBRACE:
			type = _PP_OPERATOR;
			value = _OP_LEFT_BRACE;
			tokenizer_state = ST_INITIAL;
			break;
		case C_RBRACE:
			type = _PP_OPERATOR;
			value = _OP_RIGHT_BRACE;
			tokenizer_state = ST_INITIAL;
			break;
		case C_TILDE:
			type = _PP_OPERATOR;
			value = _OP_BITWISE_NOT;
			tokenizer_state = ST_INITIAL;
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
                    tokenizer_state = ST_INITIAL;
                    break;
                }
                switch (d) {
                case C_EQUALS:
                    type = _PP_OPERATOR;
                    value = _OP_STRINGIZE;
                    i += 2;
                    break;
                case C_APOSTROPHE:
                    type = _PP_OPERATOR;
                    value = _OP_QUESTION;
                    i += 2;
                    break;
                case C_LPAREN:
                    type = _PP_OPERATOR;
                    value = _OP_LEFT_BRACKET;
                    i += 2;
                    break;
                case C_RPAREN:
                    type = _PP_OPERATOR;
                    value = _OP_RIGHT_BRACKET;
                    i += 2;
                    break;
                case C_EXCLAMATION:
                    type = _PP_OPERATOR;
                    value = _OP_BITWISE_OR;
                    i += 2;
                    break;
                case C_LESS:
                    type = _PP_OPERATOR;
                    value = _OP_LEFT_BRACE;
                    i += 2;
                    break;
                case C_GREATER:
                    type = _PP_OPERATOR;
                    value = _OP_RIGHT_BRACE;
                    i += 2;
                    break;
                }
            }
            if (type === _PP_OTHER) {
                type = _PP_OPERATOR;
                value = _OP_QUESTION;
            }
            tokenizer_state = ST_INITIAL;
			break;
        
        case C_BACKSLASH:
            if ((skip_index = skip_splice(source, i - 1)) !== i - 1) {
                i = skip_index;
                continue;
            }
            break;

		case C_HASH:
			type = _PP_OPERATOR;
			value = _OP_STRINGIZE;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_HASH) {
                    i = j + 1;
                    value = _OP_CONCAT;
                    tokenizer_state = ST_INITIAL;
                } else if (d === C_QUESTION && j + 2 < source.length && source.charCodeAt(j + 1) === C_QUESTION && source.charCodeAt(j + 2) === C_EQUALS) {
                    i = j + 3;
                    value = _OP_CONCAT;
                    tokenizer_state = ST_INITIAL;
                } else if (d === C_BACKSLASH || d === C_QUESTION) {
                    if ((skip_index = skip_splice(source, j)) !== j) {
                        j = skip_index;
                        continue;
                    }
                } else if (tokenizer_state === ST_NEWLINE) {
                    tokenizer_state = ST_PREPROCESSOR;
                } else {
                    tokenizer_state = ST_INITIAL;
                }
                break;
            }
			break;

        /* x, xx, or x= */
		case C_AMPERSAND:
		case C_BAR:
		case C_PLUS:
            type = _PP_OPERATOR;
            value = c === C_PLUS ? _OP_PLUS : c === C_AMPERSAND ? _OP_AMPERSAND : _OP_BITWISE_OR;
			tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    i = j + 1;
                    value = value + _OP_DOUBLE;
                } else if (d === C_EQUALS) {
                    i = j + 1;
                    value = value + _OP_EQUALS;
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
            type = _PP_OPERATOR;
			value = _OP_MINUS;
			tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
			    if (d === C_HYPHEN) {
                    i = j + 1;
			        value = value + _OP_DOUBLE;
			    } else if (d === C_EQUALS) {
			        i = j + 1;
			        value = value + _OP_EQUALS;
			    } else if (d === C_GREATER) {
			        i = j + 1;
			        value = _OP_ARROW;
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
			if (tokenizer_state === ST_INCLUDE) {
				type = _PP_HEADER_NAME;
				tokenizer_state = ST_INITIAL;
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
			type = _PP_OPERATOR;
			value = c === C_GREATER ? _OP_GREATER_THAN : _OP_LESS_THAN;
			tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === c) {
                    j = i = j + 1;
                    value = (value + _OP_DOUBLE) as PPTokenType;
                    while (j < source.length) {
                        const e = source.charCodeAt(j);
                        if (e === C_EQUALS) {
                            i = j + 1;
                            value = (value + _OP_DOUBLE_EQUALS) as PPTokenType;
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
                    value = (value + _OP_EQUALS) as PPTokenType;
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
            type = _PP_OPERATOR;
            value = c === C_EXCLAMATION ? _OP_LOGICAL_NOT
                : c === C_PERCENT ? _OP_MODULO
                : c === C_ASTERISK ? _OP_ASTERISK
                : c === C_EQUALS ? _OP_ASSIGN
                : _OP_XOR;
			tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    value = (value + _OP_EQUALS) as PPTokenType;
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
            type = _PP_OPERATOR;
            value = _OP_DIVIDE;
            tokenizer_state = ST_INITIAL;
            while (j < source.length) {
                const d = source.charCodeAt(j);
                if (d === C_EQUALS) {
                    i = j + 1;
                    value = (value + _OP_EQUALS) as PPTokenType;
                } else if (d == C_ASTERISK) {
                    type = _PP_OTHER;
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
            if (type === _PP_OTHER) {
                continue;
            }
            break;

		default:
			tokenizer_state = ST_INITIAL;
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

export class ArrayTokenStore implements TokenStore {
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

export class BufferTokenStore implements TokenStore {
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

export interface StringPool {
    readonly strings: ReadonlyArray<string>;

    intern(source: string, offset: number, i: number, contains_splice: boolean): number;
}

export class MapStringPool implements StringPool {
    strings: string[];
    map: Map<string, number>;

    constructor() {
        this.strings = [];
        this.map = new Map();
    }

    intern(source: string, offset: number, i: number, contains_splice: boolean): number {
        const str = contains_splice ? extract_string(source, offset, i) : source.slice(offset, i);
        if (this.map.has(str)) {
            return this.map.get(str)!;
        }
        const index = this.strings.push(str) - 1;
        this.map.set(str, index);
        return index;
    }
}

export class HashTableStringPool implements StringPool {
    strings: string[];
    #table: HashTable;

    constructor() {
        this.strings = [];
        this.#table = new HashTable(4096);
    }

    intern(source: string, offset: number, i: number, contains_splice: boolean): number {
        const length = i - offset;
        const hash = contains_splice ? hash_string_splice(source, offset, i) : hash_string(source, offset, i);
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

