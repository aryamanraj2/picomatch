'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 15d230d1', () => {
  it('should treat "@" as a literal when followed by a "(?" group', () => {
    assert.strictEqual(makeRe('@(?:a)').source, '^(?:@(?:a))$');
    assert(isMatch('@a', '@(?:a)'));
    assert(!isMatch('a', '@(?:a)'));
  });
});
