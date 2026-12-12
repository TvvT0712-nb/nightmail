import test from 'node:test';
import assert from 'node:assert';
import { CARDS, RELICS, FOES, EVENTS } from '../game/src/data.js';
import { buildMap, newRun, newCombat, playCard, endTurn, coupled } from '../game/src/engine.js';

test('density: 72 cards, 24 relics, 18 foes, 20 events', () => {
  assert.equal(CARDS.length, 72);
  assert.equal(RELICS.length, 24);
  assert.equal(FOES.length, 18);
  assert.equal(EVENTS.length, 20);
  assert.equal(new Set(CARDS.map(c => c.name)).size, 72);
});
test('map: 3 acts x 15 floors, boss on top, deterministic', () => {
  const a = buildMap(42), b = buildMap(42);
  assert.deepEqual(a, b);
  for (const act of a) {
    assert.equal(act.floors.length, 15);
    assert.deepEqual(act.floors[14], ['boss']);
  }
});
test('coupling: same-colour neighbours couple, others do not', () => {
  const hand = [{ color: 'brass' }, { color: 'brass' }, { color: 'teal' }];
  assert.equal(coupled(hand, 1), true);
  assert.equal(coupled(hand, 2), false);
  assert.equal(coupled(hand, 0), false);
});
test('combat: play spends steam, honest intent damage, reshuffle', () => {
  const run = newRun(7), combat = newCombat(run);
  combat.hand = [{ ...CARDS[0] }, { ...CARDS[0] }]; // two brass shovels
  combat.energy = 3; combat.block = 0;
  const hp0 = combat.foes[0].hp;
  const r = playCard(run, combat, 1, 0); // coupled: 7*1.5=11 (rounded)
  assert.equal(r.ok, true); assert.equal(r.link, true);
  assert.equal(combat.foes[0].hp, hp0 - 11);
  assert.equal(combat.energy, 2);
  const intent = combat.foes.reduce((s, f) => s + f.intent.amt, 0);
  const hpBefore = run.hp;
  endTurn(run, combat);
  assert.equal(hpBefore - run.hp, intent); // intents are honest
  assert.equal(combat.hand.length, 5);
  assert.equal(combat.energy, 3);
});
test('every card kind resolves: atk blk draw energy heal weak vuln mark str pow scry link', () => {
  const kinds = new Set(CARDS.map(c => c.kind));
  for (const kind of kinds) {
    const run = newRun(11), combat = newCombat(run);
    const card = { ...CARDS.find(c => c.kind === kind), cost: 0 };
    combat.hand = [card]; combat.energy = 3;
    const r = playCard(run, combat, 0, 0);
    assert.equal(r.ok, true, kind);
  }
});
test('full run simulation: 200 combats never crash, hp bounded', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const run = newRun(seed), combat = newCombat(run, seed % 5 === 0, seed % 17 === 0);
    for (let t = 0; t < 30 && run.hp > 0; t++) {
      while (combat.hand.length && combat.energy > 0) {
        const i = combat.hand.findIndex(c => c.cost <= combat.energy);
        if (i < 0) break;
        playCard(run, combat, i, 0);
      }
      endTurn(run, combat);
    }
    assert.ok(run.hp <= run.maxHp);
  }
});
