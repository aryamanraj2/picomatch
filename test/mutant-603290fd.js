'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 603290fd', () => {
  it('should split alternatives after an unmatched closing paren in a repeated extglob', () => {
    assert.strictEqual(
      makeRe('+([])]|a|aa)').source,
      '^(?:\\+\\(\\[\\]\\)\\]\\|a\\|aa\\))$'
    );
  });
});
