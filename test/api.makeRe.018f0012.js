'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('picomatch.makeRe() input validation', () => {
  it('should throw a descriptive error when input is not a non-empty string', () => {
    const expected = { name: 'TypeError', message: 'Expected a non-empty string' };

    assert.throws(() => makeRe(''), expected);
    assert.throws(() => makeRe(null), expected);
  });
});
