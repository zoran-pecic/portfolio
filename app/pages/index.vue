<template>
    <MotionConfig reduced-motion="user">
        <a href="#main-content" class="skip-to-content">Skip to main content</a>
        <Header/>
        <main id="main-content">
            <IntroSection/>
            <AboutSection/>
            <WhatIDoSection/>
            <WorkHighlightsSection/>
            <FeaturedProjectsSection/>
            <ExperienceSection/>
            <TechStack/>
        </main>
        <Footer/>
        <ScrollToTop/>
        <ScrollProgress/>
    </MotionConfig>
</template>

<script setup lang="ts">
// The loading screen has to cover the page before Vue arrives, so its code goes straight into the HTML.
if (import.meta.server) {
    const { default: loadingScreen } = await import('~/loading/loading-screen.js?raw');
    useHead({ script: [{ innerHTML: loadingScreen, tagPosition: 'bodyOpen' }] });
}
</script>

<style scoped>
.skip-to-content {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 9999;
    padding: 8px 16px;
    background-color: var(--white);
    color: var(--ink);
    font-size: 0.85rem;
    text-decoration: none;
    border-radius: 0 0 4px 0;
}

.skip-to-content:focus {
    left: 0;
}
</style>
