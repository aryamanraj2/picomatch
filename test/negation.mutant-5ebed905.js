'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('negation patterns - "!!" followed by a "(?" group', () => {
  it('should cancel both leading "!" before a non-capturing group', () => {
    assert(isMatch('a', '!!(?:a)'));
    assert(!isMatch('b', '!!(?:a)'));
  });
});
