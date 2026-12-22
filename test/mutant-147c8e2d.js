'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 147c8e2d', () => {
  it('should not treat a pipe nested in parens as a top-level extglob branch', () => {
    assert(isMatch('xy', '+(@(x|*|y))'));
    assert.strictEqual(
      makeRe('+(@(x|*|y))').source,
      '^(?:(?=.)(?:(x|[^/]*?|y))+)$'
    );
  });
});
