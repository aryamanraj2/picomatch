'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('unmatched closing brace', () => {
  it('should keep an unmatched closing brace as a literal', () => {
    assert.strictEqual(parse('a}').output, 'a}');
    assert(isMatch('a}', '*}'));
    assert(!isMatch('a', '*}'));
  });
});
