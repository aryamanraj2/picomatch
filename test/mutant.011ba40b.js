'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 011ba40b', () => {
  it('should split extglob branches after an unbalanced paren following a bracket', () => {
    assert.strictEqual(
      makeRe('+([])]|a|aa)').source,
      '^(?:\\+\\(\\[\\]\\)\\]\\|a\\|aa\\))$'
    );
  });
});
