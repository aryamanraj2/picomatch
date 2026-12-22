'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('dots inside parens inside braces', () => {
  it('should not match dot segments with a star after a dot', () => {
    assert(!isMatch('.', '{a,(.*)}'));
    assert(!isMatch('..', '{a,(.*)}'));
    assert(isMatch('.x', '{a,(.*)}'));
  });
});
