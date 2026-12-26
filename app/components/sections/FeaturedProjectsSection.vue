<template>
    <section id="projects" class="project">
        <figure class="project-figure">
            <img
                src="/images/projects/qr-code-generator.jpg"
                alt="Screenshot of the QR Code Generator web app"
                width="1920"
                height="1110"
                loading="lazy"
            >
        </figure>

        <div class="project-copy">
            <h2>QR Code Generator</h2>
            <div>
                <p>
                    A QR code generator with a FastAPI backend and a Nuxt frontend.
                    Supports WiFi, URL, IPS payment and social-profile codes, with custom colours,
                    shapes and embedded logos.
                </p>
                <p class="project-stack">Python, FastAPI, Nuxt, TypeScript</p>
                <!-- Live link removed: qr-code.pecic.dev no longer resolves. Restore when redeployed. -->
            </div>
        </div>
    </section>
</template>

<style scoped>
.project {
    margin-top: clamp(40px, 7vw, 110px);
    background-color: var(--ink-deep);
    color: var(--paper);
}

/* Black and white, with the screenshot's own black lifted to the section's gray so it has no visible edge */
.project-figure {
    position: relative;
    isolation: isolate;
    overflow: hidden;
}

.project-figure img {
    width: 100%;
    filter: grayscale(1) contrast(1.08);
}

.project-figure::before,
.project-figure::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
}

.project-figure::before {
    background-color: var(--ink-deep);
    mix-blend-mode: lighten;
}

.project-figure::after {
    background-image: linear-gradient(to top, var(--ink-deep), transparent 34%);
}

.project-copy {
    display: grid;
    grid-template-columns: 6fr 5fr;
    gap: 12px 40px;
    padding: clamp(28px, 4vw, 64px) var(--gutter) clamp(44px, 6vw, 88px);
}

.project-stack {
    margin-top: 12px;
    font-size: 15px;
    color: var(--muted-on-dark);
}

@media only screen and (max-width: 760px) {
    .project-copy {
        grid-template-columns: 1fr;
    }

    .project-figure img {
        width: 150%;
        max-width: none;
        margin-left: -25%;
    }
}
</style>
