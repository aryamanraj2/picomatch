'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('mutant 0fa65a47', () => {
  it('should not duplicate the text preceding a literal brace', () => {
    assert.strictEqual(parse('a{b}').output, 'a\\{b\\}');
    assert(isMatch('x.a{b}', '*.a{b}'));
  });
});
