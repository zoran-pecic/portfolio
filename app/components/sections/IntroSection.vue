<template>
    <section id="home" ref="hero" class="hero">
        <div ref="slab" class="slab" @pointermove="onPointer" @pointerleave="pointer = -1">
            <!-- The real heading is transparent; the five pieces on top draw it. -->
            <h1 class="face">
                <span>Zoran</span> <span>Pecić</span>
            </h1>
            <div
                v-for="(piece, i) in PIECES"
                :key="i"
                ref="pieceEls"
                class="face piece"
                :style="piece.style"
                aria-hidden="true"
            >
                <span>Zoran</span><span>Pecić</span>
            </div>
        </div>

        <div class="under">
            <p class="role">Team Lead and <span class="keep">Full-Stack Engineer</span></p>
            <p class="intro">
                I lead a product engineering team at EnergySage and build
                backend-heavy platforms with Python, Django, FastAPI and Vue.
            </p>
            <div class="actions">
                <a href="#work" class="btn">See my work</a>
                <a href="#contact" class="btn btn-line">Get in touch</a>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
/** One solid block with the name on it. It comes apart as you scroll or point at it. */
import { onMounted, onUnmounted, ref } from 'vue';

/** Where the cuts cross the top and bottom edge of the slab, in %. */
const CUTS: [number, number][] = [[0, 0], [24, 17], [43, 48], [66, 59], [84, 87], [100, 100]];
/** Which way each piece drifts: x, y. */
const DRIFT: [number, number][] = [[-0.6, -1], [0.2, 1], [-0.1, -0.8], [0.3, 1], [0.7, -0.7]];
const OVERLAP = 0.06; // hides hairlines between pieces at rest

const PIECES = DRIFT.map(([, y], i) => {
    const [t0, b0] = CUTS[i]!;
    const [t1, b1] = CUTS[i + 1]!;
    return {
        middle: (t0 + b1) / 200,
        style: {
            clipPath: `polygon(${t0}% -1%, ${t1 + OVERLAP}% -1%, ${b1 + OVERLAP}% 101%, ${b0}% 101%)`,
            '--from': `${y * 90 * (1 + i * 0.12)}vh`, // where the piece flies in from after the loading screen
        },
    };
});

const hero = ref<HTMLElement>();
const slab = ref<HTMLElement>();
const pieceEls = ref<HTMLElement[]>([]);
let pointer = -1; // 0..1 across the slab, -1 when away
let request = 0;
let observer: IntersectionObserver | null = null;
const push = DRIFT.map(() => 0);

function onPointer(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || !slab.value) return;
    const box = slab.value.getBoundingClientRect();
    pointer = (e.clientX - box.left) / box.width;
}

function frame(now: number) {
    const scrolled = Math.min(1, window.scrollY / (window.innerHeight * 0.8));
    pieceEls.value.forEach((el, i) => {
        const near = pointer < 0 ? 0 : Math.max(0, 1 - Math.abs(pointer - PIECES[i]!.middle) * 3.2) * 16;
        push[i]! += (near - push[i]!) * 0.12;
        const idle = (Math.sin(now / 1700 + i * 1.9) + 1) * 1.1;
        const distance = scrolled * 90 + push[i]! + idle;
        el.style.transform = `translate3d(${DRIFT[i]![0] * distance * 0.7}px, ${DRIFT[i]![1] * distance}px, 0)`;
    });
    request = requestAnimationFrame(frame);
}

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Only runs while the hero is on screen.
    observer = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(request);
        if (entry?.isIntersecting) request = requestAnimationFrame(frame);
    });
    observer.observe(hero.value!);
});

onUnmounted(() => {
    observer?.disconnect();
    cancelAnimationFrame(request);
});
</script>

<style scoped>
.hero {
    min-height: 100svh;
    display: grid;
    grid-template-rows: 1fr auto;
    gap: clamp(20px, 3vw, 36px);
    padding: 72px var(--gutter) clamp(20px, 3vw, 36px);
}

.slab {
    position: relative;
    min-height: 320px;
    container-type: size;
}

.face {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    /* As large as the slab allows, in both directions */
    font-size: min(calc(100cqw / 4.2), calc(100cqh / 1.6));
    font-weight: 850;
    font-stretch: 125%;
    line-height: 0.79;
    letter-spacing: -0.045em;
    white-space: nowrap;
    padding-left: 0.09em;
}

h1.face {
    color: transparent;
}

.piece {
    background-color: var(--ink);
    color: var(--paper);
    /* --enter goes 0 to 1 while the loading screen opens; without it the slab is simply whole */
    translate: 0 calc(var(--from) * (1 - var(--enter, 1)));
    will-change: transform;
}

.under {
    display: grid;
    grid-template-columns: 3fr 6fr auto;
    gap: 16px 32px;
    align-items: end;
}

.role {
    max-width: 21ch;
    font-weight: 700;
    line-height: 1.25;
}

.keep {
    white-space: nowrap;
}

.intro {
    max-width: 46ch;
    font-size: clamp(17px, 1.45vw, 21px);
    line-height: 1.4;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

@media only screen and (max-width: 760px) {
    /* Narrow letters, so the name still fills the block on a phone */
    .face {
        justify-content: flex-end;
        padding-bottom: 0.12em;
        font-size: min(calc(100cqw / 2.36), calc(100cqh / 1.75));
        font-weight: 900;
        font-stretch: 62%;
        line-height: 0.8;
        letter-spacing: -0.03em;
    }

    .under {
        grid-template-columns: 1fr;
    }

    .role {
        max-width: none;
    }

    .actions .btn {
        flex: 1;
    }
}
</style>
