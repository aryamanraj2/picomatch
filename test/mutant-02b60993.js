'use strict';

const assert = require('assert');
const { parse } = require('../lib/picomatch');

describe('options.bash consecutive stars', () => {
  it('should treat a non-leading second star as a trailing star', () => {
    assert.strictEqual(parse('a**', { bash: true }).output, 'a.*?\\/?');
  });
});
