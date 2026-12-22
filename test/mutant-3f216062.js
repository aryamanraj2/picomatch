'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('dot segments in the middle of a pattern', () => {
  it('should keep the preceding segments when "./" is not at the start', () => {
    assert.strictEqual(parse('a/./b').output, 'a\\/\\.\\/b');
    assert(isMatch('a/./b', 'a/./b'));
    assert(!isMatch('b', 'a/./b'));
  });
});
