'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 10d5f1f1', () => {
  it('should close the paren of a literalized risky extglob when `strictBrackets` is true', () => {
    assert.strictEqual(
      makeRe('+(a|aa)', { strictBrackets: true }).source,
      '^(?:\\+\\(a\\|aa\\))$'
    );
  });
});
