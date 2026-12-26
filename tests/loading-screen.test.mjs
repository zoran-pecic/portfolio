import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const code = readFileSync(new URL('../app/loading/loading-screen.js', import.meta.url), 'utf8');
const context = {};
runInNewContext(code, context);
const { SCREENS, INTRO, HAND, QR, nextScreen } = context.loadingScreen;

test('there are three loading screens', () => {
    assert.deepEqual([...SCREENS].sort(), ['charge', 'qr', 'split']);
});

test('the same screen never shows twice in a row, and all of them show up', () => {
    const seen = new Set();
    let last = null;
    for (let i = 0; i < 1000; i++) {
        const next = nextScreen(last);
        assert.ok(SCREENS.includes(next));
        assert.notEqual(next, last);
        seen.add(next);
        last = next;
    }
    assert.equal(seen.size, SCREENS.length);
});

test('a first visit or a stale saved value can get any screen', () => {
    for (const last of [null, 'old-screen']) {
        const picks = [0, 0.4, 0.99].map((value) => nextScreen(last, () => value));
        assert.deepEqual(picks, [...SCREENS]);
    }
});

test('the page opens in under 2.6 seconds', () => {
    assert.ok(INTRO + HAND < 2600);
});

test('the QR code is a complete square', () => {
    assert.equal(QR.length, 25);
    assert.ok(QR.every((row) => /^[01]{25}$/.test(row)));
});
