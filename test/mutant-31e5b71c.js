'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 31e5b71c - parse state prefix', () => {
  it('should return an empty prefix when the pattern does not start with "./"', () => {
    assert.strictEqual(parse('a').prefix, '');
  });
});
