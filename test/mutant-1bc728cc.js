'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('repeated extglobs with an escaped pipe', () => {
  it('should not split branches on an escaped pipe', () => {
    assert.strictEqual(makeRe('+(\\||b)').source, '^(?:(?=.)(?:\\||b)+)$');
    assert(isMatch('|b|', '+(\\||b)'));
  });
});
