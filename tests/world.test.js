import test from 'node:test';
import assert from 'node:assert/strict';
import { maps, createState, canWalk, move, nearby, directions } from '../public/world.js';
import { entries, extras } from '../public/content.js';
import { readFileSync, existsSync } from 'node:fs';

test('movement respects walls and furniture, including facing on a blocked move', () => {
  const state = { ...createState(), x: 3, y: 5 };
  assert.equal(move(state, 'up').moved, false);
  assert.equal(state.y, 5);
  assert.equal(state.facing, 'up');
  assert.equal(nearby(state).entry, 'apps');
  assert.equal(move(state, 'right').moved, true);
  assert.equal(state.x, 4);
  assert.equal(canWalk('bedroom', 0, 6), false);
  assert.equal(canWalk('bedroom', 19, 6), false);
  assert.equal(canWalk('bedroom', 9, 2), false);
  assert.deepEqual(move(state, 'not-a-direction'), { moved: false, transition: false });
});

test('the entire world is connected and every discovery is reachable by walking', () => {
  const first = createState(), queue = [first], seen = new Set(), found = new Set(), visitedMaps = new Set();
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    const key = `${current.map},${current.x},${current.y},${current.facing}`;
    if (seen.has(key)) continue;
    seen.add(key); visitedMaps.add(current.map);
    const target = nearby(current);
    if (target) found.add(target.entry);
    for (const direction of Object.keys(directions)) {
      const next = { ...current }; move(next, direction);
      if (!seen.has(`${next.map},${next.x},${next.y},${next.facing}`)) queue.push(next);
    }
  }
  assert.deepEqual([...visitedMaps].sort(), Object.keys(maps).sort());
  assert.deepEqual([...found].sort(), [...Object.keys(entries), ...Object.keys(extras)].sort());
  for (const map of Object.values(maps)) for (const exit of map.exits) {
    assert.equal(canWalk(exit.to, ...exit.spawn), true, `${exit.to} arrival must be walkable`);
    assert.ok(!maps[exit.to].exits.some(e => e.x === exit.spawn[0] && e.y === exit.spawn[1]), 'Arrival cannot bounce immediately back');
  }
});

test('stairs and doors transition in both directions', () => {
  const state = { ...createState(), x: 17, y: 12 };
  assert.equal(move(state, 'down').transition, true);
  assert.equal(state.map, 'downstairs');
  assert.equal(move(state, 'up').transition, true);
  assert.equal(state.map, 'bedroom');
  Object.assign(state, { map: 'downstairs', x: 9, y: 13 });
  assert.equal(move(state, 'down').transition, true);
  assert.equal(state.map, 'town');
  assert.equal(move(state, 'up').transition, true);
  assert.equal(state.map, 'downstairs');
});

test('both visible columns of the downstairs front door lead outside', () => {
  for (const x of [9, 10]) {
    const state = { ...createState(), map: 'downstairs', x, y: 13 };
    assert.equal(move(state, 'down').transition, true, `door column ${x}`);
    assert.equal(state.map, 'town');
  }
});

test('all map interactions have content and all stories have readable fallback sections', () => {
  for (const map of Object.values(maps)) for (const object of map.objects) {
    if (object.entry) assert.ok(entries[object.entry] || extras[object.entry], object.entry);
  }
  const fallback = readFileSync(new URL('../public/about.html', import.meta.url), 'utf8');
  for (const key of Object.keys(entries)) assert.ok(fallback.includes(`id="${key}"`));
  for (const entry of Object.values(entries)) for (const link of entry.links) assert.equal(new URL(link.url).protocol, 'https:');
});

test('both pages work under a GitHub Pages project subpath', () => {
  for (const page of ['index.html', 'about.html']) {
    const html = readFileSync(new URL(`../public/${page}`, import.meta.url), 'utf8');
    const localLinks = [...html.matchAll(/(?:href|src)="(\.\/[^"#]+)"/g)].map(match => match[1]);
    for (const path of localLinks) assert.ok(existsSync(new URL(`../public/${path}`, import.meta.url)), path);
    assert.ok(!/(?:href|src)="\/(?!\/)/.test(html), 'No root-absolute assets');
  }
});
