'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 56da020c', () => {
  it('should trim extglob branches before checking for risky patterns', () => {
    assert.strictEqual(makeRe('+(a| )').source, '^(?:\\+\\(a\\| \\))$');
    assert(isMatch('+(a| )', '+(a| )'));
    assert(!isMatch('a', '+(a| )'));
  });
});
