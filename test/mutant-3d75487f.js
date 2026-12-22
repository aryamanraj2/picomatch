'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('maxLength with fastpaths', () => {
  it('should enforce a custom maxLength on fast-path patterns', () => {
    assert.throws(() => makeRe('**/*', { maxLength: 3 }), {
      name: 'SyntaxError',
      message: 'Input length: 4, exceeds maximum allowed length: 3'
    });
  });
});
