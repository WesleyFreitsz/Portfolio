import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { projects } from './projects.ts';

test('todo projeto tem print, site no ar e código', () => {
  for (const { slug, site, code } of projects) {
    assert.ok(existsSync(new URL(`../../public/prints/${slug}.webp`, import.meta.url)), `falta o print de ${slug}`);
    assert.ok(site?.startsWith('https://'), `falta o site de ${slug}`);
    assert.ok(code.every(({ href }) => href.startsWith('https://github.com/WesleyFreitsz/')) && code.length > 0, `falta o código de ${slug}`);
  }
});
