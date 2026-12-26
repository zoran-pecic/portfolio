<template>
    <section id="what-i-do" class="layers">
        <h2>What I do</h2>
        <div v-for="skill in skills" :key="skill.name" class="layer">
            <h3>{{ skill.name }}</h3>
            <p>{{ skill.text }}</p>
        </div>
    </section>
</template>

<script setup lang="ts">
const skills = [
    {
        name: 'Leadership',
        text: 'Running an engineering team: planning, mentoring, code review, and keeping delivery predictable across teams and companies.',
    },
    {
        name: 'Backend',
        text: 'Python, Django and FastAPI. API design, splitting monoliths into services, and async pipelines with Celery.',
    },
    {
        name: 'Frontend',
        text: 'Vue, Nuxt, Angular and TypeScript. SPA, SSG and SSR apps: marketplaces, dashboards and customer-facing UI.',
    },
    {
        name: 'Cloud and delivery',
        text: 'AWS (Lambda, DynamoDB, OpenSearch) and GCP. Docker, CI/CD pipelines, and observability with Sentry and Datadog.',
    },
];
</script>

<style scoped>
.layers h2 {
    padding: 0 var(--gutter) 32px;
}

/* Full-width layers of the same block, darker with depth */
.layer {
    display: grid;
    grid-template-columns: 7fr 5fr;
    gap: 12px 32px;
    align-items: center;
    padding: clamp(24px, 3.4vw, 52px) var(--gutter);
    color: var(--white);
    background-color: var(--ink-deep);
    transition: padding-left 0.45s var(--easing);
}

.layer:nth-of-type(1) {
    background-color: #5F5F5E;
}

.layer:nth-of-type(2) {
    background-color: #474747;
}

.layer:nth-of-type(3) {
    background-color: #2F2F2F;
}

.layer h3 {
    font-size: clamp(28px, 5.2vw, 84px);
    font-stretch: 125%;
    line-height: 0.95;
    letter-spacing: -0.045em;
}

.layer p {
    max-width: 46ch;
}

@media (hover: hover) {
    .layer:hover {
        padding-left: calc(var(--gutter) + 28px);
    }
}

@media only screen and (max-width: 760px) {
    .layer {
        grid-template-columns: 1fr;
    }

    .layer h3 {
        font-size: 11.6vw;
    }
}
</style>
