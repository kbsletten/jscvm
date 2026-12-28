import { TK_NONE, TK_INTEGER, TK_INTEGER_EXTENDED, TK_FLOATING_POINT, next } from '../dist/index.js';

const INTEGER_CONSTANT = /^((?:0[xX][0-9a-fA-F]+)|(?:0[0-7]*)|(?:[1-9][0-9]*))(?:[uU][lL]?|[lL][uU]?)?$/;
const FLOATING_CONSTANT = /^((?:(?:[0-9]+\.[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?|[0-9]+[eE][+-]?[0-9]+))[fFlL]?$/;

function number_parse(source) {
    source = source.replace(/(\\|\?\?\/)(\r\n?|\n)/g, '');

    const integer = source.match(INTEGER_CONSTANT);
    if (integer) {
        let literal = integer[1];
        if (/^0[0-7]+$/.test(literal)) {
            literal = `0o${literal.slice(1)}`;
        }
        const number = Number(literal);
        if (Number.isSafeInteger(number)) {
            return { type: TK_INTEGER, value: number };
        }
        return { type: TK_INTEGER_EXTENDED, value: BigInt(literal) };
    }

    const floating = source.match(FLOATING_CONSTANT);
    if (floating) {
        return { type: TK_FLOATING_POINT, value: Number(floating[1]) };
    }

    return { type: TK_NONE, value: null };
}

function tokenizer_parse(source) {
    return next(source, 0);
}

function state_parse(source) {
    const ST_INITIAL = 0;
    const ST_LEADING_ZERO = 1;
    const ST_OCTAL = 2;
    const ST_OCTAL_DECIMAL_TAIL = 3;
    const ST_DECIMAL = 4;
    const ST_HEXADECIMAL = 5;
    const ST_LEADING_PERIOD = 6;
    const ST_FRACTION = 7;
    const ST_EXPONENT = 8;
    const ST_INTEGER_SUFFIX = 9;
    const ST_FLOAT_SUFFIX = 10;
    const ST_INVALID = 11;

    let state = ST_INITIAL;
    let i = 0;
    let radix = 10;
    let value = 0;
    let digits = null;
    let slice_start = 0;
    let digits_end = source.length;
    let digit_count = 0;
    let exponent_digits = 0;
    let suffix_count = 0;

    while (true) {
        switch (state) {
        case ST_INITIAL: {
            const c = source.charCodeAt(i);
            if (c === 0x2E /* . */) {
                i++;
                state = ST_LEADING_PERIOD;
            } else if (c === 0x30 /* 0 */) {
                i++;
                radix = 8;
                state = ST_LEADING_ZERO;
            } else if (c >= 0x31 /* 1 */ && c <= 0x39 /* 9 */) {
                value = c - 0x30;
                i++;
                state = ST_DECIMAL;
            } else {
                return { type: TK_NONE, value: null };
            }
            break;
        }

        case ST_LEADING_ZERO:
            state = ST_OCTAL;
            break;

        case ST_OCTAL: {
            let c = source.charCodeAt(i);
            if (c === 0x58 /* X */ || c === 0x78 /* x */) {
                i++;
                radix = 16;
                value = i === 2 ? 0 : -1;
                state = ST_HEXADECIMAL;
                break;
            }

            while (c >= 0x30 && c <= 0x37) {
                if (value !== -1) {
                    const digit = c - 0x30;
                    value = value <= 0x0FFFFFFF
                        ? value * 8 + digit
                        : -1;
                }
                i++;
                c = source.charCodeAt(i);
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    let newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    let newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                value = -1;
                break;
            }

            if (c === 0x38 || c === 0x39) {
                state = ST_OCTAL_DECIMAL_TAIL;
            } else if (c === 0x2E /* . */) {
                i++;
                state = ST_FRACTION;
            } else if (c === 0x45 /* E */ || c === 0x65 /* e */) {
                i++;
                state = ST_EXPONENT;
            } else if ((c >= 0x41 && c <= 0x5A)
                || (c >= 0x61 && c <= 0x7A)
                || c >= 0x30 && c <= 0x39
                || c === 0x5F) {
                if (c !== 0x55 && c !== 0x75 && c !== 0x4C && c !== 0x6C) {
                    state = ST_INVALID;
                    break;
                }
                digits_end = i;
                state = ST_INTEGER_SUFFIX;
            } else {
                digits_end = i;
                state = ST_INTEGER_SUFFIX;
            }
            break;
        }

        case ST_OCTAL_DECIMAL_TAIL: {
            let c = source.charCodeAt(i);
            while (c >= 0x30 && c <= 0x39) {
                i++;
                c = source.charCodeAt(i);
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                break;
            }

            if (c === 0x2E /* . */) {
                i++;
                state = ST_FRACTION;
            } else if (c === 0x45 /* E */ || c === 0x65 /* e */) {
                i++;
                state = ST_EXPONENT;
            } else {
                state = ST_INVALID;
            }
            break;
        }

        case ST_DECIMAL: {
            let c = source.charCodeAt(i);
            while (c >= 0x30 && c <= 0x39) {
                if (value !== -1) {
                    const digit = c - 0x30;
                    value = value < 214748364
                        || value === 214748364 && digit <= 7
                        ? value * 10 + digit
                        : -1;
                }
                i++;
                c = source.charCodeAt(i);
            }

            if (c === 0x2E /* . */) {
                i++;
                state = ST_FRACTION;
                break;
            }
            if (c === 0x45 /* E */ || c === 0x65 /* e */) {
                i++;
                state = ST_EXPONENT;
                break;
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                value = -1;
                break;
            }

            if ((c >= 0x41 && c <= 0x5A)
                || (c >= 0x61 && c <= 0x7A)
                || c >= 0x30 && c <= 0x39
                || c === 0x5F) {
                if (c !== 0x55 && c !== 0x75 && c !== 0x4C && c !== 0x6C) {
                    state = ST_INVALID;
                    break;
                }
            }
            digits_end = i;
            state = ST_INTEGER_SUFFIX;
            break;
        }

        case ST_HEXADECIMAL: {
            let c = source.charCodeAt(i);
            while ((c >= 0x30 && c <= 0x39)
                || (c >= 0x41 && c <= 0x46)
                || (c >= 0x61 && c <= 0x66)) {
                digit_count++;
                if (value !== -1) {
                    const digit = c <= 0x39 ? c - 0x30 : (c & 31) + 9;
                    value = value <= 0x07FFFFFF
                        ? value * 16 + digit
                        : -1;
                }
                i++;
                c = source.charCodeAt(i);
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                value = -1;
                break;
            }

            if (digit_count === 0) {
                state = ST_INVALID;
            } else if (c === 0x2E /* . */
                || ((c >= 0x41 && c <= 0x5A)
                    || (c >= 0x61 && c <= 0x7A)
                    || c >= 0x30 && c <= 0x39
                    || c === 0x5F)
                    && c !== 0x55 && c !== 0x75
                    && c !== 0x4C && c !== 0x6C) {
                state = ST_INVALID;
            } else {
                digits_end = i;
                state = ST_INTEGER_SUFFIX;
            }
            break;
        }

        case ST_LEADING_PERIOD: {
            let c = source.charCodeAt(i);
            if (c >= 0x30 && c <= 0x39) {
                state = ST_FRACTION;
                break;
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                break;
            }
            return { type: TK_NONE, value: null };
        }

        case ST_FRACTION: {
            let c = source.charCodeAt(i);
            while (c >= 0x30 && c <= 0x39) {
                i++;
                c = source.charCodeAt(i);
            }

            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                break;
            }

            if (c === 0x45 /* E */ || c === 0x65 /* e */) {
                i++;
                state = ST_EXPONENT;
            } else {
                digits_end = i;
                state = ST_FLOAT_SUFFIX;
            }
            break;
        }

        case ST_EXPONENT: {
            let c = source.charCodeAt(i);
            let splice_end = i;
            let splice_c = c;
            while (true) {
                if (splice_c === 0x5C /* \ */) {
                    const newline = source.charCodeAt(splice_end + 1);
                    if (newline === 0x0A) {
                        splice_end += 2;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                    } else {
                        break;
                    }
                } else if (splice_c === 0x3F /* ? */
                    && source.charCodeAt(splice_end + 1) === 0x3F
                    && source.charCodeAt(splice_end + 2) === 0x2F) {
                    const newline = source.charCodeAt(splice_end + 3);
                    if (newline === 0x0A) {
                        splice_end += 4;
                    } else if (newline === 0x0D) {
                        splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
                splice_c = source.charCodeAt(splice_end);
            }
            if (splice_end !== i) {
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                c = source.charCodeAt(i);
            }

            if (c === 0x2B /* + */ || c === 0x2D /* - */) {
                i++;
                c = source.charCodeAt(i);
                splice_end = i;
                splice_c = c;
                while (true) {
                    if (splice_c === 0x5C /* \ */) {
                        const newline = source.charCodeAt(splice_end + 1);
                        if (newline === 0x0A) {
                            splice_end += 2;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                        } else {
                            break;
                        }
                    } else if (splice_c === 0x3F /* ? */
                        && source.charCodeAt(splice_end + 1) === 0x3F
                        && source.charCodeAt(splice_end + 2) === 0x2F) {
                        const newline = source.charCodeAt(splice_end + 3);
                        if (newline === 0x0A) {
                            splice_end += 4;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                    splice_c = source.charCodeAt(splice_end);
                }
                if (splice_end !== i) {
                    digits = (digits ?? "") + source.slice(slice_start, i);
                    slice_start = i = splice_end;
                    c = source.charCodeAt(i);
                }
            }

            while (true) {
                while (c >= 0x30 && c <= 0x39) {
                    exponent_digits++;
                    i++;
                    c = source.charCodeAt(i);
                }

                splice_end = i;
                splice_c = c;
                while (true) {
                    if (splice_c === 0x5C /* \ */) {
                        const newline = source.charCodeAt(splice_end + 1);
                        if (newline === 0x0A) {
                            splice_end += 2;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                        } else {
                            break;
                        }
                    } else if (splice_c === 0x3F /* ? */
                        && source.charCodeAt(splice_end + 1) === 0x3F
                        && source.charCodeAt(splice_end + 2) === 0x2F) {
                        const newline = source.charCodeAt(splice_end + 3);
                        if (newline === 0x0A) {
                            splice_end += 4;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                    splice_c = source.charCodeAt(splice_end);
                }
                if (splice_end === i) {
                    break;
                }
                digits = (digits ?? "") + source.slice(slice_start, i);
                slice_start = i = splice_end;
                c = source.charCodeAt(i);
            }

            if (exponent_digits === 0) {
                state = ST_INVALID;
            } else {
                digits_end = i;
                state = ST_FLOAT_SUFFIX;
            }
            break;
        }

        case ST_INTEGER_SUFFIX: {
            let c = source.charCodeAt(i);
            while (true) {
                if (c === 0x55 || c === 0x75) {
                    suffix_count++;
                    i++;
                    c = source.charCodeAt(i);
                    while (true) {
                        if (c === 0x4C || c === 0x6C) {
                            suffix_count++;
                            i++;
                            c = source.charCodeAt(i);
                            break;
                        }
                        let splice_end = i;
                        let splice_c = c;
                        while (true) {
                            if (splice_c === 0x5C /* \ */) {
                                const newline = source.charCodeAt(splice_end + 1);
                                if (newline === 0x0A) {
                                    splice_end += 2;
                                } else if (newline === 0x0D) {
                                    splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                                } else {
                                    break;
                                }
                            } else if (splice_c === 0x3F /* ? */
                                && source.charCodeAt(splice_end + 1) === 0x3F
                                && source.charCodeAt(splice_end + 2) === 0x2F) {
                                const newline = source.charCodeAt(splice_end + 3);
                                if (newline === 0x0A) {
                                    splice_end += 4;
                                } else if (newline === 0x0D) {
                                    splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                                } else {
                                    break;
                                }
                            } else {
                                break;
                            }
                            splice_c = source.charCodeAt(splice_end);
                        }
                        if (splice_end === i) {
                            break;
                        }
                        i = splice_end;
                        c = source.charCodeAt(i);
                    }
                } else if (c === 0x4C || c === 0x6C) {
                    suffix_count++;
                    i++;
                    c = source.charCodeAt(i);
                    while (true) {
                        if (c === 0x55 || c === 0x75) {
                            suffix_count++;
                            i++;
                            c = source.charCodeAt(i);
                            break;
                        }
                        let splice_end = i;
                        let splice_c = c;
                        while (true) {
                            if (splice_c === 0x5C /* \ */) {
                                const newline = source.charCodeAt(splice_end + 1);
                                if (newline === 0x0A) {
                                    splice_end += 2;
                                } else if (newline === 0x0D) {
                                    splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                                } else {
                                    break;
                                }
                            } else if (splice_c === 0x3F /* ? */
                                && source.charCodeAt(splice_end + 1) === 0x3F
                                && source.charCodeAt(splice_end + 2) === 0x2F) {
                                const newline = source.charCodeAt(splice_end + 3);
                                if (newline === 0x0A) {
                                    splice_end += 4;
                                } else if (newline === 0x0D) {
                                    splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                                } else {
                                    break;
                                }
                            } else {
                                break;
                            }
                            splice_c = source.charCodeAt(splice_end);
                        }
                        if (splice_end === i) {
                            break;
                        }
                        i = splice_end;
                        c = source.charCodeAt(i);
                    }
                } else {
                    let splice_end = i;
                    let splice_c = c;
                    while (true) {
                        if (splice_c === 0x5C /* \ */) {
                            const newline = source.charCodeAt(splice_end + 1);
                            if (newline === 0x0A) {
                                splice_end += 2;
                            } else if (newline === 0x0D) {
                                splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                            } else {
                                break;
                            }
                        } else if (splice_c === 0x3F /* ? */
                            && source.charCodeAt(splice_end + 1) === 0x3F
                            && source.charCodeAt(splice_end + 2) === 0x2F) {
                            const newline = source.charCodeAt(splice_end + 3);
                            if (newline === 0x0A) {
                                splice_end += 4;
                            } else if (newline === 0x0D) {
                                splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                            } else {
                                break;
                            }
                        } else {
                            break;
                        }
                        splice_c = source.charCodeAt(splice_end);
                    }
                    if (splice_end === i) {
                        break;
                    }
                    i = splice_end;
                    c = source.charCodeAt(i);
                    continue;
                }
                break;
            }

            if (suffix_count > 2
                || c === 0x2E /* . */
                || (c >= 0x41 && c <= 0x5A)
                || (c >= 0x61 && c <= 0x7A)
                || (c >= 0x30 && c <= 0x39)
                || c === 0x5F) {
                state = ST_INVALID;
                break;
            }
            if (value !== -1) {
                return { type: TK_INTEGER, value };
            }

            let number = digits === null
                ? source.slice(slice_start, digits_end)
                : digits + source.slice(slice_start, digits_end);
            if (radix === 8 && number.length > 1) {
                number = `0o${number.slice(1)}`;
            }
            const parsed = Number(number);
            return parsed > Number.MAX_SAFE_INTEGER
                ? { type: TK_INTEGER_EXTENDED, value: BigInt(number) }
                : { type: TK_INTEGER, value: parsed };
        }

        case ST_FLOAT_SUFFIX: {
            let c = source.charCodeAt(i);
            if (c === 0x46 || c === 0x66 || c === 0x4C || c === 0x6C) {
                i++;
                c = source.charCodeAt(i);
                let splice_end = i;
                let splice_c = c;
                while (true) {
                    if (splice_c === 0x5C /* \ */) {
                        const newline = source.charCodeAt(splice_end + 1);
                        if (newline === 0x0A) {
                            splice_end += 2;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                        } else {
                            break;
                        }
                    } else if (splice_c === 0x3F /* ? */
                        && source.charCodeAt(splice_end + 1) === 0x3F
                        && source.charCodeAt(splice_end + 2) === 0x2F) {
                        const newline = source.charCodeAt(splice_end + 3);
                        if (newline === 0x0A) {
                            splice_end += 4;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                    splice_c = source.charCodeAt(splice_end);
                }
                if (splice_end !== i) {
                    i = splice_end;
                    c = source.charCodeAt(i);
                }
            }

            if (c === 0x46 || c === 0x66 || c === 0x4C || c === 0x6C
                || c === 0x2E /* . */
                || (c >= 0x41 && c <= 0x5A)
                || (c >= 0x61 && c <= 0x7A)
                || (c >= 0x30 && c <= 0x39)
                || c === 0x5F) {
                state = ST_INVALID;
                break;
            }
            const number = digits === null
                ? source.slice(slice_start, digits_end)
                : digits + source.slice(slice_start, digits_end);
            return { type: TK_FLOATING_POINT, value: Number(number) };
        }

        case ST_INVALID: {
            let previous_was_exponent = false;
            while (true) {
                let c = source.charCodeAt(i);
                let splice_end = i;
                let splice_c = c;
                while (true) {
                    if (splice_c === 0x5C /* \ */) {
                        const newline = source.charCodeAt(splice_end + 1);
                        if (newline === 0x0A) {
                            splice_end += 2;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 2) === 0x0A ? 3 : 2;
                        } else {
                            break;
                        }
                    } else if (splice_c === 0x3F /* ? */
                        && source.charCodeAt(splice_end + 1) === 0x3F
                        && source.charCodeAt(splice_end + 2) === 0x2F) {
                        const newline = source.charCodeAt(splice_end + 3);
                        if (newline === 0x0A) {
                            splice_end += 4;
                        } else if (newline === 0x0D) {
                            splice_end += source.charCodeAt(splice_end + 4) === 0x0A ? 5 : 4;
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                    splice_c = source.charCodeAt(splice_end);
                }
                if (splice_end !== i) {
                    i = splice_end;
                    continue;
                }
                if ((c >= 0x41 && c <= 0x5A)
                    || (c >= 0x61 && c <= 0x7A)
                    || (c >= 0x30 && c <= 0x39)
                    || c === 0x5F
                    || c === 0x2E) {
                    previous_was_exponent = c === 0x45 || c === 0x65;
                    i++;
                    continue;
                }
                if (previous_was_exponent && (c === 0x2B || c === 0x2D)) {
                    previous_was_exponent = false;
                    i++;
                    continue;
                }
                return { type: TK_NONE, value: null };
            }
        }
        }
    }
}

function switch_parse(source) {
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

    let i = 0;
    let state = ST_INITIAL;
    let radix = 10;
    let value = 0;
    let number_end = source.length;
    let digits = null;
    let slice_start = 0;

    while (i < source.length) {
        const c = source.charCodeAt(i);
        switch (c) {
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
            {
                const digit = c - 0x30;
                switch (state) {
                case ST_INITIAL:
                    if (digit === 0) {
                        radix = 8;
                        state = ST_LEADING_ZERO;
                    } else {
                        state = ST_DECIMAL;
                        value = digit;
                    }
                    break;
                case ST_LEADING_ZERO:
                case ST_OCTAL:
                    if (digit < 8) {
                        state = ST_OCTAL;
                        if (value !== -1) {
                            value = value <= 0x0FFFFFFF
                                ? value * 8 + digit
                                : -1;
                        }
                    } else {
                        state = ST_NON_OCTAL_DECIMAL;
                        radix = 10;
                        value = -1;
                    }
                    break;
                case ST_DECIMAL:
                    if (value !== -1) {
                        value = value < 214748364 || value === 214748364 && digit <= 7
                            ? value * 10 + digit
                            : -1;
                    }
                    break;
                case ST_NON_OCTAL_DECIMAL:
                    break;
                case ST_HEX_PREFIX:
                case ST_HEX:
                    state = ST_HEX;
                    if (value !== -1) {
                        value = value <= 0x07FFFFFF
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
                    return { type: TK_NONE, value: null };
                }
                i++;
            }
            break;

        case 0x41 /* A */:
        case 0x42 /* B */:
        case 0x43 /* C */:
        case 0x44 /* D */:
        case 0x61 /* a */:
        case 0x62 /* b */:
        case 0x63 /* c */:
        case 0x64 /* d */:
            if (state !== ST_HEX_PREFIX && state !== ST_HEX) {
                return { type: TK_NONE, value: null };
            }
            state = ST_HEX;
            if (value !== -1) {
                value = value <= 0x07FFFFFF
                    ? value * 16 + (c & 31) + 9
                    : -1;
            }
            i++;
            break;

        case 0x45 /* E */:
        case 0x65 /* e */:
            if (state === ST_HEX_PREFIX || state === ST_HEX) {
                state = ST_HEX;
                if (value !== -1) {
                    value = value <= 0x07FFFFFF
                        ? value * 16 + 14
                        : -1;
                }
            } else if (state === ST_LEADING_ZERO || state === ST_OCTAL
                || state === ST_DECIMAL || state === ST_NON_OCTAL_DECIMAL
                || state === ST_FRACTION) {
                state = ST_EXPONENT_SIGN;
            } else {
                return { type: TK_NONE, value: null };
            }
            i++;
            break;

        case 0x58 /* X */:
        case 0x78 /* x */:
            if (state === ST_LEADING_ZERO) {
                state = ST_HEX_PREFIX;
                radix = 16;
                i++;
                break;
            }
            return { type: TK_NONE, value: null };

        case 0x46 /* F */:
        case 0x66 /* f */:
            if (state === ST_HEX_PREFIX || state === ST_HEX) {
                state = ST_HEX;
                if (value !== -1) {
                    value = value <= 0x07FFFFFF
                        ? value * 16 + 15
                        : -1;
                }
                i++;
            } else if (state === ST_FRACTION || state === ST_EXPONENT) {
                number_end = i++;
                state = ST_FLOAT_SUFFIX;
            } else {
                return { type: TK_NONE, value: null };
            }
            break;

        case 0x2E /* . */:
            switch (state) {
            case ST_INITIAL:
                state = ST_LEADING_PERIOD;
                break;
            case ST_LEADING_ZERO:
            case ST_OCTAL:
            case ST_DECIMAL:
            case ST_NON_OCTAL_DECIMAL:
                state = ST_FRACTION;
                break;
            default:
                return { type: TK_NONE, value: null };
            }
            i++;
            break;

        case 0x2B /* + */:
        case 0x2D /* - */:
            if (state !== ST_EXPONENT_SIGN) {
                return { type: TK_NONE, value: null };
            }
            state = ST_EXPONENT_REQUIRED;
            i++;
            break;

        case 0x55 /* U */:
        case 0x75 /* u */:
            switch (state) {
            case ST_LEADING_ZERO:
            case ST_OCTAL:
            case ST_DECIMAL:
            case ST_HEX:
                number_end = i++;
                state = ST_INTEGER_UNSIGNED;
                break;
            case ST_INTEGER_LONG:
                state = ST_INTEGER_SUFFIX;
                i++;
                break;
            default:
                return { type: TK_NONE, value: null };
            }
            break;

        case 0x4C /* L */:
        case 0x6C /* l */:
            switch (state) {
            case ST_LEADING_ZERO:
            case ST_OCTAL:
            case ST_DECIMAL:
            case ST_HEX:
                number_end = i++;
                state = ST_INTEGER_LONG;
                break;
            case ST_INTEGER_UNSIGNED:
                state = ST_INTEGER_SUFFIX;
                i++;
                break;
            case ST_FRACTION:
            case ST_EXPONENT:
                number_end = i++;
                state = ST_FLOAT_SUFFIX;
                break;
            default:
                return { type: TK_NONE, value: null };
            }
            break;

        case 0x5C /* \ */:
            {
                let splice_end = i + 1;
                const newline = source.charCodeAt(splice_end);
                if (newline === 0x0A) {
                    splice_end++;
                } else if (newline === 0x0D) {
                    splice_end += source.charCodeAt(splice_end + 1) === 0x0A ? 2 : 1;
                } else {
                    return { type: TK_NONE, value: null };
                }
                if (state < ST_INTEGER_UNSIGNED) {
                    digits = (digits ?? "") + source.slice(slice_start, i);
                    slice_start = splice_end;
                }
                i = splice_end;
            }
            break;

        case 0x3F /* ? */:
            if (source.charCodeAt(i + 1) !== 0x3F || source.charCodeAt(i + 2) !== 0x2F) {
                return { type: TK_NONE, value: null };
            }
            {
                let splice_end = i + 3;
                const newline = source.charCodeAt(splice_end);
                if (newline === 0x0A) {
                    splice_end++;
                } else if (newline === 0x0D) {
                    splice_end += source.charCodeAt(splice_end + 1) === 0x0A ? 2 : 1;
                } else {
                    return { type: TK_NONE, value: null };
                }
                if (state < ST_INTEGER_UNSIGNED) {
                    digits = (digits ?? "") + source.slice(slice_start, i);
                    slice_start = splice_end;
                }
                i = splice_end;
            }
            break;

        default:
            return { type: TK_NONE, value: null };
        }
    }

    let number;
    switch (state) {
    case ST_LEADING_ZERO:
    case ST_OCTAL:
    case ST_DECIMAL:
    case ST_HEX:
    case ST_INTEGER_UNSIGNED:
    case ST_INTEGER_LONG:
    case ST_INTEGER_SUFFIX:
        if (value !== -1 && digits === null) {
            return { type: TK_INTEGER, value };
        }
        number = digits === null
            ? (number_end === source.length ? source : source.slice(0, number_end))
            : digits + source.slice(slice_start, number_end);
        if (radix === 8 && number.length > 1) {
            number = `0o${number.slice(1)}`;
        }
        value = Number(number);
        return value > Number.MAX_SAFE_INTEGER
            ? { type: TK_INTEGER_EXTENDED, value: BigInt(number) }
            : { type: TK_INTEGER, value };

    case ST_FRACTION:
    case ST_EXPONENT:
    case ST_FLOAT_SUFFIX:
        number = digits === null
            ? (number_end === source.length ? source : source.slice(0, number_end))
            : digits + source.slice(slice_start, number_end);
        return { type: TK_FLOATING_POINT, value: Number(number) };

    default:
        return { type: TK_NONE, value: null };
    }
}

function test_parse(source, parser, type, value) {
    const result = parser(source);
    if (result.type !== type || result.value !== value) {
        throw new Error(`Test failed for source: ${JSON.stringify(source)}; expected type: ${type}, value: ${value}; got type: ${result.type}, value: ${result.value}`);
    }
}

function stress_test(parser, iterations = 100_000) {
    try {
        const start = performance.now();
        for (let i = 0; i < iterations; i++) {
            test_parse("0", parser, TK_INTEGER, 0);
            test_parse("42u", parser, TK_INTEGER, 42);
            test_parse("2147483647L", parser, TK_INTEGER, 2147483647);
            test_parse("4294967295UL", parser, TK_INTEGER, 4294967295);
            test_parse("9007199254740991lu", parser, TK_INTEGER, 9007199254740991);

            test_parse("00", parser, TK_INTEGER, 0);
            test_parse("0777U", parser, TK_INTEGER, 511);
            test_parse("0377777777777777777L", parser, TK_INTEGER, 9007199254740991);
            test_parse("0400000000000000000uL", parser, TK_INTEGER_EXTENDED, 9007199254740992n);

            test_parse("0x0", parser, TK_INTEGER, 0);
            test_parse("0XABCDEFu", parser, TK_INTEGER, 11259375);
            test_parse("0x1fffffffffffffLU", parser, TK_INTEGER, 9007199254740991);
            test_parse("0X20000000000001l", parser, TK_INTEGER_EXTENDED, 9007199254740993n);

            test_parse("9007199254740992", parser, TK_INTEGER_EXTENDED, 9007199254740992n);
            test_parse("18446744073709551615LU", parser, TK_INTEGER_EXTENDED, 18446744073709551615n);
            test_parse("100000000000000000000000000000000000000", parser, TK_INTEGER_EXTENDED, 100000000000000000000000000000000000000n);

            test_parse("0.0", parser, TK_FLOATING_POINT, 0);
            test_parse("1.", parser, TK_FLOATING_POINT, 1);
            test_parse(".123F", parser, TK_FLOATING_POINT, 0.123);
            test_parse("12.345L", parser, TK_FLOATING_POINT, 12.345);
            test_parse("6.02e23", parser, TK_FLOATING_POINT, 6.02e23);
            test_parse("1.2E-3f", parser, TK_FLOATING_POINT, 1.2e-3);
            test_parse("9007199254740993.0", parser, TK_FLOATING_POINT, 9007199254740992);
            test_parse("1e+9999", parser, TK_FLOATING_POINT, Infinity);
            test_parse("1E-9999", parser, TK_FLOATING_POINT, 0);

            test_parse("1\\\n0", parser, TK_INTEGER, 10);
            test_parse("0\\\r\n777", parser, TK_INTEGER, 511);
            test_parse("0xA??/\r\nBCU", parser, TK_INTEGER, 2748);
            test_parse("1??/\n.2??/\nE??/\n+??/\n3??/\nF", parser, TK_FLOATING_POINT, 1200);
        }
        const end = performance.now();
        console.log(`[${parser.name}] ${end - start} ms`);
    } catch (e) {
        console.error(`[${parser.name}] Error:`, e);
    }
}

stress_test(number_parse, 100);
stress_test(tokenizer_parse, 100);
stress_test(state_parse, 100);
stress_test(switch_parse, 100);


stress_test(number_parse);
stress_test(tokenizer_parse);
stress_test(state_parse);
stress_test(switch_parse);

console.log('');
