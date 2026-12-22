'use strict';

const assert = require('assert');
const { toRegex } = require('..');

describe('options.debug', () => {
  it('should throw on an invalid regex source only when `options.debug` is true', () => {
    assert.throws(() => toRegex('(', { debug: true }), SyntaxError);
    assert.deepStrictEqual(toRegex('(', { debug: false }), /$^/);
  });
});
