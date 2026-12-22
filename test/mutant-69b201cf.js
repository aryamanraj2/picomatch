'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch parsed state input', () => {
  it('should create a matcher from a state object returned by picomatch.parse', () => {
    const isMatch = picomatch(picomatch.parse('*.js'));

    assert.strictEqual(isMatch('a.js'), true);
    assert.strictEqual(isMatch('a.md'), false);
  });
});
