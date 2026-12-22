'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 3c2d4ac0', () => {
  it('should literalize repeated extglobs with an empty branch', () => {
    assert.strictEqual(makeRe('+(a|)').source, '^(?:\\+\\(a\\|\\))$');
    assert.strictEqual(makeRe('*(|a)').source, '^(?:\\*\\(\\|a\\))$');
  });
});
