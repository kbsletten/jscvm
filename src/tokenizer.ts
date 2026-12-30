export const PP_HEADER_NAME = 1;
export const PP_IDENTIFIER = 2;
export const PP_NUMBER = 3;
export const PP_CHARACTER_CONSTANT = 4;
export const PP_STRING_LITERAL = 5;
export const PP_OPERATOR = 6;
export const PP_OTHER = 7;

export type PPTokenType = typeof PP_HEADER_NAME | typeof PP_IDENTIFIER | typeof PP_NUMBER | typeof PP_CHARACTER_CONSTANT | typeof PP_STRING_LITERAL | typeof PP_OPERATOR | typeof PP_OTHER;

export interface Tokens {
    readonly tokens: number;

    pp_type(i: number): PPTokenType;
    offset(i: number): number;
    length(i: number): number;

    debug(): Array<{ type: PPTokenType, offset: number, length: number }>;
}