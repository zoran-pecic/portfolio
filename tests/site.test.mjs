/* Checks the generated site in dist/. `npm test` builds it first. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const html = read('dist/index.html');

test('the name is spelled Pecić in the title and the heading', () => {
    assert.match(html, /<title>Zoran Pecić, /);
    const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1].replace(/<[^>]+>/g, '');
    assert.equal(heading.trim(), 'Zoran Pecić');
    assert.equal(html.match(/<h1/g).length, 1);
});

test('the loading screen sits before the page content', () => {
    const script = html.indexOf('last-loading-screen');
    assert.ok(script > html.indexOf('<body'));
    assert.ok(script < html.indexOf('id="__nuxt"'));
});

test('every section the menu links to exists in the served HTML', () => {
    for (const id of ['home', 'about', 'work', 'projects', 'experience', 'contact']) {
        assert.ok(html.includes(`id="${id}"`), id);
    }
});

test('the logo has the same shape in the header, the favicon and the loading screen', () => {
    const paths = read('public/images/logo.svg').match(/ d="[^"]+"/g).map((d) => d.slice(4, -1));
    assert.equal(paths.length, 2);
    for (const path of paths) {
        assert.ok(read('app/components/LogoMark.vue').includes(path));
        assert.ok(read('app/loading/loading-screen.js').includes(path));
    }
});

test('fonts are served from the site itself', () => {
    assert.doesNotMatch(html, /fonts\.g(oogleapis|static)\.com/);
    for (const file of ['archivo-latin.woff2', 'archivo-serbian.woff2']) {
        assert.ok(existsSync(new URL(`dist/fonts/${file}`, root)), file);
    }
});

test('nothing teleports straight into <body>, where Vue would remove the Skip button', () => {
    assert.doesNotMatch(read('app/components/Header.vue'), /Teleport to="body"/);
});
