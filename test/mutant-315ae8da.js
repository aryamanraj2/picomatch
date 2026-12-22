'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 315ae8da', () => {
  it('should keep both stars in the value of a leading globstar token', () => {
    const token = parse('**').tokens[1];

    assert.strictEqual(token.type, 'globstar');
    assert.strictEqual(token.value, '**');
  });
});
