'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 350ba8e5', () => {
  it('should treat a repeated extglob with an empty first branch as literal', () => {
    assert.strictEqual(makeRe('+(|a)').source, '^(?:\\+\\(\\|a\\))$');
    assert(isMatch('+(|a)', '+(|a)'));
    assert(!isMatch('a', '+(|a)'));
  });
});
