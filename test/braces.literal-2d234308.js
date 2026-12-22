'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('braces without commas or ranges', () => {
  it('should rebuild the output with literal braces', () => {
    assert.strictEqual(parse('{abc}').output, '\\{abc\\}');
    assert(isMatch('x{abc}', '?{abc}'));
  });
});
