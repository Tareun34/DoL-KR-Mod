import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = fs.readFileSync(path.join(here, '..', '..', 'features', 'wall', 'src', 'wall-side.js'), 'utf8');

function loadCombat(V) {
  const window = {};
  const ctx = { window, console, setup: {}, V, Macro: { has: () => false }, DefineMacroS: () => {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx, { filename: 'combat.js' });
  return window;
}

function idleNpc(extra = {}) {
  return { penis: 0, vagina: 'none', lefthand: 0, righthand: 0, mouth: 0, chest: 'clothed', location: { head: 0, genitals: 0 }, ...extra };
}

test('wallSideEnabled is true only for the two pillory wall types', () => {
  for (const [position, walltype, expected] of [
    ['wall', 'pillory', true], ['wall', 'cleanpillory', true],
    ['wall', 'horse_pillory', false], ['wall', 'lift', false], ['wall', 'wall', false], ['wall', 'front', false],
    ['doggy', 'pillory', false],
  ]) {
    const { wallSideEnabled } = loadCombat({ position, walltype });
    assert.equal(wallSideEnabled(), expected, `${position}/${walltype}`);
  }
});

test('npcWallFront: front wall type puts every NPC in front; otherwise only the flagged NPC', () => {
  const front = loadCombat({ position: 'wall', walltype: 'front' });
  assert.equal(front.npcWallFront(idleNpc()), true);
  const pillory = loadCombat({ position: 'wall', walltype: 'pillory' });
  assert.equal(pillory.npcWallFront(idleNpc()), false);
  assert.equal(pillory.npcWallFront(idleNpc({ wallSide: 'front' })), true);
  const doggy = loadCombat({ position: 'doggy', walltype: 'pillory' });
  assert.equal(doggy.npcWallFront(idleNpc({ wallSide: 'front' })), false);
  assert.equal(pillory.npcWallFront(undefined), false);
});

test('npcWallIdle treats clothed chest and none/0 genitals as idle, anything engaged as busy', () => {
  const { npcWallIdle } = loadCombat({ position: 'wall', walltype: 'pillory' });
  assert.equal(npcWallIdle(idleNpc()), true);
  assert.equal(npcWallIdle(idleNpc({ chest: 0 })), true);
  assert.equal(npcWallIdle(idleNpc({ penis: 'mouthentrance' })), false);
  assert.equal(npcWallIdle(idleNpc({ vagina: 'penisentrance' })), false);
  assert.equal(npcWallIdle(idleNpc({ lefthand: 'bottom' })), false);
  assert.equal(npcWallIdle(idleNpc({ mouth: 'kissentrance' })), false);
  assert.equal(npcWallIdle(idleNpc({ chest: 'mouth' })), false);
  assert.equal(npcWallIdle(idleNpc({ location: { head: 'head', genitals: 0 } })), false);
  assert.equal(npcWallIdle(undefined), false);
});

test('npcCanMoveFront requires pillory, empty front slot, idle NPC and free player mouth', () => {
  const base = () => ({ position: 'wall', walltype: 'pillory', mouthuse: 0, NPCList: [idleNpc(), idleNpc()] });
  let V = base();
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[1]), true);
  V = base(); V.NPCList[0].wallSide = 'front';
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[1]), false, 'front slot taken');
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[0]), false, 'already in front');
  V = base(); V.mouthuse = 'penis';
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[1]), false, 'player mouth busy');
  V = base(); V.NPCList[1].penis = 'anus';
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[1]), false, 'npc busy');
  V = base(); V.walltype = 'lift';
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[1]), false, 'lift is fixed');
  V = base(); V.NPCList = [idleNpc()];
  assert.equal(loadCombat(V).npcCanMoveFront(V.NPCList[0]), true, '1:1 allowed');
});

test('npcCanMoveBack requires pillory and an idle NPC that is currently in front', () => {
  const V = { position: 'wall', walltype: 'pillory', mouthuse: 0, NPCList: [idleNpc({ wallSide: 'front' }), idleNpc()] };
  const c = loadCombat(V);
  assert.equal(c.npcCanMoveBack(V.NPCList[0]), true);
  assert.equal(c.npcCanMoveBack(V.NPCList[1]), false, 'already behind');
  V.NPCList[0].penis = 'mouth';
  assert.equal(c.npcCanMoveBack(V.NPCList[0]), false, 'busy in the mouth');
  const front = loadCombat({ position: 'wall', walltype: 'front', mouthuse: 0, NPCList: [idleNpc({ wallSide: 'front' })] });
  assert.equal(front.npcCanMoveBack(front === null ? null : idleNpc({ wallSide: 'front' })), false, 'front wall never moves');
});
