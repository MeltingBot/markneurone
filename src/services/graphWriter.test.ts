import { describe, expect, it, vi } from 'vitest';

// graphWriter reaches ZN through the host API only at call time.
const state: { elements: unknown[]; updates: [string, Record<string, unknown>][] } = { elements: [], updates: [] };
vi.mock('../hostAPI.ts', () => ({
  getHostAPI: () => ({
    stores: {
      useDossierStore: {
        getState: () => ({
          elements: state.elements,
          updateElement: async (id: string, changes: Record<string, unknown>) => void state.updates.push([id, changes]),
        }),
      },
    },
  }),
}));
const { addProperty, detachAnchor, freePosition, withProperty } = await import('./graphWriter.ts');

describe('withProperty', () => {
  const siren = { key: 'SIREN', value: '732829320', type: 'text' as const };

  it('fills a property of the same key left empty, in place', () => {
    const list = [{ key: 'Nom', value: 'ACME', type: 'text' as const }, { key: 'SIREN', value: null, type: 'text' as const }, { key: 'Ville', value: null }];
    expect(withProperty(list, siren)).toEqual([list[0], siren, list[2]]);
  });

  it('finds the empty property whatever the case of its key', () => {
    expect(withProperty([{ key: 'Siren', value: null }], siren)).toEqual([siren]);
  });

  it('treats blank text as empty', () => {
    expect(withProperty([{ key: 'SIREN', value: '  ' }], siren)).toEqual([siren]);
  });

  it('appends when the key holds a value, false and 0 included', () => {
    const filled = [{ key: 'SIREN', value: '552100554' }];
    expect(withProperty(filled, siren)).toEqual([...filled, siren]);
    const actif = { key: 'Actif', value: true, type: 'boolean' as const };
    expect(withProperty([{ key: 'Actif', value: false, type: 'boolean' as const }], actif)).toHaveLength(2);
    expect(withProperty([{ key: 'Effectif', value: 0, type: 'number' as const }], { key: 'Effectif', value: 12, type: 'number' as const })).toHaveLength(2);
  });

  it('appends when no property has the key', () => {
    expect(withProperty([], siren)).toEqual([siren]);
  });
});

describe('addProperty', () => {
  it('fills the empty property and anchors the passage on the element', async () => {
    state.updates = [];
    state.elements = [{ id: 'el', source: '', events: [], properties: [{ key: 'SIREN', value: null, type: 'text' }] }];
    await addProperty('el', { key: 'SIREN', value: '732829320', type: 'text' }, '[pv.pdf p.2](mn:1a2b3c4d)');
    expect(state.updates).toEqual([['el', { properties: [{ key: 'SIREN', value: '732829320', type: 'text' }], source: '[pv.pdf p.2](mn:1a2b3c4d)' }]]);
  });
});

describe('detachAnchor', () => {
  const ID = '1a2b3c4d-0000-4000-8000-000000000000';
  const anchor = '[pv.pdf p.2](mn:1a2b3c4d)';

  it('removes the anchor from the element and from the events that carry it', async () => {
    state.updates = [];
    state.elements = [{
      id: 'el',
      source: `Note\n${anchor}`,
      events: [
        { id: 'ev1', source: `${anchor}\nAutre` },
        { id: 'ev2', source: 'Autre' },
        { id: 'ev3' },
      ],
    }];
    await detachAnchor('el', ID);
    expect(state.updates).toEqual([['el', {
      source: 'Note',
      events: [{ id: 'ev1', source: 'Autre' }, { id: 'ev2', source: 'Autre' }, { id: 'ev3' }],
    }]]);
  });

  it('writes nothing when no source carries the anchor', async () => {
    state.updates = [];
    state.elements = [{ id: 'el', source: 'Note', events: [{ id: 'ev', source: 'Autre' }] }];
    await detachAnchor('el', ID);
    expect(state.updates).toEqual([]);
  });
});

describe('freePosition', () => {
  it('keeps the centre when it is free', () => {
    expect(freePosition({ x: 0, y: 0 }, [{ x: 500, y: 500 }])).toEqual({ x: 0, y: 0 });
  });

  it('moves away from a node sitting on the centre', () => {
    const p = freePosition({ x: 0, y: 0 }, [{ x: 10, y: 5 }]);
    expect(Math.abs(p.x - 10) >= 160 || Math.abs(p.y - 5) >= 110).toBe(true);
  });

  it('finds a spot in a crowded area', () => {
    const occupied = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => ({ x: i * 160, y: j * 110 })));
    const p = freePosition({ x: 0, y: 0 }, occupied);
    expect(occupied.every((o) => Math.abs(o.x - p.x) >= 160 || Math.abs(o.y - p.y) >= 110)).toBe(true);
  });

  // Zoomed in: the view shows x 571..1006, y 60..410 (canvas units).
  const view = { x0: 571, y0: 60, x1: 1006, y1: 410 };

  it('stays on screen when the nearest free spot lies outside the view', () => {
    const occupied = [{ x: 788, y: 234 }, { x: 733, y: 131 }, { x: 806, y: 116 }];
    const p = freePosition({ x: 788, y: 234 }, occupied, view);
    expect(p.x >= view.x0 && p.x + 136 <= view.x1 && p.y >= view.y0 && p.y + 66 <= view.y1).toBe(true);
    expect(occupied.every((o) => Math.abs(o.x - p.x) >= 160 || Math.abs(o.y - p.y) >= 110)).toBe(true);
  });

  it('takes the least crowded spot of a full view, still on screen', () => {
    const occupied = [0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => ({ x: 571 + i * 120, y: 60 + j * 90 })));
    const p = freePosition({ x: 788, y: 234 }, occupied, view);
    expect(p.x >= view.x0 && p.x + 136 <= view.x1 && p.y >= view.y0 && p.y + 66 <= view.y1).toBe(true);
  });
});
