import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import repaso from './repaso.mjs';
import { groups } from './core.mjs';

const base = fileURLToPath(new URL('../../', import.meta.url));
const read = (p) => fs.readFileSync(path.join(base, p), 'utf8').replaceAll('\r\n', '\n');
const json = (p) => JSON.parse(read(p));
const { routes } = json('site-config.json');
const paths = new Set(routes.map((r) => r.path));
const lessons = groups.flatMap((g) => g.slugs);
const raw = 'https://raw.githubusercontent.com/LynxPardelle/draft-agent-guide-claude-codex-com/main/';

test('All share links point to the public guide and preserve each lesson path', () => {
  const site = json('site-config.json');
  const origin = 'https://agentlab.zoolandingpage.com.mx';
  const names = ['agentlab', 'chatgpt', 'codex', 'chatgptdesktop', 'ia-aprendizaje'];
  assert.deepEqual(site.aliases.toSorted(), names.map((name) => name + '.zoolandingpage.com.mx').sort());
  assert.equal(site.site.seo.canonicalOrigin, origin);
  assert.equal(site.site.seo.enforceCanonicalHost, true);
  assert.equal(site.site.seo.forceHttps, true);
  for (const { pageId, path } of routes) {
    const { seo } = json(pageId + '/page-config.json');
    assert.equal(seo.canonical, origin + path);
    assert.equal(seo.openGraph.url, seo.canonical);
    assert.equal(seo.robots, 'index,follow');
  }
});

test('Unmatched paths stay on the guide without adding an error page to the lesson routes', () => {
  const { notFoundPageId } = json('site-config.json');
  assert.equal(notFoundPageId, 'not-found');
  assert(!routes.some((route) => route.pageId === notFoundPageId));
  const page = json(notFoundPageId + '/page-config.json');
  assert.equal(page.seo.robots, 'noindex,follow');
  assert.equal(page.structuredData, undefined);
  const { components } = json(notFoundPageId + '/components.json');
  for (const path of ['/indice', '/primera-practica']) {
    assert(components.some((part) => part.config.href === path));
  }
});

test('The index and tutor both reach every lesson', () => {
  assert.equal(paths.size, lessons.length + 2);
  const entries = json('indice/components.json').components;
  const tutor = read('materiales/tutor.md');
  for (const slug of lessons) {
    assert(entries.some((c) => c.config.href === '/' + slug));
    assert(tutor.includes(raw + 'materiales/lecciones/' + slug + '.md'));
  }
});
for (const { pageId: id } of routes) {
  test(id + ' has a connected component tree and resolvable study material', () => {
    const page = json(id + '/page-config.json');
    const { components } = json(id + '/components.json');
    const ids = new Map(components.map((c) => [c.id, c]));
    assert.equal(ids.size, components.length);
    assert.equal(components.filter((c) => c.config.tag === 'h1').length, 1);
    const seen = new Set();
    function visit(key) {
      assert(ids.has(key), key);
      assert(!seen.has(key), key);
      seen.add(key);
      const c = ids.get(key).config;
      if (c.href?.startsWith('/')) assert(paths.has(c.href), c.href);
      if (c.href?.startsWith(raw)) assert(read(c.href.slice(raw.length)).length > 100);
      if (c.tag === 'image') assert(fs.existsSync(path.join(base, 'assets', c.src.split('/').at(-1))));
      for (const child of c.components || []) visit(child);
    }
    for (const root of [...page.rootIds, ...page.modalRootIds]) visit(root);
    assert.equal(seen.size, ids.size);
    if (lessons.includes(id)) {
      const article = read('materiales/lecciones/' + id + '.md');
      for (const c of components.filter((c) => /^snippet\d+Text$/.test(c.id)))
        assert(article.includes(c.config.text), c.id);
      if (id !== 'flashcards')
        for (const key of ['practiceQuestion', 'practiceTip', 'practiceSolution'])
          assert(article.includes(ids.get(key).config.text));
    }
  });
}
test('Each card has an answer and a distinct question', () => {
  const all = repaso.flatMap((d) => d.cards);
  assert.equal(new Set(all.map((c) => c[0])).size, 100);
  assert(all.every(([q, a]) => q.trim() && a.trim()));
  assert(repaso.every((g) => g.cards.length === 10));
});

test('The public reading edition links to every lesson and sample skill', () => {
  const index = read('materiales/README.md');
  const destinations = new Set(Array.from(index.matchAll(/\]\(([^)]+)\)/g), match => match[1]));
  for (const id of lessons) assert(destinations.has('lecciones/' + id + '.md'));
  assert.equal([...destinations].filter(k => k.endsWith('SKILL.md')).length, 4);
  for (const destination of destinations) assert(read('materiales/' + destination).trim().length > 100);
  assert.equal(json('site-config.json').runtime.analytics.enabled, true);
});
