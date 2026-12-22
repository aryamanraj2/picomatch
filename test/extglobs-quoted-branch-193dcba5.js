'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('repeated extglobs with a quoted branch', () => {
  it('should split branches that follow a closing double quote', () => {
    assert.strictEqual(makeRe('+("x"|a|aa)').source, '^(?:\\+\\("x"\\|a\\|aa\\))$');
    assert(!isMatch('aaa', '+("x"|a|aa)'));
  });
});
