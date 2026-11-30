import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = fs.readFileSync(path.join(here, '..', '..', 'game', 'kr_js', 'kr_dict.js'), 'utf8');

function loadKR() {
  const window = {};
  const ctx = { window, console, setup: {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx, { filename: 'kr_dict.js' });
  return window.KR;
}

test('getChastityKr translates NPC chastity device names used in combat text', () => {
  const KR = loadKR();
  assert.equal(KR.getChastityKr('chastity belt'), '정조대');
  assert.equal(KR.getChastityKr('chastity cage'), '정조 케이지');
  assert.equal(KR.getChastityKr('anal shield'), '애널 실드');
});

test('getChastityKr leaves empty and unknown values untouched', () => {
  const KR = loadKR();
  assert.equal(KR.getChastityKr(''), '');
  assert.equal(KR.getChastityKr(undefined), undefined);
  assert.equal(KR.getChastityKr('odd thing'), 'odd thing');
});
