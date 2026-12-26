<template>
    <section id="tech-stack" class="tech">
        <h2>Tech stack</h2>
        <ul class="tech-list">
            <li v-for="tech in techItems" :key="tech">{{ tech }}</li>
        </ul>
    </section>
</template>

<script setup lang="ts">
const techItems = [
    'Python', 'Django', 'FastAPI', 'JavaScript', 'TypeScript', 'Vue.js', 'Nuxt.js', 'Angular',
    'PostgreSQL', 'Redis', 'Docker', 'Celery', 'Lambda', 'DynamoDB', 'OpenSearch',
];
</script>

<style scoped>
.tech {
    padding: 0 var(--gutter) clamp(80px, 10vw, 150px);
}

.tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0 0.32em;
    margin-top: 32px;
    font-size: clamp(38px, 7.1vw, 116px);
    font-weight: 800;
    font-stretch: 62%;
    line-height: 0.94;
    letter-spacing: -0.02em;
}
</style>
