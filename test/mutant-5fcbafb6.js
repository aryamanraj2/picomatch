'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 5fcbafb6', () => {
  it('should literalize repeated extglobs when a longer branch precedes its prefix', () => {
    assert.strictEqual(makeRe('+(aa|a)').source, '^(?:\\+\\(aa\\|a\\))$');
  });
});
