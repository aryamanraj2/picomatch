'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 28c36d01', () => {
  it('should collapse runs of more than three backslashes', () => {
    assert.strictEqual(parse('a\\\\\\\\b').output, 'a\\\\b');
    assert.strictEqual(parse('a\\\\\\\\\\b').output, 'a\\b');
  });
});
