// BIRDFLASH · 10.10.2026 — correção de inicialização e interações
// Arquivo independente: inclua no index.html, antes de </body>.
// Substitui o bloco antigo "BIRDFLASH · 10.10.2026" adicionado ao script.js.
(() => {
    'use strict';

    function iniciarBirdflash1010() {
        const root = document.getElementById('oct10-experience');
        if (!root || root.dataset.oct10Ready === 'true') return;
        root.dataset.oct10Ready = 'true';

        // Somente outubro começa aberto — mesmo que agosto/setembro tenham
        // ficado com a classe "active" no HTML original.
        const outubro = root.closest('.month-section[data-month="2026-10"]');
        if (outubro) {
            document.querySelectorAll('.month-section').forEach(mes => {
                const aberto = mes === outubro;
                mes.classList.toggle('active', aberto);
                const cabecalho = mes.querySelector(':scope > .month-header');
                cabecalho?.setAttribute('aria-expanded', String(aberto));
            });
        }

        const stage = root.querySelector('#oct10-stage');
        const progress = root.querySelector('#oct10-progress');
        const points = Array.from(root.querySelectorAll('.oct10-point[data-fragment]'));
        const panels = Array.from(root.querySelectorAll('.oct10-fragment[data-fragment-panel]'));
        const unlock = root.querySelector('#oct10-unlock');
        const openLetter = root.querySelector('#oct10-open-letter');
        const letter = root.querySelector('#oct10-letter');
        const openFinale = root.querySelector('#oct10-open-finale');
        const finale = root.querySelector('#oct10-finale');
        const replay = root.querySelector('#oct10-replay');
        const seen = new Set();
        let activeFragment = null;

        function scrollToSection(element) {
            if (!element) return;
            const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            element.scrollIntoView({
                behavior: reduced ? 'auto' : 'smooth',
                block: 'start'
            });
        }

        function closePanels() {
            panels.forEach(panel => { panel.hidden = true; });
            points.forEach(point => {
                point.classList.remove('is-active');
                point.setAttribute('aria-expanded', 'false');
            });
            activeFragment = null;
            stage?.classList.remove('show-easter');
        }

        function updateProgress() {
            if (progress) progress.textContent = `${seen.size} de 4 pedacinhos descobertos`;
            if (seen.size === points.length && points.length > 0 && unlock) {
                unlock.hidden = false;
                stage?.classList.add('is-whole');
            }
        }

        // Event delegation: funciona mesmo que algum trecho da interface
        // seja inserido/renderizado depois do registro dos eventos.
        root.addEventListener('click', event => {
            const point = event.target.closest('.oct10-point[data-fragment]');
            if (point && root.contains(point)) {
                const id = point.dataset.fragment;
                const wasOpen = activeFragment === id;
                closePanels();
                if (wasOpen) return;

                const panel = root.querySelector(`#oct10-fragment-${id}`);
                if (!panel) return;
                panel.hidden = false;
                activeFragment = id;
                point.classList.add('is-active', 'is-seen');
                point.setAttribute('aria-expanded', 'true');
                stage?.querySelector(`.oct10-thread[data-thread="${id}"]`)?.classList.add('is-lit');
                if (id === '2') stage?.classList.add('show-easter');
                seen.add(id);
                updateProgress();
                window.requestAnimationFrame(() => scrollToSection(panel));
                return;
            }

            const backButton = event.target.closest('[data-return-to-universe]');
            if (backButton && root.contains(backButton)) {
                closePanels();
                scrollToSection(stage);
            }
        });

        openLetter?.addEventListener('click', () => {
            if (!letter) return;
            letter.hidden = false;
            openLetter.setAttribute('aria-expanded', 'true');
            openLetter.hidden = true;
            window.requestAnimationFrame(() => scrollToSection(letter));
        });

        function playFinalAnimation() {
            if (!finale) return;
            finale.classList.remove('is-playing');
            void finale.offsetWidth; // reinicia os keyframes ao repetir
            finale.classList.add('is-playing');
        }

        openFinale?.addEventListener('click', () => {
            if (!finale) return;
            finale.hidden = false;
            openFinale.setAttribute('aria-expanded', 'true');
            openFinale.hidden = true;
            window.requestAnimationFrame(() => {
                playFinalAnimation();
                scrollToSection(finale);
            });
        });

        replay?.addEventListener('click', () => {
            playFinalAnimation();
            scrollToSection(root.querySelector('#oct10-distance'));
        });
    }

    // Não perde o DOMContentLoaded caso o arquivo execute após o evento.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarBirdflash1010, { once: true });
    } else {
        iniciarBirdflash1010();
    }
})();
