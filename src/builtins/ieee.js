import { defineBuiltin } from '../core/registry.js';

const SMALLEST_NORMAL = 2 ** -1022;

/** True when `value` is a number of normal magnitude: finite, and at least the smallest normal double. */
export function isNormalNumber(value) {
  return Number.isFinite(value) && Math.abs(value) >= SMALLEST_NORMAL;
}

defineBuiltin({ name: 'infinite', arity: 0, fn: () => Infinity });
defineBuiltin({ name: 'nan', arity: 0, fn: () => NaN });
defineBuiltin({
  name: 'isinfinite',
  arity: 0,
  fn: (value) => value === Infinity || value === -Infinity,
});
defineBuiltin({
  name: 'isnan',
  arity: 0,
  fn: (value) => typeof value === 'number' && value !== value,
});
defineBuiltin({ name: 'isnormal', arity: 0, fn: isNormalNumber });
