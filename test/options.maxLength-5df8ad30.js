'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('options.maxLength', () => {
  it('should allow input whose length equals maxLength', () => {
    assert.strictEqual(parse('abc', { maxLength: 3 }).output, 'abc');
  });
});
