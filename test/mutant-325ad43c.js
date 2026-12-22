'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 325ad43c', () => {
  it('should replace the whole output when the pattern is a lone globstar', () => {
    const { output } = parse('**', { windows: false });
    assert.strictEqual(output, '(?:(?:(?!(?:^|\\/)\\.)[\\s\\S])*?)');
  });
});
