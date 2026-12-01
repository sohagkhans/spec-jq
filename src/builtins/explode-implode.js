import { dumpTrunc } from '../core/dump.js';
import { JqError } from '../core/errors.js';
import { defineBuiltin } from '../core/registry.js';
import { typeOf } from '../core/value.js';

function explodeString(input) {
  if (typeof input !== 'string') throw new JqError('explode input must be a string');
  const points = [];
  for (const ch of input) points.push(ch.codePointAt(0));
  return points;
}

function checkedCodepoint(value) {
  if (typeof value !== 'number') {
    throw new JqError(
      `${typeOf(value)} (${dumpTrunc(value)}) can't be imploded, unicode codepoint needs to be numeric`,
    );
  }
  const code = Math.trunc(value);
  const invalid = code < 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff);
  return invalid ? 0xfffd : code;
}

function implodeArray(input) {
  if (!Array.isArray(input)) throw new JqError('implode input must be an array');
  return input.map((value) => String.fromCodePoint(checkedCodepoint(value))).join('');
}

defineBuiltin({ name: 'explode', arity: 0, fn: explodeString });
defineBuiltin({ name: 'implode', arity: 0, fn: implodeArray });
