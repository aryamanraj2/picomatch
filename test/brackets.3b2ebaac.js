'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('brackets with literalBrackets disabled', () => {
  it('should compile brackets to only a character class', () => {
    const regex = makeRe('[abc]', { literalBrackets: false });

    assert.strictEqual(regex.source, '^(?:[abc]\\/?)$');
    assert(!regex.test('[abc]'));
  });

  it('should not add a literal alternative for classes with regex characters', () => {
    const regex = makeRe('[a-c]');

    assert(regex.test('a'));
    assert(!regex.test('[a-c]'));
  });
});
