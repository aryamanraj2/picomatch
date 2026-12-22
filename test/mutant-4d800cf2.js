'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 4d800cf2', () => {
  it('should record the consumed input for a globstar between two segments', () => {
    assert.strictEqual(parse('a/**/b').consumed, 'a/**//b');
  });
});
