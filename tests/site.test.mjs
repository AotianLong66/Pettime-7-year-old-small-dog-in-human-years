import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { pets } from '../public/assets/pet-data.mjs';
import { adConfig } from '../public/assets/ads-config.mjs';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const routes = [
  '/', '/about/', '/privacy-policy/', '/contact/', '/terms/',
  ...['age', 'lifespan'].flatMap((mode) => ['pet', ...Object.keys(pets)].map((pet) => `/${pet}-${mode}-calculator/`)),
];

function fileForRoute(route) {
  return join(root, route, route.endsWith('/') ? 'index.html' : '');
}

function read(route) {
  return readFileSync(fileForRoute(route), 'utf8');
}

test('all static routes have unique search metadata and functioning internal links', () => {
  const titles = new Set(), descriptions = new Set(), headings = new Set();
  for (const route of [...routes, '/404.html']) {
    const html = read(route);
    assert.match(html, /<html lang="en">/);
    assert.match(html, /og:title/);
    assert.match(html, /og:description/);
    assert.match(html, /og:image/);
    if (route !== '/404.html') assert.match(html, /Frequently asked questions/);
    const [, canonical] = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.equal(new URL(canonical).pathname, route);
    for (const [matches, values] of [
      [[...html.matchAll(/<title>(.*?)<\/title>/g)], titles],
      [[...html.matchAll(/<meta name="description" content="([^"]+)"/g)], descriptions],
      [[...html.matchAll(/<h1>(.*?)<\/h1>/gs)], headings],
    ]) {
      assert.equal(matches.length, 1, route);
      const description = matches[0][1];
      assert.ok(!values.has(description), description);
      values.add(description);
    }
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
      assert.ok(existsSync(fileForRoute(href)), `${route} links to missing ${href}`);
    }
  }
});

test('sitemap lists canonicals and robots.txt points to the same site', () => {
  const [, canonical] = read('/').match(/<link rel="canonical" href="([^"]+)"/);
  const sitemap = read('/sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(urls.toSorted(), routes.map((route) => new URL(route, canonical).href).toSorted());
  assert.ok(read('/robots.txt').includes(new URL('sitemap.xml', canonical).href));
  assert.match(read('/404.html'), /noindex/);
});

test('all calculator pages have methodology, FAQ, and four hidden ad positions', () => {
  for (const route of routes.filter((path) => path === '/' || path.includes('-calculator/'))) {
    const html = read(route);
    assert.match(html, /id="method"/);
    assert.match(html, /Frequently asked questions/);
    assert.deepEqual([...html.matchAll(/data-ad-position="([^"]+)"[^>]* hidden/g)].map(([, slot]) => slot), ['header', 'result', 'content', 'footer']);
  }
  assert.equal(adConfig.ADSENSE_ENABLED, false);
  assert.equal(adConfig.ADSENSE_PUBLISHER_ID, '');
  assert.deepEqual(adConfig.PRODUCTION_HOSTS, []);
  assert.ok(Object.entries(adConfig).filter(([key]) => key.startsWith('AD_SLOT_')).every(([, value]) => value === ''));
});

test('calculator reference tables render static data from the calculation models', () => {
  for (const route of routes.filter((path) => path.includes('-calculator/'))) {
    const html = read(route);
    assert.match(html, /<section class="quick-reference wrap" id="quick-reference"/);
    assert.match(html, /<table class="reference-table">/);
    assert.match(html, /<th scope="col">/);
    assert.match(html, /<th scope="row">/);
    assert.match(html, /href="#quick-reference"/);
  }

  const dog = read('/dog-age-calculator/');
  const cat = read('/cat-age-calculator/');
  const birds = read('/bird-lifespan-calculator/');
  assert.match(dog, /<th scope="row">7 years<\/th><td>44<\/td><td>47<\/td><td>50<\/td><td>56<\/td>/);
  assert.match(cat, /<th scope="row">6 months<\/th><td>10<\/td><td>Kitten<\/td>/);
  for (const [key, range] of [['budgie', '6–10'], ['cockatiel', '10–14'], ['congo', '45–55'], ['timneh', '40–50']]) {
    assert.match(birds, new RegExp(`href="#${key}-lifespan"`));
    assert.match(birds, new RegExp(`id="${key}-lifespan"[^>]*>[^<]+</h3>\\s*<p><strong>${range} years`));
  }
  assert.match(birds, /Range unavailable/);
  assert.match(read('/hamster-lifespan-calculator/'), /Range unavailable/);
});

test('site name and breadcrumbs use the same canonical URLs as the page', () => {
  for (const route of routes) {
    const html = read(route);
    const [, canonical] = html.match(/<link rel="canonical" href="([^"]+)"/);
    const [, markup] = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
    const schema = JSON.parse(markup);
    if (route === '/') {
      assert.equal(schema['@type'], 'WebSite');
      assert.equal(schema.name, 'PawYears');
      assert.equal(schema.url, canonical);
      continue;
    }
    assert.equal(schema['@type'], 'BreadcrumbList');
    assert.equal(schema.itemListElement[0].item, new URL('/', canonical).href);
    assert.equal(schema.itemListElement.at(-1).item, canonical);
    for (const [index, { position, item }] of schema.itemListElement.entries()) {
      assert.equal(position, index + 1);
      assert.ok(existsSync(fileForRoute(new URL(item).pathname)), item);
    }
  }
});

test('in-page navigation references existing section anchors', () => {
  for (const route of routes) {
    const html = read(route);
    for (const [, target] of html.matchAll(/<a\b[^>]*href="([^"]*#[^"]+)"/g)) {
      const [path, anchor] = target.split('#');
      const page = path.startsWith('/') ? read(path) : html;
      assert.ok(page.includes(`id="${anchor}"`), `${route} links to missing ${target}`);
    }
  }
});
