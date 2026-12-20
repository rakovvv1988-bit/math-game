import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const registry = (name) =>
  JSON.parse(readFileSync(new URL('../registry/' + name + '_LOCATOR_INDEX.json', import.meta.url), 'utf8'));

const cases = [
  ['TEXTBOOK', 'textbook', [434, 418, 368], [113, 97, 81],
    [['1','2','3'], ['10','11','12','13','14'], ['6','7','8','9','10','11','12']]],
  ['WORKBOOK', 'workbook', [214, 206, 186], [65, 65, 65],
    [['3','4'], ['1','2','3','4'], ['3','4','5','6','7']]],
];

const fullKeys = new Set();
for (const [file, book, counts, bounds, at30] of cases) {
  test(file + ': page locators stay separate from verified exercises', () => {
    const data = registry(file);
    assert.equal(data.book, book);
    assert.equal(data.classification, 'legacy_locator_index_only');
    assert.equal(data.edition_target, 2026);
    assert.equal(data.parts.length, 3);
    for (const [i, part] of data.parts.entries()) {
      assert.equal(part.part, i + 1);
      assert.equal(part.family_edition_match, 'not_verified');
      assert.equal(part.verified_exercises, 0);
      assert.equal(part.legacy_max_page, bounds[i]);
      assert.equal(part.legacy_locator_count, counts[i]);
      assert.deepEqual(part.page_labels[30].map(([label]) => label), at30[i]);
      let count = 0;
      const available = new Set();
      for (const [page, locators] of Object.entries(part.page_labels)) {
        assert.match(page, /^[1-9][0-9]*$/u);
        assert.ok(+page <= bounds[i]);
        assert.ok(locators.length > 0);
        available.add(+page);
        for (const locator of locators) {
          assert.equal(locator.length, 2);
          const [label, slug] = locator;
          assert.match(label, /^[1-9][0-9]*$/u);
          assert.match(slug, /^[1-3]-[0-9]+-[0-9]+$/u);
          assert.equal(slug.split('-')[0], String(part.part));
          assert.equal(Number(slug.split('-').at(-1)), Number(label));
          const key = book + ':' + part.part + ':' + slug;
          assert.ok(!fullKeys.has(key), 'duplicate: ' + key);
          fullKeys.add(key);
          count++;
        }
      }
      assert.equal(count, counts[i]);
      assert.deepEqual(
        part.pages_without_legacy_locator,
        Array.from({ length: bounds[i] }, (_, j) => j + 1).filter((page) => !available.has(page)),
      );
    }
  });
}
