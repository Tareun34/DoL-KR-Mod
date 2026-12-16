import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = fs.readFileSync(path.join(here, '..', '..', 'features', 'futa', 'src', 'genital-slot.js'), 'utf8');

function loadCombat() {
  const window = {};
  const ctx = { window, console, setup: {}, V: {}, Macro: { has: () => false }, DefineMacroS: () => {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx, { filename: 'genital-slot.js' });
  return window;
}

test('npcReleaseGenitalLocation keeps the slot while the other genital is still engaged (herm NPC)', () => {
  const { npcReleaseGenitalLocation } = loadCombat();
  const npc = { penis: 0, vagina: 'penisentrance', location: { head: 0, genitals: 'genitals' } };
  npcReleaseGenitalLocation(npc);
  assert.equal(npc.location.genitals, 'genitals');
  const npc2 = { penis: 'mouthentrance', vagina: 0, location: { head: 0, genitals: 'head' } };
  npcReleaseGenitalLocation(npc2);
  assert.equal(npc2.location.genitals, 'head');
});

test('npcReleaseGenitalLocation clears the slot when both genitals are idle', () => {
  const { npcReleaseGenitalLocation } = loadCombat();
  for (const [penis, vagina] of [[0, 0], ['none', 0], [0, 'none'], ['clothed', 'clothed'], ['idle', 'none']]) {
    const npc = { penis, vagina, location: { head: 0, genitals: 'genitals' } };
    npcReleaseGenitalLocation(npc);
    assert.equal(npc.location.genitals, 0, `penis=${penis} vagina=${vagina}`);
  }
});

test('npcReleaseGenitalLocation tolerates missing NPC or location', () => {
  const { npcReleaseGenitalLocation } = loadCombat();
  assert.doesNotThrow(() => npcReleaseGenitalLocation(undefined));
  assert.doesNotThrow(() => npcReleaseGenitalLocation({ penis: 0, vagina: 0 }));
});
