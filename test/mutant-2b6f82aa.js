'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 2b6f82aa', () => {
  it('should not add a dot guard before a bash star when options.dot is true', () => {
    assert(isMatch('a/b', 'a/*', { bash: true, dot: true }));
    assert(isMatch('a/.b', 'a/*', { bash: true, dot: true }));
  });
});
