'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('braces stack initial state', () => {
  it('should treat a closing brace with no opener as a literal', () => {
    assert.strictEqual(makeRe('a}').source, '^(?:a})$');
    assert(isMatch('a}', 'a}'));
    assert(!isMatch('a', 'a}'));
  });
});
