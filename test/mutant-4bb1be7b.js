'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('risky extglobs inside literal braces', () => {
  it('should not leave a stray closing paren from the rewritten extglob', () => {
    assert.strictEqual(parse('{+(a|aa)}').output, '\\{\\+\\(a\\|aa\\)\\}');
    assert(isMatch('{+(a|aa)}', '{+(a|aa)}'));
  });
});
