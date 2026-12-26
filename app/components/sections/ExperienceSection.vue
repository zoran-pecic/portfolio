<template>
    <section id="experience" class="experience">
        <h2>Experience</h2>
        <ol aria-label="Career timeline">
            <li v-for="item in timeline" :key="item.company" class="entry">
                <p class="entry-period">{{ item.period }}</p>
                <div>
                    <h3 class="entry-role">{{ item.role }}</h3>
                    <p class="entry-company">{{ item.company }}</p>
                </div>
                <p>{{ item.description }}</p>
            </li>
        </ol>
    </section>
</template>

<script setup lang="ts">
import type { Experience } from '@/types/Experience';

const timeline: Experience[] = [
    {
        company: 'EnergySage / Schneider Electric hub',
        role: 'Team Lead',
        period: '2023 to present',
        description: 'Leading engineers building the platform that connects consumers with clean energy. Progressed from Software Engineer to Senior to Team Lead. Python, Django, Vue, PostgreSQL, Celery, GCP.',
    },
    {
        company: 'mindnow AG / Holycode',
        role: 'Backend Developer',
        period: '2021 to 2023',
        description: 'Built backend services for specialised e-commerce platforms. Complex data integrations, Celery task queues, Docker deployments and CI/CD pipelines.',
    },
    {
        company: 'Mapp Digital / Miticon',
        role: 'Software Engineer',
        period: '2019 to 2021',
        description: 'Developed marketing platform interfaces with Angular. Dynamic dashboards, data visualisations and enterprise client solutions.',
    },
    {
        company: 'University of Nis',
        role: 'BE Computer Science',
        period: '2014 to 2018',
        description: 'Bachelor of Engineering in Computer Science. Exchange semester at Malardalen University, Vasteras, Sweden.',
    },
]
</script>

<style scoped>
.experience {
    padding: clamp(80px, 11vw, 170px) var(--gutter) clamp(40px, 6vw, 90px);
}

.experience h2 {
    margin-bottom: clamp(36px, 5vw, 72px);
}

.entry {
    display: grid;
    grid-template-columns: 5fr 4fr 5fr;
    gap: 8px 32px;
    padding-bottom: clamp(36px, 4.4vw, 68px);
}

.entry-period {
    font-size: clamp(24px, 2.7vw, 42px);
    font-weight: 800;
    font-stretch: 75%;
    line-height: 1;
    letter-spacing: -0.02em;
}

.entry-role {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.25;
}

.entry-company {
    color: var(--muted);
}

@media only screen and (max-width: 760px) {
    .entry {
        grid-template-columns: 1fr;
    }
}
</style>
