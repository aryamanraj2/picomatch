'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('qmark followed by a regex group', () => {
  it('should not treat "?(?" as an extglob opener', () => {
    assert.strictEqual(makeRe('a?(?=b)').source, '^(?:a[^/](?=b))$');
  });
});
