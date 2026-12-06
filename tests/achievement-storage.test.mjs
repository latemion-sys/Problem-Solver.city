import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/achievement-storage.js', import.meta.url), 'utf8');
const storage = runInNewContext(source + '\nachievementStorage');
const plain = value => JSON.parse(JSON.stringify(value));

test('achievement IDs survive insertion, reordering and an explicit rename', () => {
  const first = [0, '일반', '첫 의뢰'];
  const second = [0, '일반', '게시판 단골'];
  const newAward = [1, '일반', '새 업적', '', null, null, 'new-award'];
  const renamed = [1, '드묾', '첫 의뢰의 새 이름', '', null, null, 'a0_0'];
  assert.deepEqual([second, newAward, first, renamed].map(storage.idFor), [
    'a0_1', 'new-award', 'a0_0', 'a0_0',
  ]);
});

test('legacy unlock times and progress migrate separately for each site', () => {
  const entries = new Map([
    ['problem-solver-achievements-v1', '{"a0_0":1700000000000}'],
    ['problem-solver-ach-lt-v1', '{"n":{"ok":12},"set":{"ending":["둥지로"]}}'],
    ['problem-solver-achievements-v1-preview', '{"a0_1":1710000000000}'],
  ]);
  const browser = () => ({getItem: key => entries.get(key), setItem: (key, value) => entries.set(key, value)});
  const live = storage.open(browser, false);
  const preview = storage.open(browser, true);

  assert.deepEqual(plain(live.load('unlocks')), {a0_0: 1700000000000});
  assert.deepEqual(plain(live.load('progress')), {n: {ok: 12}, set: {ending: ['둥지로']}});
  assert.deepEqual(plain(preview.load('unlocks')), {a0_1: 1710000000000});
  assert.deepEqual(plain(preview.load('progress')), {});
  entries.delete('problem-solver-achievements-v1');
  entries.delete('problem-solver-ach-lt-v1');
  assert.deepEqual(plain(live.load('unlocks')), {a0_0: 1700000000000});
  assert.equal(live.load('progress').n.ok, 12);
});

test('importing an older backup adds its records without rolling back progress', () => {
  assert.deepEqual(plain(storage.mergeUnlocks(
    {a0_1: 200, a0_2: 300},
    {a0_0: 50, a0_1: 100}
  )), {a0_0: 50, a0_1: 100, a0_2: 300});
  assert.deepEqual(plain(storage.mergeProgress(
    {n: {ok: 20, days: 10}, set: {ending: ['둥지로'], ctrl: ['one']}},
    {n: {ok: 10, days: 15}, set: {ending: ['둥지로', '빈 책상']}}
  )), {n: {ok: 20, days: 15}, set: {ending: ['둥지로', '빈 책상'], ctrl: ['one']}});
});
