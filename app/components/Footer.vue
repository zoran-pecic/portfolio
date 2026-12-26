<template>
    <footer id="contact" class="footer">
        <h2 class="sr-only">Get in touch</h2>
        <p class="footer-text">
            Open to conversations about backend and platform work, team leadership, or anything in between.
        </p>
        <div class="footer-mail">
            <a href="mailto:zoran@pecic.dev">zoran@pecic.dev</a>
        </div>

        <div class="footer-bottom">
            <ul class="footer-links" aria-label="Social links">
                <li v-for="account in accountsList" :key="account.text">
                    <a
                        :href="account.link"
                        class="footer-link link-underline"
                        target="_blank"
                        rel="noopener noreferrer"
                        :aria-label="`${account.text} (opens in new tab)`"
                    >{{ account.text }}</a>
                </li>
            </ul>
            <p>&copy; {{ currentYear }} Zoran Pecić</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear();

const accountsList = [
    { text: 'LinkedIn', link: 'https://www.linkedin.com/in/zoran-pecic-131244155/' },
    { text: 'GitHub', link: 'https://github.com/zoran-pecic' },
]
</script>

<style scoped>
.footer {
    padding: clamp(48px, 7vw, 110px) var(--gutter) 20px;
    background-color: var(--ink);
    color: var(--paper);
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

.footer-text {
    max-width: 34ch;
    font-size: clamp(20px, 2vw, 28px);
    font-weight: 500;
    line-height: 1.3;
}

.footer-mail {
    container-type: inline-size;
    margin: clamp(28px, 5vw, 72px) 0 clamp(24px, 3vw, 40px);
}

/* Fills the width. On hover a line draws itself under the address; the letters stay put. */
.footer-mail a {
    display: inline-block;
    padding-bottom: 0.04em;
    font-size: min(calc(100cqw / 9.05), 260px);
    font-weight: 850;
    font-stretch: 110%;
    line-height: 1.1;
    letter-spacing: -0.05em;
    white-space: nowrap;
    text-decoration: none;
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 max(3px, 0.045em) no-repeat;
    transition: background-size 0.7s var(--easing);
}

.footer-mail a:hover,
.footer-mail a:focus-visible {
    background-size: 100% max(3px, 0.045em);
}

.footer-bottom {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 28px;
    align-items: center;
    justify-content: space-between;
    padding-right: 64px; /* room for the scroll-to-top button */
}

.footer-links {
    display: flex;
    gap: 28px;
}

.footer-link {
    display: inline-block;
    padding-block: 10px;
    background-position: 0 calc(100% - 8px);
}
</style>
