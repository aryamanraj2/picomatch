'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 603c30a4', () => {
  it('should match a brace range literally when it is not a valid character class', () => {
    assert.strictEqual(isMatch('ab..ac', '{ab..ac}'), true);
  });
});
