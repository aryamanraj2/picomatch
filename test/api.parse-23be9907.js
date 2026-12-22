'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('picomatch.parse', () => {
  it('should throw a TypeError when the pattern is not a string', () => {
    assert.throws(() => parse(123), { name: 'TypeError', message: 'Expected a string' });
  });
});
