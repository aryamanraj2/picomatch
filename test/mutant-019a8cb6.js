'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 019a8cb6: simple @() branches in repeated extglobs', () => {
  it('should unwrap @() branches when detecting ambiguous alternation', () => {
    assert.strictEqual(
      makeRe('+(@(a)|@(aa))').source,
      '^(?:\\+\\(@\\(a\\)\\|@\\(aa\\)\\))$'
    );
    assert(!isMatch('aaa', '+(@(a)|@(aa))'));
  });
});
