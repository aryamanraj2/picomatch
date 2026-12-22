'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.parse', () => {
  it('should merge a literal "@" into the surrounding text token', () => {
    const { tokens } = picomatch.parse('a@b');
    const actual = tokens.map(({ type, value }) => ({ type, value }));

    assert.deepStrictEqual(actual, [
      { type: 'bos', value: '' },
      { type: 'text', value: 'a@b' }
    ]);
  });
});
