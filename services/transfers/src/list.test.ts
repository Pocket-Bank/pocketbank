import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateListQuery } from './validate.js';

const A = 'b8fe7ef1-156b-42c8-875c-dc8d47fa7208';

test('no filter gives all transfers with the default limit', () => {
  const v = validateListQuery({});
  assert.equal(v.ok, true);
  if (v.ok) {
    assert.equal(v.value.accountId, undefined);
    assert.equal(v.value.limit, 100);
  }
  assert.equal(validateListQuery(undefined).ok, true);
});

test('accepts an account id and a limit', () => {
  const v = validateListQuery({ accountId: A, limit: '25' });
  assert.equal(v.ok, true);
  if (v.ok) {
    assert.equal(v.value.accountId, A);
    assert.equal(v.value.limit, 25);
  }
});

test('rejects an account id that is not a UUID', () => {
  for (const bad of ['abc', '', 42, [A, A]]) {
    const v = validateListQuery({ accountId: bad });
    assert.equal(v.ok, false);
    if (!v.ok) assert.equal(v.error, 'accountId must be a UUID');
  }
});

test('rejects limits outside 1 to 200 or that are not whole numbers', () => {
  for (const bad of ['0', '201', 'abc', '1.5', '-1', '']) {
    const v = validateListQuery({ limit: bad });
    assert.equal(v.ok, false);
    if (!v.ok) assert.equal(v.error, 'limit must be an integer from 1 to 200');
  }
});
