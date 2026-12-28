import {
    TK_IDENTIFIER,
    TK_AUTO,
    TK_BREAK,
    TK_CASE,
    TK_CHAR,
    TK_CONST,
    TK_CONTINUE,
    TK_DEFINE,
    TK_DEFAULT,
    TK_DO,
    TK_DOUBLE,
    TK_ELIF,
    TK_ELSE,
    TK_ENDIF,
    TK_ENUM,
    TK_ERROR,
    TK_EXTERN,
    TK_FLOAT,
    TK_FOR,
    TK_GOTO,
    TK_IF,
    TK_IFDEF,
    TK_IFNDEF,
    TK_INCLUDE,
    TK_INT,
    TK_LINE,
    TK_LONG,
    TK_PRAGMA,
    TK_REGISTER,
    TK_RETURN,
    TK_SHORT,
    TK_SIGNED,
    TK_SIZEOF,
    TK_STATIC,
    TK_STRUCT,
    TK_SWITCH,
    TK_TYPEDEF,
    TK_UNDEF,
    TK_UNION,
    TK_UNSIGNED,
    TK_VOID,
    TK_VOLATILE,
    TK_DEFINED,
    TK_WHILE,
    next,
} from '../dist/index.js';

function tokenizer_parse(source) {
    return next(source, 0);
}

/* Lowercase keyword initials: abcdefgilprstuvw. */
const KEYWORD_INITIALS = 0x7E897F;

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

