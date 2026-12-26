import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import ts from 'typescript';

const source = await readFile(new URL('../src/constants/routes.ts', import.meta.url), 'utf8');
const js = ts.transpile(source, { module: ts.ModuleKind.ESNext });
const { ROUTES } = await import('data:text/javascript,' + encodeURIComponent(js));
const paths = Object.values(ROUTES).flatMap((group) => Object.values(group));
assert.equal(new Set(paths).size, paths.length, 'Conflicting routes');
const base = process.argv[2] || 'http://127.0.0.1:3000';
for (const route of paths) {
  const path = route
    .replace('courses/[slug]', 'courses/advanced-excel')
    .replace('blog/[slug]', 'blog/portfolio')
    .replace('events/[slug]', 'events/java-full-stack')
    .replace('[certificateNumber]', 'verification-request');
  const response = await fetch(new URL(path, base));
  const html = await response.text();
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(html, /NEXT_NOT_FOUND|NEXT_REDIRECT|<title>404/, path);
  assert.match(html, /<h1[\s>]/, path);
  assert.doesNotMatch(
    html,
    /GCC-DEMO-001|Asha Kumar|Ravi Singh|Book Free Demo|classroom.png|info@googlecomputerclasses.com/i,
    path,
  );
  if (path === '/') {
    assert.match(html, /Learn computer/);
    assert.ok(html.includes('https://share.google/41iGzLf4xYuSEDeBO'));
    assert.ok(html.includes('ChIJBy0mhkp18zkRt8HueHG_KQk'));
  }
}
console.log('Passed ' + paths.length + ' route checks');

// Check every built-in course detail page and its enquiry link.
const catalogue = await (await fetch(new URL('/courses', base))).text();
const links = [...new Set([...catalogue.matchAll(/href="(\/courses\/[a-z0-9-]+)"/g)].map((m) => m[1]))];
assert.ok(links.length === 22, 'Missing course links');
for (const path of links) {
  const response = await fetch(new URL(path, base));
  const html = await response.text();
  assert.equal(response.status, 200, path);
  assert.ok(html.includes('Practice project'), path);
  assert.ok(html.includes('/admissions?course=' + path.split('/').pop()), path);
}
console.log('Passed ' + links.length + ' course detail checks');
