import { defineBuiltin } from '../core/registry.js';
import { isNormalNumber } from './ieee.js';

function isFiniteNumber(value) {
  return typeof value === 'number' && value !== Infinity && value !== -Infinity;
}

defineBuiltin({ name: 'isfinite', arity: 0, fn: isFiniteNumber });

defineBuiltin({
  name: 'finites',
  arity: 0,
  gen: function* finites(input) {
    if (isFiniteNumber(input)) yield input;
  },
});

defineBuiltin({
  name: 'normals',
  arity: 0,
  gen: function* normals(input) {
    if (isNormalNumber(input)) yield input;
  },
});
