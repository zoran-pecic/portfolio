/*
 * Loading screen. index.vue inlines this file at the top of <body> at build time,
 * so it covers the page before the first paint and does not wait for Vue.
 *
 * Every page load shows one of SCREENS, never the same one twice in a row.
 * To add or remove a screen, edit SCREENS and give it a branch in curtain() and mark().
 */
(() => {
    const SCREENS = ['split', 'qr', 'charge'];
    const INTRO = 1300; // ms: the logo builds up
    const HAND = 950; // ms: the logo flies to the header and the page opens
    const CYCLE = 1800; // ms: one calm loop, repeated while the page is not ready
    const MAX_WAIT = 8000; // ms: open the page anyway after this
    const KEY = 'last-loading-screen';

    /** Picks a random screen, leaving out the one shown last time. */
    function nextScreen(last, random = Math.random) {
        const choices = SCREENS.filter((name) => name !== last);
        return choices[Math.floor(random() * choices.length)];
    }

    /* A real QR code: scanning it opens https://zoran.pecic.dev */
    const QR = '1111111011100010001111111|1000001010010110101000001|1011101010100110101011101|1011101000000100101011101|1011101011001010101011101|1000001000111100001000001|1111111010101010101111111|0000000000110100100000000|1001111111101001110010111|0111100111000111000111110|0111101000000101000001001|1010100011010000100011111|1111001001100001001000001|1000110100101111110010010|1111011100100111101011111|1011010110101011000101101|1010001000111100111110110|0000000010110000100010110|1111111011101100101010001|1000001010110100100010010|1011101011011011111110011|1011101010101000011000011|1011101000111100110011111|1000001001111000011110111|1111111010111110101001001'.split('|');

    /* The logo: two halves on a 32 x 32 grid. Keep in sync with LogoMark.vue and public/images/logo.svg. */
    const LOGO = [
        { d: 'M1 1H31V11L26.2 15.1L9.4 13L14 9H1Z', box: [1, 1, 30, 14.1] },
        { d: 'M31 31H1V21L5.8 16.9L22.6 19L18 23H31Z', box: [1, 16.9, 30, 14.1] },
    ];
    const INK = '#222222';
    const GROUND = '#F4F4F2';

    if (typeof document === 'undefined') {
        // Loaded by the tests, outside a browser.
        globalThis.loadingScreen = { SCREENS, INTRO, HAND, QR, nextScreen };
        return;
    }

    const clamp = (x) => Math.min(1, Math.max(0, x));
    const part = (x, from, to) => clamp((x - from) / (to - from));
    const mix = (a, b, t) => a + (b - a) * t;
    const easeOut = (t) => 1 - (1 - t) ** 4;
    const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
    const noise = (x, y) => {
        const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        return s - Math.floor(s);
    };

    LOGO.forEach((half) => { half.path = new Path2D(half.d); });

    /** Draws half a logo. shape 0 is a solid block, 1 the finished half; in between the block wears down to it. */
    function drawHalf(c, half, shape = 1) {
        c.save();
        if (shape < 1) {
            c.beginPath();
            c.rect(...half.box);
            c.clip();
            c.lineWidth = (1 - shape) * half.box[2] * 0.9;
            c.stroke(half.path);
        }
        if (shape <= 0) c.fillRect(...half.box);
        else c.fill(half.path);
        c.restore();
    }

    /** Pairs every dark QR square with a spot inside the logo. */
    let moves;
    function qrMoves() {
        if (moves) return moves;
        const n = 30;
        const cell = 32 / n;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = n * 4;
        const c = canvas.getContext('2d', { willReadFrequently: true });
        c.scale(4 / cell, 4 / cell);
        LOGO.forEach((half) => drawHalf(c, half));
        const pixels = c.getImageData(0, 0, n * 4, n * 4).data;
        const to = [];
        const from = [];
        for (let x = 0; x < n; x++) {
            for (let y = 0; y < n; y++) {
                if (pixels[((y * 4 + 2) * n * 4 + x * 4 + 2) * 4 + 3] > 120) to.push([x * cell, y * cell]);
            }
        }
        for (let x = 0; x < QR.length; x++) {
            for (let y = 0; y < QR.length; y++) if (QR[y][x] === '1') from.push([x, y]);
        }
        const count = Math.max(to.length, from.length);
        const list = Array.from({ length: count }, (_, i) => [
            from[Math.floor((i * from.length) / count)],
            to[Math.floor((i * to.length) / count)],
            noise(i, 3),
        ]);
        moves = { list, to, cell };
        return moves;
    }

    /** The cover over the page, in the page's own colour. Each screen opens it in its own way (h: 0 closed, 1 open). */
    function curtain(c, screen, W, H, h) {
        c.fillStyle = GROUND;
        if (h <= 0) {
            c.fillRect(0, 0, W, H);
        } else if (screen === 'split') {
            const cuts = [0, 0.22, 0.41, 0.66, 0.83, 1];
            const slant = W * 0.05;
            for (let i = 0; i < 5; i++) {
                const dy = (i % 2 ? 1 : -1) * ease(part(h, 0.04 + i * 0.05, 0.8 + i * 0.05)) * H * 1.02;
                const x0 = i ? cuts[i] * W : -slant * 2;
                const x1 = i < 4 ? cuts[i + 1] * W + 0.6 : W + slant * 2;
                c.beginPath();
                c.moveTo(x0 + slant / 2, dy);
                c.lineTo(x1 + slant / 2, dy);
                c.lineTo(x1 - slant / 2, H + dy);
                c.lineTo(x0 - slant / 2, H + dy);
                c.fill();
            }
        } else if (screen === 'qr') {
            const size = Math.max(W, H) / 25;
            for (let y = 0; y * size < H; y++) {
                for (let x = 0; x * size < W; x++) {
                    const fromCentre = Math.hypot(x * size - W / 2, y * size - H / 2) / Math.hypot(W / 2, H / 2);
                    const start = 0.72 * (0.55 * (1 - fromCentre) + 0.45 * noise(x, y));
                    const left = 1 - easeOut(part(h, start, start + 0.28));
                    if (left <= 0) continue;
                    const s = size * left + (left === 1 ? 0.6 : 0);
                    c.fillRect(x * size + (size - size * left) / 2, y * size + (size - size * left) / 2, s, s);
                }
            }
        } else {
            const open = ease(part(h, 0.04, 1));
            const line = 5 * (1 - part(h, 0.85, 1));
            c.fillRect(0, 0, W, H * (1 - open));
            c.fillStyle = INK;
            c.fillRect(0, H * (1 - open) - line, W, line);
        }
    }

    /** The logo. a: build-up 0..1, l: calm loop 0..1, h: flight to the header 0..1. */
    function mark(c, screen, W, H, a, l, h, header) {
        const size = Math.min(W * 0.5, H * 0.3, 210);
        const at = { x: (W - size) / 2, y: (H - size) / 2, s: size / 32 };
        const wave = Math.sin(Math.PI * l) ** 2; // 0 at both ends, so the loop starts and stops without a jump
        const k = ease(part(h, 0.02, 0.86));
        const pos = { x: mix(at.x, header.x, k), y: mix(at.y, header.y, k), s: mix(at.s, header.s, k) };
        const inLogo = (draw) => {
            c.save();
            c.translate(pos.x, pos.y);
            c.scale(pos.s, pos.s);
            draw();
            c.restore();
        };
        const whole = () => inLogo(() => LOGO.forEach((half) => drawHalf(c, half)));
        c.fillStyle = c.strokeStyle = INK;

        if (screen === 'split') {
            inLogo(() => {
                if (a >= 1) {
                    LOGO.forEach((half, i) => {
                        c.save();
                        c.translate(0, (i ? 1 : -1) * wave * 2.9);
                        drawHalf(c, half);
                        c.restore();
                    });
                    return;
                }
                const grow = 32 * easeOut(part(a, 0, 0.2));
                const apart = ease(part(a, 0.3, 0.62));
                if (apart <= 0) return c.fillRect(16 - grow / 2, 16 - grow / 2, grow, grow);
                LOGO.forEach((half, i) => {
                    const block = [0, 16 * i, 32, 16.05];
                    c.save();
                    c.translate(Math.sin(Math.PI * part(a, 0.3, 0.95)) * (i ? 3.2 : -3.2), Math.sin(Math.PI * apart) * (i ? 1.9 : -1.9));
                    if (apart < 1) c.fillRect(...block.map((v, j) => mix(v, half.box[j], apart)));
                    else drawHalf(c, half, ease(part(a, 0.58, 1)));
                    c.restore();
                });
            });
        } else if (screen === 'qr') {
            const { list, to, cell } = qrMoves();
            const small = cell * at.s;
            if (a < 0.97) {
                const full = Math.min(W * 0.62, H * 0.42, 300);
                const q = full / QR.length;
                for (const [f, t, r] of list) {
                    const grow = easeOut(part(a, r * 0.16, 0.1 + r * 0.16));
                    const go = ease(part(a, 0.4 + r * 0.14, 0.8 + r * 0.14));
                    const s = mix(q, small, go) * grow + 0.5;
                    const shift = (mix(q, small, go) - s) / 2;
                    c.fillRect(mix((W - full) / 2 + f[0] * q, at.x + t[0] * at.s, go) + shift, mix((H - full) / 2 + f[1] * q, at.y + t[1] * at.s, go) + shift, s, s);
                }
                if (a > 0.88) {
                    c.globalAlpha = part(a, 0.88, 0.97);
                    whole();
                    c.globalAlpha = 1;
                }
                return;
            }
            whole();
            if (wave > 0.001 && h <= 0) {
                c.fillStyle = GROUND;
                for (const [x, y] of to) {
                    const s = small * Math.max(0, Math.sin(((x + y) / 64) * 7 - l * 9 + noise(x, y) * 2)) * wave * 0.85;
                    if (s > 0.3) c.fillRect(at.x + x * at.s + (small - s) / 2, at.y + y * at.s + (small - s) / 2, s, s);
                }
            }
        } else {
            let level = 0;
            for (let i = 0; i < 5; i++) level += ease(part(a, 0.1 + i * 0.17, 0.1 + (i + 1) * 0.17)) / 5;
            if (a >= 0.95) level = 1;
            if (h <= 0) level -= wave * 0.42;
            if (level >= 1) return whole();
            const top = at.y + size * (1 - level);
            c.globalAlpha = 0.2 * easeOut(part(a, 0, 0.12));
            whole();
            c.globalAlpha = 1;
            c.save();
            c.beginPath();
            c.rect(0, top, W, H);
            c.clip();
            whole();
            c.restore();
            if (level > 0) c.fillRect(W / 2 - size * 0.72, top - 1, size * 1.44, 2);
        }
    }

    const root = document.documentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = null;
    try { last = localStorage.getItem(KEY); } catch { /* storage can be blocked */ }
    const screen = nextScreen(last);
    try { localStorage.setItem(KEY, screen); } catch { /* storage can be blocked */ }

    const canvas = document.createElement('canvas');
    const skip = document.createElement('button');
    canvas.id = 'loading-canvas';
    canvas.dataset.screen = screen;
    canvas.setAttribute('aria-hidden', 'true');
    skip.id = 'loading-skip';
    skip.type = 'button';
    skip.textContent = 'Skip';
    const c = canvas.getContext('2d');
    if (!c) return;
    root.classList.add('is-loading');
    root.style.setProperty('--enter', still ? 1 : 0);
    document.body.prepend(canvas, skip);

    let W, H;
    function resize() {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        W = innerWidth;
        H = innerHeight;
        canvas.width = W * ratio;
        canvas.height = H * ratio;
        c.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    resize();
    addEventListener('resize', resize);

    /* Ready means: the page is parsed and its typeface has arrived. */
    let ready = false;
    let skipped = false;
    const parsed = new Promise((done) => {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', done, { once: true });
        else done();
    });
    parsed.then(() => document.fonts.ready).then(() => { ready = true; });
    setTimeout(() => { ready = true; }, MAX_WAIT);

    const onSkip = () => { skipped = true; };
    const onKey = (e) => {
        if (['Escape', ' ', 'Enter'].includes(e.key)) {
            e.preventDefault();
            onSkip();
        }
    };
    skip.addEventListener('click', onSkip);
    canvas.addEventListener('click', onSkip);
    addEventListener('keydown', onKey);

    function finish() {
        removeEventListener('resize', resize);
        removeEventListener('keydown', onKey);
        canvas.remove();
        skip.remove();
        root.classList.remove('is-loading');
        root.style.removeProperty('--enter');
    }

    /** Where the logo sits in the header, in canvas pixels. */
    function headerLogo() {
        const box = document.querySelector('.logo-mark')?.getBoundingClientRect();
        return box?.width ? { x: box.left, y: box.top, s: box.width / 32 } : { x: 32, y: 18, s: 36 / 32 };
    }

    const start = performance.now();
    let before = start;
    let state = 'intro';
    let a = 0;
    let l = 0;
    let h = 0;

    function frame(now) {
        const dt = Math.min(now - before, 50);
        before = now;
        c.clearRect(0, 0, W, H);

        if (still) { // reduced motion: the still logo, then one short fade
            if (ready && now - start > 350) h += dt / 250;
            curtain(c, screen, W, H, 0);
            mark(c, 'charge', W, H, 1, 0, 0, headerLogo());
            canvas.style.opacity = 1 - clamp(h);
            return h >= 1 || skipped ? finish() : requestAnimationFrame(frame);
        }

        const go = ready || skipped;
        if (state === 'intro') {
            a = Math.min(1, a + (dt / INTRO) * (skipped ? 9 : 1));
            if (a >= 1) state = go ? 'hand' : 'loop';
        } else if (state === 'loop') {
            l += (dt / CYCLE) * (go ? 3.5 : 1);
            if (l >= 1) {
                l = 0;
                if (go) state = 'hand';
            }
        } else {
            h = Math.min(1, h + (dt / HAND) * (skipped ? 2 : 1));
            root.style.setProperty('--enter', h);
        }
        curtain(c, screen, W, H, h);
        mark(c, screen, W, H, a, l, h, headerLogo());
        return h >= 1 ? finish() : requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();
