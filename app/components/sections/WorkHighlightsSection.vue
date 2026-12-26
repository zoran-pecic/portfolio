<template>
    <section id="work" aria-label="Work highlights">
        <div ref="scene" class="scene">
            <div class="stage">
                <div class="stage-head">
                    <h2>EnergySage</h2>
                    <p>
                        Marketplace for solar panels, inverters, batteries and EV chargers. Decoupling the
                        monolith into services: equipment, quoting, messaging, campaigns, onboarding.
                    </p>
                </div>
                <ul class="blocks" aria-hidden="true">
                    <li v-for="service in services" :key="service" ref="blockEls"><span>{{ service }}</span></li>
                </ul>
            </div>
        </div>

        <div class="more">
            <p class="more-note">Proprietary platforms I have built and led. Closed source, so no links.</p>
            <ul class="more-list">
                <li v-for="project in projects" :key="project.title">
                    <h3>{{ project.title }}</h3>
                    <p>{{ project.description }}</p>
                    <p class="muted">{{ project.company }}. {{ project.tags.join(', ') }}</p>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup lang="ts">
/** EnergySage first: one block that splits into its services while you scroll past. */
import { onMounted, onUnmounted, ref } from 'vue';

const services = ['Equipment', 'Quoting', 'Messaging', 'Campaigns', 'Onboarding'];
const DROP = [-34, 26, -14, 40, -26]; // px each block ends up above or below the line

const projects = [
    {
        title: 'Starzone',
        company: 'Mindnow / Holycode',
        description: 'Event ticketing platform built for the biggest Swiss mobile provider.',
        tags: ['Django', 'E-commerce', 'GCP'],
    },
    {
        title: 'Ash',
        company: 'Mindnow / Holycode',
        description: 'E-commerce platform for meat products in Germany, with complex data integrations.',
        tags: ['Django', 'Celery', 'Integrations'],
    },
    {
        title: 'Clanq',
        company: 'Mindnow / Holycode',
        description: 'Coupon and cashback platform with a mobile app. Cashback from partner stores goes into savings funds for the users\' kids.',
        tags: ['FastAPI', 'Cloud Functions', 'Mobile'],
    },
    {
        title: 'Thömus, Bikes of Switzerland',
        company: 'Mindnow / Holycode',
        description: 'Online bike configurator for the Swiss manufacturer, with Mollie and PayPal payment integrations.',
        tags: ['Django', 'Payments', 'Configurator'],
    },
    {
        title: 'Auction Platform',
        company: 'Mindnow / Holycode',
        description: 'Real-estate auction platform for apartments in Italy.',
        tags: ['Django', 'Docker', 'CI/CD'],
    },
    {
        title: 'Gernix',
        company: 'Mapp / Miticon',
        description: 'Marketing platform for triggering campaigns across mobile and other devices.',
        tags: ['Angular', 'AWS', 'Dashboards'],
    },
];

const scene = ref<HTMLElement>();
const blockEls = ref<HTMLElement[]>([]);
let queued = false;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

function update() {
    queued = false;
    if (!scene.value) return;
    const box = scene.value.getBoundingClientRect();
    const height = window.innerHeight;
    if (box.top > height * 1.5 || box.bottom < -height) return;
    const progress = clamp(((height * 0.1 - box.top) / (box.height - height)) * 1.25);
    const stacked = window.innerWidth <= 760;
    blockEls.value.forEach((el, i) => {
        const open = ease(clamp((progress - 0.08 - i * 0.06) / 0.54));
        const side = i - 2;
        el.style.transform = stacked
            ? `translate3d(${side % 2 ? open * 14 : open * -4}px, ${side * open * 14}px, 0)`
            : `translate3d(${side * open * 18}px, ${DROP[i]! * open}px, 0)`;
        (el.firstElementChild as HTMLElement).style.opacity = String(clamp((open - 0.55) / 0.45));
    });
}

function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
}

onMounted(() => {
    // Reduced motion: the blocks stay apart (see the CSS) and nothing is pinned.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
});

onUnmounted(() => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
});
</script>

<style scoped>
.scene {
    height: 260vh;
}

.stage {
    position: sticky;
    top: 0;
    height: 100svh;
    display: grid;
    grid-template-rows: auto 1fr;
    gap: clamp(24px, 5vh, 56px);
    padding: clamp(76px, 11vh, 110px) clamp(56px, 6vw, 96px) clamp(48px, 9vh, 96px);
    overflow: hidden;
}

.stage-head {
    display: grid;
    grid-template-columns: 6fr 5fr;
    gap: 12px 40px;
    align-items: end;
}

.stage-head h2 {
    font-size: clamp(36px, 6.4vw, 104px);
}

.stage-head p {
    font-size: clamp(17px, 1.35vw, 20px);
    line-height: 1.4;
}

.blocks {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr 1fr 1.2fr 0.9fr;
}

.blocks li {
    display: flex;
    align-items: flex-end;
    margin-right: -1px; /* one solid block until it splits */
    padding: clamp(12px, 1.4vw, 22px);
    background-color: var(--ink);
    color: var(--paper);
    will-change: transform;
}

.blocks span {
    font-size: clamp(17px, 1.75vw, 28px);
    font-weight: 750;
    font-stretch: 112%;
    line-height: 1;
    letter-spacing: -0.03em;
}

.more {
    padding: clamp(56px, 8vw, 120px) var(--gutter);
}

.more-note {
    max-width: 30ch;
    margin-bottom: clamp(40px, 6vw, 88px);
    font-size: clamp(20px, 2vw, 28px);
    font-weight: 500;
    line-height: 1.3;
}

.more-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(36px, 5vw, 72px) clamp(28px, 6vw, 96px);
}

.more-list li:nth-child(even) {
    transform: translateY(clamp(0px, 4vw, 64px));
}

.more-list h3 {
    margin-bottom: 14px;
    font-size: clamp(24px, 2.9vw, 46px);
    font-stretch: 120%;
    line-height: 1;
    letter-spacing: -0.04em;
}

.more-list p {
    max-width: 46ch;
}

.more-list .muted {
    margin-top: 8px;
}

@media only screen and (max-width: 760px) {
    .scene {
        height: 220vh;
    }

    .stage {
        padding: 76px 30px 48px var(--gutter);
    }

    .stage-head {
        grid-template-columns: 1fr;
    }

    .stage-head h2 {
        font-size: 12.4vw;
    }

    .blocks {
        grid-template-columns: 1fr;
        grid-template-rows: 1.2fr 0.8fr 1fr 1.1fr 0.9fr;
    }

    .blocks li {
        align-items: center;
        margin: 0 0 -1px;
    }

    .blocks span {
        font-size: 23px;
    }

    .more-list {
        grid-template-columns: 1fr;
    }

    .more-list li:nth-child(even) {
        transform: none;
        padding-left: 18vw;
    }
}

@media (prefers-reduced-motion: reduce) {
    .scene {
        height: auto;
    }

    .stage {
        position: static;
    }

    .blocks {
        gap: 18px;
    }
}
</style>
