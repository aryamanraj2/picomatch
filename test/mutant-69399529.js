'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 69399529', () => {
  it('should use the fastpaths regex for patterns starting with a dot', () => {
    assert.strictEqual(makeRe('.*').source, '^(?:\\.(?=.)[^/]*?\\/?)$');
    assert.strictEqual(makeRe('.*.js').source, '^(?:\\.(?=.)[^/]*?\\.js\\/?)$');
  });
});