function state_parse(source) {
    let i = 0;
    let c;
    let state = ST_INITIAL;
    let slice_start = 0;
    let splice_end;
    let identifier = null;
    while (i < source.length)
    {
        switch (c = source.charCodeAt(i))
        {
        case 0x30 /* 0 */:
        case 0x31 /* 1 */:
        case 0x32 /* 2 */:
        case 0x33 /* 3 */:
        case 0x34 /* 4 */:
        case 0x35 /* 5 */:
        case 0x36 /* 6 */:
        case 0x37 /* 7 */:
        case 0x38 /* 8 */:
        case 0x39 /* 9 */:
            state = ST_IDENTIFIER;
            i++;
            break;
        case 0x3F /* ? */:
            if (source.charCodeAt(i + 1) !== 0x3F || source.charCodeAt(i + 2) !== 0x2F) {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            splice_end = i + 3;
            c = source.charCodeAt(splice_end);
            if (c === 0x0A) {
                splice_end++;
            } else if (c === 0x0D) {
                splice_end += source.charCodeAt(splice_end + 1) === 0x0A ? 2 : 1;
            } else {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
        case 0x41 /* A */:
        case 0x42 /* B */:
        case 0x43 /* C */:
        case 0x44 /* D */:
        case 0x45 /* E */:
        case 0x46 /* F */:
        case 0x47 /* G */:
        case 0x48 /* H */:
        case 0x49 /* I */:
        case 0x4A /* J */:
        case 0x4B /* K */:
        case 0x4C /* L */:
        case 0x4D /* M */:
        case 0x4E /* N */:
        case 0x4F /* O */:
        case 0x50 /* P */:
        case 0x51 /* Q */:
        case 0x52 /* R */:
        case 0x53 /* S */:
        case 0x54 /* T */:
        case 0x55 /* U */:
        case 0x56 /* V */:
        case 0x57 /* W */:
        case 0x58 /* X */:
        case 0x59 /* Y */:
        case 0x5A /* Z */:
            state = ST_IDENTIFIER;
            i++;
            break;
        case 0x5C /* \\ */:
            splice_end = i + 1;
            c = source.charCodeAt(splice_end);
            if (c === 0x0A /* \n */) {
                splice_end++;
            } else if (c === 0x0D /* \r */) {
                splice_end += source.charCodeAt(splice_end + 1) === 0x0A /* \n */ ? 2 : 1;
            } else {
                state = ST_IDENTIFIER;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
        case 0x5F /* _ */:
            state = ST_IDENTIFIER;
            i++;
            break;
        case 0x61 /* a */:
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
        case 0x62 /* b */:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_B; break;
            case ST_KEYWORD_DOU: state = ST_KEYWORD_DOUB; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x63 /* c */:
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
        case 0x64 /* d */:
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
        case 0x65 /* e */:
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
        case 0x66 /* f */:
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
        case 0x67 /* g */:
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
        case 0x68 /* h */:
            switch (state) {
            case ST_KEYWORD_C: state = ST_KEYWORD_CH; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_SH; break;
            case ST_KEYWORD_W: state = ST_KEYWORD_WH; break;
            case ST_KEYWORD_SWITC: state = ST_KEYWORD_SWITCH; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x69 /* i */:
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
        case 0x6a /* j */:
            switch (state) {
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x6b /* k */:
            switch (state) {
            case ST_KEYWORD_BREA: state = ST_KEYWORD_BREAK; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x6c /* l */:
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
        case 0x6d /* m */:
            switch (state) {
            case ST_KEYWORD_ENU: state = ST_KEYWORD_ENUM; break;
            case ST_KEYWORD_PRAG: state = ST_KEYWORD_PRAGM; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x6e /* n */:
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
        case 0x6f /* o */:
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
        case 0x70 /* p */:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_P; break;
            case ST_KEYWORD_TY: state = ST_KEYWORD_TYP; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x71 /* q */:
            switch (state) {
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x72 /* r */:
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
        case 0x73 /* s */:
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
        case 0x74 /* t */:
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
        case 0x75 /* u */:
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
        case 0x76 /* v */:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_V; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x77 /* w */:
            switch (state) {
            case ST_INITIAL: state = ST_KEYWORD_W; break;
            case ST_KEYWORD_S: state = ST_KEYWORD_SW; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x78 /* x */:
            switch (state) {
            case ST_KEYWORD_E: state = ST_KEYWORD_EX; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x79 /* y */:
            switch (state) {
            case ST_KEYWORD_T: state = ST_KEYWORD_TY; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        case 0x7a /* z */:
            switch (state) {
            case ST_KEYWORD_SI: state = ST_KEYWORD_SIZ; break;
            default: state = ST_IDENTIFIER; break;
            }
            i++;
            break;
        default:
            state = ST_IDENTIFIER;
            i++;
            break;
        }
    }

    switch (state) {
    case ST_KEYWORD_DO: return { type: TK_DO, value: null };
    case ST_KEYWORD_IF: return { type: TK_IF, value: null };
    case ST_KEYWORD_FOR: return { type: TK_FOR, value: null };
    case ST_KEYWORD_INT: return { type: TK_INT, value: null };
    case ST_KEYWORD_AUTO: return { type: TK_AUTO, value: null };
    case ST_KEYWORD_CASE: return { type: TK_CASE, value: null };
    case ST_KEYWORD_CHAR: return { type: TK_CHAR, value: null };
    case ST_KEYWORD_ELIF: return { type: TK_ELIF, value: "elif" };
    case ST_KEYWORD_ELSE: return { type: TK_ELSE, value: null };
    case ST_KEYWORD_ENUM: return { type: TK_ENUM, value: null };
    case ST_KEYWORD_GOTO: return { type: TK_GOTO, value: null };
    case ST_KEYWORD_LINE: return { type: TK_LINE, value: "line" };
    case ST_KEYWORD_LONG: return { type: TK_LONG, value: null };
    case ST_KEYWORD_VOID: return { type: TK_VOID, value: null };
    case ST_KEYWORD_BREAK: return { type: TK_BREAK, value: null };
    case ST_KEYWORD_CONST: return { type: TK_CONST, value: null };
    case ST_KEYWORD_ENDIF: return { type: TK_ENDIF, value: "endif" };
    case ST_KEYWORD_ERROR: return { type: TK_ERROR, value: "error" };
    case ST_KEYWORD_FLOAT: return { type: TK_FLOAT, value: null };
    case ST_KEYWORD_IFDEF: return { type: TK_IFDEF, value: "ifdef" };
    case ST_KEYWORD_SHORT: return { type: TK_SHORT, value: null };
    case ST_KEYWORD_UNDEF: return { type: TK_UNDEF, value: "undef" };
    case ST_KEYWORD_UNION: return { type: TK_UNION, value: null };
    case ST_KEYWORD_WHILE: return { type: TK_WHILE, value: null };
    case ST_KEYWORD_DEFINE: return { type: TK_DEFINE, value: "define" };
    case ST_KEYWORD_DOUBLE: return { type: TK_DOUBLE, value: null };
    case ST_KEYWORD_EXTERN: return { type: TK_EXTERN, value: null };
    case ST_KEYWORD_IFNDEF: return { type: TK_IFNDEF, value: "ifndef" };
    case ST_KEYWORD_PRAGMA: return { type: TK_PRAGMA, value: "pragma" };
    case ST_KEYWORD_RETURN: return { type: TK_RETURN, value: null };
    case ST_KEYWORD_SIGNED: return { type: TK_SIGNED, value: null };
    case ST_KEYWORD_SIZEOF: return { type: TK_SIZEOF, value: null };
    case ST_KEYWORD_STATIC: return { type: TK_STATIC, value: null };
    case ST_KEYWORD_STRUCT: return { type: TK_STRUCT, value: null };
    case ST_KEYWORD_SWITCH: return { type: TK_SWITCH, value: null };
    case ST_KEYWORD_DEFAULT: return { type: TK_DEFAULT, value: null };
    case ST_KEYWORD_DEFINED: return { type: TK_DEFINED, value: "defined" };
    case ST_KEYWORD_INCLUDE: return { type: TK_INCLUDE, value: "include" };
    case ST_KEYWORD_TYPEDEF: return { type: TK_TYPEDEF, value: null };
    case ST_KEYWORD_CONTINUE: return { type: TK_CONTINUE, value: null };
    case ST_KEYWORD_REGISTER: return { type: TK_REGISTER, value: null };
    case ST_KEYWORD_UNSIGNED: return { type: TK_UNSIGNED, value: null };
    case ST_KEYWORD_VOLATILE: return { type: TK_VOLATILE, value: null };
    default:
        return {
            type: TK_IDENTIFIER,
            value: identifier === null ? source : identifier + source.slice(slice_start, i),
        };
    }
}
function switch_parse(source) {
    let i = 0;
    let c;
    let slice_start = 0;
    let splice_end;
    let identifier = null;
    let identifier_length = 0;
    /* -1 means no lower-case letter yet; -2 means the identifier cannot be a keyword. */
    let initial = -1;
    while (i < source.length) 
    {
        switch (c = source.charCodeAt(i))
        {
        case 0x30 /* 0 */:
        case 0x31 /* 1 */:
        case 0x32 /* 2 */:
        case 0x33 /* 3 */:
        case 0x34 /* 4 */:
        case 0x35 /* 5 */:
        case 0x36 /* 6 */:
        case 0x37 /* 7 */:
        case 0x38 /* 8 */:
        case 0x39 /* 9 */:
            initial = -2;
            i++;
            break;
        case 0x3F /* ? */:
            if (source.charCodeAt(i + 1) !== 0x3F || source.charCodeAt(i + 2) !== 0x2F) {
                initial = -2;
                i++;
                break;
            }
            splice_end = i + 3;
            c = source.charCodeAt(splice_end);
            if (c === 0x0A) {
                splice_end++;
            } else if (c === 0x0D) {
                splice_end += source.charCodeAt(splice_end + 1) === 0x0A ? 2 : 1;
            } else {
                initial = -2;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
        case 0x41 /* A */:
        case 0x42 /* B */:
        case 0x43 /* C */:
        case 0x44 /* D */:
        case 0x45 /* E */:
        case 0x46 /* F */:
        case 0x47 /* G */:
        case 0x48 /* H */:
        case 0x49 /* I */:
        case 0x4A /* J */:
        case 0x4B /* K */:
        case 0x4C /* L */:
        case 0x4D /* M */:
        case 0x4E /* N */:
        case 0x4F /* O */:
        case 0x50 /* P */:
        case 0x51 /* Q */:
        case 0x52 /* R */:
        case 0x53 /* S */:
        case 0x54 /* T */:
        case 0x55 /* U */:
        case 0x56 /* V */:
        case 0x57 /* W */:
        case 0x58 /* X */:
        case 0x59 /* Y */:
        case 0x5A /* Z */:
            /* an id with a upper-case letter cannot be an identifier */
            initial = -2;
            i++;
            break;
        case 0x5C /* \ */:
            splice_end = i + 1;
            c = source.charCodeAt(splice_end);
            if (c === 0x0A /* \n */) {
                splice_end++;
            } else if (c === 0x0D /* \r */) {
                splice_end += source.charCodeAt(splice_end + 1) === 0x0A /* \n */ ? 2 : 1;
            } else {
                initial = -2;
                i++;
                break;
            }
            identifier = (identifier ?? "") + source.slice(slice_start, i);
            slice_start = splice_end;
            i = splice_end;
            break;
        case 0x5F /* _ */:
            initial = -2;
            i++;
            break;
        case 0x61 /* a */:
        case 0x62 /* b */:
        case 0x63 /* c */:
        case 0x64 /* d */:
        case 0x65 /* e */:
        case 0x66 /* f */:
        case 0x67 /* g */:
        case 0x68 /* h */:
        case 0x69 /* i */:
        case 0x6A /* j */:
        case 0x6B /* k */:
        case 0x6C /* l */:
        case 0x6D /* m */:
        case 0x6E /* n */:
        case 0x6F /* o */:
        case 0x70 /* p */:
        case 0x71 /* q */:
        case 0x72 /* r */:
        case 0x73 /* s */:
        case 0x74 /* t */:
        case 0x75 /* u */:
        case 0x76 /* v */:
        case 0x77 /* w */:
        case 0x78 /* x */:
        case 0x79 /* y */:
        case 0x7A /* z */:
            if (initial === -1) {
                initial = c - 0x61;
            }
            identifier_length++;
            i++;
            break;
        default:
            initial = -2;
            i++;
            break;
        }
    }

    if (identifier_length < 2 || identifier_length > 8 || (KEYWORD_INITIALS & (1 << initial)) === 0) {
        return { type: TK_IDENTIFIER, value: identifier === null ? source : identifier + source.slice(slice_start, i) };
    }

    const id = identifier === null ? source : identifier + source.slice(slice_start, i);

    switch (id.length) {
    case 2:
        switch (id) {
        case "do": return { type: TK_DO, value: null };
        case "if": return { type: TK_IF, value: null };
        }
        break;
    case 3:
        switch (id) {
        case "for": return { type: TK_FOR, value: null };
        case "int": return { type: TK_INT, value: null };
        }
        break;
    case 4:
        switch (id) {
        case "auto": return { type: TK_AUTO, value: null };
        case "case": return { type: TK_CASE, value: null };
        case "char": return { type: TK_CHAR, value: null };
        case "elif": return { type: TK_ELIF, value: "elif" };
        case "else": return { type: TK_ELSE, value: null };
        case "enum": return { type: TK_ENUM, value: null };
        case "goto": return { type: TK_GOTO, value: null };
        case "line": return { type: TK_LINE, value: "line" };
        case "long": return { type: TK_LONG, value: null };
        case "void": return { type: TK_VOID, value: null };
        }
        break;
    case 5:
        switch (id) {
        case "break": return { type: TK_BREAK, value: null };
        case "const": return { type: TK_CONST, value: null };
        case "endif": return { type: TK_ENDIF, value: "endif" };
        case "error": return { type: TK_ERROR, value: "error" };
        case "float": return { type: TK_FLOAT, value: null };
        case "ifdef": return { type: TK_IFDEF, value: "ifdef" };
        case "short": return { type: TK_SHORT, value: null };
        case "undef": return { type: TK_UNDEF, value: "undef" };
        case "union": return { type: TK_UNION, value: null };
        case "while": return { type: TK_WHILE, value: null };
        }
        break;
    case 6:
        switch (id) {
        case "define": return { type: TK_DEFINE, value: "define" };
        case "double": return { type: TK_DOUBLE, value: null };
        case "extern": return { type: TK_EXTERN, value: null };
        case "ifndef": return { type: TK_IFNDEF, value: "ifndef" };
        case "pragma": return { type: TK_PRAGMA, value: "pragma" };
        case "return": return { type: TK_RETURN, value: null };
        case "signed": return { type: TK_SIGNED, value: null };
        case "sizeof": return { type: TK_SIZEOF, value: null };
        case "static": return { type: TK_STATIC, value: null };
        case "struct": return { type: TK_STRUCT, value: null };
        case "switch": return { type: TK_SWITCH, value: null };
        }
        break;
    case 7:
        switch (id) {
        case "default": return { type: TK_DEFAULT, value: null };
        case "defined": return { type: TK_DEFINED, value: "defined" };
        case "include": return { type: TK_INCLUDE, value: "include" };
        case "typedef": return { type: TK_TYPEDEF, value: null };
        }
        break;
    case 8:
        switch (id) {
        case "continue": return { type: TK_CONTINUE, value: null };
        case "register": return { type: TK_REGISTER, value: null };
        case "unsigned": return { type: TK_UNSIGNED, value: null };
        case "volatile": return { type: TK_VOLATILE, value: null };
        }
        break;
    }
    return tokenizer_parse(source);
}

function test_parse(source, parser, type, value) {
    const result = parser(source);
    if (result.type !== type || result.value !== value) {
        throw new Error(`Test failed for source: ${JSON.stringify(source)}; expected type: ${type}, value: ${JSON.stringify(value)}; got type: ${result.type}, value: ${JSON.stringify(result.value)}`);
    }
}

function stress_test(parser, iterations = 100_000) {
    try {
        const start = performance.now();
        for (let i = 0; i < iterations; i++) {
            test_parse("a", parser, TK_IDENTIFIER, "a");
            test_parse("letters", parser, TK_IDENTIFIER, "letters");
            test_parse("A1", parser, TK_IDENTIFIER, "A1");
            test_parse("_", parser, TK_IDENTIFIER, "_");
            test_parse("_identifier", parser, TK_IDENTIFIER, "_identifier");
            test_parse("identifier123", parser, TK_IDENTIFIER, "identifier123");
            test_parse("foo_bar42", parser, TK_IDENTIFIER, "foo_bar42");
            test_parse("i\\\nf", parser, TK_IF, null);
            test_parse("??/\nint", parser, TK_INT, null);
            test_parse("de\\\nfine", parser, TK_DEFINE, "define");

            test_parse("d\\\no", parser, TK_DO, null);
            test_parse("i\\\nf", parser, TK_IF, null);
            test_parse("f\\\nor", parser, TK_FOR, null);
            test_parse("i\\\nnt", parser, TK_INT, null);
            test_parse("au\\\nto", parser, TK_AUTO, null);
            test_parse("ca\\\nse", parser, TK_CASE, null);
            test_parse("ch\\\nar", parser, TK_CHAR, null);
            test_parse("el\\\nif", parser, TK_ELIF, "elif");
            test_parse("el\\\nse", parser, TK_ELSE, null);
            test_parse("en\\\num", parser, TK_ENUM, null);
            test_parse("go\\\nto", parser, TK_GOTO, null);
            test_parse("li\\\nne", parser, TK_LINE, "line");
            test_parse("lo\\\nng", parser, TK_LONG, null);
            test_parse("vo\\\nid", parser, TK_VOID, null);
            test_parse("br\\\neak", parser, TK_BREAK, null);
            test_parse("con\\\nst", parser, TK_CONST, null);
            test_parse("en\\\ndif", parser, TK_ENDIF, "endif");
            test_parse("er\\\nror", parser, TK_ERROR, "error");
            test_parse("fl\\\noat", parser, TK_FLOAT, null);
            test_parse("if\\\ndef", parser, TK_IFDEF, "ifdef");
            test_parse("sh\\\nort", parser, TK_SHORT, null);
            test_parse("un\\\ndef", parser, TK_UNDEF, "undef");
            test_parse("un\\\nion", parser, TK_UNION, null);
            test_parse("wh\\\nile", parser, TK_WHILE, null);
            test_parse("de\\\nfine", parser, TK_DEFINE, "define");
            test_parse("dou\\\nble", parser, TK_DOUBLE, null);
            test_parse("ex\\\ntern", parser, TK_EXTERN, null);
            test_parse("ifn\\\ndef", parser, TK_IFNDEF, "ifndef");
            test_parse("pr\\\nagma", parser, TK_PRAGMA, "pragma");
            test_parse("ret\\\nurn", parser, TK_RETURN, null);
            test_parse("sig\\\nned", parser, TK_SIGNED, null);
            test_parse("si\\\nzeof", parser, TK_SIZEOF, null);
            test_parse("st\\\natic", parser, TK_STATIC, null);
            test_parse("st\\\nruct", parser, TK_STRUCT, null);
            test_parse("sw\\\nitch", parser, TK_SWITCH, null);
            test_parse("def\\\nault", parser, TK_DEFAULT, null);
            test_parse("def\\\nined", parser, TK_DEFINED, "defined");
            test_parse("inc\\\nlude", parser, TK_INCLUDE, "include");
            test_parse("type\\\ndef", parser, TK_TYPEDEF, null);
            test_parse("con\\\ntinue", parser, TK_CONTINUE, null);
            test_parse("reg\\\nister", parser, TK_REGISTER, null);
            test_parse("uns\\\nigned", parser, TK_UNSIGNED, null);
            test_parse("vol\\\natile", parser, TK_VOLATILE, null);

            test_parse("do", parser, TK_DO, null);
            test_parse("dx", parser, TK_IDENTIFIER, "dx");
            test_parse("if", parser, TK_IF, null);
            test_parse("ix", parser, TK_IDENTIFIER, "ix");
            test_parse("for", parser, TK_FOR, null);
            test_parse("fxr", parser, TK_IDENTIFIER, "fxr");
            test_parse("int", parser, TK_INT, null);
            test_parse("ixt", parser, TK_IDENTIFIER, "ixt");
            test_parse("auto", parser, TK_AUTO, null);
            test_parse("axto", parser, TK_IDENTIFIER, "axto");
            test_parse("case", parser, TK_CASE, null);
            test_parse("cxse", parser, TK_IDENTIFIER, "cxse");
            test_parse("char", parser, TK_CHAR, null);
            test_parse("cxar", parser, TK_IDENTIFIER, "cxar");
            test_parse("elif", parser, TK_ELIF, "elif");
            test_parse("exif", parser, TK_IDENTIFIER, "exif");
            test_parse("else", parser, TK_ELSE, null);
            test_parse("exse", parser, TK_IDENTIFIER, "exse");
            test_parse("enum", parser, TK_ENUM, null);
            test_parse("exum", parser, TK_IDENTIFIER, "exum");
            test_parse("goto", parser, TK_GOTO, null);
            test_parse("gxto", parser, TK_IDENTIFIER, "gxto");
            test_parse("line", parser, TK_LINE, "line");
            test_parse("lxne", parser, TK_IDENTIFIER, "lxne");
            test_parse("long", parser, TK_LONG, null);
            test_parse("lxng", parser, TK_IDENTIFIER, "lxng");
            test_parse("void", parser, TK_VOID, null);
            test_parse("vxid", parser, TK_IDENTIFIER, "vxid");
            test_parse("break", parser, TK_BREAK, null);
            test_parse("bxeak", parser, TK_IDENTIFIER, "bxeak");
            test_parse("const", parser, TK_CONST, null);
            test_parse("cxnst", parser, TK_IDENTIFIER, "cxnst");
            test_parse("endif", parser, TK_ENDIF, "endif");
            test_parse("exdif", parser, TK_IDENTIFIER, "exdif");
            test_parse("error", parser, TK_ERROR, "error");
            test_parse("exror", parser, TK_IDENTIFIER, "exror");
            test_parse("float", parser, TK_FLOAT, null);
            test_parse("fxoat", parser, TK_IDENTIFIER, "fxoat");
            test_parse("ifdef", parser, TK_IFDEF, "ifdef");
            test_parse("ixdef", parser, TK_IDENTIFIER, "ixdef");
            test_parse("short", parser, TK_SHORT, null);
            test_parse("sxort", parser, TK_IDENTIFIER, "sxort");
            test_parse("undef", parser, TK_UNDEF, "undef");
            test_parse("uxdef", parser, TK_IDENTIFIER, "uxdef");
            test_parse("union", parser, TK_UNION, null);
            test_parse("uxion", parser, TK_IDENTIFIER, "uxion");
            test_parse("while", parser, TK_WHILE, null);
            test_parse("wxile", parser, TK_IDENTIFIER, "wxile");
            test_parse("define", parser, TK_DEFINE, "define");
            test_parse("dxfine", parser, TK_IDENTIFIER, "dxfine");
            test_parse("double", parser, TK_DOUBLE, null);
            test_parse("dxuble", parser, TK_IDENTIFIER, "dxuble");
            test_parse("extern", parser, TK_EXTERN, null);
            test_parse("eytern", parser, TK_IDENTIFIER, "eytern");
            test_parse("ifndef", parser, TK_IFNDEF, "ifndef");
            test_parse("ixfdef", parser, TK_IDENTIFIER, "ixfdef");
            test_parse("pragma", parser, TK_PRAGMA, "pragma");
            test_parse("pxagma", parser, TK_IDENTIFIER, "pxagma");
            test_parse("return", parser, TK_RETURN, null);
            test_parse("rxturn", parser, TK_IDENTIFIER, "rxturn");
            test_parse("signed", parser, TK_SIGNED, null);
            test_parse("sxgned", parser, TK_IDENTIFIER, "sxgned");
            test_parse("sizeof", parser, TK_SIZEOF, null);
            test_parse("sxzeof", parser, TK_IDENTIFIER, "sxzeof");
            test_parse("static", parser, TK_STATIC, null);
            test_parse("sxatic", parser, TK_IDENTIFIER, "sxatic");
            test_parse("struct", parser, TK_STRUCT, null);
            test_parse("sxtruct", parser, TK_IDENTIFIER, "sxtruct");
            test_parse("switch", parser, TK_SWITCH, null);
            test_parse("sxitch", parser, TK_IDENTIFIER, "sxitch");
            test_parse("default", parser, TK_DEFAULT, null);
            test_parse("dxfault", parser, TK_IDENTIFIER, "dxfault");
            test_parse("defined", parser, TK_DEFINED, "defined");
            test_parse("dxfined", parser, TK_IDENTIFIER, "dxfined");
            test_parse("include", parser, TK_INCLUDE, "include");
            test_parse("ixclude", parser, TK_IDENTIFIER, "ixclude");
            test_parse("typedef", parser, TK_TYPEDEF, null);
            test_parse("txpedef", parser, TK_IDENTIFIER, "txpedef");
            test_parse("continue", parser, TK_CONTINUE, null);
            test_parse("cxntinue", parser, TK_IDENTIFIER, "cxntinue");
            test_parse("register", parser, TK_REGISTER, null);
            test_parse("rxgister", parser, TK_IDENTIFIER, "rxgister");
            test_parse("unsigned", parser, TK_UNSIGNED, null);
            test_parse("uxsigned", parser, TK_IDENTIFIER, "uxsigned");
            test_parse("volatile", parser, TK_VOLATILE, null);
            test_parse("vxlatile", parser, TK_IDENTIFIER, "vxlatile");
        }
        const end = performance.now();
        console.log(`[${parser.name}] ${end - start} ms`);
    } catch (e) {
        console.error(`[${parser.name}] Error:`, e);
    }
}

stress_test(tokenizer_parse, 100);
stress_test(state_parse, 100);
stress_test(switch_parse, 100);

stress_test(tokenizer_parse);
stress_test(state_parse);
stress_test(switch_parse);

console.log('');
