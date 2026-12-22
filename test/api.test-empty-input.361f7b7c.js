'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.test with empty input', () => {
  it('should not match an empty string, even when the regex would', () => {
    assert.deepStrictEqual(picomatch.test('', /^$/), { isMatch: false, output: '' });
  });
});
