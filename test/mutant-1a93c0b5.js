'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('dots in an unclosed brace', () => {
  it('should keep both dots when the output is rebuilt', () => {
    assert.strictEqual(parse('{a..{b..c}').output, '(a\\..[b-c]');
  });
});
