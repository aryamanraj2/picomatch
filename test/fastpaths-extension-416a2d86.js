'use strict';

const assert = require('assert');
const parse = require('../lib/parse');
const { isMatch } = require('..');

describe('fastpaths with a literal extension', () => {
  it('should use the fast path when the part before the extension is longer than one character', () => {
    assert.strictEqual(parse.fastpaths('.*.js'), '\\.(?=.)[^/]*?\\.js\\/?');
    assert(isMatch('.a.js/', '.*.js'));
    assert(isMatch('.a.js/', '**/.*.js'));
  });
});
