'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('parse globstar at beginning of string', () => {
  it('should replace the whole output with a globstar for a bare "**"', () => {
    const { output } = parse('**', { fastpaths: false });
    assert.strictEqual(output, '(?:(?:(?!(?:^|\\/)\\.)[\\s\\S])*?)');
  });
});
