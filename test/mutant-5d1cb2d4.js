'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('options.capture with fastpaths', () => {
  it('should capture the star when options.capture is true', () => {
    const match = makeRe('*.js', { capture: true }).exec('foo.js');
    assert.deepStrictEqual(Array.from(match), ['foo.js', 'foo']);
  });
});
