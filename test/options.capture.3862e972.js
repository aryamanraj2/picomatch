'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.capture', () => {
  it('should return captured groups when the input is identical to the pattern', () => {
    const isMatch = picomatch('a/*', { capture: true });
    const result = isMatch('a/*', true);

    assert.strictEqual(result.isMatch, true);
    assert(Array.isArray(result.match));
    assert.deepStrictEqual(result.match.slice(), ['a/*', '*']);
  });
});
