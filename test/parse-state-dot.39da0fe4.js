'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('parse state', () => {
  it('should expose the dot option on the parsed state', () => {
    assert.strictEqual(parse('*', { dot: true }).dot, true);
    assert.strictEqual(parse('*').dot, false);
  });
});
