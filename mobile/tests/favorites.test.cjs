const test = require('node:test');
const assert = require('node:assert/strict');
const { updateFavorites } = require('../src/utils/favorites.ts');

const teacher = { id: 1, name: 'Maria', cost: 1000 };
const existing = { id: 2, name: 'João', cost: 2000 };

test('adds the selected teacher without changing the persisted fields or existing entries', () => {
  const original = [existing];
  const updated = updateFavorites(original, teacher, true);
  assert.deepEqual(JSON.parse(JSON.stringify(updated)), [existing, teacher]);
  assert.deepEqual(original, [existing]);
});

test('does not duplicate an existing favorite', () => {
  assert.deepEqual(updateFavorites([teacher, existing], teacher, true), [teacher, existing]);
});

test('removes only the selected teacher', () => {
  assert.deepEqual(updateFavorites([teacher, existing], teacher, false), [existing]);
});

test('removing a missing favorite does not remove another teacher', () => {
  assert.deepEqual(updateFavorites([existing], teacher, false), [existing]);
});
