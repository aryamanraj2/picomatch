'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('options.maxLength', () => {
  it('should enforce maxLength on fastpath patterns', () => {
    assert.throws(() => makeRe('*.js', { maxLength: 3 }), {
      name: 'SyntaxError',
      message: 'Input length: 4, exceeds maximum allowed length: 3'
    });
  });
});
