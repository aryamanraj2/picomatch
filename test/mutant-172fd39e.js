'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 172fd39e', () => {
  it('should keep both stars in the value of a leading globstar token', () => {
    const token = parse('**/a').tokens[1];

    assert.strictEqual(token.type, 'globstar');
    assert.strictEqual(token.value, '**');
  });
});
