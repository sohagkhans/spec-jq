import { JqError } from '../core/errors.js';
import { defineBuiltin } from '../core/registry.js';

function remapAscii(input, from, to) {
  if (typeof input !== 'string') throw new JqError('explode input must be a string');
  let out = '';
  for (const ch of input) {
    const code = ch.codePointAt(0);
    out += code >= from && code <= from + 25 ? String.fromCodePoint(code - from + to) : ch;
  }
  return out;
}

defineBuiltin({ name: 'ascii_downcase', arity: 0, fn: (input) => remapAscii(input, 0x41, 0x61) });
defineBuiltin({ name: 'ascii_upcase', arity: 0, fn: (input) => remapAscii(input, 0x61, 0x41) });
