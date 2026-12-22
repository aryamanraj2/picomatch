'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('state.dot (mutant 20e703f2)', () => {
  it('should set state.dot only when the dot option is true', () => {
    assert.strictEqual(parse('*').dot, false);
    assert.strictEqual(parse('*', { dot: false }).dot, false);
    assert.strictEqual(parse('*', { dot: true }).dot, true);
  });
});
