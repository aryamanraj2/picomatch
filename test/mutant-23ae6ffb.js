'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('risky repeated extglobs', () => {
  it('should treat the closing token as a paren for a following question mark', () => {
    assert.strictEqual(makeRe('+(a|aa)?').source, '^(?:\\+\\(a\\|aa\\)?)$');
  });
});
