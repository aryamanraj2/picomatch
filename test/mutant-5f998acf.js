'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 5f998acf', () => {
  it('should set state.globstar for a trailing globstar after a path segment', () => {
    assert.strictEqual(parse('a/**').globstar, true);
  });
});
