'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('picomatch.parse', () => {
  it('should reset the consumed string on a "./" following a negation', () => {
    assert.strictEqual(parse('!./a').consumed, 'a');
  });
});
