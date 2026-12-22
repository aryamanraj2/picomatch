'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 3ecfcf8f', () => {
  it('should literalize repeated extglobs when only one branch is empty', () => {
    assert.strictEqual(makeRe('+(a|)').source, '^(?:\\+\\(a\\|\\))$');
    assert.strictEqual(makeRe('*(|a)').source, '^(?:\\*\\(\\|a\\))$');
  });
});
