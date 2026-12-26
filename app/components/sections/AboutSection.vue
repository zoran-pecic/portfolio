<template>
    <section id="about" class="about">
        <div class="about-photo">
            <img src="/images/kujzo.webp" alt="Portrait of Zoran Pecić" width="630" height="630" loading="lazy">
        </div>
        <div class="about-text">
            <h2>About</h2>
            <p class="about-lead">
                I'm a backend-focused full-stack developer and team lead based in Belgrade, Serbia.
                Over the past {{ yearsOfExperience }}+ years I've built e-commerce platforms,
                marketing automation tools and data-heavy backend systems with Python, Django and FastAPI.
            </p>
            <p class="about-more">
                Today I lead a team at EnergySage, a Schneider Electric hub, working on the
                platform that connects consumers with clean energy. I care about clean architecture,
                systems that scale, and helping engineers grow.
            </p>
        </div>
    </section>
</template>

<script setup lang="ts">
const yearsOfExperience = useYearsOfExperience();
</script>

<style scoped>
.about {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: clamp(28px, 6vw, 96px);
    align-items: end;
    padding: clamp(80px, 12vw, 180px) var(--gutter);
}

.about-photo {
    padding-top: 12%;
    background-color: var(--ink);
}

.about-photo img {
    width: 100%;
    filter: grayscale(1);
}

.about-lead {
    margin: 36px 0 28px;
    font-size: clamp(22px, 2.35vw, 34px);
    font-weight: 500;
    line-height: 1.28;
    letter-spacing: -0.012em;
}

.about-more {
    max-width: 58ch;
}

@media only screen and (max-width: 760px) {
    .about {
        grid-template-columns: 1fr;
    }

    .about-text {
        order: -1;
    }

    .about-photo {
        margin-inline: calc(var(--gutter) * -1);
    }
}
</style>
