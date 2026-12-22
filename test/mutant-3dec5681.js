'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('options.nobrace', () => {
  it('should expand braces when options.nobrace is false', () => {
    assert.strictEqual(isMatch('a', '{a,b}', { nobrace: false }), true);
    assert.strictEqual(isMatch('b', '{a,b}', { nobrace: false }), true);
    assert.strictEqual(isMatch('c', '{a,b}', { nobrace: false }), false);
  });
});
