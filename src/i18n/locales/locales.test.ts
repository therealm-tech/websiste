import { describe, expect, it } from 'vitest';
import en from './en.json';
import fr from './fr.json';

type Catalogue = { [key: string]: string | string[] | Catalogue };

const flatten = (catalogue: Catalogue, prefix = ''): Record<string, string | string[]> =>
  Object.entries(catalogue).reduce<Record<string, string | string[]>>((acc, [key, value]) => {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      return { ...acc, ...flatten(value, `${prefix}${key}.`) };
    }
    return { ...acc, [`${prefix}${key}`]: value };
  }, {});

const english = flatten(en as Catalogue);
const french = flatten(fr as Catalogue);

describe('translation catalogues', () => {
  it('carry exactly the same keys', () => {
    expect(Object.keys(french).sort()).toEqual(Object.keys(english).sort());
  });

  it('agree on which entries are lists, and how long they are', () => {
    for (const [key, value] of Object.entries(english)) {
      const translated = french[key];
      expect(Array.isArray(translated), `${key} shape`).toBe(Array.isArray(value));
      if (Array.isArray(value) && Array.isArray(translated)) {
        expect(translated, `${key} length`).toHaveLength(value.length);
      }
    }
  });

  it('leave nothing blank', () => {
    for (const [key, value] of [...Object.entries(english), ...Object.entries(french)]) {
      for (const entry of Array.isArray(value) ? value : [value]) {
        expect(entry.trim(), `${key} is empty`).not.toBe('');
      }
    }
  });

  it('translate the French catalogue rather than copying the English one', () => {
    // Product names and a handful of loanwords are identical by design; a
    // wholesale copy is what this guards against.
    const identical = Object.keys(english).filter((key) => french[key] === english[key]);
    expect(identical.length / Object.keys(english).length).toBeLessThan(0.25);
  });
});
