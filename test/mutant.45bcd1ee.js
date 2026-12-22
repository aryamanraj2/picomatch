'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('repeated extglobs with an empty branch', () => {
  it('should literalize a repeated extglob that has an empty branch', () => {
    assert.strictEqual(makeRe('+(a|)').source, '^(?:\\+\\(a\\|\\))$');
    assert(isMatch('+(a|)', '+(a|)'));
    assert(!isMatch('a', '+(a|)'));
  });
});
