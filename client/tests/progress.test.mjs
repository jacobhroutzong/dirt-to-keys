import test from 'node:test';
import assert from 'node:assert/strict';
import { api } from '../src/api.ts';

test('existing progress survives the three-track update and reset is scoped', async () => {
  const rows = new Map([
    ['outside', 'untouched'],
    ['dirt-to-keys:ui:track', 'path'],
    ['dirt-to-keys:mp:diag:roofing', '1'],
    ['dirt-to-keys:lesson:land', '1'],
  ]);
  Object.defineProperty(globalThis, 'localStorage', { value: {
    get length(){return rows.size},
    key: i => Array.from(rows.keys())[i],
    getItem: k => rows.get(k),
    setItem: (k,v) => rows.set(k,v),
    removeItem: k => rows.delete(k)
  }});
  assert.deepEqual((await api.getState({})).items, {'ui:track':'path','mp:diag:roofing':'1','lesson:land':'1'});
  await api.setItem({key:'ui:track',value:'rehab'});
  await api.deleteItem({key:'mp:diag:roofing'});
  assert.equal(rows.get('dirt-to-keys:ui:track'),'rehab');
  assert.equal(rows.has('dirt-to-keys:mp:diag:roofing'),false);
  await api.resetAll({});
  assert.deepEqual([...rows],[['outside','untouched']]);
});
