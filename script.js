async function fetchWeather() {
    try {
        // fetch de Guarulhos
        const resGRU = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-23.4628&longitude=-46.5333&current_weather=true');
        const dataGRU = await resGRU.json();
        const tempGru = document.getElementById('temp-gru');
        if (tempGru) tempGru.textContent = `${Math.round(dataGRU.current_weather.temperature)}°C`;

        // fetch do RN (Mossoró)
        const resRN = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-5.188&longitude=-37.344&current_weather=true');
        const dataRN = await resRN.json();
        const tempRn = document.getElementById('temp-rn');
        if (tempRn) tempRn.textContent = `${Math.round(dataRN.current_weather.temperature)}°C`;
    } catch (error) {
        console.error("Erro ao carregar o clima:", error);
    }
}

fetchWeather();

function updateSunMoon() {
    const hour = new Date().getHours();
    const caption = document.getElementById('weather-caption');
    const icon = document.getElementById('weather-icon');

    if (hour >= 19 || hour < 5) {
        if (caption) caption.textContent = "ainda estamos sob a mesma lua.";
        if (icon) icon.textContent = "🌙";
    } else {
        if (caption) caption.textContent = "ainda estamos sob o mesmo sol.";
        if (icon) icon.textContent = "☀️";
    }
}

updateSunMoon();

document.addEventListener('DOMContentLoaded', () => {

    const intro = document.getElementById('intro-screen');
    if (intro) {
        intro.addEventListener('click', () => {
            document.body.classList.add('revealed');
        });
    }

    // =========================================================
    // BIRDFLASH — NOVA HOME / NOVA ERA
    // =========================================================
    // =========================================================
    // BIRDFLASH - RELATIONSHIP STATE / MONTHLY MILESTONES V2
    // =========================================================

    const relationshipStart =
        new Date(2026, 7, 5);

    relationshipStart.setHours(
        0,
        0,
        0,
        0
    );


    /*
     * Só para testes.
     *
     * Para simular 05.09:
     *
     * const BIRDFLASH_PREVIEW_DATE =
     *     new Date(2026, 8, 5);
     *
     * Antes do deploy:
     *
     * const BIRDFLASH_PREVIEW_DATE = null;
     */

    const BIRDFLASH_PREVIEW_DATE = null;


    /*
     * O milestone do dia 05 é automático.
     *
     * Essa lista guarda somente coisas
     * especiais que você decidiu criar
     * manualmente para determinado mês.
     */

    const monthlyAnniversaryEvents = {
        1: {
            targetMonth: '2026-09',

            targetEntrySelector:
                '.diary-entry:first-child',

            diaryDescription:
                'month one archive · 31 registros esperando por você',

            diaryDate:
                '05.09 · one month of us',

            celebration:
                'gotham',

            gothamText:
                'parece que gotham ficou sabendo do nosso primeiro mês...'
        }
    };


    function getBirdflashToday() {
        const date =
            BIRDFLASH_PREVIEW_DATE
                ? new Date(
                    BIRDFLASH_PREVIEW_DATE
                )
                : new Date();

        date.setHours(
            0,
            0,
            0,
            0
        );

        return date;
    }


    function getRelationshipState() {
        const today =
            getBirdflashToday();


        const days =
            Math.max(
                0,
                Math.floor(
                    (
                        today -
                        relationshipStart
                    ) /
                    86400000
                )
            );


        let completedMonths =
            (
                today.getFullYear() -
                relationshipStart.getFullYear()
            ) * 12 +
            (
                today.getMonth() -
                relationshipStart.getMonth()
            );


        if (
            today.getDate() <
            relationshipStart.getDate()
        ) {
            completedMonths--;
        }


        completedMonths =
            Math.max(
                0,
                completedMonths
            );


        const isMonthlyAnniversary =
            completedMonths > 0 &&
            today.getDate() ===
            relationshipStart.getDate();


        return {
            today,
            days,
            completedMonths,
            isMonthlyAnniversary
        };
    }


    function getMilestoneDate(
        monthNumber
    ) {
        return new Date(
            relationshipStart.getFullYear(),
            relationshipStart.getMonth() +
            monthNumber,
            relationshipStart.getDate()
        );
    }


    function formatBirdflashDate(
        date
    ) {
        return [
            String(
                date.getDate()
            ).padStart(2, '0'),

            String(
                date.getMonth() + 1
            ).padStart(2, '0'),

            date.getFullYear()
        ].join('.');
    }


    function formatMilestoneNumber(
        number
    ) {
        return String(number)
            .padStart(2, '0');
    }


    function updateRelationshipExperience() {
        const state =
            getRelationshipState();


        const monthNumber =
            formatMilestoneNumber(
                state.completedMonths
            );


        const event =
            monthlyAnniversaryEvents[
            state.completedMonths
            ] || null;


        const daysLabel =
            `${state.days} ${state.days === 1
                ? 'dia'
                : 'dias'
            }`;


        document
            .querySelectorAll(
                '[data-relationship-days]'
            )
            .forEach(element => {
                element.textContent =
                    daysLabel;
            });


        const homeView =
            document.getElementById(
                'home-view'
            );

        const normalState =
            document.getElementById(
                'home-relationship-normal'
            );

        const milestoneState =
            document.getElementById(
                'home-milestone-state'
            );

        const milestoneTitle =
            document.getElementById(
                'home-milestone-title'
            );

        const milestoneDays =
            document.getElementById(
                'home-milestone-days'
            );

        const milestoneDates =
            document.getElementById(
                'home-milestone-dates'
            );

        const latestLine =
            document.getElementById(
                'home-latest-line'
            );

        const latestTitle =
            document.getElementById(
                'home-latest-title'
            );

        const latestDate =
            document.getElementById(
                'home-latest-date'
            );


        const diaryCard =
            document.getElementById(
                'home-diary-card'
            );

        const diaryBadge =
            document.getElementById(
                'home-diary-feature-badge'
            );

        const diaryDescription =
            document.getElementById(
                'home-diary-description'
            );

        const diaryFeatureDate =
            document.getElementById(
                'home-diary-feature-date'
            );


        const gothamMoment =
            document.getElementById(
                'home-gotham-moment'
            );

        const gothamCopy =
            document.getElementById(
                'home-gotham-copy'
            );

        const gothamResult =
            document.getElementById(
                'home-gotham-result'
            );

        const gothamButton =
            document.getElementById(
                'home-gotham-celebrate'
            );


        /*
         * Primeiro restaura tudo
         * para o estado normal.
         */

        homeView
            ?.classList
            .remove(
                'is-anniversary-day'
            );


        if (normalState) {
            normalState.hidden =
                false;
        }


        if (milestoneState) {
            milestoneState.hidden =
                true;
        }


        if (latestLine) {
            latestLine.hidden =
                true;
        }


        if (gothamMoment) {
            gothamMoment.hidden =
                true;

            gothamMoment
                .classList
                .remove(
                    'is-celebrated'
                );
        }


        if (gothamResult) {
            gothamResult.hidden =
                true;
        }


        if (gothamButton) {
            gothamButton.textContent =
                'comemorar com gotham';
        }


        if (diaryCard) {
            diaryCard
                .classList
                .remove(
                    'is-month-featured'
                );
        }


        if (diaryBadge) {
            diaryBadge.hidden =
                true;
        }


        if (diaryDescription) {
            diaryDescription.textContent =
                'músicas, textinhos e pedacinhos dos nossos dias';
        }


        if (diaryFeatureDate) {
            diaryFeatureDate.hidden =
                true;
        }


        /*
         * DIA 05
         */

        if (
            state.isMonthlyAnniversary
        ) {
            homeView
                ?.classList
                .add(
                    'is-anniversary-day'
                );


            if (normalState) {
                normalState.hidden =
                    true;
            }


            if (milestoneState) {
                milestoneState.hidden =
                    false;
            }


            const milestoneDate =
                getMilestoneDate(
                    state.completedMonths
                );


            if (milestoneTitle) {
                milestoneTitle.textContent =
                    `MONTH ${monthNumber} COMPLETE ♡`;
            }


            if (milestoneDays) {
                milestoneDays.textContent =
                    `${state.days} days of being officially yours`;
            }


            if (milestoneDates) {
                milestoneDates.textContent =
                    `${formatBirdflashDate(
                        relationshipStart
                    )} · ${formatBirdflashDate(
                        milestoneDate
                    )}`;
            }


            /*
             * Existe uma entry especial
             * cadastrada para esse mês.
             */

            if (
                event?.targetMonth &&
                diaryCard
            ) {
                diaryCard
                    .classList
                    .add(
                        'is-month-featured'
                    );


                if (diaryBadge) {
                    diaryBadge.hidden =
                        false;
                }


                if (
                    diaryDescription &&
                    event.diaryDescription
                ) {
                    diaryDescription.textContent =
                        event.diaryDescription;
                }


                if (
                    diaryFeatureDate &&
                    event.diaryDate
                ) {
                    diaryFeatureDate.textContent =
                        event.diaryDate;

                    diaryFeatureDate.hidden =
                        false;
                }
            }


            /*
             * Comemoração artesanal.
             * Gotham só existe no month 01.
             */

            if (
                event?.celebration ===
                'gotham' &&
                gothamMoment
            ) {
                gothamMoment.hidden =
                    false;


                if (
                    gothamCopy &&
                    event.gothamText
                ) {
                    gothamCopy.textContent =
                        event.gothamText;
                }
            }


            return;
        }


        /*
         * DIAS NORMAIS
         *
         * O contador continua normal
         * e só fica um registro discreto
         * do milestone mais recente.
         */

        if (
            state.completedMonths > 0 &&
            latestLine
        ) {
            const milestoneDate =
                getMilestoneDate(
                    state.completedMonths
                );


            latestLine.hidden =
                false;


            if (latestTitle) {
                latestTitle.textContent =
                    `month ${monthNumber} ✓`;
            }


            if (latestDate) {
                latestDate.textContent =
                    formatBirdflashDate(
                        milestoneDate
                    );
            }
        }
    }


    updateRelationshipExperience();

    const appViews = [...document.querySelectorAll('.app-view')];
    const viewButtons = document.querySelectorAll('[data-open-view]');

    function openBirdflashView(viewName) {
        const target = appViews.find(view => view.dataset.view === viewName);
        if (!target) return;

        appViews.forEach(view => {
            view.classList.toggle('active', view === target);
        });

        document.body.dataset.birdflashView = viewName;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    viewButtons.forEach(button => {
        button.addEventListener('click', () => openBirdflashView(button.dataset.openView));
    });

    // =========================================================
    // HOME - MONTHLY MILESTONE ACTIONS V2
    // =========================================================

    const homeDiaryCard =
        document.getElementById(
            'home-diary-card'
        );

    const homeGothamMoment =
        document.getElementById(
            'home-gotham-moment'
        );

    const homeGothamButton =
        document.getElementById(
            'home-gotham-celebrate'
        );

    const homeGothamResult =
        document.getElementById(
            'home-gotham-result'
        );


    // Abre diretamente a entry especial no dia 05.

    homeDiaryCard
        ?.addEventListener(
            'click',
            () => {
                const state =
                    getRelationshipState();


                if (
                    !state
                        .isMonthlyAnniversary
                ) {
                    return;
                }


                const event =
                    monthlyAnniversaryEvents[
                    state.completedMonths
                    ];


                if (!event?.targetMonth) {
                    return;
                }


                window.setTimeout(
                    () => {
                        const targetMonth =
                            document.querySelector(
                                `.month-section[data-month="${event.targetMonth}"]`
                            );


                        if (!targetMonth) {
                            return;
                        }


                        document
                            .querySelectorAll(
                                '.month-section'
                            )
                            .forEach(section => {
                                const opening =
                                    section ===
                                    targetMonth;


                                section
                                    .classList
                                    .toggle(
                                        'active',
                                        opening
                                    );


                                const header =
                                    section
                                        .querySelector(
                                            '.month-header'
                                        );


                                header
                                    ?.setAttribute(
                                        'aria-expanded',
                                        opening
                                            ? 'true'
                                            : 'false'
                                    );
                            });


                        const targetEntry =
                            targetMonth
                                .querySelector(
                                    event.targetEntrySelector ||
                                    '.diary-entry:first-child'
                                );


                        if (targetEntry) {
                            targetEntry
                                .classList
                                .add(
                                    'active'
                                );


                            targetEntry
                                .querySelector(
                                    '.accordion-header'
                                )
                                ?.setAttribute(
                                    'aria-expanded',
                                    'true'
                                );
                        }


                        window.setTimeout(
                            () => {
                                targetEntry
                                    ?.scrollIntoView({
                                        behavior:
                                            'smooth',

                                        block:
                                            'start'
                                    });
                            },
                            80
                        );
                    },
                    90
                );
            }
        );


    // =========================================================
    // GOTHAM CELEBRATION
    // =========================================================

    function releaseMonthOneGotham(
        trigger
    ) {
        if (!trigger) return;


        /*
         * Usuários que preferem menos
         * movimento continuam recebendo
         * a mensagem, só não recebem
         * a explosão de morcegos.
         */

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            return;
        }


        const rect =
            trigger.getBoundingClientRect();


        const originX =
            rect.left +
            rect.width / 2;


        const originY =
            rect.top +
            rect.height / 2;


        const symbols = [
            '🦇',
            '🦇',
            '🦇',
            '♡',
            '♡'
        ];


        for (
            let i = 0;
            i < 28;
            i++
        ) {
            const particle =
                document.createElement(
                    'span'
                );


            particle.className =
                'month-one-gotham-particle';


            particle.textContent =
                symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
                ];


            const angle =
                Math.random() *
                Math.PI *
                2;


            const distance =
                95 +
                Math.random() *
                210;


            const tx =
                Math.cos(angle) *
                distance;


            const ty =
                Math.sin(angle) *
                distance;


            const rotation =
                (
                    Math.random() -
                    .5
                ) * 160;


            const size =
                .7 +
                Math.random() *
                .85;


            const duration =
                1150 +
                Math.random() *
                650;


            particle.style.left =
                `${originX}px`;


            particle.style.top =
                `${originY}px`;


            particle.style.setProperty(
                '--tx',
                `${tx}px`
            );


            particle.style.setProperty(
                '--ty',
                `${ty}px`
            );


            particle.style.setProperty(
                '--rot',
                `${rotation}deg`
            );


            particle.style.setProperty(
                '--particle-size',
                `${size}rem`
            );


            particle.style.setProperty(
                '--particle-duration',
                `${duration}ms`
            );


            document.body.appendChild(
                particle
            );


            window.setTimeout(
                () => {
                    particle.remove();
                },
                duration + 120
            );
        }
    }


    homeGothamButton
        ?.addEventListener(
            'click',
            () => {
                releaseMonthOneGotham(
                    homeGothamButton
                );


                homeGothamMoment
                    ?.classList
                    .add(
                        'is-celebrated'
                    );


                if (homeGothamResult) {
                    homeGothamResult.hidden =
                        false;
                }


                homeGothamButton.textContent =
                    'comemorar de novo ♡';
            }
        );

    // =========================================================
    // CARTEIRINHA DA MINHA SHAW
    // =========================================================
    const girlfriendCardTrigger = document.getElementById('girlfriend-card-trigger');
    const girlfriendModal = document.getElementById('girlfriend-modal');
    const girlfriendIdCard = document.getElementById('girlfriend-id-card');
    const girlfriendCloseButtons = document.querySelectorAll('[data-close-girlfriend-card]');

    const girlfriendValidationBlock =
        document.getElementById(
            'girlfriend-id-validation-block'
        );

    const girlfriendLatestValidation =
        document.getElementById(
            'girlfriend-latest-validation'
        );

    const girlfriendLatestValidationLabel =
        document.getElementById(
            'girlfriend-latest-validation-label'
        );

    const girlfriendValidationHistory =
        document.getElementById(
            'girlfriend-validation-history'
        );

    const girlfriendValidationList =
        document.getElementById(
            'girlfriend-validation-list'
        );


    function updateGirlfriendCardMilestones() {
        const state =
            getRelationshipState();


        if (
            state.completedMonths <= 0
        ) {
            if (
                girlfriendValidationBlock
            ) {
                girlfriendValidationBlock.hidden =
                    true;
            }


            if (
                girlfriendValidationHistory
            ) {
                girlfriendValidationHistory.hidden =
                    true;
            }


            return;
        }


        const latestMilestoneDate =
            getMilestoneDate(
                state.completedMonths
            );


        const latestMonth =
            formatMilestoneNumber(
                state.completedMonths
            );


        /*
         * Frente
         */

        if (
            girlfriendValidationBlock
        ) {
            girlfriendValidationBlock.hidden =
                false;
        }


        if (
            girlfriendLatestValidation
        ) {
            girlfriendLatestValidation.textContent =
                `MONTH ${latestMonth} ✓`;
        }


        if (
            girlfriendLatestValidationLabel
        ) {
            girlfriendLatestValidationLabel.textContent =
                `validado ${formatBirdflashDate(
                    latestMilestoneDate
                )}`;
        }


        /*
         * Verso
         */

        if (
            girlfriendValidationHistory
        ) {
            girlfriendValidationHistory.hidden =
                false;
        }


        if (
            girlfriendValidationList
        ) {
            girlfriendValidationList.innerHTML =
                '';


            for (
                let month = 1;
                month <=
                state.completedMonths;
                month++
            ) {
                const stamp =
                    document.createElement(
                        'span'
                    );


                stamp.className =
                    'girlfriend-validation-stamp';


                stamp.textContent =
                    `M${formatMilestoneNumber(
                        month
                    )} ✓`;


                const date =
                    getMilestoneDate(
                        month
                    );


                stamp.title =
                    `validado em ${formatBirdflashDate(
                        date
                    )}`;


                girlfriendValidationList
                    .appendChild(
                        stamp
                    );
            }
        }
    }

    function openGirlfriendCard() {
        if (!girlfriendModal) return;


        updateGirlfriendCardMilestones();


        girlfriendModal.hidden =
            false;


        document.body
            .classList
            .add('modal-open');


        girlfriendIdCard
            ?.classList
            .remove('is-flipped');


        setTimeout(
            () =>
                girlfriendIdCard
                    ?.focus(),
            20
        );
    }

    function closeGirlfriendCard() {
        if (!girlfriendModal) return;
        girlfriendModal.hidden = true;
        document.body.classList.remove('modal-open');
        girlfriendIdCard?.classList.remove('is-flipped');
        girlfriendCardTrigger?.focus();
    }

    girlfriendCardTrigger?.addEventListener('click', openGirlfriendCard);
    girlfriendCloseButtons.forEach(button => button.addEventListener('click', closeGirlfriendCard));
    girlfriendIdCard?.addEventListener('click', () => girlfriendIdCard.classList.toggle('is-flipped'));
    girlfriendIdCard?.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            girlfriendIdCard.classList.toggle('is-flipped');
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && girlfriendModal && !girlfriendModal.hidden) {
            closeGirlfriendCard();
        }
    });

    // =========================================================
    // DUDA I JULIA CODED
    // Cadastro/sincronização agora são tratados em firebase-codeds.js.
    // Mantemos o restante das dinâmicas antigas completamente separado.
    // =========================================================

    const dayHeaders = document.querySelectorAll('.accordion-header');
    const monthSections = document.querySelectorAll('.month-section');

    // The accordions now animate with CSS Grid, so dynamic content no longer needs
    // fixed max-height values. Keeping this helper preserves the existing game calls.
    function refreshAccordion(element) {
        if (!element) return;

        const dayContent = element.classList && element.classList.contains('accordion-content')
            ? element
            : element.closest && element.closest('.accordion-content');
        const monthContent = element.classList && element.classList.contains('month-content')
            ? element
            : element.closest && element.closest('.month-content');

        if (dayContent) dayContent.style.removeProperty('max-height');
        if (monthContent) monthContent.style.removeProperty('max-height');
    }

    // O diário sempre começa aberto na entry mais recente: o maior data-month e,
    // dentro dele, o maior dia no título ("24.12 - quinta-feira"). Entry nova no
    // HTML não precisa de "active".
    function openLatestDiaryEntry() {
        const latestMonth = [...monthSections]
            .filter(section => section.querySelector('.diary-entry'))
            .reduce((latest, section) =>
                !latest || section.dataset.month >= latest.dataset.month ? section : latest, null);
        if (!latestMonth) return;

        const entryDay = entry =>
            parseInt(entry.querySelector('.accordion-header span')?.textContent, 10) || 0;
        const latestEntry = [...latestMonth.querySelectorAll('.diary-entry')]
            .reduce((latest, entry) => entryDay(entry) >= entryDay(latest) ? entry : latest);

        monthSections.forEach(section => {
            section.classList.toggle('active', section === latestMonth);
            section.querySelectorAll('.diary-entry').forEach(entry => {
                entry.classList.toggle('active', entry === latestEntry);
            });
        });
    }

    // Antes dos listeners: o aria-expanded abaixo é lido a partir do "active".
    openLatestDiaryEntry();

    monthSections.forEach(section => {
        const header = section.firstElementChild;
        if (!header || !header.classList.contains('month-header')) return;

        header.setAttribute('aria-expanded', section.classList.contains('active') ? 'true' : 'false');

        header.addEventListener('click', () => {
            const opening = !section.classList.contains('active');

            monthSections.forEach(otherSection => {
                if (otherSection === section) return;
                otherSection.classList.remove('active');
                const otherHeader = otherSection.firstElementChild;
                if (otherHeader && otherHeader.classList.contains('month-header')) {
                    otherHeader.setAttribute('aria-expanded', 'false');
                }
            });

            section.classList.toggle('active', opening);
            header.setAttribute('aria-expanded', opening ? 'true' : 'false');
        });
    });

    dayHeaders.forEach(header => {
        const entry = header.closest('.diary-entry');
        const content = header.nextElementSibling;
        if (!entry || !content || !content.classList.contains('accordion-content')) return;

        header.setAttribute('aria-expanded', entry.classList.contains('active') ? 'true' : 'false');

        header.addEventListener('click', () => {
            const opening = !entry.classList.contains('active');
            entry.classList.toggle('active', opening);
            header.setAttribute('aria-expanded', opening ? 'true' : 'false');
            refreshAccordion(content);
        });
    });

    const pieces = document.querySelectorAll('.draggable-piece');
    const dropZone = document.getElementById('drop-zone');
    const craftingArea = document.getElementById('crafting-area');
    const craftedSong = document.getElementById('crafted-song');
    let piecesInZone = 0;

    function handlePieceAssembled(element) {
        if (dropZone && !dropZone.contains(element)) {
            dropZone.appendChild(element);
            piecesInZone++;

            const text = dropZone.querySelector('.drop-text');
            if (text) text.style.display = 'none';

            if (piecesInZone === 2) {
                craftingArea.style.opacity = '0';
                setTimeout(() => {
                    craftingArea.style.display = 'none';
                    if (craftedSong) {
                        craftedSong.classList.add('revealed-song');
                        refreshAccordion(craftedSong);
                    }
                }, 500);
            }
        }
    }

    pieces.forEach(piece => {
        piece.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handlePieceAssembled(piece);
        }, { passive: false });

        piece.addEventListener('click', () => {
            handlePieceAssembled(piece);
        });

        piece.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', piece.id);
            setTimeout(() => piece.style.opacity = '0.5', 0);
        });

        piece.addEventListener('dragend', () => {
            piece.style.opacity = '1';
        });
    });

    if (dropZone) {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('over');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('over');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('over');

            const id = e.dataTransfer.getData('text/plain');
            const draggableElement = document.getElementById(id);

            if (draggableElement) {
                handlePieceAssembled(draggableElement);
            }
        });
    }

    const batBtn = document.getElementById('bat-signal-btn');
    const gothamNight = document.getElementById('gotham-night');
    const gothamContent = document.getElementById('gotham-content');

    function releaseBats(startX, startY) {
        const batCount = 20;

        for (let i = 0; i < batCount; i++) {
            const bat = document.createElement('div');
            bat.textContent = '🦇';
            bat.classList.add('flying-bat');

            bat.style.left = `${startX}px`;
            bat.style.top = `${startY}px`;

            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 150;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const rot = (Math.random() - 0.5) * 90;

            bat.style.setProperty('--tx', `${tx}px`);
            bat.style.setProperty('--ty', `${ty}px`);
            bat.style.setProperty('--rot', `${rot}deg`);

            document.body.appendChild(bat);

            setTimeout(() => {
                bat.remove();
            }, 1500);
        }
    }

    if (batBtn && gothamNight && gothamContent) {
        batBtn.addEventListener('click', () => {
            const rect = batBtn.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            releaseBats(centerX, centerY);

            batBtn.style.transform = 'scale(1.2)';
            batBtn.style.boxShadow = '0 0 100px rgba(252, 235, 59, 1)';

            setTimeout(() => {
                gothamNight.classList.add('revealed');
                gothamContent.classList.add('illuminated');
            }, 300);
        });
    }

    // 6. LÓGICA DE ORGANIZAR A MENTE NO PAPEL E REVELAR MÚSICA (DIA 22)
    const thoughts = document.querySelectorAll('.draggable-thought');
    const paperZone = document.getElementById('paper-zone');
    const thoughtsContainer = document.getElementById('thoughts-container');
    const songContainer = document.getElementById('organized-thoughts');
    let wordsFilled = 0;

    const ordemCerta = ['confusão', 'palavras', 'clareza'];

    function fillNextBlank(element) {
        if (wordsFilled >= 3) return;

        const wordText = element.id;

        if (wordText !== ordemCerta[wordsFilled]) {
            element.style.transform = 'translateX(-5px)';
            setTimeout(() => element.style.transform = 'translateX(5px)', 100);
            setTimeout(() => element.style.transform = 'translateX(0)', 200);
            return;
        }

        wordsFilled++;

        const blank = document.getElementById(`blank-${wordsFilled}`);
        if (blank) {
            blank.textContent = wordText;
            blank.classList.add('filled');
        }

        element.style.opacity = '0';
        element.style.transform = 'scale(0.5)';
        element.style.pointerEvents = 'none';
        setTimeout(() => element.style.display = 'none', 400);

        if (wordsFilled === 3) {
            // Passo 1: Revela a frase final no papel
            setTimeout(() => {
                if (thoughtsContainer) thoughtsContainer.style.display = 'none';
                if (paperZone) paperZone.classList.add('completed');

                // Passo 2: Espera 2.5s pra ela ler, depois vira o envelope
                setTimeout(() => {
                    if (paperZone) paperZone.classList.add('envelope-mode');

                    // Passo 3: Espera mais 0.8s e desce a música suavemente
                    setTimeout(() => {
                        if (songContainer) {
                            songContainer.classList.add('show');
                            refreshAccordion(songContainer);
                        }
                    }, 800);
                }, 2500);
            }, 600);
        }
    }

    thoughts.forEach(thought => {
        thought.addEventListener('click', (e) => {
            e.preventDefault();
            fillNextBlank(thought);
        });
        thought.addEventListener('touchstart', (e) => {
            e.preventDefault();
            fillNextBlank(thought);
        }, { passive: false });

        thought.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', thought.id);
        });
    });

    if (paperZone) {
        paperZone.addEventListener('dragover', (e) => e.preventDefault());
        paperZone.addEventListener('drop', (e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            const draggableElement = document.getElementById(id);
            if (draggableElement && draggableElement.style.display !== 'none') {
                fillNextBlank(draggableElement);
            }
        });
    }

    // 7. LÓGICA DO CONEXO (DIA 29)
    const conexoCategories = [
        { id: 0, name: "como eu te chamo", words: ["linda", "princesa", "amor", "vida"], colorClass: "cat-0" },
        { id: 1, name: "coisas que me lembram você", words: ["megan", "buffy", "batman", "bellingham"], colorClass: "cat-1" },
        { id: 2, name: "músicas que já te mandei", words: ["peach eyes", "delicate", "softly", "maggots for brains"], colorClass: "cat-2" },
        { id: 3, name: "coisas que eu mais amo em você", words: ["olhinhos", "humor", "forma de pensar", "cuidado"], colorClass: "cat-3" }
    ];

    const conexoGrid = document.getElementById('conexo-grid');
    const conexoSolved = document.getElementById('conexo-solved');
    const conexoReward = document.getElementById('conexo-reward');
    const conexoIntro = document.getElementById('conexo-intro');

    let conexoSelected = [];
    let conexoCount = 0;

    if (conexoGrid) {
        // Passo 1: Juntar todas as 16 palavras e embaralhar
        let conexoWords = [];
        conexoCategories.forEach(cat => {
            cat.words.forEach(word => {
                conexoWords.push({ word: word, catId: cat.id });
            });
        });

        // Embaralha o array aleatoriamente
        conexoWords.sort(() => Math.random() - 0.5);

        // Passo 2: Criar os quadradinhos na tela
        conexoWords.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'conexo-btn';
            btn.textContent = item.word;
            btn.dataset.catId = item.catId;

            btn.addEventListener('click', () => {
                // Se já estiver selecionado, desmarca
                if (btn.classList.contains('selected')) {
                    btn.classList.remove('selected');
                    conexoSelected = conexoSelected.filter(b => b !== btn);
                } else {
                    // Se não, seleciona (máximo de 4)
                    if (conexoSelected.length < 4) {
                        btn.classList.add('selected');
                        conexoSelected.push(btn);
                    }
                }

                // Quando escolher 4, verifica se estão certos
                if (conexoSelected.length === 4) {
                    checkConexoMatch();
                }
            });

            conexoGrid.appendChild(btn);
        });
    }

    function checkConexoMatch() {
        const firstCatId = conexoSelected[0].dataset.catId;

        // Verifica se todas as 4 pecinhas têm o mesmo ID de categoria
        const isMatch = conexoSelected.every(btn => btn.dataset.catId === firstCatId);

        if (isMatch) {
            // Acertou!
            const catInfo = conexoCategories.find(c => c.id == firstCatId);

            // Remove os botões da grade
            conexoSelected.forEach(btn => btn.remove());

            // Cria a barra colorida na área resolvida
            const solvedDiv = document.createElement('div');
            solvedDiv.className = `conexo-category ${catInfo.colorClass}`;
            solvedDiv.innerHTML = `<h3>${catInfo.name}</h3><p>${catInfo.words.join(', ')}</p>`;
            conexoSolved.appendChild(solvedDiv);

            conexoCount++;
            conexoSelected = [];

            // Se resolveu as 4 categorias (Ganhou o jogo)
            // Se resolveu as 4 categorias (Ganhou o jogo)
            if (conexoCount === 4) {
                setTimeout(() => {
                    // 1. Esconde o grid vazio e a introdução do jogo
                    if (conexoGrid) conexoGrid.style.display = 'none';
                    if (conexoIntro) conexoIntro.style.display = 'none';

                    // 2. Modifica o estilo inline diretamente via JS para garantir a revelação
                    if (conexoReward) {
                        conexoReward.style.display = 'block'; // Substitui o 'none' inline

                        // Um micro-atraso para o navegador processar a mudança de display antes de rodar a opacidade
                        setTimeout(() => {
                            conexoReward.style.opacity = '1';
                        }, 50);

                        // 3. Expande o accordion pai para caber o bloco novo
                        refreshAccordion(conexoReward);
                    }
                }, 800);
            }
        } else {
            // Errou! Faz as pecinhas tremerem e desmarca
            conexoSelected.forEach(btn => {
                btn.classList.remove('selected');
                btn.classList.add('error');

                // Tira a classe de erro depois da animação
                setTimeout(() => {
                    btn.classList.remove('error');
                }, 400);
            });
            conexoSelected = [];
        }
    }

    // 8. LÓGICA DO COFRE DA DEDICATÓRIA (DIA 04.07)
    const safeGame0407 = document.getElementById('safe-game-0407');
    const safeDisplay0407 = document.getElementById('safe-display-0407');
    const safeSlots0407 = safeDisplay0407 ? safeDisplay0407.querySelectorAll('.safe-slot') : [];
    const safeKeys0407 = document.querySelectorAll('#safe-keypad-0407 .safe-key');
    const safeClear0407 = document.getElementById('safe-clear-0407');
    const safeFeedback0407 = document.getElementById('safe-feedback-0407');
    const safeReward0407 = document.getElementById('safe-reward-0407');

    const safeCode0407 = ['potiguar', 'sábado', 'júlia', 'música'];
    let safeInput0407 = [];
    let safeUnlocked0407 = false;

    function renderSafeSlots0407() {
        safeSlots0407.forEach((slot, index) => {
            slot.textContent = safeInput0407[index] || '';

            if (safeInput0407[index]) {
                slot.classList.add('filled');
            } else {
                slot.classList.remove('filled');
            }
        });
    }

    function resetSafe0407() {
        safeInput0407 = [];
        renderSafeSlots0407();

        safeKeys0407.forEach(key => {
            key.classList.remove('used');
            key.disabled = false;
        });
    }

    function unlockSafe0407() {
        safeUnlocked0407 = true;

        if (safeFeedback0407) {
            safeFeedback0407.textContent = 'cofre aberto: uma música pra minha potiguar.';
        }

        if (safeGame0407) {
            safeGame0407.classList.add('success');

            setTimeout(() => {
                safeGame0407.classList.add('unlocked');
            }, 500);
        }

        safeKeys0407.forEach(key => {
            key.disabled = true;
        });

        if (safeClear0407) {
            safeClear0407.disabled = true;
            safeClear0407.style.opacity = '0.5';
            safeClear0407.style.cursor = 'default';
        }

        if (safeReward0407) {
            safeReward0407.style.display = 'block';

            setTimeout(() => {
                safeReward0407.classList.add('show');

                refreshAccordion(safeReward0407);
            }, 900);
        }
    }

    function checkSafe0407() {
        const isCorrect = safeCode0407.every((word, index) => word === safeInput0407[index]);

        if (isCorrect) {
            unlockSafe0407();
        } else {
            if (safeFeedback0407) {
                safeFeedback0407.textContent = 'senha incorreta... tenta de novo, meu amor.';
            }

            if (safeGame0407) {
                safeGame0407.classList.add('error');
            }

            setTimeout(() => {
                if (safeGame0407) {
                    safeGame0407.classList.remove('error');
                }

                if (safeFeedback0407) {
                    safeFeedback0407.textContent = 'dica: toque nas palavras na ordem das pistas.';
                }

                resetSafe0407();
            }, 850);
        }
    }

    if (safeKeys0407.length) {
        safeKeys0407.forEach(key => {
            key.addEventListener('click', () => {
                if (safeUnlocked0407) return;
                if (safeInput0407.length >= 4) return;

                const selectedWord = key.dataset.word;

                safeInput0407.push(selectedWord);
                key.classList.add('used');
                key.disabled = true;

                renderSafeSlots0407();

                if (safeInput0407.length === 4) {
                    setTimeout(() => {
                        checkSafe0407();
                    }, 250);
                }
            });
        });
    }

    if (safeClear0407) {
        safeClear0407.addEventListener('click', () => {
            if (safeUnlocked0407) return;

            resetSafe0407();

            if (safeFeedback0407) {
                safeFeedback0407.textContent = 'dica: toque nas palavras na ordem das pistas.';
            }
        });
    }

    // 9. LÓGICA DO JARDIM DAS REAFIRMAÇÕES (DIA 10.07)
    const honeybeeGame1007 = document.getElementById('honeybee-game-1007');
    const honeybeeFlowers1007 = document.querySelectorAll('#honeybee-flowers-1007 .honeybee-flower');
    const honeybeeProgress1007 = document.querySelectorAll('#honeybee-progress-1007 span');
    const honeybeeHive1007 = document.getElementById('honeybee-hive-1007');
    const honeybeeFinal1007 = document.getElementById('honeybee-final-1007');
    const honeybeeReward1007 = document.getElementById('honeybee-reward-1007');
    const honeybeeInstruction1007 = document.getElementById('honeybee-instruction-1007');
    let honeybeeOpened1007 = 0;
    let honeybeeUnlocked1007 = false;

    function expandHoneybeeAccordion1007(extraHeight = 0) {
        refreshAccordion(honeybeeGame1007, extraHeight);
    }

    function bounceHoneybee1007() {
        if (!honeybeeGame1007) return;

        honeybeeGame1007.classList.remove('bee-bounce');
        void honeybeeGame1007.offsetWidth;
        honeybeeGame1007.classList.add('bee-bounce');

        setTimeout(() => {
            honeybeeGame1007.classList.remove('bee-bounce');
        }, 450);
    }

    function revealHoneybeeReward1007() {
        if (honeybeeUnlocked1007) return;
        honeybeeUnlocked1007 = true;

        if (honeybeeHive1007) {
            honeybeeHive1007.classList.add('full');
        }

        if (honeybeeInstruction1007) {
            honeybeeInstruction1007.textContent = 'prontinho. colmeia cheia do mel do amor :D.';
        }

        setTimeout(() => {
            if (honeybeeFinal1007) {
                honeybeeFinal1007.style.display = 'block';

                requestAnimationFrame(() => {
                    honeybeeFinal1007.classList.add('show');
                    expandHoneybeeAccordion1007(600);
                });
            }
        }, 500);

        setTimeout(() => {
            if (honeybeeReward1007) {
                honeybeeReward1007.style.display = 'block';

                requestAnimationFrame(() => {
                    honeybeeReward1007.classList.add('show');
                    expandHoneybeeAccordion1007(1200);
                });
            }
        }, 1700);
    }

    if (honeybeeFlowers1007.length) {
        honeybeeFlowers1007.forEach(flower => {
            flower.addEventListener('click', () => {
                if (flower.classList.contains('bloomed')) return;

                flower.classList.add('bloomed');
                flower.setAttribute('aria-pressed', 'true');
                honeybeeOpened1007++;

                const currentDot = honeybeeProgress1007[honeybeeOpened1007 - 1];
                if (currentDot) currentDot.classList.add('filled');

                bounceHoneybee1007();
                expandHoneybeeAccordion1007(350);

                if (honeybeeInstruction1007 && honeybeeOpened1007 < honeybeeFlowers1007.length) {
                    const remaining = honeybeeFlowers1007.length - honeybeeOpened1007;
                    honeybeeInstruction1007.textContent = remaining === 1
                        ? 'falta só uma florzinha pra completar a colmeia.'
                        : `mais ${remaining} florzinhas e a promessa aparece.`;
                }

                if (honeybeeOpened1007 === honeybeeFlowers1007.length) {
                    revealHoneybeeReward1007();
                }
            });
        });
    }

    // 10. CONTEXTO PERSONALIZADO (DIA 22.07)
    const contextGame2207 = document.getElementById('context-game-2207');
    const contextForm2207 = document.getElementById('context-form-2207');
    const contextInput2207 = document.getElementById('context-input-2207');
    const contextSubmit2207 = document.getElementById('context-submit-2207');
    const contextFeedback2207 = document.getElementById('context-feedback-2207');
    const contextAttempts2207 = document.getElementById('context-attempts-2207');
    const contextBest2207 = document.getElementById('context-best-2207');
    const contextHint2207 = document.getElementById('context-hint-2207');
    const contextHints2207 = document.getElementById('context-hints-2207');
    const contextGuesses2207 = document.getElementById('context-guesses-2207');
    const contextWin2207 = document.getElementById('context-win-2207');
    const contextReward2207 = document.getElementById('context-reward-2207');
    const contextReview2207 = document.getElementById('context-review-2207');
    const contextReviewToggle2207 = document.getElementById('context-review-toggle-2207');
    const contextReviewLabel2207 = document.getElementById('context-review-label-2207');

    const contextWords2207 = [
        { word: "minha", rank: 1 },
        { word: "júlia", rank: 2, aliases: ["julia"] },
        { word: "princesa", rank: 3 },
        { word: "vida", rank: 4 },
        { word: "amor", rank: 5 },
        { word: "linda", rank: 6 },
        { word: "você", rank: 7, aliases: ["voce", "vc"] },
        { word: "mulher", rank: 8 },
        { word: "namorada", rank: 9 },
        { word: "gatinha", rank: 10 },
        { word: "meu", rank: 11 },
        { word: "sua", rank: 12 },
        { word: "nossa", rank: 13 },
        { word: "querida", rank: 14 },
        { word: "bebê", rank: 15, aliases: ["bebe"] },
        { word: "paixão", rank: 16, aliases: ["paixao"] },
        { word: "apaixonada", rank: 17 },
        { word: "carinho", rank: 18 },
        { word: "beijo", rank: 19, aliases: ["beijos"] },
        { word: "abraço", rank: 20, aliases: ["abraco", "abraços", "abracos"] },
        { word: "namoro", rank: 21 },
        { word: "aliança", rank: 22, aliases: ["alianca"] },
        { word: "saudade", rank: 23 },
        { word: "cuidado", rank: 24 },
        { word: "coração", rank: 25, aliases: ["coracao", "corações", "coracoes"] },
        { word: "sentimento", rank: 26, aliases: ["sentimentos"] },
        { word: "ciúme", rank: 27, aliases: ["ciume"] },
        { word: "ciúmes", rank: 28, aliases: ["ciumes"] },
        { word: "potiguar", rank: 29 },
        { word: "mossoró", rank: 30, aliases: ["mossoro"] },
        { word: "guarulhos", rank: 31 },
        { word: "distância", rank: 32, aliases: ["distancia"] },
        { word: "encontro", rank: 33, aliases: ["encontros"] },
        { word: "coragem", rank: 34 },
        { word: "medo", rank: 35 },
        { word: "demais", rank: 36 },
        { word: "grudenta", rank: 37 },
        { word: "emocionada", rank: 38 },
        { word: "irmã", rank: 39, aliases: ["irma"] },
        { word: "betinhas", rank: 40, aliases: ["betinha"] },
        { word: "cunhado", rank: 41 },
        { word: "amiga", rank: 42 },
        { word: "amizade", rank: 43 },
        { word: "mensagem", rank: 44, aliases: ["mensagens"] },
        { word: "dm", rank: 45, aliases: ["direct", "direct message"] },
        { word: "flerte", rank: 46, aliases: ["flertar", "flertes"] },
        { word: "tweet", rank: 47, aliases: ["tuíte", "tuite"] },
        { word: "twitter", rank: 48, aliases: ["x"] },
        { word: "outubro", rank: 49 },
        { word: "aniversário", rank: 50, aliases: ["aniversario"] },
        { word: "vinte", rank: 51, aliases: ["20"] },
        { word: "vinte e um", rank: 52, aliases: ["21"] },
        { word: "abril", rank: 53 },
        { word: "birdflash", rank: 54 },
        { word: "robin", rank: 55 },
        { word: "batman", rank: 56 },
        { word: "megan", rank: 57 },
        { word: "katseye", rank: 58 },
        { word: "bellingham", rank: 59 },
        { word: "real madrid", rank: 60, aliases: ["real"] },
        { word: "vasco", rank: 61 },
        { word: "flamengo", rank: 62 },
        { word: "futebol", rank: 63 },
        { word: "plato", rank: 64 },
        { word: "ludo", rank: 65 },
        { word: "vela", rank: 66 },
        { word: "cama", rank: 67 },
        { word: "presente", rank: 68, aliases: ["presentes"] },
        { word: "música", rank: 69, aliases: ["musica", "músicas", "musicas"] },
        { word: "spotify", rank: 70 },
        { word: "texto", rank: 71, aliases: ["textinho", "textos"] },
        { word: "palavra", rank: 72, aliases: ["palavras"] },
        { word: "afirmação", rank: 73, aliases: ["afirmacao", "afirmações", "afirmacoes"] },
        { word: "paraíso", rank: 74, aliases: ["paraiso", "paradise"] },
        { word: "verão", rank: 75, aliases: ["verao", "summer"] },
        { word: "lover", rank: 76, aliases: ["amante"] },
        { word: "memória", rank: 77, aliases: ["memoria", "memórias", "memorias"] },
        { word: "dias", rank: 78, aliases: ["dia"] },
        { word: "sorte", rank: 79 },
        { word: "destino", rank: 80 },
        { word: "coincidência", rank: 81, aliases: ["coincidencia", "coincidências", "coincidencias"] },
        { word: "rainha", rank: 82 },
        { word: "garota", rank: 83 },
        { word: "menina", rank: 84 },
        { word: "casal", rank: 85 },
        { word: "relacionamento", rank: 86 },
        { word: "rio grande do norte", rank: 87, aliases: ["rn"] },
        { word: "são paulo", rank: 88, aliases: ["sao paulo", "sp"] },
        { word: "nordeste", rank: 89 },
        { word: "sudeste", rank: 90 },
        { word: "afeto", rank: 91 },
        { word: "ternura", rank: 92 },
        { word: "romance", rank: 93 },
        { word: "desejo", rank: 94 },
        { word: "admiração", rank: 95, aliases: ["admiracao"] },
        { word: "confiança", rank: 96, aliases: ["confianca"] },
        { word: "segurança", rank: 97, aliases: ["seguranca"] },
        { word: "conforto", rank: 98 },
        { word: "felicidade", rank: 99 },
        { word: "alegria", rank: 100 },
        { word: "intensidade", rank: 101 },
        { word: "conexão", rank: 102, aliases: ["conexao"] },
        { word: "proximidade", rank: 103 },
        { word: "companheira", rank: 104 },
        { word: "parceira", rank: 105 },
        { word: "união", rank: 106, aliases: ["uniao"] },
        { word: "compromisso", rank: 107 },
        { word: "futuro", rank: 108 },
        { word: "sempre", rank: 109 },
        { word: "eternidade", rank: 110 },
        { word: "vontade", rank: 111 },
        { word: "apego", rank: 112 },
        { word: "reciprocidade", rank: 113 },
        { word: "intimidade", rank: 114 },
        { word: "química", rank: 115, aliases: ["quimica"] },
        { word: "encanto", rank: 116 },
        { word: "sorriso", rank: 117 },
        { word: "olhar", rank: 118 },
        { word: "olhos", rank: 119, aliases: ["olho"] },
        { word: "voz", rank: 120 },
        { word: "cheiro", rank: 121 },
        { word: "toque", rank: 122 },
        { word: "colo", rank: 123 },
        { word: "mimo", rank: 124, aliases: ["mimos"] },
        { word: "surpresa", rank: 125 },
        { word: "carta", rank: 126, aliases: ["cartinha"] },
        { word: "poema", rank: 127 },
        { word: "dedicação", rank: 128, aliases: ["dedicacao"] },
        { word: "promessa", rank: 129 },
        { word: "sonho", rank: 130, aliases: ["sonhos"] },
        { word: "liberdade", rank: 131 },
        { word: "verdade", rank: 132 },
        { word: "honestidade", rank: 133 },
        { word: "calma", rank: 134 },
        { word: "paz", rank: 135 },
        { word: "proteção", rank: 136, aliases: ["protecao"] },
        { word: "presença", rank: 137, aliases: ["presenca"] },
        { word: "companhia", rank: 138 },
        { word: "pertinho", rank: 139, aliases: ["perto"] },
        { word: "juntas", rank: 140, aliases: ["junta"] },
        { word: "pessoa", rank: 141, aliases: ["pessoas"] },
        { word: "alguém", rank: 142, aliases: ["alguem"] },
        { word: "família", rank: 143, aliases: ["familia"] },
        { word: "mãe", rank: 144, aliases: ["mae"] },
        { word: "pai", rank: 145 },
        { word: "irmão", rank: 146, aliases: ["irmao"] },
        { word: "prima", rank: 147 },
        { word: "primo", rank: 148 },
        { word: "tia", rank: 149 },
        { word: "tio", rank: 150 },
        { word: "amigo", rank: 151, aliases: ["amigos"] },
        { word: "melhor amiga", rank: 152 },
        { word: "colega", rank: 153, aliases: ["colegas"] },
        { word: "conhecida", rank: 154 },
        { word: "parceiras", rank: 155 },
        { word: "garotas", rank: 156 },
        { word: "mulheres", rank: 157 },
        { word: "companheirismo", rank: 158 },
        { word: "crush", rank: 159 },
        { word: "paquera", rank: 160 },
        { word: "ficante", rank: 161 },
        { word: "ex", rank: 162 },
        { word: "sogra", rank: 163 },
        { word: "sogro", rank: 164 },
        { word: "cunhada", rank: 165 },
        { word: "sobrinha", rank: 166 },
        { word: "sobrinho", rank: 167 },
        { word: "criança", rank: 168, aliases: ["crianca"] },
        { word: "adulta", rank: 169 },
        { word: "humano", rank: 170 },
        { word: "gente", rank: 171 },
        { word: "nome", rank: 172 },
        { word: "apelido", rank: 173, aliases: ["apelidos"] },
        { word: "favorita", rank: 174, aliases: ["favorito"] },
        { word: "amorosa", rank: 175 },
        { word: "apaixonadas", rank: 176 },
        { word: "conversa", rank: 177, aliases: ["conversas"] },
        { word: "conversar", rank: 178 },
        { word: "ligação", rank: 179, aliases: ["ligacao"] },
        { word: "call", rank: 180 },
        { word: "chamada", rank: 181, aliases: ["chamadas"] },
        { word: "áudio", rank: 182, aliases: ["audio", "áudios", "audios"] },
        { word: "foto", rank: 183, aliases: ["fotos"] },
        { word: "vídeo", rank: 184, aliases: ["video", "vídeos", "videos"] },
        { word: "postagem", rank: 185, aliases: ["post"] },
        { word: "publicação", rank: 186, aliases: ["publicacao"] },
        { word: "perfil", rank: 187 },
        { word: "timeline", rank: 188, aliases: ["tl"] },
        { word: "internet", rank: 189 },
        { word: "rede social", rank: 190, aliases: ["redes sociais"] },
        { word: "celular", rank: 191 },
        { word: "iphone", rank: 192 },
        { word: "notificação", rank: 193, aliases: ["notificacao", "notificações", "notificacoes"] },
        { word: "resposta", rank: 194, aliases: ["respostas"] },
        { word: "comentário", rank: 195, aliases: ["comentario", "comentários", "comentarios"] },
        { word: "curtida", rank: 196, aliases: ["curtidas"] },
        { word: "seguidor", rank: 197, aliases: ["seguidores"] },
        { word: "seguir", rank: 198 },
        { word: "bloquear", rank: 199, aliases: ["block"] },
        { word: "desbloquear", rank: 200 },
        { word: "online", rank: 201 },
        { word: "offline", rank: 202 },
        { word: "madrugada", rank: 203 },
        { word: "bom dia", rank: 204 },
        { word: "boa noite", rank: 205 },
        { word: "risada", rank: 206, aliases: ["risadas"] },
        { word: "emoji", rank: 207, aliases: ["emojis"] },
        { word: "coraçãozinho", rank: 208, aliases: ["coracaozinho"] },
        { word: "print", rank: 209, aliases: ["prints"] },
        { word: "assunto", rank: 210, aliases: ["assuntos"] },
        { word: "segredo", rank: 211, aliases: ["segredos"] },
        { word: "teclado", rank: 212 },
        { word: "tela", rank: 213 },
        { word: "site", rank: 214 },
        { word: "link", rank: 215 },
        { word: "perfilzinho", rank: 216 },
        { word: "hoje", rank: 217 },
        { word: "ontem", rank: 218 },
        { word: "amanhã", rank: 219, aliases: ["amanha"] },
        { word: "manhã", rank: 220, aliases: ["manha"] },
        { word: "tarde", rank: 221 },
        { word: "noite", rank: 222 },
        { word: "semana", rank: 223, aliases: ["semanas"] },
        { word: "mês", rank: 224, aliases: ["mes", "meses"] },
        { word: "ano", rank: 225, aliases: ["anos"] },
        { word: "hora", rank: 226, aliases: ["horas"] },
        { word: "minuto", rank: 227, aliases: ["minutos"] },
        { word: "março", rank: 228, aliases: ["marco"] },
        { word: "maio", rank: 229 },
        { word: "junho", rank: 230 },
        { word: "julho", rank: 231 },
        { word: "agosto", rank: 232 },
        { word: "setembro", rank: 233 },
        { word: "novembro", rank: 234 },
        { word: "dezembro", rank: 235 },
        { word: "cidade", rank: 236, aliases: ["cidades"] },
        { word: "casa", rank: 237 },
        { word: "quarto", rank: 238 },
        { word: "rua", rank: 239 },
        { word: "viagem", rank: 240, aliases: ["viagens"] },
        { word: "aeroporto", rank: 241 },
        { word: "estrada", rank: 242 },
        { word: "praia", rank: 243 },
        { word: "céu", rank: 244, aliases: ["ceu"] },
        { word: "sol", rank: 245 },
        { word: "lua", rank: 246 },
        { word: "estrela", rank: 247, aliases: ["estrelas"] },
        { word: "longe", rank: 248 },
        { word: "aqui", rank: 249 },
        { word: "lá", rank: 250, aliases: ["la"] },
        { word: "filme", rank: 251, aliases: ["filmes"] },
        { word: "série", rank: 252, aliases: ["serie", "séries", "series"] },
        { word: "álbum", rank: 253, aliases: ["album", "álbuns", "albuns"] },
        { word: "cantora", rank: 254, aliases: ["cantoras"] },
        { word: "cantor", rank: 255, aliases: ["cantores"] },
        { word: "banda", rank: 256, aliases: ["bandas"] },
        { word: "grupo", rank: 257, aliases: ["grupos"] },
        { word: "dança", rank: 258, aliases: ["danca"] },
        { word: "show", rank: 259, aliases: ["shows"] },
        { word: "palco", rank: 260 },
        { word: "cinema", rank: 261 },
        { word: "televisão", rank: 262, aliases: ["televisao", "tv"] },
        { word: "personagem", rank: 263, aliases: ["personagens"] },
        { word: "herói", rank: 264, aliases: ["heroi", "heróis", "herois"] },
        { word: "vilão", rank: 265, aliases: ["vilao", "vilões", "viloes"] },
        { word: "quadrinho", rank: 266, aliases: ["quadrinhos"] },
        { word: "jogo", rank: 267, aliases: ["jogos"] },
        { word: "videogame", rank: 268, aliases: ["video game"] },
        { word: "time", rank: 269, aliases: ["times"] },
        { word: "jogador", rank: 270, aliases: ["jogadores"] },
        { word: "gol", rank: 271, aliases: ["gols"] },
        { word: "camisa", rank: 272, aliases: ["camisas"] },
        { word: "torcida", rank: 273 },
        { word: "estádio", rank: 274, aliases: ["estadio"] },
        { word: "esporte", rank: 275, aliases: ["esportes"] },
        { word: "playlist", rank: 276, aliases: ["playlists"] },
        { word: "lego", rank: 277 },
        { word: "livro", rank: 278, aliases: ["livros"] },
        { word: "leitura", rank: 279 },
        { word: "história", rank: 280, aliases: ["historia", "histórias", "historias"] },
        { word: "coisa", rank: 281, aliases: ["coisas"] },
        { word: "objeto", rank: 282, aliases: ["objetos"] },
        { word: "lugar", rank: 283, aliases: ["lugares"] },
        { word: "comida", rank: 284, aliases: ["comidas"] },
        { word: "bebida", rank: 285, aliases: ["bebidas"] },
        { word: "animal", rank: 286, aliases: ["animais"] },
        { word: "gato", rank: 287, aliases: ["gatos"] },
        { word: "cachorro", rank: 288, aliases: ["cachorros"] },
        { word: "flor", rank: 289, aliases: ["flores"] },
        { word: "cor", rank: 290, aliases: ["cores"] },
        { word: "roupa", rank: 291, aliases: ["roupas"] },
        { word: "sapato", rank: 292, aliases: ["sapatos"] },
        { word: "trabalho", rank: 293, aliases: ["trabalhos"] },
        { word: "faculdade", rank: 294 },
        { word: "escola", rank: 295 },
        { word: "aula", rank: 296, aliases: ["aulas"] },
        { word: "projeto", rank: 297, aliases: ["projetos"] },
        { word: "computador", rank: 298 },
        { word: "código", rank: 299, aliases: ["codigo"] },
        { word: "dinheiro", rank: 300 },
        { word: "número", rank: 301, aliases: ["numero", "números", "numeros"] },
        { word: "data", rank: 302, aliases: ["datas"] },
        { word: "frase", rank: 303, aliases: ["frases"] },
        { word: "pergunta", rank: 304, aliases: ["perguntas"] },
        { word: "caminho", rank: 305, aliases: ["caminhos"] },
        { word: "começo", rank: 306, aliases: ["comeco"] },
        { word: "fim", rank: 307 },
        { word: "mundo", rank: 308 },
        { word: "tempo", rank: 309 },
        { word: "ideia", rank: 310, aliases: ["ideias"] },
        { word: "mentira", rank: 311, aliases: ["mentiras"] },
        { word: "problema", rank: 312, aliases: ["problemas"] },
        { word: "escolha", rank: 313, aliases: ["escolhas"] },
        { word: "ação", rank: 314, aliases: ["acao", "ações", "acoes"] },
        { word: "impacto", rank: 315 },
        { word: "momento", rank: 316, aliases: ["momentos"] },
        { word: "parte", rank: 317, aliases: ["partes"] },
        { word: "forma", rank: 318, aliases: ["formas"] },
        { word: "jeito", rank: 319, aliases: ["jeitos"] },
        { word: "motivo", rank: 320, aliases: ["motivos"] }
    ];

    const contextHintsData2207 = [
        'ela aparece várias vezes no jeito como eu te chamo.',
        'costuma vir antes de “vida”, “princesa” e “linda”.',
        'não é o seu nome: é a palavra que faz todas essas coisas parecerem só suas.'
    ];

    function normalizeContextWord2207(value) {
        return value
            .trim()
            .toLocaleLowerCase('pt-BR')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[’']/g, '')
            .replace(/\s+/g, ' ');
    }

    const contextLookup2207 = new Map();
    contextWords2207.forEach(item => {
        [item.word, ...(item.aliases || [])].forEach(term => {
            contextLookup2207.set(normalizeContextWord2207(term), item);
        });
    });

    let contextAttemptsCount2207 = 0;
    let contextHintsShown2207 = 0;
    let contextWon2207 = false;
    const contextGuessMap2207 = new Map();
    const contextSeed2207 = contextLookup2207.get('twitter');

    if (contextSeed2207) {
        contextGuessMap2207.set('twitter', { ...contextSeed2207, seed: true });
    }

    function contextTemperature2207(rank) {
        if (rank <= 3) return 'context-burning';
        if (rank <= 15) return 'context-hot';
        if (rank <= 50) return 'context-warm';
        if (rank <= 120) return 'context-mild';
        return 'context-cold';
    }

    function contextProgress2207(rank) {
        const maxRank = contextWords2207.length;
        const logarithmicCloseness = 1 - (Math.log(rank) / Math.log(maxRank + 1));
        return Math.max(7, Math.min(100, Math.round(7 + logarithmicCloseness * 93)));
    }

    function renderContextGuesses2207() {
        if (!contextGuesses2207) return;

        const guesses = [...contextGuessMap2207.values()].sort((a, b) => a.rank - b.rank);
        contextGuesses2207.innerHTML = '';

        guesses.forEach((guess, index) => {
            const row = document.createElement('div');
            row.className = `context-guess ${contextTemperature2207(guess.rank)}`;
            if (guess.seed) row.classList.add('context-guess-seed');
            if (guess.rank === 1) row.classList.add('context-guess-correct');
            if (index === 0 && !guess.seed) row.classList.add('context-guess-best');

            row.innerHTML = `
                <div class="context-guess-main">
                    <span class="context-guess-word">${guess.word}</span>
                    ${guess.seed ? '<span class="context-seed-tag">inicial</span>' : ''}
                </div>
                <strong class="context-guess-rank">#${guess.rank}</strong>
                <span class="context-guess-bar" aria-hidden="true"><span style="width:${contextProgress2207(guess.rank)}%"></span></span>
            `;
            contextGuesses2207.appendChild(row);
        });

        const best = guesses.find(guess => !guess.seed) || null;
        if (contextBest2207) {
            contextBest2207.textContent = best ? `${best.word} · #${best.rank}` : '—';
        }
        refreshAccordion(contextGame2207);
    }

    function updateContextHintButton2207() {
        if (!contextHint2207 || contextWon2207) return;
        if (contextHintsShown2207 >= contextHintsData2207.length) {
            contextHint2207.disabled = true;
            contextHint2207.textContent = 'todas as dicas foram reveladas';
            return;
        }

        const neededAttempts = (contextHintsShown2207 + 1) * 3;
        const remaining = neededAttempts - contextAttemptsCount2207;
        contextHint2207.disabled = remaining > 0;
        contextHint2207.textContent = remaining <= 0
            ? `revelar dica ${contextHintsShown2207 + 1}`
            : remaining === 1
                ? 'dica liberada em 1 palpite'
                : `dica liberada em ${remaining} palpites`;
    }

    function revealContextHint2207() {
        if (!contextHints2207 || contextHintsShown2207 >= contextHintsData2207.length) return;
        const hint = document.createElement('p');
        hint.className = 'context-hint-card';
        hint.innerHTML = `<span>dica ${contextHintsShown2207 + 1}</span>${contextHintsData2207[contextHintsShown2207]}`;
        contextHints2207.appendChild(hint);
        contextHintsShown2207++;
        updateContextHintButton2207();
        refreshAccordion(contextGame2207);
    }

    function setContextReviewOpen2207(open) {
        if (!contextGame2207 || !contextReviewToggle2207) return;

        contextGame2207.hidden = !open;
        contextReviewToggle2207.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (contextReviewLabel2207) {
            contextReviewLabel2207.textContent = open
                ? 'ocultar palavras e palpites'
                : 'ver palavras e palpites';
        }

        requestAnimationFrame(() => {
            refreshAccordion(contextReview2207 || contextReward2207, 40);
        });
    }

    function winContext2207() {
        contextWon2207 = true;
        if (contextInput2207) {
            contextInput2207.disabled = true;
            contextInput2207.blur();
        }
        if (contextSubmit2207) contextSubmit2207.disabled = true;
        if (contextHint2207) {
            contextHint2207.disabled = true;
            contextHint2207.textContent = 'contexto encontrado <3';
        }
        if (contextFeedback2207) {
            contextFeedback2207.textContent = `você encontrou em ${contextAttemptsCount2207} ${contextAttemptsCount2207 === 1 ? 'palpite' : 'palpites'}!`;
            contextFeedback2207.classList.add('success');
        }

        setTimeout(() => {
            if (!contextWin2207) return;
            contextWin2207.hidden = false;
            requestAnimationFrame(() => {
                contextWin2207.classList.add('show');
                refreshAccordion(contextWin2207);
            });
        }, 450);

        setTimeout(() => {
            if (!contextReward2207) return;
            contextReward2207.hidden = false;
            requestAnimationFrame(() => {
                contextReward2207.classList.add('show');
                refreshAccordion(contextReward2207, 40);
            });
        }, 1500);

        setTimeout(() => {
            if (contextReview2207) contextReview2207.hidden = false;
            setContextReviewOpen2207(false);

            requestAnimationFrame(() => {
                refreshAccordion(contextReward2207 || contextReview2207, 40);
                if (contextReward2207) {
                    contextReward2207.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }, 2500);
    }

    function submitContextGuess2207(rawValue) {
        if (contextWon2207) return;
        const normalized = normalizeContextWord2207(rawValue);

        if (!normalized) {
            if (contextFeedback2207) contextFeedback2207.textContent = 'digite alguma palavra primeiro, linda.';
            return;
        }

        const result = contextLookup2207.get(normalized);
        if (!result) {
            if (contextFeedback2207) contextFeedback2207.textContent = 'essa palavra ainda não entrou no nosso dicionário… tenta outra.';
            return;
        }

        const canonicalKey = normalizeContextWord2207(result.word);
        if (contextGuessMap2207.has(canonicalKey)) {
            if (contextFeedback2207) contextFeedback2207.textContent = `“${result.word}” já apareceu por aqui.`;
            return;
        }

        contextGuessMap2207.set(canonicalKey, result);
        contextAttemptsCount2207++;
        if (contextAttempts2207) contextAttempts2207.textContent = String(contextAttemptsCount2207);
        if (contextInput2207) contextInput2207.value = '';

        if (contextFeedback2207) {
            contextFeedback2207.classList.remove('success');
            contextFeedback2207.textContent = result.rank <= 15
                ? 'tá queimando… você chegou muito perto.'
                : result.rank <= 50
                    ? 'quentinha. continua seguindo esse caminho.'
                    : result.rank <= 120
                        ? 'essa palavra faz parte do contexto, mas ainda dá pra chegar mais perto.'
                        : 'ainda estamos longe da palavra secreta.';
        }

        renderContextGuesses2207();
        updateContextHintButton2207();
        if (result.rank === 1) winContext2207();
    }

    if (contextGame2207) {
        renderContextGuesses2207();
        updateContextHintButton2207();
    }

    if (contextForm2207) {
        contextForm2207.addEventListener('submit', event => {
            event.preventDefault();
            submitContextGuess2207(contextInput2207 ? contextInput2207.value : '');
        });
    }

    if (contextHint2207) contextHint2207.addEventListener('click', revealContextHint2207);

    if (contextReviewToggle2207) {
        contextReviewToggle2207.addEventListener('click', () => {
            const open = contextReviewToggle2207.getAttribute('aria-expanded') !== 'true';
            setContextReviewOpen2207(open);
        });
    }



    // 11. JOGO DA MEMÓRIA DO EU TE AMO (DIA 30.07)
    const loveMemoryGame3007 = document.getElementById('love-memory-game-3007');
    const memoryPlayView3007 = document.getElementById('memory-play-view-3007');
    const memoryCompletionView3007 = document.getElementById('memory-completion-view-3007');
    const memoryGrid3007 = document.getElementById('memory-grid-3007');
    const memoryMatches3007 = document.getElementById('memory-matches-3007');
    const memoryAttempts3007 = document.getElementById('memory-attempts-3007');
    const memoryInstruction3007 = document.getElementById('memory-instruction-3007');
    const memoryPreview3007 = document.getElementById('memory-preview-3007');
    const memoryReplay3007 = document.getElementById('memory-replay-3007');
    const memoryLanguagesToggle3007 = document.getElementById('memory-languages-toggle-3007');
    const memoryLanguageList3007 = document.getElementById('memory-language-list-3007');

    const memoryPairs3007 = [
        { id: 'pt', language: 'português', phrase: 'eu te amo' },
        { id: 'it', language: 'italiano', phrase: 'io ti amo' },
        { id: 'en', language: 'inglês', phrase: 'I love you' },
        { id: 'es', language: 'espanhol', phrase: 'yo te amo' },
        { id: 'tl', language: 'filipino', phrase: 'mahal kita' },
        { id: 'ko', language: 'coreano', phrase: '사랑해' },
        { id: 'zh', language: 'mandarim', phrase: '我爱你' },
        { id: 'hi', language: 'hindi', phrase: 'मैं तुमसे प्यार करती हूँ', longPhrase: true }
    ];

    let memoryOpenedCards3007 = [];
    let memoryLocked3007 = false;
    let memoryPreviewing3007 = false;
    let memoryMatchesCount3007 = 0;
    let memoryAttemptsCount3007 = 0;
    let memoryFinishTimer3007 = null;

    function shuffleMemory3007(array) {
        const clone = [...array];
        for (let i = clone.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [clone[i], clone[j]] = [clone[j], clone[i]];
        }
        return clone;
    }

    function updateMemoryScore3007() {
        if (memoryMatches3007) memoryMatches3007.textContent = `${memoryMatchesCount3007}/${memoryPairs3007.length}`;
        if (memoryAttempts3007) memoryAttempts3007.textContent = String(memoryAttemptsCount3007);
    }

    function memoryCardMarkup3007(cardData) {
        const compactClass = cardData.longContent ? ' memory-card-front-small' : '';
        return `
            <span class="memory-card-back" aria-hidden="true">♡</span>
            <span class="memory-card-front${compactClass}">${cardData.content}</span>
        `;
    }

    function renderMemoryDeck3007() {
        if (!memoryGrid3007) return;
        memoryGrid3007.innerHTML = '';

        const deck = shuffleMemory3007(
            memoryPairs3007.flatMap(pair => [
                {
                    pairId: pair.id,
                    type: 'language',
                    content: pair.language,
                    label: `idioma ${pair.language}`,
                    longContent: pair.language.length > 12
                },
                {
                    pairId: pair.id,
                    type: 'phrase',
                    content: pair.phrase,
                    label: `frase ${pair.phrase}`,
                    longContent: Boolean(pair.longPhrase)
                }
            ])
        );

        deck.forEach(cardData => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'memory-card';
            button.dataset.pairId = cardData.pairId;
            button.dataset.cardType = cardData.type;
            button.dataset.cardLabel = cardData.label;
            button.setAttribute('aria-label', 'carta virada para baixo');
            button.innerHTML = memoryCardMarkup3007(cardData);
            button.addEventListener('click', () => handleMemoryCardClick3007(button));
            memoryGrid3007.appendChild(button);
        });
    }

    function closeMemoryCards3007() {
        memoryOpenedCards3007.forEach(card => {
            if (!card.classList.contains('is-matched')) {
                card.classList.remove('is-revealed');
                card.setAttribute('aria-label', 'carta virada para baixo');
            }
        });
        memoryOpenedCards3007 = [];
        memoryLocked3007 = false;
    }

    function showMemoryCompletion3007() {
        if (!memoryPlayView3007 || !memoryCompletionView3007) return;
        memoryLocked3007 = true;
        memoryPlayView3007.classList.add('is-leaving');

        setTimeout(() => {
            memoryPlayView3007.hidden = true;
            memoryPlayView3007.classList.remove('is-leaving');
            memoryCompletionView3007.hidden = false;

            requestAnimationFrame(() => {
                memoryCompletionView3007.classList.add('show');
                refreshAccordion(memoryCompletionView3007);
                setTimeout(() => {
                    memoryCompletionView3007.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 180);
            });
        }, 420);
    }

    function matchMemoryCards3007() {
        memoryOpenedCards3007.forEach(card => {
            card.classList.remove('is-revealed');
            card.classList.add('is-matched');
            card.disabled = true;
            card.setAttribute('aria-label', `${card.dataset.cardLabel} encontrado`);
        });

        memoryOpenedCards3007 = [];
        memoryLocked3007 = false;
        memoryMatchesCount3007++;
        updateMemoryScore3007();

        if (memoryInstruction3007 && memoryMatchesCount3007 < memoryPairs3007.length) {
            const remaining = memoryPairs3007.length - memoryMatchesCount3007;
            memoryInstruction3007.textContent = remaining === 1
                ? 'falta só um par pra revelar tudo ♡'
                : `mais ${remaining} pares e a mensagem final aparece.`;
        }

        if (memoryMatchesCount3007 === memoryPairs3007.length) {
            if (memoryInstruction3007) {
                memoryInstruction3007.textContent = 'achou tudo, minha linda ♡';
            }
            memoryFinishTimer3007 = setTimeout(showMemoryCompletion3007, 1050);
        }
    }

    function handleMemoryCardClick3007(card) {
        if (!card || memoryLocked3007 || memoryPreviewing3007 || card.classList.contains('is-revealed') || card.classList.contains('is-matched')) return;

        card.classList.add('is-revealed');
        card.setAttribute('aria-label', card.dataset.cardLabel);
        memoryOpenedCards3007.push(card);

        if (memoryOpenedCards3007.length < 2) return;

        memoryLocked3007 = true;
        memoryAttemptsCount3007++;
        updateMemoryScore3007();

        const [firstCard, secondCard] = memoryOpenedCards3007;
        const isMatch = firstCard.dataset.pairId === secondCard.dataset.pairId;

        if (isMatch) {
            setTimeout(matchMemoryCards3007, 480);
        } else {
            if (memoryInstruction3007) {
                memoryInstruction3007.textContent = 'não é um par, meu amor. tenta de novo ♡';
            }
            setTimeout(closeMemoryCards3007, 820);
        }
    }

    function previewAllMemoryCards3007() {
        if (!memoryGrid3007 || !memoryPreview3007 || memoryLocked3007 || memoryPreviewing3007) return;

        memoryPreviewing3007 = true;
        memoryPreview3007.disabled = true;
        memoryPreview3007.textContent = 'memorizando...';

        const alreadyRevealed = new Set(memoryOpenedCards3007);
        const cards = [...memoryGrid3007.querySelectorAll('.memory-card:not(.is-matched)')];
        cards.forEach(card => card.classList.add('is-preview'));

        setTimeout(() => {
            cards.forEach(card => {
                card.classList.remove('is-preview');
                if (alreadyRevealed.has(card)) card.classList.add('is-revealed');
            });
            memoryPreviewing3007 = false;
            memoryPreview3007.disabled = false;
            memoryPreview3007.textContent = 'ver todas por 2 segundos';
        }, 2000);
    }

    function resetMemoryGame3007() {
        if (memoryFinishTimer3007) clearTimeout(memoryFinishTimer3007);
        memoryOpenedCards3007 = [];
        memoryLocked3007 = false;
        memoryPreviewing3007 = false;
        memoryMatchesCount3007 = 0;
        memoryAttemptsCount3007 = 0;

        if (memoryCompletionView3007) {
            memoryCompletionView3007.classList.remove('show');
            memoryCompletionView3007.hidden = true;
        }
        if (memoryPlayView3007) {
            memoryPlayView3007.hidden = false;
            memoryPlayView3007.classList.remove('is-leaving');
        }
        if (memoryLanguageList3007) {
            memoryLanguageList3007.classList.remove('show');
            memoryLanguageList3007.hidden = true;
        }
        if (memoryLanguagesToggle3007) {
            memoryLanguagesToggle3007.setAttribute('aria-expanded', 'false');
            memoryLanguagesToggle3007.textContent = 'ver lista de línguas';
        }
        if (memoryInstruction3007) memoryInstruction3007.textContent = 'encontra todos os pares, meu amor ♡';
        if (memoryPreview3007) {
            memoryPreview3007.disabled = false;
            memoryPreview3007.textContent = 'ver todas por 2 segundos';
        }

        renderMemoryDeck3007();
        updateMemoryScore3007();
        refreshAccordion(loveMemoryGame3007);

        setTimeout(() => {
            loveMemoryGame3007?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
    }

    function toggleMemoryLanguageList3007() {
        if (!memoryLanguageList3007 || !memoryLanguagesToggle3007) return;
        const opening = memoryLanguageList3007.hidden;

        if (opening) {
            memoryLanguageList3007.hidden = false;
            requestAnimationFrame(() => memoryLanguageList3007.classList.add('show'));
        } else {
            memoryLanguageList3007.classList.remove('show');
            setTimeout(() => {
                memoryLanguageList3007.hidden = true;
                refreshAccordion(memoryCompletionView3007);
            }, 260);
        }

        memoryLanguagesToggle3007.setAttribute('aria-expanded', opening ? 'true' : 'false');
        memoryLanguagesToggle3007.textContent = opening ? 'ocultar lista de línguas' : 'ver lista de línguas';
        refreshAccordion(memoryCompletionView3007);
    }

    if (memoryGrid3007) {
        renderMemoryDeck3007();
        updateMemoryScore3007();
    }
    if (memoryPreview3007) memoryPreview3007.addEventListener('click', previewAllMemoryCards3007);
    if (memoryReplay3007) memoryReplay3007.addEventListener('click', resetMemoryGame3007);
    if (memoryLanguagesToggle3007) memoryLanguagesToggle3007.addEventListener('click', toggleMemoryLanguageList3007);

    // =========================================================
    // BATMAN CASE FILE — 18.08
    // Cole este bloco DENTRO do seu DOMContentLoaded atual,
    // imediatamente antes do último "});" do script.js.
    // Ele usa a função refreshAccordion() que já existe no seu arquivo.
    // =========================================================

    const batcase1808 = document.getElementById('batcase-1808');
    const batcaseStart1808 = document.getElementById('batcase-start-1808');
    const batcaseInvestigation1808 = document.getElementById('batcase-investigation-1808');
    const batcaseEvidence1808 = document.querySelectorAll('#batcase-1808 .batcase-evidence');
    const batcaseProgress1808 = document.getElementById('batcase-progress-1808');
    const batcaseBoard1808 = document.getElementById('batcase-board-1808');
    const batcaseConclusion1808 = document.getElementById('batcase-conclusion-1808');
    const batcaseStatus1808 = document.getElementById('batcase-status-1808');
    const batcaseSignalButton1808 = document.getElementById('batcase-signal-button-1808');
    const batcaseReward1808 = document.getElementById('batcase-reward-1808');

    let batcaseOpened1808 = 0;
    let batcaseSolved1808 = false;
    let batcaseSignalUsed1808 = false;

    function showBatcaseBlock1808(element) {
        if (!element) return;

        element.hidden = false;
        requestAnimationFrame(() => {
            element.classList.add('show');
            refreshAccordion(element);
        });
    }

    function updateBatcaseProgress1808() {
        if (!batcaseProgress1808) return;
        batcaseProgress1808.textContent = `${batcaseOpened1808} / ${batcaseEvidence1808.length} evidências analisadas`;
    }

    function solveBatcase1808() {
        if (batcaseSolved1808) return;
        batcaseSolved1808 = true;

        if (batcaseStatus1808) batcaseStatus1808.textContent = 'SOLVED';

        setTimeout(() => {
            showBatcaseBlock1808(batcaseBoard1808);
        }, 500);

        setTimeout(() => {
            showBatcaseBlock1808(batcaseConclusion1808);
        }, 1500);
    }

    function releaseBatcaseBats1808(button) {
        if (!button) return;

        const rect = button.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;

        for (let i = 0; i < 14; i++) {
            const bat = document.createElement('div');
            bat.className = 'batcase-flying-bat';
            bat.textContent = '🦇';
            bat.style.left = `${startX}px`;
            bat.style.top = `${startY}px`;

            const angle = Math.random() * Math.PI * 2;
            const distance = 90 + Math.random() * 150;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const rot = (Math.random() - .5) * 120;

            bat.style.setProperty('--tx', `${tx}px`);
            bat.style.setProperty('--ty', `${ty}px`);
            bat.style.setProperty('--rot', `${rot}deg`);

            document.body.appendChild(bat);
            setTimeout(() => bat.remove(), 1450);
        }
    }

    if (batcaseStart1808 && batcaseInvestigation1808) {
        batcaseStart1808.addEventListener('click', () => {
            batcaseStart1808.disabled = true;
            batcaseStart1808.textContent = 'investigação iniciada';
            showBatcaseBlock1808(batcaseInvestigation1808);

            setTimeout(() => {
                batcaseInvestigation1808.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 220);
        });
    }

    if (batcaseEvidence1808.length) {
        batcaseEvidence1808.forEach(evidence => {
            evidence.addEventListener('click', () => {
                if (evidence.classList.contains('opened')) return;

                evidence.classList.add('opened');
                evidence.setAttribute('aria-expanded', 'true');

                const lock = evidence.querySelector('.batcase-lock');
                if (lock) lock.textContent = 'ANALYZED';

                batcaseOpened1808++;
                updateBatcaseProgress1808();
                refreshAccordion(evidence);

                if (batcaseOpened1808 === batcaseEvidence1808.length) {
                    if (batcaseProgress1808) {
                        batcaseProgress1808.textContent = '5 / 5 evidências analisadas // padrão identificado';
                    }
                    solveBatcase1808();
                }
            });
        });
    }

    if (batcaseSignalButton1808) {
        batcaseSignalButton1808.addEventListener('click', () => {
            if (batcaseSignalUsed1808) return;
            batcaseSignalUsed1808 = true;

            batcaseSignalButton1808.classList.add('lit');
            batcaseSignalButton1808.disabled = true;
            releaseBatcaseBats1808(batcaseSignalButton1808);

            setTimeout(() => {
                showBatcaseBlock1808(batcaseReward1808);
                refreshAccordion(batcase1808);
            }, 850);

            setTimeout(() => {
                batcaseReward1808?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 1150);
        });
    }
    // =========================================================
    // PAREDÃO DE VESTÍGIOS — 25.08
    // =========================================================

    const fossilDig2508 = document.getElementById('fossil-dig-2508');
    const fossilSites2508 = document.querySelectorAll('#fossil-dig-2508 [data-fossil-site]');
    const fossilProgressText2508 = document.getElementById('fossil-progress-text-2508');
    const fossilProgressBar2508 = document.getElementById('fossil-progress-bar-2508');
    const fossilHelp2508 = document.getElementById('fossil-help-2508');
    const fossilDiscovery2508 = document.getElementById('fossil-discovery-2508');
    const fossilRecordButton2508 = document.getElementById('fossil-record-button-2508');
    const fossilReward2508 = document.getElementById('fossil-reward-2508');
    const fossilWall2508 = document.getElementById('fossil-wall-2508');

    let fossilFound2508 = 0;
    let fossilCompleted2508 = false;
    let fossilRewardShown2508 = false;

    function showFossilBlock2508(element) {
        if (!element) return;

        element.hidden = false;

        requestAnimationFrame(() => {
            element.classList.add('show');
            refreshAccordion(element);
        });
    }

    function updateFossilProgress2508() {
        const total = fossilSites2508.length;
        const percentage = total
            ? (fossilFound2508 / total) * 100
            : 0;

        if (fossilProgressText2508) {
            fossilProgressText2508.textContent =
                `${fossilFound2508} / ${total} ${fossilFound2508 === 1 ? 'vestígio encontrado' : 'vestígios encontrados'}`;
        }

        if (fossilProgressBar2508) {
            fossilProgressBar2508.style.width = `${percentage}%`;
        }

        if (!fossilHelp2508) return;

        const remaining = total - fossilFound2508;

        if (remaining === total) {
            fossilHelp2508.textContent =
                'ainda existem quatro pontos escondidos na rocha.';
        } else if (remaining > 1) {
            fossilHelp2508.textContent =
                `mais ${remaining} vestígios continuam escondidos no paredão.`;
        } else if (remaining === 1) {
            fossilHelp2508.textContent =
                'falta só um último vestígio.';
        } else {
            fossilHelp2508.textContent =
                'todos os vestígios foram encontrados.';
        }
    }

    function releaseFossilDust2508(site) {
        if (!site) return;

        const rect = site.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 14; i++) {
            const dust = document.createElement('span');
            dust.className = 'fossil-dust';

            const size = 3 + Math.random() * 6;
            const angle = Math.random() * Math.PI * 2;
            const distance = 20 + Math.random() * 65;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            dust.style.left = `${centerX + (Math.random() - .5) * rect.width * .35}px`;
            dust.style.top = `${centerY + (Math.random() - .5) * rect.height * .35}px`;

            dust.style.setProperty('--size', `${size}px`);
            dust.style.setProperty('--x', `${x}px`);
            dust.style.setProperty('--y', `${y}px`);

            document.body.appendChild(dust);

            setTimeout(() => {
                dust.remove();
            }, 800);
        }
    }

    function completeFossilDig2508() {
        if (fossilCompleted2508) return;
        fossilCompleted2508 = true;
        fossilWall2508?.classList.add('complete');

        if (fossilProgressText2508) {
            fossilProgressText2508.textContent =
                '4 / 4 vestígios encontrados // escavação concluída';
        }

        if (fossilHelp2508) {
            fossilHelp2508.textContent =
                'acho que já temos material suficiente para uma conclusão.';
        }

        setTimeout(() => {
            showFossilBlock2508(fossilDiscovery2508);

            setTimeout(() => {
                fossilDiscovery2508?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 250);
        }, 750);
    }

    if (fossilSites2508.length) {
        fossilSites2508.forEach(site => {
            site.addEventListener('click', () => {
                if (site.classList.contains('excavated')) return;

                releaseFossilDust2508(site);

                site.classList.add('excavated');
                const fossilKey = site.dataset.fossilKey;

                if (fossilKey === 'brachio') {
                    fossilWall2508?.classList.add('reveal-brachio');
                }

                if (fossilKey === 'raptor') {
                    fossilWall2508?.classList.add('reveal-raptor');
                }
                site.setAttribute('aria-expanded', 'true');
                site.disabled = true;

                fossilFound2508++;

                updateFossilProgress2508();
                refreshAccordion(site);

                if (fossilFound2508 === fossilSites2508.length) {
                    completeFossilDig2508();
                }
            });
        });

        updateFossilProgress2508();
    }

    if (fossilRecordButton2508) {
        fossilRecordButton2508.addEventListener('click', () => {
            if (fossilRewardShown2508) return;
            fossilRewardShown2508 = true;

            fossilRecordButton2508.disabled = true;
            fossilRecordButton2508.textContent = 'descoberta registrada ♡';

            showFossilBlock2508(fossilReward2508);
            refreshAccordion(fossilDig2508);

            setTimeout(() => {
                fossilReward2508?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        });
    }

    // =========================================================
    // AUGUST.SAVE — 31.08
    // =========================================================

    const augustSave3108 = document.getElementById('august-save-3108');

    const saveBoot3108 = document.getElementById('save-boot-3108');
    const saveStart3108 = document.getElementById('save-start-3108');
    const saveReview3108 = document.getElementById('save-review-3108');

    const saveProgressCount3108 = document.getElementById('save-progress-count-3108');
    const saveOverallProgress3108 = document.getElementById('save-overall-progress-3108');

    const saveSlot1_3108 = document.getElementById('save-slot-1-3108');
    const saveSlot2_3108 = document.getElementById('save-slot-2-3108');
    const saveSlot3_3108 = document.getElementById('save-slot-3-3108');
    const saveSlot4_3108 = document.getElementById('save-slot-4-3108');

    const saveSlot1Action3108 = document.getElementById('save-slot-1-action-3108');
    const saveSlot2Action3108 = document.getElementById('save-slot-2-action-3108');
    const saveSlot3Action3108 = document.getElementById('save-slot-3-action-3108');
    const saveSlot4Action3108 = document.getElementById('save-slot-4-action-3108');

    const saveFeelingsError3108 = document.getElementById('save-feelings-error-3108');

    const saveSongAnalysis3108 = document.getElementById('save-song-analysis-3108');
    const saveSongAnalysisText3108 = document.getElementById('save-song-analysis-text-3108');
    const saveSongPercent3108 = document.getElementById('save-song-percent-3108');
    const saveSongProgress3108 = document.getElementById('save-song-progress-3108');
    const saveSongError3108 = document.getElementById('save-song-error-3108');

    const saveFinalAction3108 = document.getElementById('save-final-action-3108');
    const saveFinalButton3108 = document.getElementById('save-final-button-3108');

    const saveComplete3108 = document.getElementById('save-complete-3108');
    const augustSaveReward3108 = document.getElementById('august-save-reward-3108');

    let saveProcessed3108 = 0;
    let saveBusy3108 = false;
    let saveFinished3108 = false;


    function waitSave3108(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    function refreshAugustSave3108(element = augustSave3108) {
        if (!element) return;

        requestAnimationFrame(() => {
            refreshAccordion(element);
        });
    }


    function updateSaveProgress3108() {
        if (saveProgressCount3108) {
            saveProgressCount3108.textContent = `${saveProcessed3108} / 4`;
        }

        if (saveOverallProgress3108) {
            saveOverallProgress3108.style.width =
                `${Math.min(100, saveProcessed3108 * 25)}%`;
        }

        refreshAugustSave3108();
    }


    function getSaveState3108(slot) {
        return slot?.querySelector('.save-slot-state') || null;
    }


    function unlockSaveSlot3108(slot, button) {
        if (!slot) return;

        slot.classList.remove('is-locked');
        slot.classList.add('is-active');

        const state = getSaveState3108(slot);

        if (state) {
            state.textContent = 'READY';
        }

        if (button) {
            button.disabled = false;
        }

        refreshAugustSave3108(slot);
    }


    function markSaveSlot3108(slot, type = 'saved') {
        if (!slot) return;

        slot.classList.remove('is-active');

        const state = getSaveState3108(slot);

        if (type === 'saved') {
            slot.classList.add('is-saved');

            if (state) {
                state.textContent = 'SAVED';
            }
        }

        if (type === 'error') {
            slot.classList.add('is-error');

            if (state) {
                state.textContent = 'OVERFLOW';
            }
        }
    }


    function finishSimpleSlot3108(slot, nextSlot, nextButton) {
        if (!slot || saveBusy3108) return;

        const result = slot.querySelector('.save-slot-result');

        markSaveSlot3108(slot, 'saved');

        if (result) {
            result.hidden = false;
        }

        saveProcessed3108++;
        updateSaveProgress3108();

        setTimeout(() => {
            unlockSaveSlot3108(nextSlot, nextButton);
        }, 450);
    }


    /* ---------------------------------------------------------
       START
       --------------------------------------------------------- */

    if (saveStart3108 && saveBoot3108 && saveReview3108) {

        saveStart3108.addEventListener('click', async () => {

            if (saveBusy3108) return;

            saveBusy3108 = true;

            saveStart3108.disabled = true;
            saveStart3108.innerHTML = 'CARREGANDO SAVE...';

            await waitSave3108(650);

            saveBoot3108.hidden = true;
            saveReview3108.hidden = false;

            saveBusy3108 = false;

            updateSaveProgress3108();
            refreshAugustSave3108(saveReview3108);
        });
    }


    /* ---------------------------------------------------------
       SLOT 01
       --------------------------------------------------------- */

    saveSlot1Action3108?.addEventListener('click', () => {

        finishSimpleSlot3108(
            saveSlot1_3108,
            saveSlot2_3108,
            saveSlot2Action3108
        );
    });


    /* ---------------------------------------------------------
       SLOT 02
       --------------------------------------------------------- */

    saveSlot2Action3108?.addEventListener('click', () => {

        finishSimpleSlot3108(
            saveSlot2_3108,
            saveSlot3_3108,
            saveSlot3Action3108
        );
    });


    /* ---------------------------------------------------------
       SLOT 03 — FEELINGS OVERFLOW
       --------------------------------------------------------- */

    saveSlot3Action3108?.addEventListener('click', async () => {

        if (saveBusy3108 || !saveSlot3_3108) return;

        saveBusy3108 = true;

        saveSlot3Action3108.disabled = true;
        saveSlot3Action3108.textContent = 'ANALYZING...';

        const state = getSaveState3108(saveSlot3_3108);

        if (state) {
            state.textContent = 'READING';
        }

        const bars = [
            ...saveSlot3_3108.querySelectorAll('[data-save-feeling-bar]')
        ];

        const values = [96, 100, 103, 108];

        for (let index = 0; index < bars.length; index++) {

            bars[index].style.width = `${values[index]}%`;

            const row = bars[index].closest('.save-feeling-row');
            const value = row?.querySelector('strong');

            if (value) {
                value.textContent =
                    index < 2
                        ? 'MAX'
                        : '!!!';
            }

            await waitSave3108(260);
        }

        await waitSave3108(350);

        saveSlot3_3108.classList.add('save-overflow');

        if (saveFeelingsError3108) {
            saveFeelingsError3108.hidden = false;
        }

        markSaveSlot3108(saveSlot3_3108, 'error');

        saveProcessed3108++;
        updateSaveProgress3108();

        await waitSave3108(700);

        unlockSaveSlot3108(
            saveSlot4_3108,
            saveSlot4Action3108
        );

        saveBusy3108 = false;

        refreshAugustSave3108(saveSlot3_3108);
    });


    /* ---------------------------------------------------------
       SLOT 04 — SONG ACCURACY CHECK
       --------------------------------------------------------- */

    saveSlot4Action3108?.addEventListener('click', async () => {

        if (saveBusy3108 || saveFinished3108) return;

        saveBusy3108 = true;

        saveSlot4Action3108.disabled = true;
        saveSlot4Action3108.textContent = 'SEARCHING...';

        const state = getSaveState3108(saveSlot4_3108);

        if (state) {
            state.textContent = 'SEARCHING';
        }

        if (saveSongAnalysis3108) {
            saveSongAnalysis3108.hidden = false;
        }

        const analysisSteps = [
            {
                percent: 23,
                text: 'procurando na biblioteca...'
            },
            {
                percent: 51,
                text: 'comparando letras...'
            },
            {
                percent: 78,
                text: 'medindo precisão emocional...'
            },
            {
                percent: 99,
                text: 'quase lá...'
            }
        ];

        for (const step of analysisSteps) {

            if (saveSongAnalysisText3108) {
                saveSongAnalysisText3108.textContent = step.text;
            }

            if (saveSongPercent3108) {
                saveSongPercent3108.textContent = `${step.percent}%`;
            }

            if (saveSongProgress3108) {
                saveSongProgress3108.style.width = `${step.percent}%`;
            }

            refreshAugustSave3108(saveSongAnalysis3108);

            await waitSave3108(650);
        }


        await waitSave3108(450);


        if (saveSongAnalysisText3108) {
            saveSongAnalysisText3108.textContent = 'não foi possível representar tudo.';
        }

        if (saveSongPercent3108) {
            saveSongPercent3108.textContent = 'ERROR';
        }

        if (saveSongProgress3108) {
            saveSongProgress3108.style.width = '99%';
        }

        if (saveSongError3108) {
            saveSongError3108.hidden = false;
        }

        markSaveSlot3108(saveSlot4_3108, 'error');

        if (state) {
            state.textContent = 'INACCURATE';
        }

        saveProcessed3108++;
        updateSaveProgress3108();


        await waitSave3108(700);


        if (saveFinalAction3108) {
            saveFinalAction3108.hidden = false;
        }

        saveBusy3108 = false;

        refreshAugustSave3108(saveFinalAction3108);
    });


    /* ---------------------------------------------------------
       FINAL SAVE
       --------------------------------------------------------- */

    saveFinalButton3108?.addEventListener('click', async () => {

        if (
            saveBusy3108 ||
            saveFinished3108 ||
            saveProcessed3108 < 4
        ) {
            return;
        }

        saveBusy3108 = true;
        saveFinished3108 = true;

        saveFinalButton3108.disabled = true;
        saveFinalButton3108.textContent = 'SALVANDO AGOSTO...';

        const systemLight =
            augustSave3108?.querySelector('.save-system-light');

        if (systemLight) {
            systemLight.style.background = 'var(--save-yellow)';
        }


        await waitSave3108(1000);


        if (saveReview3108) {
            saveReview3108.hidden = true;
        }

        if (saveComplete3108) {
            saveComplete3108.hidden = false;
        }

        if (systemLight) {
            systemLight.style.background = 'var(--save-green)';
        }

        refreshAugustSave3108(saveComplete3108);


        await waitSave3108(1100);


        if (augustSaveReward3108) {

            augustSaveReward3108.hidden = false;

            requestAnimationFrame(() => {

                augustSaveReward3108.classList.add('show');

                refreshAugustSave3108(
                    augustSaveReward3108
                );
            });
        }


        saveBusy3108 = false;
    });

    // =========================================================
    // MONTH 01 ARCHIVE 05.09
    // =========================================================

    const month01Archive0509 =
        document.getElementById('month01-archive-0509');

    const month01Grid0509 =
        document.getElementById('month01-grid-0509');

    const month01Stage0509 =
        document.getElementById('month01-stage-0509');

    const month01Progress0509 =
        document.getElementById('month01-progress-0509');

    const month01ProgressBar0509 =
        document.getElementById('month01-progress-bar-0509');

    const month01Legend0509 =
        document.getElementById('month01-legend-0509');

    const month01Finale0509 =
        document.getElementById('month01-finale-0509');

    const month01Reopen0509 =
        document.getElementById('month01-reopen-0509');

    const month01StorageKey0509 =
        'birdflash-month01-0509-v1';


    // Deixa setembro como o mês aberto ao carregar.



    // =========================================================
    // REGISTROS
    // =========================================================

    const month01Records0509 = [
        {
            id: 1,
            symbol: '♡',
            category: 'affection',
            title: 'officially yours',
            text:
                'poder falar “minha namorada” e estar falando de você. ainda gosto demais disso.'
        },

        {
            id: 2,
            symbol: '♡',
            category: 'affection',
            title: 'mornings',
            text:
                'acordar antes de você e ficar esperando aparecer tua mensagem de bom dia virou uma das pequenas partes favoritas da minha manhã.'
        },

        {
            id: 3,
            symbol: '!',
            category: 'lore',
            title: 'scheduling department',
            text:
                'nós duas somos excelentes em marcar coisas. executar aquilo que foi marcado já é responsabilidade de outro setor.'
        },

        {
            id: 4,
            symbol: '♡',
            category: 'affection',
            title: 'our playlist',
            text:
                'continuar ouvindo nossa playlist e descobrir que aparentemente ter uma namorada só aumentou a quantidade de vezes que cada música me faz pensar em você.'
        },

        {
            id: 5,
            symbol: '✦',
            category: 'future',
            title: 'one month',
            text:
                'um mês inteiro podendo ser tua. gosto desse cargo. pretendo permanecer nele.'
        },

        {
            id: 6,
            symbol: '🔥',
            category: 'classified',
            title: 'classified',
            special: 'classified'
        },

        {
            id: 7,
            symbol: '☁',
            category: 'care',
            title: 'you stayed',
            text:
                'naquele dia da faculdade eu estava tão desconfortável, frustrada e assustada que simplesmente desabei. e você ficou ali comigo enquanto eu chorava até aquilo parecer um pouco menos enorme.'
        },

        {
            id: 8,
            symbol: '!',
            category: 'lore',
            title: 'game night #01',
            text:
                '“vamos jogar plato?” excelente ideia. infelizmente nunca saberemos como essa partida terminaria porque ela aparentemente jamais começou.'
        },

        {
            id: 9,
            symbol: '♡',
            category: 'affection',
            title: 'knowing you',
            text:
                'gosto da sensação de estar aprendendo cada vez mais sobre você mesmo depois de todo o tempo que a gente já passava conversando antes de namorar.'
        },

        {
            id: 10,
            symbol: '🔥',
            category: 'classified',
            title: 'dangerous woman',
            text:
                'infelizmente descobri que minha namorada sabe exatamente quais botões apertar para acabar completamente com qualquer capacidade minha de raciocínio. informação preocupante.'
        },

        {
            id: 11,
            symbol: '☁',
            category: 'care',
            title: 'listening',
            text:
                'eu tava chateada com uma situação que parecia tão boba e, mesmo assim, você me ouviu como se não fosse boba só porque estava me fazendo mal. eu guardei isso.'
        },

        {
            id: 12,
            symbol: '!',
            category: 'lore',
            title: 'game night simulator',
            special: 'game'
        },

        {
            id: 13,
            symbol: '♡',
            category: 'affection',
            title: 'ordinary things',
            text:
                'gosto que nosso namoro também exista nas coisas completamente normais. contar sobre o dia, reclamar, mandar alguma besteira, aparecer de novo depois de algumas horas e continuar falando como se nunca tivesse parado.'
        },

        {
            id: 14,
            symbol: '✦',
            category: 'future',
            title: 'madrid notification service',
            text:
                'me comprometi oficialmente a nunca mais esquecer de te avisar dos jogos do real madrid. aparentemente isso também faz parte das minhas atribuições como namorada.'
        },

        {
            id: 15,
            symbol: '☁',
            category: 'care',
            title: 'your turn',
            text:
                'quando você ficou tão ansiosa por causa da entrevista, eu só queria conseguir fazer tua cabeça desacelerar um pouquinho. gosto de poder ser a pessoa que você procura quando as coisas ficam assustadoras.'
        },

        {
            id: 16,
            symbol: '🔥',
            category: 'classified',
            title: 'less shy',
            text:
                'uma das coisas mais gostosas desse mês foi perceber o quanto a gente ficou confortável pra falar sobre vontade, desejo e sobre o que mexe com a outra sem aquilo parecer estranho. acho bonita essa intimidade que a gente tá construindo.'
        },

        {
            id: 17,
            symbol: '♡',
            category: 'affection',
            title: 'comfortable',
            text:
                'eu gosto de não precisar montar uma versão certinha de mim pra estar contigo. posso ser carinhosa, chata, dramática, provocadora, insegura, besta e ainda continuar sendo eu.'
        },

        {
            id: 18,
            symbol: '!',
            category: 'lore',
            title: 'internet incident',
            special: 'birdpost'
        },

        {
            id: 19,
            symbol: '☁',
            category: 'care',
            title: 'after the tweet',
            text:
                'eu sei que algumas coisas que falaram te irritaram e te preocuparam de verdade. gostei de conseguir ficar contigo, conversar e te acalmar até aquilo perder um pouco do peso. no fim, quem sabe como a gente funciona somos nós duas.'
        },

        {
            id: 20,
            symbol: '♡',
            category: 'affection',
            title: 'us, privately',
            text:
                'acho engraçado que milhares de pessoas puderam ver um pedacinho minúsculo nosso e ainda assim aquilo não diz quase nada sobre o que realmente existe aqui.'
        },

        {
            id: 21,
            symbol: '!',
            category: 'lore',
            title: 'game night #02',
            text:
                'talvez nosso verdadeiro jogo multiplayer seja falar “vamos jogar hoje” e ver quantas horas conseguimos conversar antes de lembrar que existia um jogo.'
        },

        {
            id: 22,
            symbol: '🔥',
            category: 'classified',
            title: 'mutual threat',
            text:
                'eu adoraria registrar aqui que sou a única responsável pelo caos, mas infelizmente minha namorada também é perigosíssima e sabe muito bem o que está fazendo.'
        },

        {
            id: 23,
            symbol: '♡',
            category: 'affection',
            title: 'wanting',
            text:
                'gosto de poder demonstrar que te quero. e gosto ainda mais de saber que posso fazer isso contigo me sentindo segura, querida e completamente à vontade.'
        },

        {
            id: 24,
            symbol: '☁',
            category: 'care',
            title: 'both ways',
            special: 'care'
        },

        {
            id: 25,
            symbol: '♡',
            category: 'affection',
            title: 'telling you things',
            text:
                'gosto de pensar “preciso contar isso pra júlia” sobre coisas completamente irrelevantes. acho que você virou uma espécie de destino automático dos meus pensamentos.'
        },

        {
            id: 26,
            symbol: '✦',
            category: 'future',
            title: 'things pending',
            text:
                'ainda precisamos jogar roblox. e plato. e fortnite. honestamente acho que isso já garante conteúdo para vários meses de namoro.'
        },

        {
            id: 27,
            symbol: '☁',
            category: 'care',
            title: 'safe place',
            text:
                'não acho que nosso papel seja resolver tudo uma pra outra. gosto mais da ideia de saber que, quando alguma coisa ficar pesada demais, nenhuma das duas precisa carregar sozinha.'
        },

        {
            id: 28,
            symbol: '🔥',
            category: 'classified',
            title: 'confidential status',
            special: 'chemistry'
        },

        {
            id: 29,
            symbol: '♡',
            category: 'affection',
            title: 'still exciting',
            text:
                'gosto que, mesmo estando tão confortável contigo, você ainda consegue me deixar completamente bobinha. talvez essas duas coisas juntas sejam justamente uma das minhas partes favoritas.'
        },

        {
            id: 30,
            symbol: '✦',
            category: 'future',
            title: 'next month',
            text:
                'quero mais das coisas grandes, claro. mas quero principalmente mais disso: mais manhãs, mais conversas, mais cuidado, mais vontade, mais idiotice nossa e talvez, com bastante sorte, finalmente uma partida de alguma coisa.'
        }
    ];


    // =========================================================
    // ESTADO E PROGRESSO
    // =========================================================

    let month01Viewed0509 =
        new Set();

    let month01CareOpened0509 =
        new Set();


    try {
        const saved =
            JSON.parse(
                localStorage.getItem(
                    month01StorageKey0509
                ) || '[]'
            );

        if (Array.isArray(saved)) {
            month01Viewed0509 =
                new Set(
                    saved.filter(
                        id =>
                            Number.isInteger(id) &&
                            id >= 1 &&
                            id <= 31
                    )
                );
        }
    } catch (error) {
        console.warn(
            'Não foi possível recuperar o progresso do month 01:',
            error
        );
    }


    function saveMonth01Progress0509() {
        try {
            localStorage.setItem(
                month01StorageKey0509,
                JSON.stringify(
                    [...month01Viewed0509]
                )
            );
        } catch (error) {
            console.warn(
                'Não foi possível salvar o progresso do month 01:',
                error
            );
        }
    }


    function month01FirstThirtyComplete0509() {
        for (
            let id = 1;
            id <= 30;
            id++
        ) {
            if (
                !month01Viewed0509.has(id)
            ) {
                return false;
            }
        }

        return true;
    }


    function month01RecordLabel0509(record) {
        return String(record.id)
            .padStart(2, '0');
    }


    // =========================================================
    // GRID
    // =========================================================

    function renderMonth01Grid0509() {
        if (!month01Grid0509) return;

        month01Grid0509.innerHTML = '';

        for (
            let id = 1;
            id <= 31;
            id++
        ) {
            const record =
                month01Records0509.find(
                    item => item.id === id
                );

            const button =
                document.createElement(
                    'button'
                );

            const unlockedFinal =
                month01FirstThirtyComplete0509();

            const viewed =
                month01Viewed0509.has(id);

            button.type = 'button';

            button.className =
                'month01-node';

            button.dataset.recordId =
                String(id);


            if (viewed) {
                button.classList.add(
                    'is-viewed'
                );
            }


            if (id === 31) {
                button.classList.add(
                    'month01-node-final'
                );

                button.disabled =
                    !unlockedFinal;

                button.setAttribute(
                    'aria-label',
                    unlockedFinal
                        ? 'abrir registro final 31'
                        : 'registro final bloqueado'
                );

                button.innerHTML =
                    unlockedFinal
                        ? `
                            <span class="month01-node-number">
                                31
                            </span>

                            <span class="month01-node-symbol">
                                ♡
                            </span>
                        `
                        : `
                            <span class="month01-node-lock">
                                ♡
                            </span>

                            <span class="month01-node-symbol">
                                lock
                            </span>
                        `;
            } else {
                button.setAttribute(
                    'aria-label',
                    `abrir registro ${id}${viewed
                        ? ', já visualizado'
                        : ''
                    }`
                );

                button.innerHTML = `
                    <span class="month01-node-number">
                        ${String(id).padStart(2, '0')}
                    </span>

                    <span class="month01-node-symbol">
                        ${viewed
                        ? record.symbol
                        : '·'
                    }
                    </span>
                `;
            }

            month01Grid0509.appendChild(
                button
            );
        }
    }


    function updateMonth01Progress0509() {
        const count =
            month01Viewed0509.size;

        const percent =
            Math.round(
                (count / 31) * 100
            );


        if (month01Progress0509) {
            month01Progress0509.textContent =
                `${count} / 31 visualizados`;
        }


        if (month01ProgressBar0509) {
            month01ProgressBar0509.style.width =
                `${percent}%`;
        }


        if (month01Legend0509) {
            const showLegend =
                month01FirstThirtyComplete0509();

            month01Legend0509.hidden =
                !showLegend;

            if (showLegend) {
                requestAnimationFrame(
                    () =>
                        month01Legend0509
                            .classList
                            .add('show')
                );
            }
        }
    }


    function markMonth01Viewed0509(id) {
        if (
            !month01Viewed0509.has(id)
        ) {
            month01Viewed0509.add(id);

            saveMonth01Progress0509();
        }

        renderMonth01Grid0509();
        updateMonth01Progress0509();
    }


    // =========================================================
    // PALCO
    // =========================================================

    function month01StageShell0509(
        record,
        content
    ) {
        return `
            <div class="month01-stage-head">
                <span>
                    registro
                    ${month01RecordLabel0509(record)}
                    / 31
                </span>

                <strong>
                    ${record.symbol}
                </strong>
            </div>

            <div class="month01-stage-copy">
                <p class="month01-stage-kicker">
                    ${record.category}
                </p>

                <h4>
                    ${record.title}
                </h4>

                ${content}
            </div>
        `;
    }


    function renderMonth01Standard0509(
        record
    ) {
        return month01StageShell0509(
            record,
            `
                <p>
                    ${record.text}
                </p>
            `
        );
    }


    // =========================================================
    // 06 CLASSIFIED
    // =========================================================

    function renderMonth01Classified0509(
        record
    ) {
        return month01StageShell0509(
            record,
            `
                <p>
                    algumas conversas desse mês
                    foram consideradas inadequadas
                    para arquivamento público.
                </p>

                <button
                    class="month01-action"
                    type="button"
                    data-month01-action="classified"
                >
                    consultar relatório restrito
                </button>

                <div
                    class="month01-classified-result"
                    id="month01-classified-result-0509"
                    hidden
                >
                    <div
                        class="month01-redacted"
                        aria-hidden="true"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    <p>
                        o birdflash decidiu que
                        certas conversas pertencem
                        exclusivamente às partes
                        envolvidas.
                    </p>

                    <p>
                        mas gosto demais do quanto
                        a gente consegue falar sobre
                        desejo, provocar uma à outra
                        e ainda assim me sentir
                        completamente confortável
                        contigo. gosto dessa intimidade
                        que tá aparecendo aos pouquinhos,
                        mesmo quando você sabe exatamente
                        como me deixar totoca da cabeça.
                    </p>

                    <small>
                        observação técnica:
                        ela não é tão inocente quanto parece.
                    </small>
                </div>
            `
        );
    }


    // =========================================================
    // 12 GAME NIGHT
    // =========================================================

    function renderMonth01Game0509(
        record
    ) {
        return month01StageShell0509(
            record,
            `
                <p>
                    escolha o jogo que nós vamos
                    definitivamente jogar dessa vez:
                </p>

                <div class="month01-game-options">
                    <button
                        type="button"
                        data-month01-game="roblox"
                    >
                        roblox
                    </button>

                    <button
                        type="button"
                        data-month01-game="plato"
                    >
                        plato
                    </button>

                    <button
                        type="button"
                        data-month01-game="fortnite"
                    >
                        fortnite
                    </button>

                    <button
                        type="button"
                        data-month01-game="julia-irma"
                    >
                        com a júlia irmã
                    </button>
                </div>

                <div
                    class="month01-game-console"
                    id="month01-game-console-0509"
                    aria-live="polite"
                >
                    <span>
                        status: aguardando escolha
                    </span>
                </div>
            `
        );
    }


    // =========================================================
    // 18 BIRDPOST
    // =========================================================

    function renderMonth01Birdpost0509(
        record
    ) {
        return month01StageShell0509(
            record,
            `
                <div
                    class="birdpost-0509"
                    aria-label="recriação personalizada do tweet da júlia"
                >
                    <div class="birdpost-topline">
                        <span>
                            🦇 BIRDPOST
                        </span>

                        <span>
                            GOTHAM FEED ♡
                        </span>
                    </div>

                    <div class="birdpost-author">
                        <div
                            class="birdpost-avatar"
                            aria-hidden="true"
                        >
                            🦇
                        </div>

                        <div>
                            <strong>
                                julietta wayne
                                <span>♡</span>
                            </strong>

                            <small>
                                @megsbird · 03 sep 2026
                            </small>
                        </div>
                    </div>

                    <p class="birdpost-text">
                        ter mulher com ciúmes retroativo
                        é engraçado porque nunca sabemos
                        quando vamos ser ameaçada por algo
                        que aconteceu há duzentos anos
                    </p>

                    <div class="birdpost-quoted">
                        <div class="birdpost-quoted-head">
                            <span>
                                🦇 julietta wayne
                            </span>

                            <small>
                                24 jul 25
                            </small>
                        </div>

                        <p>
                            às vezes o amor da sua vida
                            é a sua ex
                        </p>

                        <div class="birdpost-reply">
                            voce vai morrer
                            <span>♡</span>
                        </div>
                    </div>

                    <div class="birdpost-meta">
                        4:04 PM · 3 de set de 2026 ·
                        <strong>
                            329 mil visualizações
                        </strong>
                    </div>

                    <div
                        class="birdpost-stats"
                        aria-label="estatísticas do post"
                    >
                        <span>
                            ♡ 25 mil
                        </span>

                        <span>
                            ↻ 1 mil
                        </span>

                        <span>
                            ☁ 199
                        </span>

                        <span>
                            🦇 677
                        </span>
                    </div>

                    <div
                        class="birdpost-bats"
                        aria-hidden="true"
                    >
                        🦇 ♡ 🦇 ♡ 🦇
                    </div>
                </div>

                <div class="month01-incident-report">
                    <span>
                        BIRDFLASH INCIDENT REPORT
                    </span>

                    <p>
                        <strong>
                            natureza da ocorrência:
                        </strong>
                        ciúme retroativo
                    </p>

                    <p>
                        <strong>
                            alcance:
                        </strong>
                        muito maior que o previsto
                    </p>

                    <p>
                        <strong>
                            envolvidos:
                        </strong>
                        duas namoradas + pessoas
                        aleatórias que ninguém chamou
                    </p>
                </div>

                <p class="month01-question">
                    qual foi o resultado?
                </p>

                <div class="month01-quiz-options">
                    <button
                        type="button"
                        data-month01-tweet-answer="understood"
                    >
                        a internet entendeu a piada
                    </button>

                    <button
                        type="button"
                        data-month01-tweet-answer="quiet"
                    >
                        ninguém deu opinião
                    </button>

                    <button
                        type="button"
                        data-month01-tweet-answer="analysis"
                    >
                        decidiram analisar nosso relacionamento
                    </button>
                </div>

                <p
                    class="month01-quiz-feedback"
                    id="month01-tweet-feedback-0509"
                    aria-live="polite"
                ></p>
            `
        );
    }


    // =========================================================
    // 24 BOTH WAYS
    // =========================================================

    function renderMonth01Care0509(
        record
    ) {
        month01CareOpened0509 =
            new Set();

        return month01StageShell0509(
            record,
            `
                <p>
                    esse mês também foi aprender
                    que cuidado não precisa andar
                    em uma direção só.
                </p>

                <div
                    class="month01-care-map"
                    id="month01-care-map-0509"
                >
                    <button
                        type="button"
                        data-month01-care="duda"
                    >
                        duda
                    </button>

                    <span
                        class="month01-care-heart"
                        aria-hidden="true"
                    >
                        ♡
                    </span>

                    <button
                        type="button"
                        data-month01-care="julia"
                    >
                        júlia
                    </button>
                </div>

                <div
                    class="month01-care-copy"
                    id="month01-care-copy-0509"
                >
                    <p>
                        toque em nós duas.
                    </p>
                </div>

                <div
                    class="month01-care-final"
                    id="month01-care-final-0509"
                    hidden
                >
                    <p>
                        quando uma ficou assustada,
                        a outra ficou. quando uma
                        precisou falar, a outra ouviu.
                        quando alguma coisa pesou,
                        a gente tentou não deixar
                        a outra lidar sozinha.
                    </p>
                </div>
            `
        );
    }


    // =========================================================
    // 28 CHEMISTRY REPORT
    // =========================================================

    function renderMonth01Chemistry0509(
        record
    ) {
        return month01StageShell0509(
            record,
            `
                <div class="month01-chemistry">
                    <div>
                        <span>
                            trust
                        </span>

                        <strong>
                            VERY HIGH
                        </strong>

                        <i style="--level:100%"></i>
                    </div>

                    <div>
                        <span>
                            comfort
                        </span>

                        <strong>
                            VERY HIGH
                        </strong>

                        <i style="--level:100%"></i>
                    </div>

                    <div>
                        <span>
                            flirting
                        </span>

                        <strong>
                            CRITICAL
                        </strong>

                        <i style="--level:96%"></i>
                    </div>

                    <div>
                        <span>
                            self-control
                        </span>

                        <strong>
                            UNSTABLE
                        </strong>

                        <i style="--level:24%"></i>
                    </div>
                </div>

                <p class="month01-chemistry-access">
                    public access:
                    <strong>DENIED</strong>
                </p>
            `
        );
    }


    // =========================================================
    // RENDERIZA UM REGISTRO
    // =========================================================

    function renderMonth01Record0509(id) {
        if (!month01Stage0509) return;

        const record =
            month01Records0509.find(
                item => item.id === id
            );

        if (!record) return;


        markMonth01Viewed0509(id);


        month01Stage0509
            .classList
            .remove('is-changing');

        void month01Stage0509.offsetWidth;

        month01Stage0509
            .classList
            .add('is-changing');


        if (
            record.special ===
            'classified'
        ) {
            month01Stage0509.innerHTML =
                renderMonth01Classified0509(
                    record
                );
        } else if (
            record.special ===
            'game'
        ) {
            month01Stage0509.innerHTML =
                renderMonth01Game0509(
                    record
                );
        } else if (
            record.special ===
            'birdpost'
        ) {
            month01Stage0509.innerHTML =
                renderMonth01Birdpost0509(
                    record
                );
        } else if (
            record.special ===
            'care'
        ) {
            month01Stage0509.innerHTML =
                renderMonth01Care0509(
                    record
                );
        } else if (
            record.special ===
            'chemistry'
        ) {
            month01Stage0509.innerHTML =
                renderMonth01Chemistry0509(
                    record
                );
        } else {
            month01Stage0509.innerHTML =
                renderMonth01Standard0509(
                    record
                );
        }


        refreshAccordion(
            month01Archive0509
        );
    }


    // =========================================================
    // REGISTRO 31
    // =========================================================

    function openMonth01Finale0509() {
        if (
            !month01FirstThirtyComplete0509()
        ) {
            return;
        }


        markMonth01Viewed0509(31);


        if (month01Archive0509) {
            month01Archive0509.hidden =
                true;
        }


        if (month01Finale0509) {
            month01Finale0509.hidden =
                false;

            requestAnimationFrame(
                () => {
                    month01Finale0509
                        .classList
                        .add('show');

                    refreshAccordion(
                        month01Finale0509
                    );
                }
            );
        }


        setTimeout(
            () => {
                month01Finale0509
                    ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
            },
            120
        );
    }


    // =========================================================
    // INICIALIZA GRID
    // =========================================================

    if (month01Grid0509) {
        renderMonth01Grid0509();
        updateMonth01Progress0509();


        month01Grid0509
            .addEventListener(
                'click',
                event => {
                    const button =
                        event.target.closest(
                            '.month01-node'
                        );

                    if (
                        !button ||
                        button.disabled
                    ) {
                        return;
                    }


                    const id =
                        Number(
                            button.dataset.recordId
                        );


                    if (id === 31) {
                        openMonth01Finale0509();
                    } else {
                        renderMonth01Record0509(
                            id
                        );
                    }
                }
            );
    }


    // =========================================================
    // INTERAÇÕES DENTRO DO PALCO
    // =========================================================

    month01Stage0509
        ?.addEventListener(
            'click',
            event => {

                // CLASSIFIED

                const action =
                    event.target.closest(
                        '[data-month01-action]'
                    );

                if (
                    action?.dataset
                        .month01Action ===
                    'classified'
                ) {
                    const result =
                        document.getElementById(
                            'month01-classified-result-0509'
                        );

                    if (result) {
                        result.hidden =
                            false;

                        requestAnimationFrame(
                            () =>
                                result
                                    .classList
                                    .add('show')
                        );

                        action.disabled =
                            true;

                        action.textContent =
                            'acesso restrito liberado';

                        refreshAccordion(
                            month01Archive0509
                        );
                    }

                    return;
                }


                // GAME NIGHT

                const gameButton =
                    event.target.closest(
                        '[data-month01-game]'
                    );

                if (gameButton) {
                    const consoleEl =
                        document.getElementById(
                            'month01-game-console-0509'
                        );

                    const allGameButtons =
                        month01Stage0509
                            .querySelectorAll(
                                '[data-month01-game]'
                            );

                    allGameButtons
                        .forEach(
                            button =>
                                button.disabled =
                                true
                        );


                    if (consoleEl) {
                        consoleEl.innerHTML =
                            `
                                <span>
                                    criando lobby...
                                </span>
                            `;
                    }


                    setTimeout(
                        () => {
                            if (consoleEl) {
                                consoleEl.innerHTML =
                                    `
                                        <span>
                                            conectando namoradas...
                                        </span>
                                    `;
                            }
                        },
                        450
                    );


                    setTimeout(
                        () => {
                            if (consoleEl) {
                                consoleEl.innerHTML =
                                    `
                                        <strong>
                                            ERRO 031
                                        </strong>

                                        <p>
                                            as usuárias começaram
                                            a conversar e esqueceram
                                            completamente que tinham
                                            marcado de jogar.
                                        </p>
                                    `;
                            }

                            refreshAccordion(
                                month01Archive0509
                            );
                        },
                        1050
                    );

                    return;
                }


                // TWEET

                const tweetAnswer =
                    event.target.closest(
                        '[data-month01-tweet-answer]'
                    );

                if (tweetAnswer) {
                    const feedback =
                        document.getElementById(
                            'month01-tweet-feedback-0509'
                        );

                    if (!feedback) return;


                    const answer =
                        tweetAnswer.dataset
                            .month01TweetAnswer;


                    if (
                        answer ===
                        'analysis'
                    ) {
                        feedback.textContent =
                            'CORRETO! infelizmente. parecer oficial do birdflash: as partes envolvidas entenderam a brincadeira. caso encerrado. ♡';

                        feedback.classList.add(
                            'success'
                        );

                        month01Stage0509
                            .querySelectorAll(
                                '[data-month01-tweet-answer]'
                            )
                            .forEach(
                                button =>
                                    button.disabled =
                                    true
                            );
                    } else if (
                        answer ===
                        'understood'
                    ) {
                        feedback.textContent =
                            'queria muito que essa tivesse sido a resposta certa KKKKKKK tenta de novo.';
                    } else {
                        feedback.textContent =
                            'essa realidade alternativa parece ótima, mas infelizmente não foi o que aconteceu.';
                    }


                    refreshAccordion(
                        month01Archive0509
                    );

                    return;
                }


                // CUIDADO NAS DUAS DIREÇÕES

                const careButton =
                    event.target.closest(
                        '[data-month01-care]'
                    );

                if (careButton) {
                    const side =
                        careButton.dataset
                            .month01Care;

                    const copy =
                        document.getElementById(
                            'month01-care-copy-0509'
                        );

                    const final =
                        document.getElementById(
                            'month01-care-final-0509'
                        );


                    month01CareOpened0509
                        .add(side);


                    careButton
                        .classList
                        .add('is-open');

                    careButton.disabled =
                        true;


                    if (copy) {
                        copy.innerHTML =
                            side === 'duda'
                                ? `
                                    <p>
                                        teve a situação da
                                        faculdade, teve choro,
                                        desconforto, a briga com
                                        uma amiga e momentos em
                                        que eu só precisava falar.
                                        você ficou e me ouviu.
                                    </p>
                                `
                                : `
                                    <p>
                                        teve a entrevista,
                                        a ansiedade e tua cabeça
                                        imaginando tudo que podia
                                        dar errado. eu quis ficar
                                        contigo até parecer um
                                        pouquinho menos assustador.
                                    </p>
                                `;
                    }


                    if (
                        month01CareOpened0509
                            .size === 2 &&
                        final
                    ) {
                        final.hidden =
                            false;

                        requestAnimationFrame(
                            () =>
                                final
                                    .classList
                                    .add('show')
                        );
                    }


                    refreshAccordion(
                        month01Archive0509
                    );
                }
            }
        );


    // =========================================================
    // REABRIR ARQUIVO DEPOIS DO FINAL
    // =========================================================

    month01Reopen0509
        ?.addEventListener(
            'click',
            () => {
                if (month01Finale0509) {
                    month01Finale0509
                        .classList
                        .remove('show');

                    month01Finale0509.hidden =
                        true;
                }


                if (month01Archive0509) {
                    month01Archive0509.hidden =
                        false;
                }


                updateMonth01Progress0509();
                renderMonth01Grid0509();

                refreshAccordion(
                    month01Archive0509
                );


                setTimeout(
                    () =>
                        month01Archive0509
                            ?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            }),
                    80
                );
            }
        );


    // =========================================================
    // BAT DELIVERY — 23.09
    // =========================================================
    const batDelivery2309 = document.getElementById('bat-delivery-2309');
    const batCanvas2309 = document.getElementById('bat-delivery-canvas-2309');

    if (batDelivery2309 && batCanvas2309) {
        const ctx = batCanvas2309.getContext('2d');
        const startOverlay = document.getElementById('bat-delivery-start-2309');
        const failOverlay = document.getElementById('bat-delivery-fail-2309');
        const failTitle = document.getElementById('bat-delivery-fail-title-2309');
        const failCopy = document.getElementById('bat-delivery-fail-copy-2309');
        const retryButton = document.getElementById('bat-delivery-retry-2309');
        const mercyButton = document.getElementById('bat-delivery-mercy-2309');
        const progressText = document.getElementById('bat-delivery-progress-2309');
        const statusText = document.getElementById('bat-delivery-status-2309');
        const arrival = document.getElementById('bat-delivery-arrival-2309');
        const victoryOverlay = document.getElementById('bat-delivery-victory-2309');
        const openLetterButton = document.getElementById('bat-delivery-open-letter-2309');
        const letter = document.getElementById('bat-delivery-letter-2309');
        const replayButton = document.getElementById('bat-delivery-replay-2309');
        const liveRegion = document.getElementById('bat-delivery-live-2309');

        const WORLD_W = 360;
        const WORLD_H = 520;
        const BAT_X = 76;
        const BAT_RADIUS = 12;
        const GRAVITY = 650;
        const FLAP_VELOCITY = -275;
        const OBSTACLE_SPEED = 80;
        const OBSTACLE_WIDTH = 48;
        const GAP_HEIGHT = 194;
        const GAP_CENTERS = [198, 315, 218, 304, 184, 326, 244];

        const failureMessages = [
            ['LOVE LETTER INTEGRITY: 96%', 'o morcego é péssimo motorista. a carta tá bem.'],
            ['LOVE LETTER INTEGRITY: 91%', 'gotham continua dificultando o serviço postal.'],
            ['LOVE LETTER INTEGRITY: 87%', 'ele tentou. juro. podemos autorizar uma rota de emergência.']
        ];

        let state = 'ready';
        let failures = 0;
        let batY = WORLD_H / 2;
        let batVelocity = 0;
        let obstacles = [];
        let passed = 0;
        let lastTime = 0;
        let worldTime = 0;
        let arrivalStartedAt = 0;
        let skylineOffset = 0;
        let animationFrame = null;

        const stars = Array.from({ length: 38 }, (_, index) => ({
            x: (index * 83 + 19) % WORLD_W,
            y: 22 + ((index * 47 + 13) % 245),
            r: index % 5 === 0 ? 1.25 : .7,
            a: .18 + ((index * 17) % 45) / 100
        }));

        function announce(text) {
            if (liveRegion) liveRegion.textContent = text;
        }

        function resizeCanvas() {
            const rect = batCanvas2309.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            batCanvas2309.width = Math.max(1, Math.round(rect.width * dpr));
            batCanvas2309.height = Math.max(1, Math.round(rect.height * dpr));
        }

        function setWorldTransform() {
            ctx.setTransform(
                batCanvas2309.width / WORLD_W,
                0,
                0,
                batCanvas2309.height / WORLD_H,
                0,
                0
            );
        }

        function buildObstacles() {
            obstacles = GAP_CENTERS.map((center, index) => ({
                x: 430 + index * 202,
                width: OBSTACLE_WIDTH,
                gapTop: center - GAP_HEIGHT / 2,
                gapBottom: center + GAP_HEIGHT / 2,
                passed: false,
                billboard: index === 3
            }));
        }

        function resetRun() {
            batY = WORLD_H / 2;
            batVelocity = 0;
            passed = 0;
            skylineOffset = 0;
            buildObstacles();
            updateHud();
        }

        function updateHud() {
            const percent = Math.round((passed / GAP_CENTERS.length) * 100);
            if (progressText) progressText.textContent = `${percent}%`;
        }

        function hideOverlays() {
            if (startOverlay) startOverlay.hidden = true;
            if (failOverlay) failOverlay.hidden = true;
        }

        function startGame() {
            if (state === 'running' || state === 'arriving') return;

            if (letter && !letter.hidden) {
                letter.classList.remove('show');
                letter.hidden = true;
            }

            if (arrival) arrival.hidden = true;
            resetRun();
            hideOverlays();
            state = 'running';
            batVelocity = FLAP_VELOCITY * .72;
            if (statusText) statusText.textContent = 'IN TRANSIT';
            announce('entrega em andamento. toque na tela para manter o morceguinho voando.');
        }

        function flap() {
            if (state === 'ready' || state === 'failed') {
                startGame();
                return;
            }

            if (state === 'running') {
                batVelocity = FLAP_VELOCITY;
            }
        }

        function failRun() {
            if (state !== 'running') return;

            state = 'failed';
            failures += 1;

            const message = failureMessages[Math.min(failures - 1, failureMessages.length - 1)];
            if (failTitle) failTitle.textContent = message[0];
            if (failCopy) failCopy.textContent = message[1];
            if (failOverlay) failOverlay.hidden = false;
            if (mercyButton) mercyButton.hidden = failures < 3;
            if (statusText) statusText.textContent = 'ROUTE INTERRUPTED';
            announce(message[1]);
        }

        function beginArrival() {
            if (state !== 'running') return;
            state = 'arriving';
            arrivalStartedAt = performance.now();
            batVelocity = 0;
            if (progressText) progressText.textContent = '100%';
            if (statusText) statusText.textContent = 'DESTINATION FOUND';
            announce('destino encontrado. finalizando entrega.');
        }

        function completeDelivery(emergency = false) {
            state = 'delivered';
            hideOverlays();

            if (progressText) {
                progressText.textContent = '100%';
            }

            if (statusText) {
                statusText.textContent =
                    emergency
                        ? 'EMERGENCY ROUTE COMPLETE'
                        : 'DELIVERED';
            }


            /*
             * Primeiro: vitória aparece dentro
             * da própria tela do jogo.
             */

            if (victoryOverlay) {
                victoryOverlay.hidden = false;
                victoryOverlay.classList.remove('show');

                requestAnimationFrame(() => {
                    victoryOverlay.classList.add('show');
                });
            }


            announce(
                'entrega concluída. uma carta de amor chegou para você.'
            );


            /*
             * Depois de um tempinho, some a tela
             * de vitória e aparece a correspondência.
             */

            window.setTimeout(() => {

                if (victoryOverlay) {
                    victoryOverlay.classList.remove('show');

                    window.setTimeout(() => {
                        victoryOverlay.hidden = true;
                    }, 450);
                }


                if (arrival) {
                    arrival.hidden = false;
                    arrival.classList.remove('show');

                    requestAnimationFrame(() => {
                        arrival.classList.add('show');
                        refreshAccordion(batDelivery2309);
                    });
                }

            }, 1650);
        }

        function openLetter() {
            if (!letter) return;

            letter.hidden = false;
            requestAnimationFrame(() => {
                letter.classList.add('show');
                refreshAccordion(letter);
            });

            window.setTimeout(() => {
                letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
        }

        function replayGame() {
            if (letter) {
                letter.classList.remove('show');
                letter.hidden = true;
            }

            if (arrival) {
                arrival.classList.remove('show');
                arrival.hidden = true;
            }

            state = 'ready';
            failures = 0;
            resetRun();
            if (startOverlay) startOverlay.hidden = false;
            if (failOverlay) failOverlay.hidden = true;
            if (mercyButton) mercyButton.hidden = true;
            if (statusText) statusText.textContent = 'READY';

            batDelivery2309.scrollIntoView({ behavior: 'smooth', block: 'center' });
            refreshAccordion(batDelivery2309);
        }

        function circleRectCollision(cx, cy, radius, rectX, rectY, rectW, rectH) {
            const nearestX = Math.max(rectX, Math.min(cx, rectX + rectW));
            const nearestY = Math.max(rectY, Math.min(cy, rectY + rectH));
            const dx = cx - nearestX;
            const dy = cy - nearestY;
            return dx * dx + dy * dy < radius * radius;
        }

        function checkCollisions() {
            if (batY - BAT_RADIUS < 4 || batY + BAT_RADIUS > WORLD_H - 7) {
                failRun();
                return;
            }

            for (const obstacle of obstacles) {
                const hitsTop = circleRectCollision(
                    BAT_X,
                    batY,
                    BAT_RADIUS,
                    obstacle.x,
                    0,
                    obstacle.width,
                    obstacle.gapTop
                );

                const hitsBottom = circleRectCollision(
                    BAT_X,
                    batY,
                    BAT_RADIUS,
                    obstacle.x,
                    obstacle.gapBottom,
                    obstacle.width,
                    WORLD_H - obstacle.gapBottom
                );

                if (hitsTop || hitsBottom) {
                    failRun();
                    return;
                }
            }
        }

        function update(dt, timestamp) {
            worldTime = timestamp;

            if (state === 'running') {
                batVelocity += GRAVITY * dt;
                batY += batVelocity * dt;
                skylineOffset += OBSTACLE_SPEED * .17 * dt;

                obstacles.forEach(obstacle => {
                    obstacle.x -= OBSTACLE_SPEED * dt;

                    if (!obstacle.passed && obstacle.x + obstacle.width < BAT_X - BAT_RADIUS) {
                        obstacle.passed = true;
                        passed += 1;
                        updateHud();

                        if (passed === obstacles.length) {
                            beginArrival();
                        }
                    }
                });

                checkCollisions();
            } else if (state === 'arriving') {
                const elapsed = (timestamp - arrivalStartedAt) / 1000;
                const targetY = WORLD_H * .49;
                batY += (targetY - batY) * Math.min(1, dt * 4.4);

                if (elapsed > 1.15) {
                    completeDelivery(false);
                }
            }
        }

        function drawBackground() {
            const gradient = ctx.createLinearGradient(0, 0, 0, WORLD_H);
            gradient.addColorStop(0, '#05070d');
            gradient.addColorStop(.58, '#111523');
            gradient.addColorStop(1, '#090a0f');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, WORLD_W, WORLD_H);

            stars.forEach(star => {
                ctx.globalAlpha = star.a;
                ctx.fillStyle = '#f7efb1';
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.globalAlpha = 1;

            const signal = ctx.createRadialGradient(302, 84, 5, 302, 84, 64);
            signal.addColorStop(0, 'rgba(255, 224, 82, .2)');
            signal.addColorStop(1, 'rgba(255, 224, 82, 0)');
            ctx.fillStyle = signal;
            ctx.beginPath();
            ctx.arc(302, 84, 64, 0, Math.PI * 2);
            ctx.fill();

            drawDistantSkyline();
        }

        function drawDistantSkyline() {
            ctx.save();
            ctx.globalAlpha = .7;
            ctx.fillStyle = '#121722';

            const widths = [36, 24, 42, 30, 26, 46, 32, 40, 25, 44, 34, 27];
            let x = -(skylineOffset % 120);
            let index = 0;

            while (x < WORLD_W + 60) {
                const width = widths[index % widths.length];
                const height = 58 + ((index * 31) % 85);
                ctx.fillRect(x, WORLD_H - height, width, height);

                ctx.fillStyle = 'rgba(247, 218, 94, .12)';
                for (let wy = WORLD_H - height + 12; wy < WORLD_H - 12; wy += 18) {
                    for (let wx = x + 8; wx < x + width - 5; wx += 14) {
                        if (((Math.round(wx) + Math.round(wy) + index) % 3) === 0) {
                            ctx.fillRect(wx, wy, 3, 5);
                        }
                    }
                }
                ctx.fillStyle = '#121722';

                x += width + 9;
                index += 1;
            }

            ctx.restore();
        }

        function drawBuildingBlock(x, y, width, height, isTop, billboard = false) {
            if (height <= 0) return;

            const buildingGradient = ctx.createLinearGradient(x, y, x + width, y + height);
            buildingGradient.addColorStop(0, '#171b24');
            buildingGradient.addColorStop(1, '#080a0f');
            ctx.fillStyle = buildingGradient;
            ctx.fillRect(x, y, width, height);

            ctx.strokeStyle = 'rgba(245, 211, 69, .2)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + .5, y + .5, width - 1, height - 1);

            ctx.fillStyle = 'rgba(246, 217, 91, .18)';
            const startY = isTop ? Math.max(12, y + 15) : y + 16;
            const endY = isTop ? y + height - 13 : Math.min(WORLD_H - 12, y + height - 12);

            for (let wy = startY; wy < endY; wy += 24) {
                for (let wx = x + 9; wx < x + width - 8; wx += 16) {
                    if (((Math.round(wy) + Math.round(wx)) % 4) !== 0) {
                        ctx.fillRect(wx, wy, 4, 6);
                    }
                }
            }

            if (billboard && height > 100) {
                const signY = y + 23;
                ctx.fillStyle = '#090a0e';
                ctx.strokeStyle = '#e5c84e';
                ctx.lineWidth = 1;
                ctx.fillRect(x - 13, signY, width + 26, 39);
                ctx.strokeRect(x - 13, signY, width + 26, 39);

                ctx.textAlign = 'center';
                ctx.fillStyle = '#f4dc69';
                ctx.font = '700 7px Arial';
                ctx.fillText('BATMAN BEYOND', x + width / 2, signY + 15);
                ctx.font = '700 8px Arial';
                ctx.fillText('OUT OF STOCK', x + width / 2, signY + 28);
                ctx.textAlign = 'left';
            }
        }

        function drawObstacles() {
            obstacles.forEach(obstacle => {
                drawBuildingBlock(
                    obstacle.x,
                    0,
                    obstacle.width,
                    obstacle.gapTop,
                    true,
                    false
                );

                drawBuildingBlock(
                    obstacle.x,
                    obstacle.gapBottom,
                    obstacle.width,
                    WORLD_H - obstacle.gapBottom,
                    false,
                    obstacle.billboard
                );

                ctx.fillStyle = '#d9bc43';
                ctx.globalAlpha = .42;
                ctx.fillRect(obstacle.x - 3, obstacle.gapTop - 5, obstacle.width + 6, 5);
                ctx.fillRect(obstacle.x - 3, obstacle.gapBottom, obstacle.width + 6, 5);
                ctx.globalAlpha = 1;
            });
        }

        function drawBat(timestamp) {
            let displayY = batY;
            if (state === 'ready') {
                displayY += Math.sin(timestamp / 340) * 5;
            }

            const tilt = state === 'running'
                ? Math.max(-.35, Math.min(.42, batVelocity / 620))
                : 0;
            const wing = Math.sin(timestamp / 85) * 4;

            ctx.save();
            ctx.translate(BAT_X, displayY);
            ctx.rotate(tilt);

            ctx.shadowColor = 'rgba(246, 213, 74, .33)';
            ctx.shadowBlur = 14;

            ctx.fillStyle = '#0a0a0c';
            ctx.strokeStyle = '#f0d253';
            ctx.lineWidth = 1.4;

            ctx.beginPath();
            ctx.moveTo(-4, -3);
            ctx.quadraticCurveTo(-22, -17 - wing, -30, 0);
            ctx.quadraticCurveTo(-22, -2, -15, 11 + wing * .35);
            ctx.quadraticCurveTo(-8, 6, -4, 4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(4, -3);
            ctx.quadraticCurveTo(22, -17 + wing, 30, 0);
            ctx.quadraticCurveTo(22, -2, 15, 11 - wing * .35);
            ctx.quadraticCurveTo(8, 6, 4, 4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.ellipse(0, 0, 8, 11, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(-6, -8);
            ctx.lineTo(-4, -17);
            ctx.lineTo(0, -10);
            ctx.lineTo(4, -17);
            ctx.lineTo(6, -8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = '#f4d85b';
            ctx.beginPath();
            ctx.arc(-3, -4, 1.15, 0, Math.PI * 2);
            ctx.arc(3, -4, 1.15, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#e7dbc1';
            ctx.fillStyle = '#f5ead3';
            ctx.lineWidth = .9;
            ctx.fillRect(-7, 13, 14, 9);
            ctx.strokeRect(-7, 13, 14, 9);
            ctx.beginPath();
            ctx.moveTo(-7, 13);
            ctx.lineTo(0, 18);
            ctx.lineTo(7, 13);
            ctx.stroke();

            ctx.fillStyle = '#b44a55';
            ctx.font = '700 6px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('♡', 0, 21);

            ctx.restore();
        }

        function drawArrivalMarker() {
            if (state !== 'arriving' && state !== 'delivered') return;

            ctx.save();
            ctx.globalAlpha = .75;
            ctx.strokeStyle = '#e6ca55';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 5]);
            ctx.beginPath();
            ctx.moveTo(292, 190);
            ctx.lineTo(292, 337);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = '#f4d962';
            ctx.font = '700 9px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('MOSSORÓ, RN', 292, 177);
            ctx.fillText('♡', 292, 352);
            ctx.restore();
        }

        function draw(timestamp) {
            setWorldTransform();
            ctx.clearRect(0, 0, WORLD_W, WORLD_H);
            drawBackground();
            drawObstacles();
            drawArrivalMarker();
            drawBat(timestamp);
        }

        function frame(timestamp) {
            const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, .032) : 0;
            lastTime = timestamp;
            update(dt, timestamp);
            draw(timestamp);
            animationFrame = requestAnimationFrame(frame);
        }

        batCanvas2309.addEventListener('pointerdown', event => {
            event.preventDefault();
            flap();
        });

        startOverlay?.addEventListener('pointerdown', event => {
            if (event.target.closest('button')) return;
            event.preventDefault();
            startGame();
        });

        document.getElementById('bat-delivery-start-button-2309')
            ?.addEventListener('click', startGame);

        retryButton?.addEventListener('click', startGame);
        mercyButton?.addEventListener('click', () => completeDelivery(true));
        openLetterButton?.addEventListener('click', openLetter);
        replayButton?.addEventListener('click', replayGame);

        document.addEventListener('keydown', event => {
            if (!batDelivery2309.closest('.diary-entry')?.classList.contains('active')) return;
            if (event.code !== 'Space' && event.code !== 'ArrowUp') return;
            if (['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement?.tagName)) return;

            event.preventDefault();
            flap();
        });

        const resizeObserver = new ResizeObserver(() => resizeCanvas());
        resizeObserver.observe(batCanvas2309);
        resizeCanvas();
        resetRun();
        animationFrame = requestAnimationFrame(frame);

        window.addEventListener('beforeunload', () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            resizeObserver.disconnect();
        }, { once: true });
    }

    // =========================================================
    // 30.09 — BATCOMPUTER CASE
    // =========================================================

    const sept30Experience =
        document.getElementById('sept30-experience');

    const sept30Investigation =
        document.getElementById('sept30-investigation');

    const sept30CaseReady =
        document.getElementById('sept30-case-ready');

    const sept30FinalLetter =
        document.getElementById('sept30-final-letter');

    const sept30Completed =
        new Set();


    function refreshSept30(target) {
        if (!target) return;

        refreshAccordion(target);
    }


    function completeSept30Module(moduleName) {
        if (sept30Completed.has(moduleName)) {
            return;
        }

        sept30Completed.add(moduleName);

        document
            .querySelector(
                `[data-sept30-node="${moduleName}"]`
            )
            ?.classList
            .add('is-complete');


        if (
            sept30Completed.size === 5 &&
            sept30CaseReady
        ) {
            sept30CaseReady.hidden = false;

            refreshSept30(
                sept30CaseReady
            );

            setTimeout(
                () => {
                    sept30CaseReady
                        .scrollIntoView({
                            behavior: 'smooth',
                            block: 'center'
                        });
                },
                420
            );
        }
    }


    // =========================================================
    // 01 — PCB SCANNER
    // =========================================================

    const sept30Scanner =
        document.getElementById(
            'sept30-scanner'
        );

    const sept30ScanBtn =
        document.getElementById(
            'sept30-scan-btn'
        );

    const sept30ScanCopy =
        document.getElementById(
            'sept30-scan-copy'
        );


    sept30ScanBtn
        ?.addEventListener(
            'click',
            () => {

                if (
                    sept30Scanner
                        ?.classList
                        .contains('is-scanned')
                ) {
                    return;
                }


                sept30ScanBtn.disabled = true;

                sept30ScanBtn.innerHTML =
                    '<span>⌁</span> scanning...';


                sept30Scanner
                    ?.classList
                    .add('is-scanning');


                setTimeout(
                    () => {
                        sept30Scanner
                            ?.classList
                            .remove('is-scanning');

                        sept30Scanner
                            ?.classList
                            .add('is-scanned');

                        sept30ScanBtn.innerHTML =
                            '<span>✓</span> match confirmed';
                    },
                    1450
                );


                setTimeout(
                    () => {

                        if (sept30ScanCopy) {
                            sept30ScanCopy.hidden =
                                false;
                        }

                        completeSept30Module(
                            'pcb'
                        );

                        refreshSept30(
                            sept30ScanCopy
                        );

                    },
                    1850
                );
            }
        );


    // =========================================================
    // 02 — PAIRING
    // =========================================================

    const sept30PairSystem =
        document.getElementById(
            'sept30-pair-system'
        );

    const sept30PairButtons =
        [
            ...document.querySelectorAll(
                '[data-sept30-pair]'
            )
        ];

    const sept30PairComplete =
        document.getElementById(
            'sept30-pair-complete'
        );

    const sept30PairCopy =
        document.getElementById(
            'sept30-pair-copy'
        );

    const sept30Paired =
        new Set();


    sept30PairButtons
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const person =
                        button.dataset
                            .sept30Pair;


                    if (
                        sept30Paired
                            .has(person)
                    ) {
                        return;
                    }


                    sept30Paired
                        .add(person);


                    button
                        .classList
                        .add(
                            'is-selected'
                        );


                    button
                        .setAttribute(
                            'aria-pressed',
                            'true'
                        );


                    if (
                        sept30Paired.size !==
                        sept30PairButtons.length
                    ) {
                        return;
                    }


                    sept30PairSystem
                        ?.classList
                        .add('is-paired');


                    setTimeout(
                        () => {

                            if (
                                sept30PairComplete
                            ) {
                                sept30PairComplete.hidden =
                                    false;
                            }

                            if (
                                sept30PairCopy
                            ) {
                                sept30PairCopy.hidden =
                                    false;
                            }


                            completeSept30Module(
                                'pair'
                            );


                            refreshSept30(
                                sept30PairSystem
                            );

                        },
                        450
                    );
                }
            );
        });


    // =========================================================
    // 03 — ROUTE RECALCULATION
    // =========================================================

    const sept30RouteMap =
        document.getElementById(
            'sept30-route-map'
        );

    const sept30RouteBtn =
        document.getElementById(
            'sept30-route-btn'
        );

    const sept30RouteResult =
        document.getElementById(
            'sept30-route-result'
        );

    const sept30RouteCopy =
        document.getElementById(
            'sept30-route-copy'
        );

    const sept30RouteObstacles =
        [
            ...document.querySelectorAll(
                '[data-route-obstacle]'
            )
        ];


    sept30RouteBtn
        ?.addEventListener(
            'click',
            () => {

                if (
                    sept30RouteMap
                        ?.classList
                        .contains(
                            'is-complete'
                        )
                ) {
                    return;
                }


                sept30RouteBtn.disabled =
                    true;

                sept30RouteBtn.textContent =
                    'recalculating...';


                sept30RouteMap
                    ?.classList
                    .add(
                        'is-running'
                    );


                sept30RouteObstacles
                    .forEach(
                        (
                            obstacle,
                            index
                        ) => {

                            setTimeout(
                                () => {
                                    obstacle
                                        .classList
                                        .add(
                                            'is-visible'
                                        );
                                },
                                450 +
                                index * 390
                            );
                        }
                    );


                setTimeout(
                    () => {

                        sept30RouteMap
                            ?.classList
                            .remove(
                                'is-running'
                            );

                        sept30RouteMap
                            ?.classList
                            .add(
                                'is-complete'
                            );


                        sept30RouteBtn
                            .textContent =
                            'route maintained ✓';


                        if (
                            sept30RouteResult
                        ) {
                            sept30RouteResult.hidden =
                                false;
                        }


                        if (
                            sept30RouteCopy
                        ) {
                            sept30RouteCopy.hidden =
                                false;
                        }


                        completeSept30Module(
                            'route'
                        );


                        refreshSept30(
                            sept30RouteMap
                        );

                    },
                    2600
                );
            }
        );


    // =========================================================
    // 04 — PRIORITIES
    // =========================================================

    const sept30PriorityButtons =
        [
            ...document.querySelectorAll(
                '[data-sept30-priority]'
            )
        ];

    const sept30PriorityRestored =
        document.getElementById(
            'sept30-priority-restored'
        );

    const sept30ChoiceCopy =
        document.getElementById(
            'sept30-choice-copy'
        );


    sept30PriorityButtons
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    if (
                        button
                            .classList
                            .contains('is-on')
                    ) {
                        return;
                    }


                    button
                        .classList
                        .add('is-on');


                    button
                        .setAttribute(
                            'aria-pressed',
                            'true'
                        );


                    const allOn =
                        sept30PriorityButtons
                            .every(
                                item =>
                                    item
                                        .classList
                                        .contains(
                                            'is-on'
                                        )
                            );


                    if (!allOn) {
                        return;
                    }


                    setTimeout(
                        () => {

                            if (
                                sept30PriorityRestored
                            ) {
                                sept30PriorityRestored.hidden =
                                    false;
                            }


                            if (
                                sept30ChoiceCopy
                            ) {
                                sept30ChoiceCopy.hidden =
                                    false;
                            }


                            completeSept30Module(
                                'choice'
                            );


                            refreshSept30(
                                sept30ChoiceCopy
                            );

                        },
                        350
                    );
                }
            );
        });


    // =========================================================
    // 05 — JOB OUTCOMES
    // =========================================================

    const sept30OutcomeButtons =
        [
            ...document.querySelectorAll(
                '[data-sept30-outcome]'
            )
        ];

    const sept30OutcomeScreen =
        document.getElementById(
            'sept30-outcome-screen'
        );

    const sept30AllOutcomes =
        document.getElementById(
            'sept30-all-outcomes'
        );

    const sept30WorkCopy =
        document.getElementById(
            'sept30-work-copy'
        );

    const sept30VisitedOutcomes =
        new Set();


    const sept30OutcomeMessages = {

        like: {
            title:
                'OUTCOME 01 // I LIKE IT',

            text:
                'então eu vou ficar feliz contigo. quero ouvir sobre as coisinhas que deram certo, as pessoas legais, aquilo que você aprendeu e cada pequena vitória que fizer esse começo parecer menos assustador.'
        },

        dislike: {
            title:
                'OUTCOME 02 // NOT FOR ME',

            text:
                'então tudo bem. você pode descobrir que não quer isso, sair depois e continuar procurando outra coisa. tentar alguma coisa e perceber que ela não combina contigo continua sendo uma descoberta válida.'
        },

        unsure: {
            title:
                'OUTCOME 03 // STILL PROCESSING',

            text:
                'então você simplesmente não precisa decidir ainda. pode viver um dia de cada vez até conseguir entender como se sente. não existe prazo pra transformar uma experiência nova numa resposta definitiva.'
        }
    };


    sept30OutcomeButtons
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const outcome =
                        button.dataset
                            .sept30Outcome;

                    const message =
                        sept30OutcomeMessages[
                        outcome
                        ];


                    if (!message) {
                        return;
                    }


                    sept30VisitedOutcomes
                        .add(outcome);


                    button
                        .classList
                        .add(
                            'is-visited'
                        );


                    if (
                        sept30OutcomeScreen
                    ) {
                        sept30OutcomeScreen
                            .innerHTML =
                            `
                                <span>
                                    ${message.title}
                                </span>

                                <p>
                                    ${message.text}
                                </p>
                            `;
                    }


                    if (
                        sept30VisitedOutcomes
                            .size !==
                        sept30OutcomeButtons
                            .length
                    ) {
                        refreshSept30(
                            sept30OutcomeScreen
                        );

                        return;
                    }


                    if (
                        sept30Completed
                            .has('work')
                    ) {
                        return;
                    }


                    setTimeout(
                        () => {

                            if (
                                sept30AllOutcomes
                            ) {
                                sept30AllOutcomes.hidden =
                                    false;
                            }


                            if (
                                sept30WorkCopy
                            ) {
                                sept30WorkCopy.hidden =
                                    false;
                            }


                            completeSept30Module(
                                'work'
                            );


                            refreshSept30(
                                sept30WorkCopy
                            );

                        },
                        350
                    );
                }
            );
        });


    // =========================================================
    // FINAL BAT SIGNAL
    // =========================================================

    const sept30BatSignal =
        document.getElementById(
            'sept30-batsignal'
        );


    function releaseSept30Bats(
        trigger
    ) {

        if (!trigger) return;


        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            return;
        }


        const rect =
            trigger.getBoundingClientRect();


        const originX =
            rect.left +
            rect.width / 2;


        const originY =
            rect.top +
            rect.height / 2;


        for (
            let i = 0;
            i < 24;
            i++
        ) {

            const bat =
                document.createElement(
                    'span'
                );


            bat.className =
                'sept30-final-bat';


            bat.textContent =
                i % 6 === 0
                    ? '♡'
                    : '🦇';


            const angle =
                Math.random() *
                Math.PI *
                2;


            const distance =
                90 +
                Math.random() *
                230;


            const x =
                Math.cos(angle) *
                distance;


            const y =
                Math.sin(angle) *
                distance;


            const duration =
                900 +
                Math.random() *
                850;


            bat.style.left =
                `${originX}px`;


            bat.style.top =
                `${originY}px`;


            bat.style.setProperty(
                '--bat-x',
                `${x}px`
            );


            bat.style.setProperty(
                '--bat-y',
                `${y}px`
            );


            bat.style.setProperty(
                '--bat-rot',
                `${(
                    Math.random() -
                    .5
                ) * 170
                }deg`
            );


            bat.style.setProperty(
                '--bat-size',
                `${.7 +
                Math.random() *
                .8
                }rem`
            );


            bat.style.setProperty(
                '--bat-duration',
                `${duration}ms`
            );


            document.body
                .appendChild(
                    bat
                );


            setTimeout(
                () =>
                    bat.remove(),
                duration + 100
            );
        }
    }


    sept30BatSignal
        ?.addEventListener(
            'click',
            () => {

                if (
                    sept30BatSignal
                        .classList
                        .contains('is-lit')
                ) {
                    return;
                }


                sept30BatSignal
                    .classList
                    .add('is-lit');


                releaseSept30Bats(
                    sept30BatSignal
                );


                setTimeout(
                    () => {

                        sept30Investigation
                            ?.classList
                            .add(
                                'is-closing'
                            );

                    },
                    300
                );


                setTimeout(
                    () => {

                        if (
                            sept30Investigation
                        ) {
                            sept30Investigation.hidden =
                                true;
                        }


                        if (
                            sept30FinalLetter
                        ) {
                            sept30FinalLetter.hidden =
                                false;
                        }


                        refreshSept30(
                            sept30Experience
                        );


                        setTimeout(
                            () => {
                                sept30FinalLetter
                                    ?.scrollIntoView({
                                        behavior:
                                            'smooth',

                                        block:
                                            'start'
                                    });
                            },
                            100
                        );

                    },
                    900
                );
            }
        );

    /* =========================================================
       BIRDFLASH COMICS · BIRTHDAY ISSUE #026 · 20.10.2026
       Adicionar APÓS o último }); do script.js original.
       Não depende nem altera os jogos anteriores.
       ========================================================= */
    (() => {
        'use strict';
        // Durante testes, altere para true e depois VOLTE PARA false antes de publicar.
        const BD26_PREVIEW_MODE = false;
        function initBirthdayIssue26() {
            const root = document.getElementById('bd26-experience');
            if (!root || root.dataset.initialized === 'true') return;
            root.dataset.initialized = 'true';

            const open = root.querySelector('#bd26-open');
            const story = root.querySelector('#bd26-story');
            const caseButton = root.querySelector('.bd26-case-open');
            const caseNote = root.querySelector('#bd26-case-note');
            const blow = root.querySelector('#bd26-blow');
            const party = root.querySelector('#bd26-party-stage');
            const feedback = root.querySelector('#bd26-party-feedback');
            const wishWrap = root.querySelector('#bd26-wish-wrap');
            const candles = root.querySelector('#bd26-candles');
            const entry = document.getElementById('bd26-diary-entry');
            const october = entry?.closest('.month-section[data-month="2026-10"]');

            function smoothScroll(target) {
                if (!target) return;
                const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }

            // 26 velinhas de verdade (construídas sem imagens externas).
            if (candles && !candles.children.length) {
                for (let i = 0; i < 26; i++) {
                    const candle = document.createElement('i');
                    candle.className = 'bd26-candle';
                    candles.appendChild(candle);
                }
            }

            open?.addEventListener('click', () => {
                if (!story) return;
                story.hidden = false;
                open.hidden = true;
                open.setAttribute('aria-expanded', 'true');
                requestAnimationFrame(() => smoothScroll(story.querySelector('.bd26-gazette')));
            });

            caseButton?.addEventListener('click', () => {
                if (!caseNote) return;
                const show = caseNote.hidden;
                caseNote.hidden = !show;
                caseButton.setAttribute('aria-expanded', String(show));
                caseButton.textContent = show ? 'fechar relatório ♡' : 'ler o relatório confidencial ♡';
                if (show) requestAnimationFrame(() => smoothScroll(caseNote));
            });

            blow?.addEventListener('click', () => {
                if (party?.classList.contains('is-blown')) return;
                party?.classList.add('is-blown');
                party?.querySelector('.bd26-cake')?.setAttribute('aria-label', 'Bolo rosa com 26 velinhas apagadas');
                if (feedback) feedback.textContent = 'feliz 26 aninhos, princesa!!! ♡';
                blow.textContent = 'pedido feito ♡';
                blow.disabled = true;
                if (wishWrap) {
                    wishWrap.hidden = false;
                    requestAnimationFrame(() => smoothScroll(wishWrap));
                }
            });

            root.querySelectorAll('.bd26-wish').forEach(button => {
                button.addEventListener('click', () => {
                    const detail = button.querySelector('.bd26-wish-text');
                    if (!detail) return;
                    const show = detail.hidden;
                    detail.hidden = !show;
                    button.setAttribute('aria-expanded', String(show));
                });
            });

            function goToBirthdayEntry() {
                // Navegação compatível com as .app-view e os acordeões do Birdflash.
                document.querySelectorAll('.app-view').forEach(view => {
                    view.classList.toggle('active', view.dataset.view === 'diary');
                });
                document.body.dataset.birdflashView = 'diary';
                if (october) {
                    document.querySelectorAll('.month-section').forEach(section => {
                        const showing = section === october;
                        section.classList.toggle('active', showing);
                        section.querySelector(':scope > .month-header')?.setAttribute('aria-expanded', String(showing));
                    });
                }
                entry?.classList.add('active');
                entry?.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'true');
                window.setTimeout(() => smoothScroll(entry), 110);
            }

            const now = new Date();
            const isBirthday = BD26_PREVIEW_MODE ||
                (now.getFullYear() === 2026 && now.getMonth() === 9 && now.getDate() === 20);
            const home = document.getElementById('home-view');
            const callout = document.getElementById('bd26-home-callout');
            const diaryCard = document.getElementById('home-diary-card');
            const diaryBadge = document.getElementById('home-diary-feature-badge');
            const diaryDescription = document.getElementById('home-diary-description');
            const diaryDate = document.getElementById('home-diary-feature-date');

            function decorateHome() {
                const date = new Date();
                const active = BD26_PREVIEW_MODE ||
                    (date.getFullYear() === 2026 && date.getMonth() === 9 && date.getDate() === 20);
                home?.classList.toggle('bd26-is-birthday', active);
                if (callout) callout.hidden = !active;
                diaryCard?.classList.toggle('is-month-featured', active);
                if (diaryBadge) { diaryBadge.hidden = !active; if (active) diaryBadge.textContent = 'birthday ♡'; }
                if (diaryDescription) diaryDescription.textContent = active
                    ? "gotham's favorite girl turns 26 · uma edição só pra você"
                    : 'músicas, textinhos e pedacinhos dos nossos dias';
                if (diaryDate) { diaryDate.hidden = !active; if (active) diaryDate.textContent = '20.10 · special issue #026'; }
            }
            decorateHome();
            document.getElementById('bd26-home-link')?.addEventListener('click', goToBirthdayEntry);
            diaryCard?.addEventListener('click', () => {
                const date = new Date();
                if (BD26_PREVIEW_MODE || (date.getFullYear() === 2026 && date.getMonth() === 9 && date.getDate() === 20)) {
                    window.setTimeout(goToBirthdayEntry, 80);
                }
            });
            // Caso a página permaneça aberta até a virada do dia, atualiza automaticamente.
            if (isBirthday && !BD26_PREVIEW_MODE) {
                const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
                window.setTimeout(decorateHome, midnight.getTime() - now.getTime() + 100);
            }
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initBirthdayIssue26, { once: true });
        } else {
            initBirthdayIssue26();
        }
    })();

    /* BIRDFLASH HALLOWEEN — FINAL 31.10: haunted rooms + quarto final + três corações + cartinha e pós-créditos (no dependencies) */
    (() => {
        'use strict';
        const root = document.getElementById('bf-hw-game'); if (!root || root.dataset.hwReady) return; root.dataset.hwReady = '1';
        const canvas = root.querySelector('.bf-hw-canvas'), ctx = canvas.getContext('2d');
        const intro = root.querySelector('[data-hw-intro]'), dialog = root.querySelector('[data-hw-dialog]');
        const txt = root.querySelector('[data-hw-dialog-text]'), who = root.querySelector('[data-hw-speaker]'), count = root.querySelector('[data-hw-count]');
        const prompt = root.querySelector('[data-hw-prompt]'), roomLabel = root.querySelector('[data-hw-room]'), roomDesc = root.querySelector('[data-hw-room-desc]');
        const nextButton = root.querySelector('[data-hw-next]');
        const base = new URL('.', document.currentScript?.src || window.location.href);
        const sprites = {};
        ['julia-front', 'julia-back', 'duda-front', 'duda-back'].forEach(id => { const img = new Image(); img.src = new URL('assets/' + id + '.png', base).href; img.onload = () => render(); sprites[id] = img; });
        const W = 480, H = 320; let last = performance.now(), raf = 0;
        let room = 'outside', started = false; const player = { x: 236, y: 285, facing: 'up', steps: 0 };
        const SAVE_KEY = 'birdflash.halloween.v04.progress';
        const LEGACY_KEY = 'birdflash.halloween.v03.progress';
        const reward = root.querySelector('[data-hw-reward]');
        const credits = root.querySelector('[data-hw-credits]');
        const songPanel = root.querySelector('[data-hw-song-panel]');
        const songFrame = root.querySelector('[data-hw-song-frame]');
        // Optional: paste a Spotify embed URL here after choosing the dedication.
        const SPOTIFY_EMBED_URL = 'https://open.spotify.com/embed/track/2mIrfke7vosXAEWfz6ucyo?utm_source=generator&theme=0&si=80bd7adf6e5545d3';
        let finalLetterRead = false, finalCompleted = false, hugActive = false, rewardOpen = false, visitedFinal = false, rewardTimer = null;
        let hearts = 0, coatRevealed = false; const openedPumpkins = new Set(); let heardUnlocked = false;
        try {
            const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || localStorage.getItem(LEGACY_KEY) || 'null'); if (saved) {
                coatRevealed = !!saved.coatRevealed; for (const n of saved.openedPumpkins || []) { if (Number.isInteger(n) && n >= 0 && n <= 2) openedPumpkins.add(n); }
                finalCompleted = !!saved.finalCompleted; finalLetterRead = !!saved.finalLetterRead || finalCompleted; hearts = (coatRevealed ? 1 : 0) + (openedPumpkins.size === 3 ? 1 : 0) + (finalCompleted ? 1 : 0);
            }
        } catch (e) { }
        const heartEl = root.querySelector('.bf-hw-hearts');
        function updateHearts() { if (!heartEl) return; heartEl.textContent = Array.from({ length: 3 }, (_, i) => i < hearts ? '♥' : '♡').join('  '); heartEl.setAttribute('aria-label', `${hearts} de 3 corações`); }
        function saveProgress() { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ coatRevealed, openedPumpkins: [...openedPumpkins], finalLetterRead, finalCompleted })); } catch (e) { } updateHearts(); }
        function awardHeart() {
            const next = (coatRevealed ? 1 : 0) + (openedPumpkins.size === 3 ? 1 : 0) + (finalCompleted ? 1 : 0); if (next <= hearts) return;
            hearts = next; saveProgress(); if (hearts === 3) { dialogue([['sistema', '♡ 3/3 — todos os corações foram encontrados.'], ['sistema', 'achievement unlocked: the bravest thing is loving you. ♡']], () => { rewardTimer = window.setTimeout(revealReward, 900); }); }
            else if (hearts === 2) { heardUnlocked = true; dialogue([['sistema', '♡ 2/3 — os dois primeiros corações foram encontrados!'], ['sistema', 'você ouviu uma fechadura se abrir no hall. a porta superior está destrancada.'], ['duda', 'ai, meu deus. isso significa que a parte emocional tá chegando. eu vou fingir costume.']]); }
            else dialogue([['sistema', '♡ 1/3 — primeiro coração encontrado!'], ['duda', 'eu não tenho medo de casaco, não. eu só respeito a possibilidade dele estar possuído.']]);
        }
        const held = new Set(); let lines = [], lineIndex = 0, onDialogClose = null, seenWelcome = false, seenDuda = false, seenPlaque = false, visitedShadow = false, visitedTreats = false;
        const prefersReduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const isTalking = () => lines.length > 0;
        const dialogue = (sequence, after = null) => { onDialogClose = after; held.clear(); document.querySelectorAll('#bf-hw-game .is-pressed').forEach(b => b.classList.remove('is-pressed')); lines = sequence; lineIndex = 0; dialog.hidden = false; showLine(); };
        function showLine() { let item = lines[lineIndex]; if (!item) return closeDialogue(); who.textContent = item[0]; txt.textContent = item[1]; count.textContent = (lineIndex + 1) + ' / ' + lines.length; nextButton.textContent = lineIndex === lines.length - 1 ? 'fechar ✓' : 'continuar ▸'; }
        function closeDialogue() { lines = []; dialog.hidden = true; const after = onDialogClose; onDialogClose = null; if (after) after(); updatePrompt(); }
        function next() { if (!isTalking()) return; lineIndex++; if (lineIndex >= lines.length) closeDialogue(); else showLine(); }
        const objects = {
            outside: [
                { x: 240, y: 207, r: 49, label: 'entrar na casa', id: 'entry', action: () => enterHall() },
                { x: 110, y: 244, r: 55, label: 'ler a placa', id: 'plaque', action: () => { seenPlaque = true; dialogue([['placa suspeita', 'CASA ASSOMBRADA · EDIÇÃO BRASILEIRA'], ['placa suspeita', 'orçamento: limitado. regulamentação sobrenatural: inexistente. sentimentos da proprietária: excessivos.'], ['duda', 'o brasil mal comemora halloween e eu me dei esse trabalho todo. me valoriza, mulher.']]); } },
                { x: 375, y: 264, r: 36, label: 'investigar a abóbora', id: 'pumpkin', action: () => dialogue([['abóbora', 'uma abóbora perfeitamente inofensiva.'], ['duda', 'eu pulei quando vi essa aqui acesa. prefiro não comentar.']]) }
            ],
            hall: [
                { x: 94, y: 157, r: 48, label: 'porta do vulto', id: 'left', action: () => enterShadow() },
                { x: 388, y: 157, r: 48, label: 'porta dos doces', id: 'right', action: () => enterTreats() },
                {
                    x: 242, y: 161, r: 44, label: hearts >= 2 ? 'porta destrancada' : 'investigar porta trancada', id: 'final', action: () => {
                        if (hearts < 2) dialogue([['porta trancada', 'dois corações são necessários para entrar no quarto proibido.'], ['duda', 'eu não fui conferir o que tem ali. respeito muito o sobrenatural.']]);
                        else enterFinal();
                    }
                },
                { x: 352, y: 244, r: 55, label: 'conversar com a duda', id: 'duda', action: () => dialogue([['duda', hearts >= 2 ? 'amor??? você já investigou tudo. acho que chegou a hora da última porta.' : 'amor???? ainda bem que tu chegou!'], ['duda', hearts >= 2 ? 'tô nervosa, mas dessa vez não é por causa de fantasma.' : 'tô fantasiada de bruxa mas sinceramente queria me teletransportar pra longe desses barulhos.'], ['sistema', 'a proprietária da casa assombrada está com medo da própria casa.'], ['duda', 'não precisava me expor assim.']]) },
                { x: 164, y: 163, r: 31, label: 'examinar quadro', id: 'portrait', action: () => dialogue([['sistema', 'o retrato parece acompanhar você com os olhos.'], ['duda', 'MENTIRA????'], ['sistema', 'mentira. mas funcionou.']]) },
                { x: 242, y: 301, r: 31, label: 'voltar ao jardim', id: 'exit', action: () => enterOutside() }
            ],
            shadow: [
                {
                    x: 350, y: 204, r: 53, label: coatRevealed ? 'reexaminar o casaco' : 'investigar vulto', id: 'coat', action: () => {
                        if (coatRevealed) return dialogue([['sistema', 'continua sendo um casaco. nenhum sinal de atividade demoníaca.'], ['duda', 'bom. a gente nunca é cuidadosa demais com essas coisas.']]);
                        coatRevealed = true; saveProgress(); dialogue([['sistema', 'uma sombra se move perto da cortina. você se aproxima, corajosamente...'], ['sistema', 'ameaça identificada: um CASACO pendurado num cabide.'], ['duda', 'NÃO. eu JURO que essa porra tava se mexendo.'], ['sistema', 'nível de perigo: 0%. nível de humilhação: 100%.']], awardHeart);
                    }
                },
                { x: 117, y: 248, r: 52, label: 'conversar com a duda', id: 'duda', action: () => dialogue([['duda', coatRevealed ? 'eu já sabia que era um casaco. só tava testando tua coragem.' : 'amor, fica aí. eu vou te dar apoio moral daqui da porta.'], ['sistema', 'apoio moral prestado atrás de uma poltrona.']]) },
                { x: 110, y: 175, r: 32, label: 'olhar o espelho', id: 'mirror', action: () => dialogue([['sistema', 'o espelho está embaçado. uma mensagem foi escrita nele.'], ['espelho', 'a garota de camiseta do batman fica muito bonita no luar.'], ['duda', 'eu posso ter escrito isso. não tenho provas contra mim.']]) },
                { x: 242, y: 307, r: 38, label: 'voltar ao hall', id: 'exit', action: () => enterHall('shadow') }
            ],
            treats: [
                ...[0, 1, 2].map((index) => ({ x: 156 + index * 85, y: 193, r: 38, label: `abrir abóbora ${index + 1}`, id: `candy${index}`, action: () => openTreat(index) })),
                { x: 90, y: 226, r: 42, label: 'examinar o caldeirão', id: 'cauldron', action: () => dialogue([['caldeirão', 'ingredientes: uma pitada de saudade, três abraços e vontade excessiva de beijar a júlia.'], ['duda', 'essa receita é confidencial, tá?']]) },
                { x: 401, y: 246, r: 46, label: 'conversar com a duda', id: 'duda', action: () => dialogue([['duda', openedPumpkins.size === 3 ? 'eu tentei fazer terror e inventei três maneiras de te paquerar. sucesso absoluto.' : 'essa sala é menos assustadora porque eu mesma decorei. e ainda fiquei com medo do caldeirão.'], ['sistema', openedPumpkins.size === 3 ? 'ninguém está surpreso.' : 'as abóboras parecem guardar três surpresas.']]) },
                { x: 242, y: 307, r: 38, label: 'voltar ao hall', id: 'exit', action: () => enterHall('treats') }
            ],
            final: [
                { x: 135, y: 215, r: 50, label: finalLetterRead ? 'reler bilhete' : 'ler bilhete', id: 'letter', action: () => readFinalLetter() },
                { x: 339, y: 230, r: 58, label: finalCompleted ? 'abraçar a duda' : 'conversar com a duda', id: 'duda', action: () => talkFinal() },
                { x: 241, y: 125, r: 41, label: 'olhar a lua', id: 'moon', action: () => dialogue([['sistema', 'dois lugares diferentes. o mesmo céu, a mesma lua.'], ['duda', 'e eu ainda te encontraria em qualquer universo. até nessa mansão que eu não tenho coragem de explorar.']]) },
                { x: 242, y: 307, r: 36, label: 'voltar ao hall', id: 'exit', action: () => enterHall('final') }
            ]
        };
        function openTreat(index) {
            if (openedPumpkins.has(index)) return dialogue([['abóbora', 'essa travessura já foi descoberta. escolhe outra, meu amor ♡']]);
            openedPumpkins.add(index); saveProgress();
            const segments = [
                [['abóbora 01 · gostosura', 'você ganhou um docinho e o direito intransferível de ser chamada de linda.'], ['duda', 'prêmio sem prazo de validade, inclusive.']],
                [['abóbora 02 · travessura', 'parabéns! você recebeu uma cantada horrorosa. não aceitamos devoluções.'], ['duda', 'se tu fosse uma assombração eu deixava tu me assombrar pelo resto da vida.'], ['sistema', 'a administração deveria ser proibida de flertar.']],
                [['abóbora 03 · surpresa', 'boo! um fantasminha apareceu segurando uma cartinha.'], ['fantasminha', 'você foi assombrada por uma mulher que sente muita saudade sua e quer beijar tua boca.']]
            ];
            const last = openedPumpkins.size === 3;
            dialogue(last ? [...segments[index], ['duda', 'eu tentei fazer uma experiência aterrorizante e terminei criando três formas diferentes de te paquerar.']] : segments[index], last ? awardHeart : null);
        }
        function enterFinal() {
            room = 'final'; hugActive = false; player.x = 242; player.y = 292; player.facing = 'up'; roomLabel.textContent = 'o quarto proibido'; roomDesc.textContent = 'a última coragem';
            if (!visitedFinal) { visitedFinal = true; dialogue([['sistema', 'a porta se abre. o quarto é silencioso, iluminado pela lua e por algumas velas.'], ['duda', 'oi, meu amor. nada de sustos agora, eu prometo.'], ['duda', 'tem um bilhetinho na mesinha. lê ele antes de falar comigo? ♡']]); } updatePrompt();
        }
        function readFinalLetter() {
            if (finalLetterRead) { dialogue([['bilhete', 'tem medos que fazem mais barulho do que uma casa mal-assombrada.'], ['bilhete', 'mas existem coisas bonitas demais para deixar o medo falar mais alto. ♡']]); return; }
            finalLetterRead = true; saveProgress(); dialogue([['sistema', 'sobre a mesa, há um envelope com a letra da duda.'], ['bilhete', 'tem medos que fazem mais barulho do que qualquer porta rangendo.'], ['bilhete', 'mas existem coisas bonitas demais para deixar o medo falar mais alto. ♡'], ['duda', 'amor... vem cá falar comigo?']]);
        }
        function talkFinal() {
            if (finalCompleted) { dialogue([['duda', 'vem cá, minha princesa. ainda tenho um abraço pra ti ♡']], () => { hugActive = true; player.x = 308; player.y = 243; player.facing = 'right'; revealReward(); }); return; }
            if (!finalLetterRead) { dialogue([['duda', 'antes de conversar, lê o bilhetinho que deixei naquela mesinha, meu amor.'], ['sistema', 'uma carta repousa sobre o móvel à esquerda.']]); return; }
            dialogue([
                ['duda', 'eu passei esse jogo inteiro fingindo que meu maior problema era ter medo de fantasma, espírito ou qualquer barulhinho suspeito.'],
                ['duda', 'e tá, eu realmente sou medrosa pra caralho KKKKKKK.'],
                ['duda', 'mas tem uma coisa que me assusta muito mais do que qualquer filme de terror.'],
                ['duda', 'eu tenho medo de te perder, amor.'],
                ['duda', 'de um dia não poder mais te chamar de minha, de não ter você comigo e de perder essas coisinhas nossas que eu amo tanto.'],
                ['duda', 'mas não quero viver antecipando uma tristeza que nem aconteceu, sabe?'],
                ['duda', 'prefiro aproveitar a felicidade imensa de te ter na minha vida, te amar e continuar construindo tudo isso contigo.'],
                ['duda', 'e, se depender de mim, ainda vou inventar muito joguinho idiota só pra te lembrar do quanto tu é amada.'],
                ['duda', 'vem cá, minha princesa. feliz halloween. eu te amo demais <3']
            ], completeFinal);
        }
        function completeFinal() {
            finalCompleted = true; finalLetterRead = true; hugActive = true; player.x = 308; player.y = 241; player.facing = 'right'; saveProgress(); updatePrompt();
            // Reward is shown only after the final heart award; no jumpscares or autoplay audio.
            awardHeart();
        }
        function revealReward() {
            if (!finalCompleted || !reward) return;
            if (rewardTimer !== null) { clearTimeout(rewardTimer); rewardTimer = null; }
            rewardOpen = true; reward.hidden = false;
            if (songPanel) { songPanel.hidden = false; }
            if (songFrame && SPOTIFY_EMBED_URL) { if (songFrame.getAttribute('src') !== SPOTIFY_EMBED_URL) songFrame.src = SPOTIFY_EMBED_URL; songFrame.hidden = false; root.querySelector('[data-hw-song-empty]')?.setAttribute('hidden', ''); }
            requestAnimationFrame(() => reward.scrollIntoView({ behavior: prefersReduce ? 'auto' : 'smooth', block: 'start' }));
        }
        function enterShadow() {
            room = 'shadow'; player.x = 242; player.y = 294; player.facing = 'up'; roomLabel.textContent = 'corredor do vulto'; roomDesc.textContent = 'barulho suspeito';
            if (!visitedShadow) { visitedShadow = true; dialogue([['duda', 'amor tem alguma coisa ali no canto. eu tenho CERTEZA.'], ['sistema', 'aproxime-se da sombra e aperte A para investigar. sem jumpscare, prometo ♡']]); } updatePrompt();
        }
        function enterTreats() {
            room = 'treats'; player.x = 242; player.y = 294; player.facing = 'up'; roomLabel.textContent = 'trick or treat?'; roomDesc.textContent = '3 abóboras · 3 surpresas';
            if (!visitedTreats) { visitedTreats = true; dialogue([['duda', 'eu tentei montar uma sala assustadora, mas tinha três abóboras e um caldeirão.'], ['sistema', 'investigue as três abóboras para descobrir as surpresas.']]); } updatePrompt();
        }
        function nearest() { if (!started || isTalking() || hugActive) return null; let best = null, d = 1e9; for (const obj of objects[room]) { let dist = Math.hypot(obj.x - player.x, obj.y - player.y); if (dist < obj.r && dist < d) { d = dist; best = obj; } } return best; }
        function updatePrompt() {
            if (hugActive) { prompt.textContent = 'aventura concluída ♡ tua recompensa está logo abaixo'; return; } if (!started) { prompt.innerHTML = 'use as setinhas para andar ♡'; return; } if (isTalking()) { prompt.textContent = 'toque em continuar para ler ♡'; return; }
            const target = nearest(); if (target) { prompt.replaceChildren(); let k = document.createElement('b'); k.textContent = 'A'; let name = target.id === 'final' ? (hearts >= 2 ? 'abrir porta destrancada' : 'investigar porta trancada') : target.label; k.textContent = 'A'; prompt.append(k, document.createTextNode(' ' + name)); } else prompt.textContent = room === 'outside' ? 'explore o jardim e encontre a entrada ♡' : room === 'hall' ? 'explore as portas ou converse com a duda ♡' : room === 'shadow' ? 'investigue a sombra ou volte ao hall ♡' : room === 'treats' ? 'encontre as três surpresas das abóboras ♡' : 'leia o bilhete e converse com a duda ♡';
        }
        function interact() { if (hugActive) { revealReward(); return; } if (!started) { intro.querySelector('[data-hw-start]')?.click(); return; } if (isTalking()) { next(); return; } let obj = nearest(); if (obj) obj.action(); else dialogue([['duda', 'chega um pouquinho mais perto, amor. meu alcance paranormal é limitado.']]); updatePrompt(); }
        function enterHall(from = null) { room = 'hall'; hugActive = false; player.x = from === 'shadow' ? 142 : from === 'treats' ? 340 : from === 'final' ? 242 : 242; player.y = from ? 201 : 247; player.facing = 'up'; roomLabel.textContent = 'hall da mansão'; roomDesc.textContent = '3 portas · muitos problemas'; if (!seenWelcome) { seenWelcome = true; dialogue([['duda', 'amor??? ainda bem que tu chegou.'], ['duda', 'eu fiz essa casa assombrada pra ti e agora tenho medo de ficar aqui sozinha.'], ['sistema', 'duas portas estão disponíveis! investigue o vulto e as abóboras para conseguir dois corações ♡']]); } updatePrompt(); }
        function enterOutside() { room = 'outside'; player.x = 238; player.y = 242; player.facing = 'down'; roomLabel.textContent = 'jardim assombrado'; roomDesc.textContent = 'edição brasileira'; updatePrompt(); }
        function reset() { held.clear(); if (rewardTimer !== null) clearTimeout(rewardTimer); rewardTimer = null; finalLetterRead = false; finalCompleted = false; hugActive = false; rewardOpen = false; visitedFinal = false; if (reward) reward.hidden = true; if (credits) credits.hidden = true; root.querySelector('[data-hw-credits-toggle]')?.removeAttribute('hidden'); if (songFrame) { songFrame.src = ''; songFrame.hidden = true; } hearts = 0; coatRevealed = false; openedPumpkins.clear(); heardUnlocked = false; saveProgress(); started = false; room = 'outside'; player.x = 236; player.y = 285; player.facing = 'up'; player.steps = 0; seenWelcome = false; seenDuda = false; seenPlaque = false; visitedShadow = false; visitedTreats = false; lines = []; onDialogClose = null; dialog.hidden = true; intro.hidden = false; roomLabel.textContent = 'jardim assombrado'; roomDesc.textContent = 'edição brasileira'; updatePrompt(); }
        root.querySelector('[data-hw-start]').addEventListener('click', () => { started = true; intro.hidden = true; updatePrompt(); });
        root.querySelector('[data-hw-action]').addEventListener('click', interact);
        nextButton.addEventListener('click', next);
        root.querySelector('[data-hw-reset]').addEventListener('click', reset);
        root.querySelector('[data-hw-credits-toggle]')?.addEventListener('click', () => { if (!credits) return; credits.hidden = false; root.querySelector('[data-hw-credits-toggle]')?.setAttribute('hidden', ''); requestAnimationFrame(() => credits.scrollIntoView({ behavior: prefersReduce ? 'auto' : 'smooth', block: 'nearest' })); });
        const directionToVector = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
        function oneStep(dir, px = 9) { if (!started || isTalking() || hugActive) return; let v = directionToVector[dir]; move(v[0] * px, v[1] * px, dir); }
        root.querySelectorAll('.bf-hw-arrow').forEach(button => {
            const dir = button.dataset.dir;
            button.addEventListener('pointerdown', e => { if (e.button !== undefined && e.button !== 0) return; e.preventDefault(); button.setPointerCapture?.(e.pointerId); held.add(dir); button.classList.add('is-pressed'); oneStep(dir, 7); });
            for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(ev, () => { held.delete(dir); button.classList.remove('is-pressed'); });
            button.addEventListener('contextmenu', e => e.preventDefault());
        });
        const isGameVisible = () => root.getBoundingClientRect().height > 0 && (!root.closest('.diary-entry') || root.closest('.diary-entry').classList.contains('active')) && (!root.closest('.app-view') || root.closest('.app-view').classList.contains('active'));
        const keyMap = { arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
        document.addEventListener('keydown', e => { if (!root.isConnected) return; const target = e.target; if (target?.matches?.('input,textarea,select,[contenteditable="true"]')) return; let key = e.key.toLowerCase(); if (keyMap[key]) { if (!isGameVisible()) return; e.preventDefault(); held.add(keyMap[key]); if (!e.repeat) oneStep(keyMap[key], 6); } else if (key === 'enter' || key === ' ' || key === 'e') { if (!isGameVisible()) return; e.preventDefault(); interact(); } else if (key === 'escape' && isTalking()) closeDialogue(); });
        document.addEventListener('keyup', e => { let dir = keyMap[e.key.toLowerCase()]; if (dir) held.delete(dir); });
        window.addEventListener('blur', () => held.clear());
        const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
        function move(dx, dy, dir) {
            let x = player.x + dx, y = player.y + dy;
            if (room === 'outside') {
                x = clamp(x, 43, 441); y = clamp(y, 204, 303);
                // the shrubbery and the sign are solid
                if (x > 70 && x < 131 && y > 224 && y < 263 && Math.hypot(x - 100, y - 241) < 30) { x = player.x; y = player.y; }
            } else if (room === 'hall') {
                x = clamp(x, 36, 444); y = clamp(y, 157, 307);
                if (x > 55 && x < 100 && y > 241 && y < 288) { x = player.x; y = player.y; }
                if (x > 416 && x < 452 && y > 235 && y < 270) { x = player.x; y = player.y; }
            } else if (room === 'shadow') {
                x = clamp(x, 38, 442); y = clamp(y, 162, 307);
                // Furniture occupies a portion of the sides; the coat itself stays reachable.
                if (x < 76 && y > 216 && y < 275) { x = player.x; y = player.y; }
            } else if (room === 'treats') {
                x = clamp(x, 35, 445); y = clamp(y, 166, 307);
                // The cauldron sits on a side stand; interact from its open side.
                if (x < 69 && y > 220 && y < 274) { x = player.x; y = player.y; }
            } else if (room === 'final') {
                x = clamp(x, 37, 444); y = clamp(y, 165, 307);
                if (x < 94 && y > 220 && y < 280) { x = player.x; y = player.y; }
            }
            player.x = x; player.y = y; player.facing = dir; player.steps += Math.hypot(dx, dy); updatePrompt();
        }
        function r(x, y, w, h, fill, rad = 0) { ctx.fillStyle = fill; if (!rad) ctx.fillRect(x, y, w, h); else { ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.fill(); } }
        function oval(x, y, rx, ry, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
        function path(points, fill, stroke = null, sw = 1) { ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); } }
        function line(x1, y1, x2, y2, color, width = 1) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        function text(x, y, label, size = 10, color = '#f5e4e7', align = 'center', font = 'sans-serif', maxWidth = 0) {
            ctx.save(); ctx.font = `${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
            if (maxWidth > 0) {
                let fitted = size; while (ctx.measureText(label).width > maxWidth && fitted > 7) { fitted -= .5; ctx.font = `${fitted}px ${font}`; }
                // maxWidth is a final safety limit, including devices with differing fonts.
                ctx.fillText(label, x, y, maxWidth);
            } else ctx.fillText(label, x, y);
            ctx.restore();
        }
        function glow(x, y, radius, color) { const g = ctx.createRadialGradient(x, y, 2, x, y, radius); g.addColorStop(0, color); g.addColorStop(1, '#0000'); ctx.fillStyle = g; ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius); }
        function star(x, y, t = 1) { ctx.fillStyle = '#f8e5dc'; ctx.globalAlpha = .55 + Math.sin(t * 1.5 + x) * .23; ctx.fillRect(x, y, 2, 2); ctx.globalAlpha = 1; }
        function web(x, y, flip = false) { ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); for (let i = 1; i < 5; i++) { line(0, 0, i * 7, 0, '#c6a2b044', 1); line(0, 0, 0, i * 7, '#c6a2b044', 1); line(0, 0, i * 5, i * 5, '#c6a2b044', 1) } for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, i * 8, 0, Math.PI / 2); ctx.strokeStyle = '#bca5ad40'; ctx.lineWidth = 1; ctx.stroke(); } ctx.restore(); }
        function jack(x, y, size = 20) { ctx.save(); ctx.translate(x, y); oval(0, 3, size * .9, size * .68, '#4b2635'); oval(0, 0, size * .85, size * .68, '#c77942'); oval(-size * .42, 0, size * .42, size * .62, '#e79350'); oval(size * .42, 0, size * .42, size * .62, '#d98846'); line(0, -size * .62, 3, -size * .91, '#59664c', 4); path([[-size * .35, -3], [-size * .1, -5], [-size * .22, 2]], '#32202a'); path([[size * .1, -5], [size * .35, -3], [size * .22, 2]], '#32202a'); path([[-size * .35, 5], [0, 8], [size * .35, 5], [0, 12]], '#34212e'); ctx.restore(); }
        function tree(x, y, scale = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); oval(0, 6, 36, 8, '#0f1220b8'); r(-4, -46, 8, 60, '#2e2631'); path([[-40, -24], [0, -108], [40, -24]], '#202437', '#151a2b', 3); path([[-33, -61], [0, -136], [33, -61]], '#29293d', '#191b2d', 3); path([[-26, -99], [0, -160], [26, -99]], '#323044'); ctx.restore(); }
        function lantern(x, y) { r(x - 7, y - 10, 14, 16, '#402d3c', 3); glow(x, y - 2, 38, '#f6ad5570'); r(x - 5, y - 8, 10, 12, '#f3c77a', 2); r(x - 2, y - 14, 4, 5, '#775869'); }
        function houseWindow(x, y) { glow(x, y + 13, 31, '#f4ab5370'); r(x - 18, y - 8, 36, 44, '#2d2130', 4); r(x - 13, y - 3, 26, 34, '#f2cb7f', 3); line(x, y - 2, x, y + 29, '#8c5c5d', 3); line(x - 13, y + 12, x + 13, y + 12, '#8c5c5d', 3); r(x - 21, y + 33, 42, 6, '#a77678', 2); }
        function outdoor(t) {
            const sky = ctx.createLinearGradient(0, 0, 0, 235); sky.addColorStop(0, '#16152c'); sky.addColorStop(.62, '#40304d'); sky.addColorStop(1, '#71485a'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
            for (let i = 0; i < 32; i++) { let x = (i * 137 + 34) % 470, y = (i * 51 + 23) % 150; star(x, y, t); }
            glow(403, 52, 75, '#dcc8e23f'); oval(403, 52, 29, 29, '#e8d6c5'); oval(413, 45, 26, 26, '#1a1a32');
            path([[0, 165], [32, 129], [69, 163], [102, 120], [155, 171], [244, 130], [317, 163], [398, 116], [480, 160], [480, 320], [0, 320]], '#28263b');
            path([[0, 203], [42, 160], [76, 185], [116, 157], [170, 208], [253, 164], [347, 201], [399, 164], [480, 205], [480, 320], [0, 320]], '#272936');
            tree(24, 229, .75); tree(458, 226, .78);
            // Grass and path, with uneven stepping stones
            r(0, 207, 480, 113, '#292c30'); for (let i = 0; i < 65; i++) { let x = (i * 83 + 19) % 480, y = 214 + (i * 41) % 106; line(x, y, x + 3, y - 4, i % 3 ? '#616149' : '#47604f', 1.3); }
            path([[216, 203], [270, 203], [316, 320], [168, 320]], '#5e4855');
            for (let i = 0; i < 5; i++) { let y = 225 + i * 20, w = 26 + i * 5; oval(242 + Math.sin(i) * 8, y, w, 6, '#8a6970'); line(242 - w, y + 1, 242 + w, y + 1, '#a07b7f', 1); }
            // left and right gothic turrets
            r(114, 99, 58, 108, '#5c4256'); r(311, 99, 58, 108, '#5c4256');
            path([[104, 99], [142, 33], [182, 99]], '#2a2339', '#6f506e', 3); path([[301, 99], [341, 33], [380, 99]], '#2a2339', '#6f506e', 3);
            line(142, 33, 142, 21, '#8c6583', 2); line(341, 33, 341, 21, '#8c6583', 2);
            r(164, 96, 155, 114, '#61475b'); path([[153, 105], [242, 48], [330, 105]], '#31273e', '#99768a', 4);
            // Roof texture
            for (let k = 0; k < 5; k++)line(172 + k * 15, 94 - k * 9, 313 - k * 15, 94 - k * 9, '#ac879146', 1);
            // Brickwork
            for (let i = 0; i < 4; i++) { let y = 112 + i * 26; line(174, y, 310, y, '#84627588', 2); for (let j = 0; j < 6; j++) { let x = 167 + j * 25 + (i % 2) * 12; line(x, y, x, y + 11, '#85607644'); } }
            houseWindow(141, 117); houseWindow(341, 117);
            // Big door and arch
            glow(241, 176, 79, '#eaba7680');
            r(204, 148, 75, 65, '#7c5161', 7); r(212, 154, 59, 61, '#30253d', 5); r(217, 157, 49, 58, '#3e2d43', 4); line(239, 157, 239, 211, '#916d72', 2); oval(257, 189, 3, 3, '#efd097');
            ctx.strokeStyle = '#d6a28d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(241, 158, 30, Math.PI, 0); ctx.stroke();
            r(191, 206, 100, 9, '#735264', 3); r(198, 214, 86, 6, '#95717a', 2);
            // garden fence
            for (let side of [0, 345]) { for (let i = 0; i < 4; i++) { let x = side + 26 + i * 29; r(x, 212, 7, 34, '#453742'); path([[x - 2, 215], [x + 3, 203], [x + 9, 215]], '#624a54'); } line(side + 18, 224, side + 127, 224, '#665365', 3); line(side + 18, 237, side + 127, 237, '#665365', 3); }
            // pumpkins, sign and decorative bat silhouettes
            jack(68, 263, 19); jack(369, 260, 22); jack(408, 272, 12);
            // Large enough for both complete lines; long descriptions live in the A-button dialogue.
            r(101, 242, 7, 28, '#62434a', 2);
            r(46, 211, 115, 40, '#503746', 5); r(50, 215, 107, 32, '#c49a7e', 4);
            r(53, 218, 101, 26, '#d9b493', 3);
            text(103.5, 229, 'CASA ASSOMBRADA', 9, '#382737', 'center', 'sans-serif', 94);
            text(103.5, 240, 'edição brasileira', 8, '#54394b', 'center', 'sans-serif', 94);
            path([[66, 52], [75, 57], [83, 50], [81, 59], [75, 61], [69, 59]], '#161427'); path([[355, 73], [365, 78], [374, 73], [371, 83], [365, 81], [359, 83]], '#1b192c');
            drawInteractHalo(240, 210, t); drawInteractHalo(110, 244, t); drawInteractHalo(375, 264, t);
        }
        function door(x, y, w, h, name, locked = false, t = 0) {
            glow(x + w / 2, y + h * .65, 42, locked ? '#a5699b24' : '#c88e6551');
            r(x - 7, y - 8, w + 14, h + 10, '#624458', 4); r(x - 3, y - 4, w + 6, h + 6, '#ad7881', 3); r(x, y, w, h, '#342439', 2);
            path([[x + 5, y + 5], [x + w / 2, y + 1], [x + w - 5, y + 5], [x + w - 5, y + h - 3], [x + 5, y + h - 3]], locked ? '#342538' : '#654052', '#2a1c30', 2);
            r(x + 7, y + 10, w - 14, h * .36, '#ffffff08', 2); r(x + 7, y + h * .54, w - 14, h * .31, '#ffffff0d', 2);
            oval(x + w - 13, y + h * .60, 2.5, 3, '#f0c17f');
            if (locked) { r(x + w / 2 - 10, y + h * .46, 20, 16, '#c09a8a', 3); ctx.strokeStyle = '#ebcbb3'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .46, 7, Math.PI, 0); ctx.stroke(); }
            text(x + w / 2, y + h + 23, name, 9, '#ebcdd9', 'center', 'monospace', w + 10);
        }
        function candle(x, y, t) { r(x - 4, y, 8, 22, '#ebd6ba', 2); r(x - 5, y + 19, 10, 4, '#8a6571', 2); let bob = Math.sin(t * 3 + x) * 2; glow(x, y - 7 + bob, 32, '#f4bc6f8e'); oval(x, y - 7 + bob, 3, 7, '#f4cf82'); oval(x, y - 7 + bob, 1.5, 4, '#fff2ba'); }
        function hall(t) {
            r(0, 0, W, H, '#302637');
            let wallpaper = ctx.createLinearGradient(0, 0, 0, 150); wallpaper.addColorStop(0, '#3c2b45'); wallpaper.addColorStop(1, '#51364c'); ctx.fillStyle = wallpaper; ctx.fillRect(0, 0, W, 151);
            for (let i = 0; i < 26; i++) { let x = i * 20 + 6; line(x, 0, x + 10, 140, '#7c5a6d23', 3); for (let y = 8; y < 130; y += 24) { ctx.strokeStyle = '#926c7a30'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x + 3, y, 4, 0, Math.PI); ctx.stroke(); } }
            r(0, 142, 480, 10, '#b1847c'); r(0, 150, 480, 170, '#453540');
            for (let j = 0; j < 11; j++) { let y = 153 + j * 17; line(0, y, 480, y, '#78535b70', 1.8); for (let k = 0; k < 6; k++) { let x = ((k * 109 + j * 47) % 480); line(x, y, x, y + 17, '#271e2f60', 1); } }
            // Decorative baseboards and carved wall molding
            r(0, 4, 480, 6, '#947087'); line(0, 62, 480, 62, '#8b627c70', 2); r(0, 137, 480, 6, '#917085');
            // hanging chandelier
            line(240, 0, 240, 31, '#aa8995', 2); oval(240, 35, 22, 7, '#5a4554'); for (let x of [223, 240, 257]) candle(x, 19, t);
            // rug with ornamental geometric borders
            r(152, 171, 175, 128, '#34223a', 7); r(160, 178, 159, 114, '#814757', 5); r(168, 187, 143, 98, '#51344e', 5); r(176, 195, 127, 82, '#78475c', 4);
            path([[240, 203], [274, 234], [240, 265], [206, 234]], '#91667b'); path([[240, 215], [263, 234], [240, 252], [218, 234]], '#5a3955'); oval(240, 235, 7, 7, '#d4a986');
            for (let yy of [183, 289]) { for (let xx = 176; xx < 307; xx += 13)oval(xx, yy, 2, 1, '#c2968b'); }
            // Doors
            door(58, 83, 64, 70, 'vulto', false, t); door(356, 83, 64, 70, 'doces', false, t); door(207, 72, 70, 84, 'final', hearts < 2, t);
            // portrait and candles
            r(143, 72, 38, 52, '#38233a', 2); r(148, 77, 28, 41, '#b28b8e', 2); r(152, 81, 20, 34, '#46304b', 2); oval(163, 91, 8, 10, '#aa8a98'); path([[157, 101], [168, 101], [176, 112], [152, 112]], '#b28899');
            // side stand
            oval(74, 277, 27, 10, '#21192cb0'); r(58, 239, 32, 25, '#533846', 3); r(56, 237, 36, 7, '#856271', 3); candle(75, 218, t);
            oval(433, 275, 20, 7, '#21192bb0'); r(423, 235, 20, 25, '#533846', 2); candle(433, 220, t);
            // web corners, chandelier light
            web(2, 2); web(479, 5, true); glow(241, 33, 78, '#f1cf9044');
            // floorboard scattered details
            for (let i = 0; i < 13; i++) { let x = 13 + (i * 91) % 460, y = 161 + (i * 43) % 154; line(x, y, x + 5, y, '#ac7e7440', 1); }
            if (hearts >= 2) { glow(242, 112, 67, '#f5a9d847'); text(242, 61, '♡', 14, '#f6bdd1'); }
            // entry threshold
            r(216, 311, 50, 9, '#9b7d7d', 2); r(228, 304, 25, 7, '#cc9991', 2);
            drawInteractHalo(94, 155, t); drawInteractHalo(388, 155, t); drawInteractHalo(242, 156, t); drawInteractHalo(352, 244, t);
        }
        function floorRoom(base, wall, baseboard = '#b98b82') {
            r(0, 0, W, H, base); const gr = ctx.createLinearGradient(0, 0, 0, 155); gr.addColorStop(0, wall); gr.addColorStop(1, '#3a2a40'); ctx.fillStyle = gr; ctx.fillRect(0, 0, 480, 151);
            for (let i = 0; i < 24; i++) { let x = i * 21 + 5; line(x, 0, x + 7, 137, '#caa1bd10', 3); }
            r(0, 141, W, 12, baseboard); r(0, 151, W, 169, base);
            for (let j = 0; j < 11; j++) { let y = 155 + j * 16; line(0, y, 480, y, '#bd89902c', 1.2); for (let k = 0; k < 6; k++) { let x = (k * 117 + j * 53) % 480; line(x, y, x, y + 16, '#170d1b50', 1); } }
            r(0, 0, 480, 8, '#6e5064'); web(3, 8); web(479, 8, true);
        }
        function exitThreshold() { r(204, 310, 76, 10, '#916978', 3); r(214, 303, 55, 10, '#b08380', 3); text(242, 297, 'saída', 10, '#f0d1d8', 'center', 'monospace', 60); }
        function shadowRoom(t) {
            floorRoom('#332b37', '#372b44', '#986f79');
            // Moonlit gothic window with pale curtain that used to cast a very scary shadow.
            r(310, 59, 110, 92, '#201827', 5); r(321, 68, 88, 77, '#8c697e', 4); r(328, 74, 74, 65, '#3d4765', 3); glow(368, 104, 59, '#abacd653'); oval(382, 98, 17, 17, '#dbd4cb');
            line(366, 74, 366, 137, '#b1a0a9', 3); line(327, 107, 404, 107, '#b1a0a9', 3);
            path([[312, 68], [337, 69], [331, 132], [319, 148], [314, 146]], '#796079', '#b492a4', 2);
            path([[420, 67], [396, 69], [405, 136], [417, 148], [423, 147]], '#705971', '#b492a4', 2);
            // Coat stand plus dramatic coat shadow: changes after inspection.
            if (!coatRevealed) {
                glow(355, 212, 56, '#a88dc327'); oval(353, 226, 44, 13, '#13101e9a');
                path([[344, 163], [352, 146], [366, 166], [379, 200], [368, 219], [335, 219], [329, 198]], '#1a1525');
                oval(354, 168, 17, 20, '#201b2b');
            } else { glow(354, 214, 63, '#e8b27a38'); }
            line(355, 160, 355, 228, '#956f62', 4); line(339, 225, 371, 225, '#956f62', 3);
            path([[342, 177], [355, 169], [370, 177], [367, 216], [343, 216]], coatRevealed ? '#43394b' : '#2b2637', '#1d1826', 2);
            r(346, 179, 18, 8, '#574554', 3); line(335, 170, 355, 167, '#956f62', 3); line(355, 167, 375, 170, '#956f62', 3);
            // Small mirror with ominous reflection and carved frame.
            r(63, 67, 93, 96, '#5f4559', 6); r(72, 76, 75, 79, '#aa8093', 5); r(79, 83, 61, 65, '#334159', 4);
            glow(108, 110, 52, '#b0c3cf28'); path([[86, 132], [96, 108], [108, 110], [119, 124], [131, 136]], '#9589a34a');
            // Cozy armchair where Duda is hiding.
            oval(120, 279, 54, 11, '#160e21bb'); r(71, 211, 94, 58, '#553347', 11); r(80, 203, 76, 53, '#75495b', 13); r(94, 228, 47, 28, '#a36b75', 8); r(66, 234, 18, 32, '#482e41', 5); r(152, 235, 16, 30, '#482e41', 5);
            r(65, 266, 12, 13, '#392432'); r(157, 266, 12, 13, '#392432');
            // Tall lantern, old carpet, tiny framed landscape.
            r(218, 179, 69, 125, '#55374a', 10); r(226, 186, 53, 110, '#765369', 8); r(232, 193, 41, 98, '#4b384f', 7);
            candle(231, 107, t); candle(256, 107, t); r(215, 124, 55, 9, '#785360', 3);
            // Hint sparkle on actual object, not a separate fake button.
            if (!coatRevealed) { glow(356, 189, 34, '#e0c2a638'); }
            exitThreshold(); drawInteractHalo(350, 204, t); drawInteractHalo(117, 248, t); drawInteractHalo(110, 175, t);
            if (coatRevealed) text(354, 232, 'é um casaco.', 10, '#e5b9bd', 'center', 'monospace', 85);
        }
        function bowl(x, y) { oval(x, y, 20, 6, '#1e1621'); r(x - 19, y - 24, 38, 23, '#5b3a4b', 5); oval(x, y - 25, 20, 8, '#9e6f77'); oval(x, y - 26, 17, 5, '#c28b62'); }
        function treatsRoom(t) {
            floorRoom('#3a2b36', '#4d2d43', '#a97880');
            for (let i = 0; i < 10; i++) { let x = 22 + i * 47; line(x, 23, x + 14, 35, i % 2 ? '#b47964' : '#b18c9e', 2); path([[x, 34], [x + 13, 35], [x + 7, 44]], i % 2 ? '#92576b' : '#a46e65'); }
            // Warm gothic candy-kitchen windows.
            for (let x of [73, 396]) { r(x - 28, 58, 56, 71, '#342236', 5); r(x - 22, 64, 44, 59, '#da9e68', 4); r(x - 17, 69, 34, 50, '#bd6c6c', 4); line(x, 66, x, 121, '#774553', 3); line(x - 19, 90, x + 20, 90, '#774553', 3); glow(x, 94, 54, '#efb16c55'); }
            // Stone tile border and decorative rug.
            r(119, 172, 235, 121, '#57394a', 10); r(127, 180, 219, 105, '#855164', 8); r(137, 190, 198, 86, '#4e3648', 7);
            // Table is against wall, pumpkins on table with reachable hotspots in front.
            r(109, 157, 265, 32, '#513144', 8); r(114, 150, 256, 30, '#9e6c65', 5); r(118, 150, 246, 9, '#c39276', 3);
            for (let i = 0; i < 3; i++) {
                let x = 156 + i * 85, opened = openedPumpkins.has(i);
                if (!opened) glow(x, 184, 39, '#ed8e4d54');
                jack(x, 185, 23);
                if (opened) { glow(x, 187, 42, '#f1c07b42'); text(x, 212, '✓', 16, '#fae0a2', 'center', 'sans-serif', 24); }
                else text(x, 221, '?', 12, '#f6d6a0', 'center', 'monospace', 15);
            }
            // Cauldron and candle stand.
            r(52, 232, 78, 18, '#6b4757', 5); r(61, 246, 12, 23, '#443140'); r(111, 246, 12, 23, '#443140');
            glow(90, 216, 45, '#9fb48250'); oval(90, 221, 34, 18, '#252333'); oval(90, 212, 32, 13, '#8a718e');
            oval(90, 211, 27, 10, '#a5bf83'); oval(90, 206, 22, 5, '#c0d892');
            for (let k = 0; k < 5; k++) { let bx = 76 + k * 7, by = 205 - (k % 3) * 12 - Math.sin(t * 2 + k) * 4; oval(bx, by, 2 + k % 2, 2 + k % 2, '#c4deb45e'); }
            // Candy displays & pumpkin table:
            bowl(408, 187); bowl(436, 199); candle(407, 149, t); candle(442, 153, t);
            r(380, 225, 69, 27, '#55364b', 5); r(384, 222, 61, 9, '#a77b74', 4);
            for (let i = 0; i < 6; i++) { let x = 390 + i * 9, y = 216 + (i % 2) * 3; oval(x, y, 4, 4, i % 2 ? '#f7c478' : '#c18fae'); }
            exitThreshold(); for (let i = 0; i < 3; i++)drawInteractHalo(156 + i * 85, 193, t);
            drawInteractHalo(90, 226, t); drawInteractHalo(401, 246, t);
            if (openedPumpkins.size === 3) { glow(242, 102, 65, '#f6cd8e42'); text(242, 128, '♡ TRICK OR TREAT COMPLETE', 10, '#ffdbb3', 'center', 'monospace', 190); }
        }
        function finalRoom(t) {
            // Quieter, warmer room: midnight plum and rosewood, lit by the same moon.
            floorRoom('#40313e', '#4b354f', '#c18f91');
            for (let x of [24, 454]) { r(x - 14, 72, 27, 92, '#65445b', 4); r(x - 10, 76, 19, 82, '#87637a', 3); }
            // Moonlight through the arched window
            glow(241, 111, 143, '#bfb2dc33');
            r(177, 39, 129, 125, '#382738', 9); r(184, 46, 115, 113, '#b49298', 8); r(192, 52, 99, 100, '#353b60', 6);
            path([[199, 132], [219, 114], [230, 126], [251, 105], [286, 135], [286, 146], [199, 146]], '#272944');
            oval(264, 83, 21, 21, '#efe4cc'); oval(274, 76, 19, 19, '#383c5f');
            for (let i = 0; i < 7; i++) { let sx = 199 + i * 13, sy = 60 + (i * 17) % 52; star(sx, sy, t); }
            line(240, 51, 240, 152, '#c6a2ae', 4); line(193, 102, 290, 102, '#c6a2ae', 4);
            path([[179, 44], [201, 44], [198, 155], [179, 161], [171, 153]], '#876077', '#ae8196', 2);
            path([[303, 44], [284, 44], [286, 155], [303, 161], [312, 153]], '#78516e', '#ae8196', 2);
            // Framed botanical drawings, slightly haunted but gentle
            for (let x of [90, 388]) { r(x - 28, 64, 56, 67, '#654253', 5); r(x - 23, 69, 46, 57, '#ac7e80', 4); r(x - 18, 74, 36, 47, '#493f50', 3); line(x - 5, 113, x + 7, 81, '#928b75', 2); oval(x + 4, 91, 5, 8, '#8c9473'); oval(x - 5, 105, 6, 8, '#b17b83'); }
            // Thick rose-colored rug, with sewn hearts instead of traps
            r(129, 181, 229, 128, '#362238', 12); r(137, 190, 213, 111, '#805062', 10); r(144, 197, 199, 95, '#654157', 9);
            for (let x of [159, 324]) for (let y of [210, 276]) text(x, y, '♡', 13, '#d7a0aa', 'center', 'Georgia', 15);
            path([[241, 217], [258, 203], [277, 217], [241, 263], [205, 217], [224, 203]], '#a97885');
            text(241, 236, '♡', 25, '#f2c3d2', 'center', 'Georgia', 40);
            // Cozy reading chair and envelope table at left
            oval(94, 275, 53, 12, '#1c1522aa'); r(45, 216, 90, 52, '#6d455b', 13); r(56, 205, 69, 52, '#95647b', 14); r(66, 234, 51, 24, '#bc8790', 11); r(42, 237, 16, 30, '#493245', 5); r(122, 237, 16, 30, '#493245', 5);
            r(124, 225, 49, 31, '#563a4d', 5); r(118, 215, 60, 11, '#a47970', 4); r(130, 250, 8, 20, '#52384a'); r(162, 250, 8, 20, '#52384a');
            glow(148, 210, 40, '#f3c38d38');
            // The envelope is drawn above the wooden table: visibly interactable, no tiny text.
            r(133, 199, 31, 20, '#f4dfca', 3); path([[133, 201], [149, 211], [164, 201]], '#f9e8d3', '#c59c9f', 1); text(148, 207, '♡', 9, '#ac627d');
            // Duda waits by warm candles at right
            r(370, 232, 64, 10, '#9b6f71', 3); r(379, 239, 9, 28, '#6c4554'); r(417, 239, 9, 28, '#6c4554'); candle(385, 206, t); candle(419, 206, t); glow(336, 215, 88, '#f6b79824');
            // A little string of lights and soft heart-shaped flower pot
            for (let i = 0; i < 6; i++) { let x = 28 + i * 80; line(x, 12, x + 48, 16, '#a17a90', 1); oval(x + 21, 16, 3, 3, i % 2 ? '#f1c18f' : '#dbadcb'); }
            exitThreshold();
            if (finalLetterRead) glow(148, 207, 30, '#f5d6bc32');
            if (hugActive) { glow(314, 219, 93, '#f6b9d954'); for (let i = 0; i < 6; i++) { let x = 283 + i * 13, y = 132 + (i % 3) * 16 + Math.sin(t * 1.6 + i) * 5; text(x, y, '♡', 10 + i % 3 * 3, '#ffd8e5', 'center', 'Georgia', 25); } text(313, 116, '♡ ♡ ♡', 18, '#f2c2d5', 'center', 'Georgia', 110); }
            drawInteractHalo(135, 215, t); drawInteractHalo(339, 230, t); drawInteractHalo(241, 125, t);
        }
        function drawInteractHalo(x, y, t) { if (!started || isTalking()) return; let isNear = Math.hypot(player.x - x, player.y - y) < 61; let pulse = .55 + .45 * Math.sin(t * 4 + x); if (isNear) { ctx.strokeStyle = `rgba(250,210,160,${.25 + .42 * pulse})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, 18 + 3 * pulse, 8 + 2 * pulse, 0, 0, Math.PI * 2); ctx.stroke(); } }
        function actor(imgId, x, y, isPlayer, t) {
            let img = sprites[imgId]; if (!img?.complete || !img.naturalWidth) return;
            const walking = isPlayer && held.size && !isTalking() && started;
            let bounce = walking ? Math.abs(Math.sin(player.steps * .18)) * 2.6 : Math.sin(t * 2 + x) * .7;
            oval(x, y + 1, 21, 7, '#140d1b80'); ctx.save(); ctx.translate(x, y - bounce);
            if (isPlayer && player.facing === 'left') ctx.scale(-1, 1);
            if (walking) ctx.rotate(Math.sin(player.steps * .15) * .018);
            ctx.drawImage(img, -28, -74, 56, 76);
            ctx.restore();
        }
        function render(t = performance.now() / 1000) {
            ctx.clearRect(0, 0, W, H);
            if (room === 'outside') outdoor(t);
            else if (room === 'hall') { hall(t); actor('duda-front', 352, 244, false, t); if (started && Math.sin(t * 3) > .6) { glow(354, 168, 16, '#f5c7b84f'); text(353, 173, '!', 12, '#f5dac0'); } }
            else if (room === 'shadow') { shadowRoom(t); actor('duda-front', 117, 248, false, t); }
            else if (room === 'treats') { treatsRoom(t); actor('duda-front', 401, 246, false, t); }
            else if (room === 'final') { finalRoom(t); if (hugActive) { actor('duda-front', 329, 244, false, t); actor('julia-front', 301, 244, false, t); ctx.strokeStyle = '#d9a3bd'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(313, 224); ctx.lineTo(318, 228); ctx.lineTo(329, 224); ctx.stroke(); } else actor('duda-front', 339, 230, false, t); }
            if (!(room === 'final' && hugActive)) actor(player.facing === 'up' ? 'julia-back' : 'julia-front', player.x, player.y, true, t);

            // Warm vignette borders, no harsh obscuring shadows
            let vignette = ctx.createRadialGradient(W / 2, H / 2, 110, W / 2, H / 2, 310); vignette.addColorStop(0, '#0000'); vignette.addColorStop(1, '#0c081867'); ctx.fillStyle = vignette; ctx.fillRect(0, 0, W, H);
        }
        function frame(now) {
            let dt = Math.min((now - last) / 1000, .05); last = now;
            if (started && !isTalking() && !hugActive && held.size) {
                let dx = 0, dy = 0; for (let d of held) { let v = directionToVector[d]; dx += v[0]; dy += v[1]; } if (dx || dy) {
                    let len = Math.hypot(dx, dy), speed = 135;
                    let facing = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); move(dx / len * speed * dt, dy / len * speed * dt, facing);
                }
            }
            if (isGameVisible()) render(now / 1000); raf = requestAnimationFrame(frame);
        }
        updateHearts(); updatePrompt(); raf = requestAnimationFrame(frame);
    })();
    const lpusEntry1511 = document.querySelector('#little-points-entry-1511 .lpus-1511');
    const lpusConnect1511 = document.getElementById('lpus-connect-1511');
    const lpusReveal1511 = document.getElementById('lpus-reveal-1511');

    lpusConnect1511?.addEventListener('click', () => {
        if (!lpusEntry1511 || !lpusReveal1511 || lpusEntry1511.classList.contains('is-connected')) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        lpusEntry1511.classList.add('is-connected');
        lpusConnect1511.disabled = true;
        lpusConnect1511.textContent = 'conectando nosso céu...';
        lpusConnect1511.setAttribute('aria-expanded', 'true');

        window.setTimeout(() => {
            lpusReveal1511.hidden = false;
            lpusConnect1511.hidden = true;
            window.setTimeout(() => {
                lpusReveal1511.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
            }, reduceMotion ? 0 : 180);
        }, reduceMotion ? 0 : 1900);
    });

});

// =========================================================
// BIRDFLASH · 18.11.2026 — AÇÕES ISOLADAS DA NOVA ENTRY
// Cole no FINAL de script.js, DEPOIS do fechamento do DOMContentLoaded existente.
// =========================================================
(() => {
    function initNovember1811() {
        const root = document.getElementById('archive-1811');
        const modal = document.getElementById('archive-1811-lightbox');
        const image = document.getElementById('archive-1811-lightbox-img');
        if (!root || !modal || !image || root.dataset.novemberInitialized === 'true') return;
        root.dataset.novemberInitialized = 'true';

        // Novembro já tem a entry de 15.11; contamos as entradas presentes
        // sem modificar o HTML ou os controles antigos.
        const novemberMonth = root.closest('.month-section[data-month="2026-11"]');
        const novemberCount = novemberMonth?.querySelector('.month-header .month-header-copy small');
        const novemberEntries = novemberMonth?.querySelectorAll('.month-entries > .diary-entry').length || 0;
        if (novemberCount && novemberEntries) {
            novemberCount.textContent = `${novemberEntries} ${novemberEntries === 1 ? 'entrada' : 'entradas'}`;
        }


        // Evita que o modal seja cortado pelo overflow do accordion.
        document.body.appendChild(modal);
        const closeButton = modal.querySelector('.archive-1811-lightbox-close');
        let lastTrigger = null;

        function openPrint(button) {
            lastTrigger = button;
            image.src = button.getAttribute('data-archive-1811-image');
            image.alt = button.getAttribute('data-archive-1811-alt') || 'print original da conversa';
            modal.hidden = false;
            document.body.classList.add('archive-1811-modal-open');
            closeButton?.focus({ preventScroll: true });
        }

        function closePrint() {
            if (modal.hidden) return;
            modal.hidden = true;
            document.body.classList.remove('archive-1811-modal-open');
            image.removeAttribute('src');
            image.alt = '';
            lastTrigger?.focus({ preventScroll: true });
        }

        root.querySelectorAll('[data-archive-1811-image]').forEach(button => {
            button.addEventListener('click', () => openPrint(button));
        });
        modal.querySelectorAll('[data-archive-1811-close]').forEach(button => {
            button.addEventListener('click', closePrint);
        });
        document.addEventListener('keydown', (event) => {
            if (modal.hidden) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                closePrint();
            } else if (event.key === 'Tab') {
                // O único controle focável no modal é o botão de fechar.
                event.preventDefault();
                closeButton?.focus({ preventScroll: true });
            }
        });

        // Anima apenas cabeçalhos e registros: o texto nunca desaparece durante a leitura.
        if (typeof IntersectionObserver !== 'undefined' &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const targets = root.querySelectorAll('.archive-1811-reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '0px 0px 45px 0px', threshold: 0.08 });
            targets.forEach(target => observer.observe(target));
            root.classList.add('archive-1811-motion-ready');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNovember1811, { once: true });
    } else {
        initNovember1811();
    }
})();

// =========================================================
// BIRDFLASH · 17.12.2026 — AMAR EM VOZ ALTA
// Perfil, bio que se escreve, destaques em story e carta final.
// Bloco isolado, depois do fechamento do DOMContentLoaded existente.
// =========================================================
(() => {
    function initDecember1712() {
        const root = document.getElementById('voz-1712');
        const viewer = document.getElementById('voz-story-1712');
        if (!root || !viewer || root.dataset.vozInitialized === 'true') return;
        root.dataset.vozInitialized = 'true';

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const slot = document.getElementById('voz-bio-slot-1712');
        const mention = document.getElementById('voz-mention-1712');
        const bioNote = document.getElementById('voz-bio-note-1712');
        const progress = document.getElementById('voz-progress-1712');
        const openJulia = document.getElementById('voz-open-julia-1712');
        const backButton = document.getElementById('voz-back-1712');
        const dudaProfile = document.getElementById('voz-profile-duda-1712');
        const juliaProfile = document.getElementById('voz-profile-julia-1712');
        const notification = document.getElementById('voz-notification-1712');
        const reveal = document.getElementById('voz-reveal-1712');
        const highlights = [...root.querySelectorAll('[data-voz-story]')];
        const seen = new Set();
        const handle = '@julsryes';

        // 1. A bio vazia: ela toca e o @ se escreve sozinho.
        slot?.addEventListener('click', () => {
            if (!mention || slot.classList.contains('is-writing') || slot.classList.contains('is-protected')) return;
            slot.classList.add('is-writing');
            slot.disabled = true;

            let index = 0;
            const typeNext = () => {
                index++;
                mention.textContent = handle.slice(0, index);
                if (index < handle.length) {
                    window.setTimeout(typeNext, reduceMotion ? 0 : 115);
                    return;
                }
                window.setTimeout(() => {
                    slot.classList.remove('is-writing');
                    slot.classList.add('is-protected');
                    slot.setAttribute('aria-label', `bio: ${handle}`);
                    if (bioNote) bioNote.hidden = false;
                    root.classList.add('is-bio-done');
                    highlights.forEach(button => { button.disabled = false; });
                    updateProgress();
                }, reduceMotion ? 0 : 380);
            };
            window.setTimeout(typeNext, reduceMotion ? 0 : 420);
        });

        function updateProgress() {
            if (!progress) return;
            if (seen.size < highlights.length) {
                progress.textContent = `${seen.size} de ${highlights.length} destaques vistos`;
                return;
            }
            progress.textContent = 'todos os destaques vistos ♡';
            if (openJulia) openJulia.hidden = false;
        }

        // 2. Os destaques viram stories.
        document.body.appendChild(viewer);
        const bars = document.getElementById('voz-story-bars-1712');
        const stage = document.getElementById('voz-story-stage-1712');
        const title = document.getElementById('voz-story-title-1712');
        const closeButton = viewer.querySelector('.voz-story-close-1712');
        let slides = [];
        let current = 0;
        let timer = null;
        let startedAt = 0;
        let remaining = 0;
        let pressStart = 0;
        let lastTrigger = null;

        function slideDuration(slide) {
            return Number(slide?.dataset.vozDuration) || 5600;
        }

        function clearTimer() {
            window.clearTimeout(timer);
            timer = null;
        }

        function startTimer(duration) {
            clearTimer();
            if (reduceMotion) return;
            remaining = duration;
            startedAt = performance.now();
            timer = window.setTimeout(() => goTo(current + 1), remaining);
        }

        function showSlide(index) {
            current = index;
            stage.replaceChildren(slides[index].cloneNode(true));
            [...bars.children].forEach((bar, barIndex) => {
                bar.classList.toggle('is-done', barIndex < index);
                bar.classList.remove('is-active');
                bar.style.setProperty('--voz-duration', `${slideDuration(slides[barIndex])}ms`);
            });
            // Reinicia a animação da barra atual.
            void bars.offsetWidth;
            bars.children[index]?.classList.add('is-active');
            viewer.classList.remove('is-paused');
            startTimer(slideDuration(slides[index]));
        }

        function goTo(index) {
            if (index < 0) index = 0;
            if (index >= slides.length) {
                closeStory();
                return;
            }
            showSlide(index);
        }

        function openStory(button) {
            const key = button.getAttribute('data-voz-story');
            const template = root.querySelector(`template[data-voz-story-content="${key}"]`);
            if (!template) return;

            lastTrigger = button;
            slides = [...template.content.children];
            bars.replaceChildren(...slides.map(() => {
                const bar = document.createElement('span');
                bar.appendChild(document.createElement('i'));
                return bar;
            }));
            if (title) title.textContent = template.getAttribute('data-voz-title') || '';
            viewer.setAttribute('aria-label', `destaque: ${template.getAttribute('data-voz-title') || key}`);

            seen.add(key);
            button.classList.add('is-seen');
            updateProgress();

            viewer.hidden = false;
            document.body.classList.add('voz-1712-modal-open');
            showSlide(0);
            closeButton?.focus({ preventScroll: true });
        }

        function closeStory() {
            if (viewer.hidden) return;
            clearTimer();
            viewer.hidden = true;
            viewer.classList.remove('is-paused');
            document.body.classList.remove('voz-1712-modal-open');
            stage.replaceChildren();
            lastTrigger?.focus({ preventScroll: true });
        }

        function pause() {
            if (!timer) return;
            clearTimer();
            remaining -= performance.now() - startedAt;
            viewer.classList.add('is-paused');
        }

        function resume() {
            if (!viewer.classList.contains('is-paused')) return;
            viewer.classList.remove('is-paused');
            startedAt = performance.now();
            timer = window.setTimeout(() => goTo(current + 1), Math.max(remaining, 0));
        }

        highlights.forEach(button => {
            button.addEventListener('click', () => openStory(button));
        });

        viewer.querySelectorAll('[data-voz-close]').forEach(button => {
            button.addEventListener('click', closeStory);
        });

        // Toque rápido troca de story; segurar pausa, como no instagram.
        viewer.querySelectorAll('[data-voz-nav]').forEach(button => {
            button.addEventListener('pointerdown', () => {
                pressStart = performance.now();
                pause();
            });
            button.addEventListener('pointerup', resume);
            button.addEventListener('pointercancel', resume);
            button.addEventListener('pointerleave', resume);
            button.addEventListener('click', () => {
                const wasHold = pressStart && performance.now() - pressStart > 320;
                pressStart = 0;
                if (wasHold) return;
                goTo(current + Number(button.getAttribute('data-voz-nav')));
            });
        });

        document.addEventListener('keydown', (event) => {
            if (viewer.hidden) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                closeStory();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goTo(current + 1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goTo(current - 1);
            } else if (event.key === 'Tab') {
                const focusables = [...viewer.querySelectorAll('button')];
                const position = focusables.indexOf(document.activeElement);
                const step = event.shiftKey ? -1 : 1;
                event.preventDefault();
                focusables[(position + step + focusables.length) % focusables.length]?.focus({ preventScroll: true });
            }
        });

        // 3. O perfil dela, a notificação e a carta.
        let notificationTimer = null;

        function showProfile(profile) {
            const toJulia = profile === juliaProfile;
            dudaProfile.hidden = toJulia;
            juliaProfile.hidden = !toJulia;
            root.classList.toggle('is-julia', toJulia);
            (toJulia ? backButton : openJulia)?.focus({ preventScroll: true });
        }

        openJulia?.addEventListener('click', () => {
            showProfile(juliaProfile);
            if (!notification || !reveal?.hidden || notificationTimer) return;
            notificationTimer = window.setTimeout(() => {
                notification.hidden = false;
            }, reduceMotion ? 0 : 2200);
        });

        backButton?.addEventListener('click', () => showProfile(dudaProfile));

        notification?.addEventListener('click', () => {
            notification.hidden = true;
            root.classList.add('is-finished');
            reveal.hidden = false;
            window.setTimeout(() => {
                reveal.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }, reduceMotion ? 0 : 180);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDecember1712, { once: true });
    } else {
        initDecember1712();
    }
})();

// =========================================================
// OUR LORE - a nossa história em quadrinhos
// Pra adicionar um capítulo novo, é só colocar mais um item em
// LORE_CHAPTERS. `entry` é a data do header da diary entry ("18.06")
// e vira um botão que abre a entry direto no diário.
// =========================================================
(function () {
    const LORE_CHAPTERS = [
        {
            id: 'origem',
            tab: '#1 origem',
            number: 'capítulo #1 · 29.03 → 04.07',
            title: 'origem',
            deck: 'antes de ter nome, já tinha enredo.',
            panels: [
                {
                    date: '29.03.2026',
                    title: 'a cupido entra em cena',
                    teaser: 'sua irmã fala de você pra mim pela primeira vez.',
                    body: [
                        'toda boa história tem uma coadjuvante muito comprometida. a nossa é a sua irmã.',
                        'foi ela quem falou de você pra mim pela primeira vez. eu nem desconfiava, mas aquilo era a página um.'
                    ]
                },
                {
                    date: '05.04.2026',
                    title: 'primeira dm',
                    teaser: 'você chegou dizendo que queria amigar comigo.',
                    fx: 'PLIM!',
                    body: [
                        'registro histórico: quem chegou primeiro foi você.',
                        'mandou mensagem dizendo que queria amigar comigo. e olha onde a gente foi parar com essa amizade, hein.'
                    ]
                },
                {
                    date: '11.04 – 12.04',
                    title: 'a metadinha de trio',
                    teaser: 'a cupido seguia firme na campanha.',
                    body: [
                        'sua irmã voltou a falar de você comigo, naquela fase em que ela fazia propaganda de uma pra outra sem a menor vergonha.',
                        'e no meio dessa campanha nasceu a história da metadinha de trio. a cupido trabalhava em turno dobrado.'
                    ]
                },
                {
                    date: 'abril → junho',
                    title: 'a era dos flertes descarados',
                    teaser: 'você virou minha #meta de vida.',
                    body: [
                        'oficialmente: amigas. extraoficialmente: você era a minha #meta de vida e eu não fazia questão nenhuma de disfarçar.',
                        'foi a era dos flertes descarados (e, sejamos sinceras, dos primeiros ciúmes também).'
                    ]
                },
                {
                    date: '12.06.2026',
                    title: 'origin story do birdflash',
                    teaser: 'madrugada, álbum novo da olivia e um site.',
                    entry: '12.06',
                    body: [
                        'madrugada do lançamento do álbum da olivia rodrigo. eu ouvi duas músicas e só conseguia pensar em você.',
                        'uma pessoa normal teria mandado o link. eu abri o editor e fiz um site. primeiro commit do diário musical ♫'
                    ]
                },
                {
                    date: '14.06.2026',
                    title: 'o wall-e de lego',
                    teaser: 'você montou um wall-e de madrugada.',
                    entry: '14.06',
                    body: [
                        'você passou a madrugada montando um wall-e de lego, e ele acabou virando uma das minhas primeiras declarações aqui.',
                        'foi aí que escrever pra você começou a virar hábito.'
                    ]
                },
                {
                    date: '17.06 – 18.06',
                    title: 'sem medo',
                    teaser: 'de madrugada, eu falei.',
                    entry: '18.06',
                    fx: 'TUM TUM',
                    body: [
                        'de madrugada eu disse que era apaixonada por você.',
                        'e prometi que não ia mais esconder o que sentia. promessa que eu cumpro até hoje, em voz alta.'
                    ]
                },
                {
                    date: '04.07.2026',
                    title: 'eu te amo',
                    teaser: 'com o "eu" e tudo.',
                    entry: '04.07',
                    fx: 'KA-BOOM ♡',
                    body: [
                        'eu disse que te queria muito. e você respondeu que me amava.',
                        'o primeiro "eu te amo", com o "eu" na frente, do jeitinho que você exige até hoje.'
                    ]
                }
            ]
        },
        {
            id: 'pedido',
            tab: '#2 o pedido',
            number: 'capítulo #2 · 05.08.2026',
            title: 'o pedido',
            deck: 'ou: como eu virei a frouxa oficial de gotham.',
            panels: [
                {
                    date: '05.08 · parte 1',
                    title: 'a pergunta',
                    teaser: '"por que a gente ainda não namora?"',
                    body: [
                        'você me perguntou por que a gente ainda não namorava.',
                        'e eu expliquei que não sabia como fazer um pedido à altura do que você merecia.'
                    ]
                },
                {
                    date: '05.08 · parte 2',
                    title: 'a resposta',
                    teaser: 'você não precisava de pedido nenhum.',
                    body: [
                        'você disse que eu não precisava fazer nada além de ser sua namorada.',
                        'que a gente ia aprender a lidar com tudo o que sentia juntas.'
                    ]
                },
                {
                    date: '05.08 · parte 3',
                    title: 'o plot twist',
                    teaser: 'quem pediu foi...',
                    fx: 'POW! ♡',
                    body: [
                        'e aí quem fez o pedido foi você.',
                        'desde esse dia, sou oficialmente sua namorada ♡'
                    ]
                },
                {
                    date: 'consequência histórica',
                    title: 'a frouxa',
                    teaser: 'um apelido que eu mereci.',
                    body: [
                        'por não ter tomado a iniciativa antes, ganhei o título de frouxa.',
                        'não tenho defesa. só tenho uma namorada.'
                    ]
                }
            ]
        },
        {
            id: 'namoradas',
            tab: '#3 namoradas',
            number: 'capítulo #3 · 09.08 → hoje',
            title: 'namoradas',
            deck: 'a série regular. sem data pra acabar.',
            panels: [
                {
                    date: '09.08.2026',
                    title: 'nova etapa',
                    teaser: 'o birdflash ganha uma fase nova.',
                    entry: '09.08',
                    body: [
                        'o diário foi reformulado e o birdflash entrou numa fase nova.',
                        'com direito a carteirinha oficial de namorada e um cantinho só pros nossos codeds.'
                    ]
                },
                {
                    date: '31.08.2026',
                    title: 'august.save',
                    teaser: 'salvando o nosso primeiro mês.',
                    entry: '31.08',
                    body: [
                        'a retrospectiva do nosso primeiro mês como namoradas.',
                        'arquivo salvo com sucesso. nenhum dado perdido.'
                    ]
                },
                {
                    date: '05.09.2026',
                    title: 'one month of us',
                    teaser: 'mês 01 completo ♡',
                    entry: '05.09',
                    body: [
                        'um mês de namoro.',
                        'e gotham ficou sabendo, claro.'
                    ]
                },
                {
                    date: '05.10.2026',
                    title: 'dois meses',
                    teaser: 'mês 02 completo ♡',
                    body: [
                        'dois meses sendo oficialmente sua.',
                        'e cada vez mais certeza de que essa é a melhor série que eu já acompanhei.'
                    ]
                },
                {
                    date: '20.10.2026',
                    title: 'birthday issue #026',
                    teaser: 'a garota favorita de gotham faz 26.',
                    entry: '20.10',
                    fx: '26!',
                    body: [
                        'seu aniversário de 26 aninhos.',
                        'ganhou uma edição especial inteirinha, porque você merece capa.'
                    ]
                },
                {
                    date: '21.10.2026',
                    title: 'o dia seguinte',
                    teaser: 'meu aniversário, um dia depois do seu.',
                    body: [
                        'meus 21, um dia depois dos seus 26.',
                        'até no calendário a gente dá um jeito de ficar pertinho.'
                    ]
                },
                {
                    date: '31.10.2026',
                    title: 'halloween em gotham',
                    teaser: 'o especial mais assustador (fofo) do ano.',
                    entry: '31.10',
                    fx: 'BOO!',
                    body: [
                        'o especial de halloween do birdflash.',
                        'a casa mal-assombrada menos assustadora do mundo, porque você estava nela.'
                    ]
                },
                {
                    date: '05.11.2026',
                    title: 'três meses',
                    teaser: 'mês 03 completo ♡',
                    body: [
                        'três meses.',
                        'a essa altura, você já é meu assunto favorito em qualquer conversa.'
                    ]
                },
                {
                    date: '05.12.2026',
                    title: 'quatro meses',
                    teaser: 'mês 04 completo ♡',
                    body: [
                        'quatro meses de namoro.',
                        'e eu continuo escolhendo você, todos os dias.'
                    ]
                },
                {
                    date: 'próxima edição',
                    title: 'continua...',
                    teaser: 'esse capítulo ainda está sendo escrito.',
                    ending: true,
                    body: [
                        'esse capítulo não tem fim previsto.',
                        'próxima edição: em produção. roteiro: nós duas ♡'
                    ]
                }
            ]
        },
        {
            id: 'extras',
            tab: 'edições extras',
            number: 'bônus · data: confidencial',
            title: 'edições extras',
            deck: 'histórias que não cabem num calendário, mas são canônicas.',
            panels: [
                {
                    date: 'arquivo sem data',
                    title: 'os primeiros ciúmes',
                    teaser: 'antes mesmo de namorar.',
                    body: [
                        'a gente nem namorava ainda e os ciúmes já davam as caras.',
                        'sinal claro de que aquilo não era só amizade.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'a nossa playlist',
                    teaser: 'trilha sonora oficial.',
                    body: [
                        'o dia em que a gente criou a nossa playlist.',
                        'toda história boa precisa de trilha sonora, e a nossa tem uma só nossa.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: '"te amo" ≠ "eu te amo"',
                    teaser: 'o "eu" é obrigatório.',
                    fx: 'EU!',
                    body: [
                        'sempre que eu falava "te amo", você implicava.',
                        'então fica registrado aqui, com todas as letras: eu te amo.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'player 1, player 2',
                    teaser: 'plato, roblox e fortnite.',
                    body: [
                        'as incontáveis tentativas de jogar plato, roblox e fortnite juntas.',
                        'a gente pode não ser as melhores jogadoras, mas é o melhor time.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'o dia na faculdade',
                    teaser: 'você ficou comigo.',
                    body: [
                        'o dia em que eu chorei na faculdade.',
                        'e você ficou do meu lado o tempo todo, mesmo de longe.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'a entrevista',
                    teaser: 'dessa vez quem cuidou fui eu.',
                    body: [
                        'o dia em que você ficou ansiosa por causa de uma entrevista.',
                        'e eu fiquei ali pra te acolher, do jeito que você sempre faz comigo.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'crise diplomática',
                    teaser: 'o incidente do twitter.',
                    body: [
                        'a pequena crise diplomática no twitter envolvendo a gente.',
                        'resolvida com sucesso. as relações exteriores seguem ótimas.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'hala madrid',
                    teaser: 'um compromisso sério.',
                    body: [
                        'o meu compromisso de te avisar sobre os jogos do real madrid.',
                        'cumprido com a seriedade que o assunto exige.'
                    ]
                },
                {
                    date: 'arquivo sem data',
                    title: 'dinossauros, batman e buffy',
                    teaser: 'os seus assuntos favoritos.',
                    body: [
                        'as conversas sobre dinossauros, batman, buffy e tudo o que você ama.',
                        'eu amo ouvir você falando das coisas que você ama.'
                    ]
                }
            ]
        }
    ];

    const PANEL_TONES = ['blue', 'cream', 'pink', 'light', 'rose', 'gold'];

    function initOurLore() {
        const view = document.getElementById('lore-view');
        if (!view) return;

        const tabs = document.getElementById('lore-chapters');
        const strip = document.getElementById('lore-strip');
        const chapterNumber = document.getElementById('lore-chapter-number');
        const chapterTitle = document.getElementById('lore-chapter-title');
        const chapterDeck = document.getElementById('lore-chapter-deck');
        const countLabel = document.getElementById('lore-strip-count');
        const prevArrow = document.getElementById('lore-strip-prev');
        const nextArrow = document.getElementById('lore-strip-next');
        const indexList = document.getElementById('lore-index-list');
        const todayLabel = view.querySelector('[data-lore-today]');

        const modal = document.getElementById('lore-modal');
        const pageFx = document.getElementById('lore-page-fx');
        const pageDate = document.getElementById('lore-page-date');
        const pageTitle = document.getElementById('lore-page-title');
        const pageBody = document.getElementById('lore-page-body');
        const pageEntry = document.getElementById('lore-page-entry');
        const pagePrev = document.getElementById('lore-page-prev');
        const pageNext = document.getElementById('lore-page-next');
        const pageCount = document.getElementById('lore-page-count');

        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let currentChapter = 0;
        let currentPanel = 0;
        let lastFocus = null;

        if (todayLabel) {
            const now = new Date();
            todayLabel.textContent = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
        }

        function findDiaryEntry(date) {
            return [...document.querySelectorAll('#diary-view .diary-entry')].find(entry => {
                const label = entry.querySelector('.accordion-header span');
                return label?.textContent.trim().startsWith(date);
            });
        }

        function openDiaryEntry(date) {
            const entry = findDiaryEntry(date);
            if (!entry) return;
            const month = entry.closest('.month-section');

            closePage();
            document.querySelectorAll('.app-view').forEach(appView => {
                appView.classList.toggle('active', appView.dataset.view === 'diary');
            });
            document.body.dataset.birdflashView = 'diary';

            document.querySelectorAll('.month-section').forEach(section => {
                const showing = section === month;
                section.classList.toggle('active', showing);
                section.querySelector(':scope > .month-header')?.setAttribute('aria-expanded', String(showing));
            });
            entry.classList.add('active');
            entry.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'true');

            window.setTimeout(() => {
                entry.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }, 110);
        }

        function buildPanel(panel, index) {
            const button = document.createElement('button');
            const tone = panel.ending ? 'ending' : PANEL_TONES[index % PANEL_TONES.length];
            button.type = 'button';
            button.className = `lore-panel lore-panel-${tone}`;
            button.dataset.loreIndex = String(index);
            button.setAttribute('aria-label', `${panel.date}: ${panel.title}. abrir história`);

            const number = document.createElement('span');
            number.className = 'lore-panel-number';
            number.textContent = `#${String(index + 1).padStart(2, '0')}`;

            const date = document.createElement('span');
            date.className = 'lore-panel-date';
            date.textContent = panel.date;

            const title = document.createElement('strong');
            title.className = 'lore-panel-title';
            title.textContent = panel.title;

            const teaser = document.createElement('span');
            teaser.className = 'lore-panel-bubble';
            teaser.textContent = panel.teaser;

            const footer = document.createElement('span');
            footer.className = 'lore-panel-footer';
            footer.textContent = panel.entry ? `ler história · entry ${panel.entry} ♫` : 'ler história ♡';

            button.append(number, date, title, teaser, footer);

            if (panel.fx) {
                const fx = document.createElement('span');
                fx.className = 'lore-panel-fx';
                fx.setAttribute('aria-hidden', 'true');
                fx.textContent = panel.fx;
                button.appendChild(fx);
            }

            button.addEventListener('click', () => openPage(index));
            return button;
        }

        function renderChapter(chapterIndex) {
            const chapter = LORE_CHAPTERS[chapterIndex];
            if (!chapter) return;
            currentChapter = chapterIndex;

            tabs.querySelectorAll('.lore-chapter-tab').forEach((tab, index) => {
                const active = index === chapterIndex;
                tab.classList.toggle('active', active);
                tab.setAttribute('aria-selected', String(active));
            });

            chapterNumber.textContent = chapter.number;
            chapterTitle.textContent = chapter.title;
            chapterDeck.textContent = chapter.deck;

            strip.replaceChildren(...chapter.panels.map(buildPanel));
            strip.scrollLeft = 0;
            strip.classList.remove('is-entering');
            void strip.offsetWidth;
            strip.classList.add('is-entering');
            updateCount();
        }

        function visiblePanelIndex() {
            const panels = [...strip.children];
            const left = strip.getBoundingClientRect().left;
            let best = 0;
            let bestDistance = Infinity;
            panels.forEach((panel, index) => {
                const distance = Math.abs(panel.getBoundingClientRect().left - left);
                if (distance < bestDistance) {
                    bestDistance = distance;
                    best = index;
                }
            });
            return best;
        }

        function updateCount() {
            const total = strip.children.length;
            const index = visiblePanelIndex();
            countLabel.textContent = `${index + 1} / ${total}`;
            prevArrow.disabled = strip.scrollLeft <= 2;
            nextArrow.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
        }

        function scrollToPanel(index) {
            const panel = strip.children[index];
            if (!panel) return;
            strip.scrollTo({
                left: panel.offsetLeft - strip.offsetLeft,
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
        }

        function openPage(index) {
            const chapter = LORE_CHAPTERS[currentChapter];
            const panel = chapter?.panels[index];
            if (!panel || !modal) return;
            currentPanel = index;

            if (modal.hidden) lastFocus = document.activeElement;

            pageDate.textContent = `${chapter.title} · ${panel.date}`;
            pageTitle.textContent = panel.title;
            pageBody.replaceChildren(...panel.body.map(text => {
                const paragraph = document.createElement('p');
                paragraph.textContent = text;
                return paragraph;
            }));

            pageFx.hidden = !panel.fx;
            pageFx.textContent = panel.fx || '';

            const hasEntry = Boolean(panel.entry && findDiaryEntry(panel.entry));
            pageEntry.hidden = !hasEntry;
            if (hasEntry) {
                pageEntry.textContent = `abrir a entry de ${panel.entry} no diário ↗`;
                pageEntry.dataset.entry = panel.entry;
            }

            pageCount.textContent = `${index + 1} / ${chapter.panels.length}`;
            pagePrev.disabled = index === 0;
            pageNext.disabled = index === chapter.panels.length - 1;

            modal.hidden = false;
            modal.querySelector('.lore-page')?.classList.remove('is-turning');
            void modal.offsetWidth;
            modal.querySelector('.lore-page')?.classList.add('is-turning');
            document.body.classList.add('modal-open');
            modal.querySelector('.lore-page-close')?.focus({ preventScroll: true });
            scrollToPanel(index);
        }

        function closePage() {
            if (!modal || modal.hidden) return;
            modal.hidden = true;
            document.body.classList.remove('modal-open');
            lastFocus?.focus?.({ preventScroll: true });
        }

        LORE_CHAPTERS.forEach((chapter, index) => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = 'lore-chapter-tab';
            tab.setAttribute('role', 'tab');
            tab.textContent = chapter.tab;
            tab.addEventListener('click', () => renderChapter(index));
            tabs.appendChild(tab);
        });

        prevArrow.addEventListener('click', () => scrollToPanel(Math.max(0, visiblePanelIndex() - 1)));
        nextArrow.addEventListener('click', () => scrollToPanel(Math.min(strip.children.length - 1, visiblePanelIndex() + 1)));

        let scrollFrame = null;
        strip.addEventListener('scroll', () => {
            if (scrollFrame) return;
            scrollFrame = requestAnimationFrame(() => {
                scrollFrame = null;
                updateCount();
            });
        }, { passive: true });

        strip.addEventListener('keydown', event => {
            if (event.target !== strip) return;
            if (event.key === 'ArrowRight') nextArrow.click();
            if (event.key === 'ArrowLeft') prevArrow.click();
        });

        modal?.querySelectorAll('[data-close-lore]').forEach(button => button.addEventListener('click', closePage));
        pagePrev?.addEventListener('click', () => openPage(currentPanel - 1));
        pageNext?.addEventListener('click', () => openPage(currentPanel + 1));
        pageEntry?.addEventListener('click', () => openDiaryEntry(pageEntry.dataset.entry));

        document.addEventListener('keydown', event => {
            if (!modal || modal.hidden) return;
            if (event.key === 'Escape') closePage();
            if (event.key === 'ArrowRight' && !pageNext.disabled) openPage(currentPanel + 1);
            if (event.key === 'ArrowLeft' && !pagePrev.disabled) openPage(currentPanel - 1);
        });

        // Índice automático: toda entry nova do diário aparece aqui sozinha.
        if (indexList) {
            const entries = [...document.querySelectorAll('#diary-view .diary-entry')];
            indexList.replaceChildren(...entries.map(entry => {
                const label = entry.querySelector('.accordion-header span')?.textContent.trim() || '';
                const date = label.slice(0, 5);
                const heading = entry.querySelector('.accordion-inner h2, .accordion-inner h3');
                const item = document.createElement('li');
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'lore-index-item';

                const dateSpan = document.createElement('span');
                dateSpan.textContent = date;
                const titleSpan = document.createElement('strong');
                titleSpan.textContent = heading?.textContent.replace(/\s+/g, ' ').trim() || label;

                button.append(dateSpan, titleSpan);
                button.addEventListener('click', () => openDiaryEntry(date));
                item.appendChild(button);
                return item;
            }));
        }

        renderChapter(0);
        window.addEventListener('resize', updateCount, { passive: true });
        // A view começa escondida, então recalcula o contador quando ela abre.
        new MutationObserver(() => {
            if (view.classList.contains('active')) requestAnimationFrame(updateCount);
        }).observe(view, { attributes: true, attributeFilter: ['class'] });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOurLore, { once: true });
    } else {
        initOurLore();
    }
})();

// =========================================================
// BIRDFLASH · 18.12.2026 — NIGHTWING: ROOFTOPS
// Plataforma de um toque: segura pra carregar, solta pra pular.
// Bat-sinais = pistas de um mistério (cartas de afirmação). Chefão: as
// sombras de gotham (ciúmes, insegurança... e a crise diplomática).
// Bloco isolado, depois do fechamento do DOMContentLoaded existente.
// =========================================================
(() => {
    // Cada bat-sinal guarda uma pista do caso: uma carta de afirmação
    // e um pedacinho da solução final.
    const MISSIONS = [
        {
            word: 'a',
            title: 'tu é suficiente.',
            copy: 'do jeitinho que tu é, no dia bom e no dia bagunçado. eu não tô esperando uma versão melhorada de ti. eu já amo essa.'
        },
        {
            word: 'gente',
            title: 'teu lugar tá guardado.',
            copy: 'não tem fila, não tem concorrência, não tem vaga aberta. o lugar do meu lado tem o teu nome e não sai.'
        },
        {
            word: 'se',
            title: 'tu pode sentir.',
            copy: 'ciúme, medo, saudade, birra. pode trazer tudo. nada do que tu sente me assusta ou me afasta. a gente conversa e resolve.'
        },
        {
            word: 'ama',
            title: 'a distância é só geografia.',
            copy: 'guarulhos e mossoró ficam longe no mapa. no resto, tu tá aqui comigo o tempo todo.'
        },
        {
            word: 'muito',
            title: 'eu fico.',
            copy: 'nos dias leves e nos dias pesados. quando tu tá fácil e quando tu tá difícil. eu não tô de passagem.'
        },
        {
            word: '♡',
            title: 'tu é amada.',
            copy: 'não por merecimento, não por esforço, não porque acertou alguma coisa. só porque é tu. e isso não muda.'
        }
    ];

    // As sombras e a resposta que cada desvio devolve.
    const SHADOWS_SMALL = [
        ['ciúmes', 'eu sou só tua'],
        ['insegurança', 'eu te escolho todo dia'],
        ['e se ela cansar?', 'nunca de ti'],
        ['saudade', 'já já a gente se vê'],
        ['overthinking 3h', 'dorme, tá tudo bem'],
        ['visualizou...', 'tava só ocupada ♡'],
        ['distância', 'é só geografia']
    ];
    const SHADOWS_BIG = [
        ['crise diplomática do twitter', 'resolvida. relações ótimas'],
        ['medo de perder', 'tu não vai me perder']
    ];
    const RESCUE_LINES = [
        'a corda segurou. ela sempre volta ♡',
        'nightwing não cai. faz pausa dramática.',
        'gotham tá escorregadia hoje.',
        'tá tudo bem, eu te seguro.'
    ];
    const HIT_LINES = ['respira. não é verdade ♡', 'ignora essa sombra', 'tá tudo bem, pula de novo'];
    const PERFECT_LINES = ['PERFEITO!', 'NA MOSCA!', 'QUE ACROBATA!', 'IMPECÁVEL!'];

    const W = 360;
    const H = 560;
    const G = 1500;
    const ANGLE = 58 * Math.PI / 180;
    const V_MIN = 220;
    const V_MAX = 740;
    const CHARGE_TIME = 1.25;
    const BOSS_V_MIN = 560;
    const BOSS_V_MAX = 790;
    const BOSS_CHARGE_TIME = .55;
    const PERFECT_RANGE = 13;
    const BOSS_HP = 8;
    const STEP = 1 / 120;

    function initRooftops1812() {
        const root = document.getElementById('rooftops-1812');
        const canvas = document.getElementById('rooftops-canvas-1812');
        if (!root || !canvas || root.dataset.rooftopsInitialized === 'true') return;
        root.dataset.rooftopsInitialized = 'true';

        const ctx = canvas.getContext('2d');
        const shell = document.getElementById('rooftops-shell-1812');
        const statusText = document.getElementById('rooftops-status-1812');
        const missionsText = document.getElementById('rooftops-missions-1812');
        const comboText = document.getElementById('rooftops-combo-1812');
        const comboPill = document.getElementById('rooftops-combo-pill-1812');
        const startOverlay = document.getElementById('rooftops-start-1812');
        const startButton = document.getElementById('rooftops-start-btn-1812');
        const missionOverlay = document.getElementById('rooftops-mission-1812');
        const missionKicker = document.getElementById('rooftops-mission-kicker-1812');
        const missionDate = document.getElementById('rooftops-mission-date-1812');
        const missionFragment = document.getElementById('rooftops-fragment-1812');
        const missionTitle = document.getElementById('rooftops-mission-title-1812');
        const missionCopy = document.getElementById('rooftops-mission-copy-1812');
        const missionButton = document.getElementById('rooftops-mission-btn-1812');
        const bossOverlay = document.getElementById('rooftops-boss-intro-1812');
        const bossButton = document.getElementById('rooftops-boss-btn-1812');
        const victoryOverlay = document.getElementById('rooftops-victory-1812');
        const reportButton = document.getElementById('rooftops-report-btn-1812');
        const letter = document.getElementById('rooftops-letter-1812');
        const letterStats = document.getElementById('rooftops-letter-stats-1812');
        const replayButton = document.getElementById('rooftops-replay-1812');
        const liveRegion = document.getElementById('rooftops-live-1812');
        const trackerButtons = [...root.querySelectorAll('[data-rooftops-mission]')];
        const bossMark = root.querySelector('[data-rooftops-boss]');
        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        // ---------- mundo ----------
        const roofs = buildRoofs();
        const arena = roofs[roofs.length - 1];

        function buildRoofs() {
            const gaps = [70, 92, 80, 118, 88, 108, 76, 126, 98, 86, 122, 104, 92];
            const widths = [104, 92, 112, 84, 98, 88, 106, 82, 94, 100, 86, 96];
            const tops = [384, 408, 356, 392, 338, 372, 402, 346, 380, 326, 362, 392];
            const list = [{ x: 0, w: 130, top: 400, signal: null, seed: 3 }];
            let x = 130;
            for (let i = 0; i < widths.length; i++) {
                x += gaps[i];
                const isSignal = i % 2 === 1;
                list.push({
                    x,
                    w: widths[i],
                    top: tops[i],
                    signal: isSignal ? (i - 1) / 2 : null,
                    seed: i * 7 + 5
                });
                x += widths[i];
            }
            x += gaps[gaps.length - 1];
            list.push({ x, w: 380, top: 404, signal: null, arena: true, seed: 99 });
            return list;
        }

        const stars = Array.from({ length: 46 }, (_, i) => ({
            x: (i * 89 + 23) % W,
            y: 14 + ((i * 53 + 11) % 250),
            r: i % 6 === 0 ? 1.3 : .75,
            a: .2 + ((i * 19) % 50) / 100,
            p: i * .7
        }));

        // ---------- estado ----------
        let state = 'ready';
        let player;
        let current = 0;
        let camX = 0;
        let charge = 0;
        let charging = false;
        let combo = 0;
        let bestCombo = 0;
        let perfects = 0;
        let rescues = 0;
        let failsHere = 0;
        let missionsDone = new Set();
        let missionQueue = [];
        let floats = [];
        let particles = [];
        let banner = null;
        let time = 0;
        let lastFrame = 0;
        let rafId = null;
        let visible = false;
        let scale = 1;
        let scaleY = 1;
        let layers = null;
        let boss = null;
        let shots = [];
        let hearts = [];
        let bossClock = 0;
        let bossPattern = 0;
        let stateTimer = 0;
        let rescueFrom = null;
        let pendingVictory = false;

        function resetPlayer() {
            player = {
                x: roofs[0].x + 62,
                y: roofs[0].top,
                vx: 0,
                vy: 0,
                rot: 0,
                flightT: 0,
                flightDur: .6,
                squash: 0,
                stun: 0,
                face: 1
            };
        }

        function resetAll() {
            resetPlayer();
            current = 0;
            camX = 0;
            charge = 0;
            charging = false;
            combo = 0;
            bestCombo = 0;
            perfects = 0;
            rescues = 0;
            failsHere = 0;
            missionsDone = new Set();
            missionQueue = [];
            floats = [];
            particles = [];
            banner = null;
            boss = null;
            shots = [];
            hearts = [];
            pendingVictory = false;
            trackerButtons.forEach((button, index) => {
                button.disabled = true;
                button.classList.remove('is-done');
                button.setAttribute('aria-label', `pista ${index + 1}: ainda não encontrada`);
            });
            bossMark?.classList.remove('is-done');
            updateHud();
        }

        resetAll();

        // ---------- utilidades ----------
        function announce(text) {
            if (liveRegion) liveRegion.textContent = text;
        }

        function setStatus(text) {
            if (statusText) statusText.textContent = text;
        }

        function updateHud() {
            if (missionsText) missionsText.textContent = `${missionsDone.size}/${MISSIONS.length}`;
            if (comboText) comboText.textContent = `x${combo}`;
            comboPill?.classList.toggle('is-hot', combo >= 3);
        }

        function pick(list, index) {
            return list[index % list.length];
        }

        function addFloat(text, x, y, color = '#9fd0ff', size = 15, life = 1.1) {
            floats.push({ text, x, y, color, size, life, max: life });
        }

        function burst(x, y, colors, count = 14, speed = 150) {
            if (reduceMotion) count = Math.ceil(count / 3);
            for (let i = 0; i < count; i++) {
                const a = (Math.PI * 2 * i) / count + Math.random() * .4;
                const s = speed * (.45 + Math.random() * .7);
                particles.push({
                    x, y,
                    vx: Math.cos(a) * s,
                    vy: Math.sin(a) * s - 60,
                    life: .7 + Math.random() * .4,
                    max: 1.1,
                    color: colors[i % colors.length],
                    r: 1.4 + Math.random() * 1.8,
                    heart: i % 4 === 0
                });
            }
        }

        function showBanner(text, life = 2.2) {
            banner = { text, life, max: life };
        }

        function hideOverlay(el) {
            if (!el) return;
            el.classList.remove('show');
            el.hidden = true;
        }

        function showOverlay(el) {
            if (!el) return;
            el.hidden = false;
            el.classList.remove('show');
            requestAnimationFrame(() => el.classList.add('show'));
            const button = el.querySelector('button');
            if (button) window.setTimeout(() => button.focus({ preventScroll: true }), 60);
        }

        // ---------- canvas / camadas ----------
        function resize() {
            const rect = canvas.getBoundingClientRect();
            if (rect.width < 2 || rect.height < 2) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
            scale = canvas.width / W;
            scaleY = canvas.height / H;
            buildLayers();
            draw();
        }

        function makeLayer(width, height) {
            const layer = document.createElement('canvas');
            layer.width = Math.max(1, Math.round(width * scale));
            layer.height = Math.max(1, Math.round(height * scale));
            const lctx = layer.getContext('2d');
            lctx.scale(scale, scale);
            return { canvas: layer, ctx: lctx, width, height };
        }

        function buildLayers() {
            // céu + lua (estático)
            const sky = makeLayer(W, H);
            const g = sky.ctx.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, '#04060d');
            g.addColorStop(.45, '#0b1226');
            g.addColorStop(.78, '#1a1836');
            g.addColorStop(1, '#221a33');
            sky.ctx.fillStyle = g;
            sky.ctx.fillRect(0, 0, W, H);
            const moon = sky.ctx.createRadialGradient(286, 92, 10, 286, 92, 110);
            moon.addColorStop(0, 'rgba(235, 228, 255, .22)');
            moon.addColorStop(.3, 'rgba(160, 170, 230, .08)');
            moon.addColorStop(1, 'rgba(0, 0, 0, 0)');
            sky.ctx.fillStyle = moon;
            sky.ctx.fillRect(0, 0, W, H);
            sky.ctx.fillStyle = '#e9e6f7';
            sky.ctx.beginPath();
            sky.ctx.arc(286, 92, 30, 0, Math.PI * 2);
            sky.ctx.fill();
            sky.ctx.fillStyle = 'rgba(180, 176, 205, .35)';
            [[276, 84, 6], [296, 101, 4.5], [291, 79, 3], [279, 103, 3.2]].forEach(([cx, cy, r]) => {
                sky.ctx.beginPath();
                sky.ctx.arc(cx, cy, r, 0, Math.PI * 2);
                sky.ctx.fill();
            });

            // skyline distante e média (tileáveis)
            const far = makeSkyline(720, '#0c1124', 'rgba(120, 140, 200, .13)', 150, 290, 11);
            const mid = makeSkyline(720, '#0f1530', 'rgba(255, 214, 120, .32)', 210, 380, 29);
            layers = { sky, far, mid };
        }

        function makeSkyline(width, color, windowColor, minTop, maxTop, seed) {
            const layer = makeLayer(width, H);
            const c = layer.ctx;
            let x = 0;
            let n = seed;
            const rand = () => {
                n = (n * 9301 + 49297) % 233280;
                return n / 233280;
            };
            while (x < width) {
                const bw = 26 + rand() * 46;
                const top = minTop + rand() * (maxTop - minTop);
                c.fillStyle = color;
                c.fillRect(x, top, bw + 1, H - top);
                if (rand() > .62) {
                    c.fillRect(x + bw * .42, top - 18 - rand() * 18, 3, 40);
                }
                if (rand() > .7) {
                    c.beginPath();
                    c.moveTo(x, top);
                    c.lineTo(x + bw / 2, top - 16);
                    c.lineTo(x + bw, top);
                    c.fill();
                }
                c.fillStyle = windowColor;
                for (let wy = top + 8; wy < H - 10; wy += 11) {
                    for (let wx = x + 5; wx < x + bw - 5; wx += 8) {
                        if (rand() > .8) c.fillRect(wx, wy, 2.4, 3.6);
                    }
                }
                x += bw + rand() * 6;
            }
            return layer;
        }

        // ---------- loop ----------
        function wantsLoop() {
            return visible && !document.hidden;
        }

        function startLoop() {
            if (rafId || !wantsLoop()) return;
            lastFrame = performance.now();
            rafId = requestAnimationFrame(frame);
        }

        function stopLoop() {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        }

        function frame(now) {
            rafId = null;
            const dt = Math.min(.05, Math.max(0, (now - lastFrame) / 1000));
            lastFrame = now;
            update(dt);
            draw();
            if (wantsLoop()) rafId = requestAnimationFrame(frame);
        }

        // ---------- lógica ----------
        function update(dt) {
            time += dt;
            let remaining = dt;
            while (remaining > 1e-6) {
                const step = Math.min(STEP, remaining);
                physics(step);
                remaining -= step;
            }

            if (charging) {
                const chargeTime = state === 'boss' ? BOSS_CHARGE_TIME : CHARGE_TIME;
                charge = Math.min(1, charge + dt / chargeTime);
            }

            if (player.squash > 0) player.squash = Math.max(0, player.squash - dt * 4);
            if (player.stun > 0) player.stun = Math.max(0, player.stun - dt);

            // câmera
            let target = camX;
            if (state === 'air' || state === 'falling') target = player.x - 120;
            else if (state === 'bossIntro' || state === 'boss' || state === 'bossDown' || state === 'done') target = arena.x - 8;
            else target = player.x - 92;
            target = Math.max(0, target);
            camX += (target - camX) * (1 - Math.exp(-5.5 * dt));

            if (state === 'rescue') {
                stateTimer += dt;
                const k = Math.min(1, stateTimer / .8);
                const e = 1 - Math.pow(1 - k, 3);
                const roof = roofs[current];
                const tx = roof.x + Math.min(roof.w - 20, 40);
                player.x = rescueFrom.x + (tx - rescueFrom.x) * e;
                player.y = rescueFrom.y + (roof.top - rescueFrom.y) * e - Math.sin(k * Math.PI) * 70;
                player.rot = (1 - e) * Math.PI * 2;
                if (k >= 1) {
                    player.x = tx;
                    player.y = roof.top;
                    player.rot = 0;
                    player.squash = 1;
                    state = 'idle';
                }
            }

            if (state === 'boss' || state === 'bossDown') updateBoss(dt);

            floats = floats.filter(f => (f.life -= dt) > 0);
            floats.forEach(f => { f.y -= 26 * dt; });
            particles = particles.filter(p => (p.life -= dt) > 0);
            particles.forEach(p => {
                p.vy += 380 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
            });
            if (banner && (banner.life -= dt) <= 0) banner = null;
        }

        function physics(dt) {
            const bossMode = state === 'boss' || state === 'bossDown' || state === 'done';
            if (state === 'air' || state === 'falling' || (bossMode && player.airborne)) {
                const prevY = player.y;
                player.vy += G * dt;
                player.x += player.vx * dt;
                player.y += player.vy * dt;
                player.flightT += dt;

                if (bossMode) {
                    const k = Math.min(1, player.flightT / player.flightDur);
                    player.rot = -easeInOut(k) * Math.PI * 2;
                    if (player.y >= arena.top) {
                        player.y = arena.top;
                        player.vy = 0;
                        player.airborne = false;
                        player.rot = 0;
                        player.squash = .8;
                    }
                    return;
                }

                if (state === 'air') {
                    const k = Math.min(1, player.flightT / player.flightDur);
                    player.rot = easeInOut(k) * Math.PI * 2;

                    for (let i = current; i < roofs.length; i++) {
                        const roof = roofs[i];
                        const inX = player.x >= roof.x - 5 && player.x <= roof.x + roof.w + 5;
                        if (player.vy > 0 && prevY <= roof.top && player.y >= roof.top && inX) {
                            land(i);
                            return;
                        }
                        // bateu na lateral do prédio
                        if (i > current && player.x >= roof.x && player.x <= roof.x + 10 && player.y > roof.top + 6) {
                            player.x = roof.x - 1;
                            player.vx = -60;
                            startFall();
                            return;
                        }
                    }
                } else {
                    player.rot += dt * 6;
                }

                if (player.y > H + 70) beginRescue();
            }
        }

        function easeInOut(k) {
            return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        }

        function jump() {
            const v = V_MIN + charge * (V_MAX - V_MIN);
            player.vx = Math.cos(ANGLE) * v;
            player.vy = -Math.sin(ANGLE) * v;
            player.flightT = 0;
            player.flightDur = Math.max(.35, (2 * -player.vy) / G * .92);
            state = 'air';
            charge = 0;
        }

        function bossJump() {
            const v = BOSS_V_MIN + charge * (BOSS_V_MAX - BOSS_V_MIN);
            player.vy = -v;
            player.vx = 0;
            player.flightT = 0;
            player.flightDur = Math.max(.4, (2 * v) / G * .95);
            player.airborne = true;
            charge = 0;
        }

        function startFall() {
            state = 'falling';
            combo = 0;
            updateHud();
        }

        function beginRescue() {
            rescues += 1;
            failsHere += 1;
            combo = 0;
            updateHud();
            rescueFrom = { x: player.x, y: player.y };
            stateTimer = 0;
            state = 'rescue';
            player.vx = 0;
            player.vy = 0;
            showBanner(pick(RESCUE_LINES, rescues - 1));
            if (failsHere === 2) {
                window.setTimeout(() => showBanner('modo parceira: eu te mostro o caminho ♡', 2.6), 900);
            }
            announce('ela caiu, mas a corda segurou. tenta de novo.');
        }

        function land(index) {
            const roof = roofs[index];
            player.y = roof.top;
            player.vx = 0;
            player.vy = 0;
            player.rot = 0;
            player.squash = 1;
            player.x = Math.min(roof.x + roof.w - 6, Math.max(roof.x + 6, player.x));

            if (index === current) {
                combo = 0;
                updateHud();
                addFloat('curtinho...', player.x, roof.top - 52, '#9aa3bb', 13);
                state = 'idle';
                return;
            }

            const center = roof.x + roof.w / 2;
            const offset = Math.abs(player.x - center);
            const perfect = !roof.arena && offset <= PERFECT_RANGE;

            if (perfect) {
                combo += 1;
                perfects += 1;
                bestCombo = Math.max(bestCombo, combo);
                addFloat(pick(PERFECT_LINES, perfects - 1), player.x, roof.top - 58, '#8fd0ff', 17);
                if (combo >= 2) addFloat(`combo x${combo}`, player.x, roof.top - 38, '#f3a6c8', 13, 1.3);
                burst(player.x, roof.top - 4, ['#3f9bff', '#9fd0ff', '#f3a6c8'], 12, 120);
            } else if (!roof.arena) {
                combo = 0;
                addFloat('boa!', player.x, roof.top - 52, '#cfd6e6', 14);
            }
            updateHud();

            // bat-sinais pulados também contam (em ordem)
            for (let i = current + 1; i <= index; i++) {
                const sig = roofs[i].signal;
                if (sig !== null && !missionsDone.has(sig)) missionQueue.push(sig);
            }

            current = index;
            failsHere = 0;
            state = 'idle';

            if (missionQueue.length) {
                state = 'signal';
                stateTimer = 0;
                window.setTimeout(nextMission, reduceMotion ? 120 : 650);
            } else if (roof.arena) {
                enterArena();
            }
        }

        function nextMission() {
            const sig = missionQueue.shift();
            if (sig === undefined) {
                state = 'idle';
                if (roofs[current].arena) enterArena();
                return;
            }
            missionsDone.add(sig);
            updateHud();
            const button = trackerButtons[sig];
            if (button) {
                button.disabled = false;
                button.classList.add('is-done');
                button.setAttribute('aria-label', `pista ${sig + 1}: ${MISSIONS[sig].title} reler carta`);
            }
            setStatus('CLUE FOUND');
            const pos = signalPos(roofs.find(roof => roof.signal === sig));
            burst(pos.x, pos.y - 10, ['#ffe27a', '#f3a6c8', '#9fd0ff'], 16, 140);
            openMission(sig, true);
        }

        function openMission(sig, fromGame) {
            const mission = MISSIONS[sig];
            if (!mission || !missionOverlay) return;
            missionOverlay.dataset.fromGame = fromGame ? 'true' : 'false';
            missionKicker.textContent = `PISTA #${sig + 1} · CARTA DE AFIRMAÇÃO`;
            missionDate.textContent = 'evidência encontrada no bat-sinal';
            missionTitle.textContent = mission.title;
            missionCopy.textContent = mission.copy;
            if (missionFragment) {
                const found = MISSIONS.map((item, index) => (missionsDone.has(index) ? item.word : '___'));
                missionFragment.textContent = `fragmento da solução: ${found.join(' ')}`;
            }
            missionButton.textContent = fromGame
                ? (missionQueue.length ? 'próxima pista' : 'continuar investigação')
                : 'voltar';
            if (fromGame) state = 'mission';
            showOverlay(missionOverlay);
            announce(`pista ${sig + 1}: ${mission.title} ${mission.copy}`);
        }

        function closeMission() {
            const fromGame = missionOverlay.dataset.fromGame === 'true';
            hideOverlay(missionOverlay);
            if (!fromGame) {
                canvas.focus({ preventScroll: true });
                return;
            }
            if (missionQueue.length) {
                nextMission();
                return;
            }
            setStatus('INVESTIGATING');
            state = 'idle';
            canvas.focus({ preventScroll: true });
            if (roofs[current].arena) enterArena();
            else if (missionsDone.size === MISSIONS.length) showBanner('todas as pistas. falta o último telhado...', 2.6);
        }

        function enterArena() {
            state = 'bossIntro';
            charging = false;
            charge = 0;
            player.x = arena.x + 70;
            setStatus('THREAT DETECTED');
            boss = {
                x: arena.x + 282,
                y: arena.top - 190,
                hp: BOSS_HP,
                hit: 0,
                morph: 0,
                enter: 0
            };
            window.setTimeout(() => showOverlay(bossOverlay), reduceMotion ? 100 : 900);
        }

        function startBoss() {
            hideOverlay(bossOverlay);
            state = 'boss';
            bossClock = .9;
            bossPattern = 0;
            shots = [];
            hearts = [];
            player.airborne = false;
            setStatus('BOSS FIGHT');
            announce('chefão: as sombras de gotham. pule as sombras para devolver uma resposta.');
            canvas.focus({ preventScroll: true });
        }

        const PATTERN = ['s', 's', 'b', 's', 's', 's', 'b', 's', 'b', 's', 's', 'b'];

        function updateBoss(dt) {
            if (!boss) return;
            boss.enter = Math.min(1, boss.enter + dt * 1.4);
            if (boss.hit > 0) boss.hit = Math.max(0, boss.hit - dt * 3);

            if (state === 'bossDown') {
                boss.morph = Math.min(1, boss.morph + dt * .7);
                stateTimer += dt;
                if (stateTimer > 2.4 && pendingVictory) {
                    pendingVictory = false;
                    finishGame();
                }
            }

            if (state === 'boss') {
                bossClock -= dt;
                if (bossClock <= 0) {
                    const type = PATTERN[bossPattern % PATTERN.length];
                    const progress = 1 - boss.hp / BOSS_HP;
                    spawnShot(type, progress);
                    bossPattern += 1;
                    bossClock = 1.75 - progress * .45 + (type === 'b' ? .25 : 0);
                }
            }

            const px = player.x;
            const pTop = player.y - 34;
            const pBottom = player.y - 2;

            shots.forEach(shot => {
                shot.x -= shot.speed * dt;
                if (shot.dead) {
                    shot.fade -= dt * 3;
                    return;
                }
                const left = shot.x;
                const right = shot.x + shot.w;
                const top = arena.top - shot.h;
                const overlap = right > px - 6 && left < px + 6 && pBottom > top && pTop < arena.top;
                if (overlap && player.stun > 0) shot.grazed = true;
                if (state === 'boss' && player.stun <= 0 && overlap) {
                    shot.dead = true;
                    shot.fade = 1;
                    player.stun = .7;
                    combo = 0;
                    updateHud();
                    burst(px + 8, pTop + 10, ['#7d8597', '#c5cad6'], 8, 90);
                    showBanner(pick(HIT_LINES, bossPattern), 1.6);
                } else if (!shot.passed && right < px - 8) {
                    shot.passed = true;
                    if (state === 'boss' && !shot.grazed) fireDeclaration(shot.answer);
                }
            });
            shots = shots.filter(s => s.x + s.w > arena.x - 40 && (!s.dead || s.fade > 0));

            hearts.forEach(h => {
                h.t += dt / h.dur;
                const k = Math.min(1, h.t);
                h.x = h.x0 + (h.x1 - h.x0) * k;
                h.y = h.y0 + (h.y1 - h.y0) * k - Math.sin(k * Math.PI) * 60;
                if (k >= 1 && !h.done) {
                    h.done = true;
                    hitBoss(h.text);
                }
            });
            hearts = hearts.filter(h => !h.done);
        }

        function spawnShot(type, progress) {
            const big = type === 'b';
            const pair = big ? pick(SHADOWS_BIG, bossPattern) : pick(SHADOWS_SMALL, bossPattern);
            const text = pair[0];
            ctx.font = `700 ${big ? 11 : 10}px "Courier New", monospace`;
            const textW = big
                ? Math.max(...splitHalf(text).map(line => ctx.measureText(line).width))
                : ctx.measureText(text).width;
            shots.push({
                text,
                answer: pair[1],
                big,
                x: boss.x - 40,
                w: Math.min(big ? 88 : 62, textW + 14),
                h: big ? 46 : 24,
                speed: 165 + progress * 45,
                passed: false,
                dead: false,
                fade: 1
            });
        }

        function splitHalf(text) {
            const words = text.split(' ');
            const half = Math.ceil(words.length / 2);
            return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
        }

        function fireDeclaration(text) {
            combo += 1;
            bestCombo = Math.max(bestCombo, combo);
            updateHud();
            hearts.push({
                text,
                x0: player.x + 8,
                y0: player.y - 30,
                x1: boss.x,
                y1: boss.y + 10,
                x: player.x,
                y: player.y,
                t: 0,
                dur: .65,
                done: false
            });
            addFloat(text, player.x + 10, player.y - 62, '#f3a6c8', 12, 1.2);
        }

        function hitBoss(text) {
            if (!boss || state !== 'boss') return;
            boss.hp = Math.max(0, boss.hp - 1);
            boss.hit = 1;
            burst(boss.x, boss.y + 10, ['#f3a6c8', '#ff7fb0', '#ffffff'], 12, 130);
            addFloat('♡', boss.x + (Math.random() * 40 - 20), boss.y - 40, '#ff8fbf', 22, 1);
            if (boss.hp === 0) defeatBoss();
            else announce(`resposta acertou: ${text}. céu de gotham ${Math.round((1 - boss.hp / BOSS_HP) * 100)}% limpo.`);
        }

        function defeatBoss() {
            state = 'bossDown';
            stateTimer = 0;
            pendingVictory = true;
            shots.forEach(s => { s.dead = true; s.fade = 1; });
            hearts = [];
            setStatus('SHADOWS GONE');
            bossMark?.classList.add('is-done');
            showBanner('as sombras sumiram ♡', 2.4);
            burst(boss.x, boss.y, ['#f3a6c8', '#ff7fb0', '#9fd0ff', '#ffe27a'], 34, 220);
            announce('as sombras sumiram. caso resolvido.');
        }

        function finishGame() {
            state = 'done';
            setStatus('CASE CLOSED');
            const copy = document.getElementById('rooftops-victory-copy-1812');
            if (copy) {
                copy.textContent = rescues === 0
                    ? 'nenhuma queda. melhor detetive de gotham, oficialmente. e sombra nenhuma aguenta duas pessoas que se amam desse jeito.'
                    : 'caiu algumas vezes e levantou todas, igualzinho a gente. sombra nenhuma aguenta duas pessoas que se amam desse jeito.';
            }
            showOverlay(victoryOverlay);
        }

        function openReport() {
            if (!letter) return;
            if (letterStats) {
                letterStats.textContent = `pistas: ${missionsDone.size}/${MISSIONS.length} · pulos perfeitos: ${perfects} · maior combo: x${bestCombo} · quedas resgatadas: ${rescues}`;
            }
            letter.hidden = false;
            letter.classList.remove('show');
            requestAnimationFrame(() => letter.classList.add('show'));
            window.setTimeout(() => {
                letter.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }, 80);
            announce('relatório do caso aberto.');
        }

        function startGame() {
            hideOverlay(startOverlay);
            hideOverlay(victoryOverlay);
            hideOverlay(missionOverlay);
            hideOverlay(bossOverlay);
            if (letter) {
                letter.classList.remove('show');
                letter.hidden = true;
            }
            resetAll();
            state = 'idle';
            setStatus('INVESTIGATING');
            showBanner('segura... e solta ♡', 2);
            announce('investigação iniciada. segure para carregar o pulo e solte para saltar.');
            canvas.focus({ preventScroll: true });
            startLoop();
        }

        // ---------- input ----------
        function pressStart() {
            if (state === 'idle' || (state === 'boss' && !player.airborne)) {
                charging = true;
                charge = 0;
            }
        }

        function pressEnd() {
            if (!charging) return;
            charging = false;
            if (state === 'idle') jump();
            else if (state === 'boss' && !player.airborne) bossJump();
            else charge = 0;
        }

        canvas.addEventListener('pointerdown', event => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            event.preventDefault();
            try { canvas.setPointerCapture(event.pointerId); } catch (e) { /* ok */ }
            pressStart();
        });
        canvas.addEventListener('pointerup', event => {
            event.preventDefault();
            pressEnd();
        });
        canvas.addEventListener('pointercancel', () => pressEnd());
        canvas.addEventListener('lostpointercapture', () => pressEnd());
        canvas.addEventListener('contextmenu', event => event.preventDefault());
        // iOS: impede scroll/zoom/lupa enquanto ela segura o dedo no jogo
        ['touchstart', 'touchmove'].forEach(type => {
            canvas.addEventListener(type, event => event.preventDefault(), { passive: false });
        });
        canvas.addEventListener('keydown', event => {
            if (event.code !== 'Space' && event.code !== 'Enter') return;
            event.preventDefault();
            if (!event.repeat) pressStart();
        });
        canvas.addEventListener('keyup', event => {
            if (event.code !== 'Space' && event.code !== 'Enter') return;
            event.preventDefault();
            pressEnd();
        });

        startButton?.addEventListener('click', startGame);
        missionButton?.addEventListener('click', closeMission);
        bossButton?.addEventListener('click', startBoss);
        reportButton?.addEventListener('click', openReport);
        replayButton?.addEventListener('click', () => {
            startGame();
            window.setTimeout(() => {
                shell?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
            }, 60);
        });
        trackerButtons.forEach(button => {
            button.addEventListener('click', () => {
                const sig = Number(button.dataset.rooftopsMission);
                if (!missionsDone.has(sig)) return;
                if (state !== 'idle' && state !== 'done' && state !== 'bossIntro') return;
                if (!missionOverlay.hidden) return;
                openMission(sig, false);
            });
        });

        // ---------- desenho ----------
        function signalPos(roof) {
            return { x: roof.x + roof.w - 22, y: roof.top };
        }

        function draw() {
            if (!layers) return;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.drawImage(layers.sky.canvas, 0, 0, canvas.width, canvas.height);
            ctx.setTransform(scale, 0, 0, scaleY, 0, 0);

            // estrelas
            stars.forEach(s => {
                ctx.globalAlpha = s.a * (.7 + .3 * Math.sin(time * 1.6 + s.p));
                ctx.fillStyle = '#dfe6ff';
                ctx.fillRect(s.x, s.y, s.r, s.r);
            });
            ctx.globalAlpha = 1;

            drawParallax(layers.far, .12);
            drawBeams();
            drawParallax(layers.mid, .3);

            ctx.save();
            ctx.translate(-camX, 0);
            roofs.forEach((roof, i) => {
                if (roof.x + roof.w < camX - 10 || roof.x > camX + W + 10) return;
                drawRoof(roof, i);
            });
            if (boss && (state === 'bossIntro' || state === 'boss' || state === 'bossDown' || state === 'done')) drawBoss();
            drawShots();
            drawHearts();
            if (state === 'idle' && charging) drawPreview();
            if (state === 'rescue') drawRope();
            drawPlayer();
            drawParticles();
            drawFloats();
            ctx.restore();

            if (state === 'boss' || state === 'bossDown') drawBossBar();
            if (banner) drawBanner();
        }

        function drawParallax(layer, factor) {
            const offset = -((camX * factor) % layer.width);
            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const px = Math.round(offset * scale);
            const lw = layer.canvas.width;
            ctx.drawImage(layer.canvas, px, 0, lw, canvas.height);
            if (px + lw < canvas.width) ctx.drawImage(layer.canvas, px + lw, 0, lw, canvas.height);
            ctx.restore();
        }

        function drawBeams() {
            roofs.forEach(roof => {
                if (roof.signal === null) return;
                const pos = signalPos(roof);
                const x = pos.x - camX;
                if (x < -120 || x > W + 120) return;
                const done = missionsDone.has(roof.signal);
                const tipX = x - 40 + Math.sin(time * .6 + roof.seed) * 14;
                const tipY = 70 + (roof.seed % 30);
                const grad = ctx.createLinearGradient(x, pos.y, tipX, tipY);
                grad.addColorStop(0, done ? 'rgba(243, 166, 200, .34)' : 'rgba(255, 226, 122, .3)');
                grad.addColorStop(1, 'rgba(255, 226, 122, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(x - 3, pos.y - 12);
                ctx.lineTo(tipX - 26, tipY);
                ctx.lineTo(tipX + 26, tipY);
                ctx.lineTo(x + 3, pos.y - 12);
                ctx.closePath();
                ctx.fill();
                // símbolo no céu
                ctx.save();
                ctx.translate(tipX, tipY);
                ctx.globalAlpha = done ? .75 : .5;
                ctx.fillStyle = done ? 'rgba(243, 166, 200, .35)' : 'rgba(255, 226, 122, .28)';
                ctx.beginPath();
                ctx.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#05070d';
                if (done) drawHeartPath(0, 1, 9);
                else drawBatPath(0, 0, 18);
                ctx.fill();
                ctx.restore();
            });
            ctx.globalAlpha = 1;
        }

        function drawHeartPath(x, y, s) {
            ctx.beginPath();
            ctx.moveTo(x, y + s * .9);
            ctx.bezierCurveTo(x - s * 1.4, y - s * .1, x - s * .7, y - s * 1.15, x, y - s * .35);
            ctx.bezierCurveTo(x + s * .7, y - s * 1.15, x + s * 1.4, y - s * .1, x, y + s * .9);
            ctx.closePath();
        }

        function drawBatPath(x, y, w) {
            const h = w * .42;
            ctx.beginPath();
            ctx.moveTo(x, y - h * .15);
            ctx.lineTo(x - w * .08, y - h * .55);
            ctx.lineTo(x - w * .14, y - h * .2);
            ctx.quadraticCurveTo(x - w * .4, y - h * .7, x - w * .5, y - h * .1);
            ctx.quadraticCurveTo(x - w * .3, y, x - w * .28, y + h * .35);
            ctx.quadraticCurveTo(x - w * .12, y + h * .12, x, y + h * .5);
            ctx.quadraticCurveTo(x + w * .12, y + h * .12, x + w * .28, y + h * .35);
            ctx.quadraticCurveTo(x + w * .3, y, x + w * .5, y - h * .1);
            ctx.quadraticCurveTo(x + w * .4, y - h * .7, x + w * .14, y - h * .2);
            ctx.lineTo(x + w * .08, y - h * .55);
            ctx.closePath();
        }

        function drawRoof(roof, index) {
            const { x, w, top } = roof;
            // corpo
            ctx.fillStyle = roof.arena ? '#0d1019' : '#0a0d16';
            ctx.fillRect(x, top, w, H - top);
            ctx.fillStyle = 'rgba(255, 255, 255, .025)';
            ctx.fillRect(x, top, 4, H - top);
            // janelas
            let n = roof.seed;
            for (let wy = top + 22; wy < H; wy += 18) {
                for (let wx = x + 10; wx < x + w - 10; wx += 15) {
                    n = (n * 9301 + 49297) % 233280;
                    if (n / 233280 > .7) {
                        ctx.fillStyle = n % 3 === 0 ? 'rgba(130, 170, 255, .22)' : 'rgba(255, 210, 120, .28)';
                        ctx.fillRect(wx, wy, 6, 8);
                    }
                }
            }
            // parapeito
            ctx.fillStyle = '#1b2236';
            ctx.fillRect(x - 3, top - 4, w + 6, 6);
            ctx.fillStyle = 'rgba(140, 170, 255, .28)';
            ctx.fillRect(x - 3, top - 4, w + 6, 1);

            // detalhes
            if (!roof.arena && roof.signal === null && index % 3 === 1 && w > 90) {
                // caixa d'água
                const tx = x + 14;
                ctx.fillStyle = '#121828';
                ctx.fillRect(tx + 2, top - 18, 2, 14);
                ctx.fillRect(tx + 18, top - 18, 2, 14);
                ctx.fillRect(tx - 2, top - 38, 26, 22);
                ctx.beginPath();
                ctx.moveTo(tx - 3, top - 38);
                ctx.lineTo(tx + 11, top - 47);
                ctx.lineTo(tx + 25, top - 38);
                ctx.fill();
            } else if (!roof.arena && roof.signal === null && index % 3 === 2) {
                ctx.fillStyle = '#141a2b';
                ctx.fillRect(x + w - 18, top - 34, 2, 30);
                ctx.fillStyle = Math.sin(time * 3 + index) > 0 ? '#ff5a6e' : '#5a1f2a';
                ctx.fillRect(x + w - 19, top - 36, 4, 3);
            }

            if (roof.arena) {
                ctx.fillStyle = 'rgba(243, 166, 200, .08)';
                ctx.fillRect(x + 20, top - 2, w - 40, 2);
            }

            // bat-sinal
            if (roof.signal !== null) {
                const pos = signalPos(roof);
                const done = missionsDone.has(roof.signal);
                ctx.fillStyle = '#1a2033';
                ctx.fillRect(pos.x - 3, pos.y - 10, 6, 8);
                ctx.save();
                ctx.translate(pos.x, pos.y - 13);
                ctx.rotate(-.55);
                ctx.fillStyle = '#2a3249';
                ctx.fillRect(-7, -6, 14, 12);
                ctx.fillStyle = done ? '#f3a6c8' : '#ffe27a';
                ctx.fillRect(-2, -7, 5, 14);
                ctx.restore();
            }

            // alvo de precisão no próximo prédio
            const isTarget = index === current + 1 && !roof.arena && (state === 'idle' || state === 'air');
            if (isTarget) {
                const cx = x + w / 2;
                const pulse = .55 + .45 * Math.sin(time * 5);
                ctx.fillStyle = `rgba(63, 155, 255, ${.35 + pulse * .45})`;
                ctx.fillRect(cx - PERFECT_RANGE, top - 5, PERFECT_RANGE * 2, 3);
                ctx.beginPath();
                ctx.moveTo(cx - 6, top - 13);
                ctx.lineTo(cx, top - 8);
                ctx.lineTo(cx + 6, top - 13);
                ctx.lineWidth = 2;
                ctx.strokeStyle = `rgba(143, 208, 255, ${.4 + pulse * .5})`;
                ctx.stroke();
            }
        }

        function drawPreview() {
            const v = V_MIN + charge * (V_MAX - V_MIN);
            const vx = Math.cos(ANGLE) * v;
            const vy = -Math.sin(ANGLE) * v;
            const assist = failsHere >= 2;
            const dots = assist ? 26 : 7;
            const stepT = assist ? .045 : .035;
            for (let i = 1; i <= dots; i++) {
                const t = i * stepT;
                const x = player.x + vx * t;
                const y = player.y - 18 + vy * t + .5 * G * t * t;
                if (y > H) break;
                ctx.globalAlpha = assist ? .75 - i / dots * .5 : .7 - i / dots * .6;
                ctx.fillStyle = assist ? '#f3a6c8' : '#8fd0ff';
                ctx.beginPath();
                ctx.arc(x, y, assist ? 2 : 2.2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        function drawChargeBar() {
            const w = 38;
            const x = player.x - w / 2;
            const y = player.y - 58;
            ctx.fillStyle = 'rgba(4, 6, 12, .75)';
            roundRect(x - 2, y - 2, w + 4, 8, 4);
            ctx.fill();
            const g = ctx.createLinearGradient(x, 0, x + w, 0);
            g.addColorStop(0, '#2f7dff');
            g.addColorStop(1, '#f3a6c8');
            ctx.fillStyle = g;
            roundRect(x, y, Math.max(2, w * charge), 4, 2);
            ctx.fill();
        }

        function drawRope() {
            const roof = roofs[current];
            ctx.strokeStyle = 'rgba(200, 215, 255, .7)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(roof.x + 20, -10);
            ctx.lineTo(player.x, player.y - 30);
            ctx.stroke();
        }

        function roundRect(x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }

        function drawPlayer() {
            const p = player;
            const crouch = charging ? charge : 0;
            const sq = p.squash;
            const sy = 1 - crouch * .22 - sq * .18;
            const sx = 1 + crouch * .12 + sq * .14;
            const airborne = state === 'air' || state === 'falling' || state === 'rescue' || p.airborne;

            ctx.save();
            ctx.translate(p.x, p.y);
            if (p.stun > 0 && Math.floor(p.stun * 14) % 2 === 0) ctx.globalAlpha = .45;

            if (!airborne) {
                ctx.fillStyle = 'rgba(0, 0, 0, .35)';
                ctx.beginPath();
                ctx.ellipse(0, -1, 11, 2.6, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.scale(1.15, 1.15);
            ctx.translate(0, -17);
            ctx.rotate(p.rot);
            ctx.scale(sx, sy);
            ctx.translate(0, 17);

            const tuck = airborne && state !== 'rescue' ? 1 : 0;
            const legLen = tuck ? 9 : 14;

            // rabo de cavalo
            const sway = Math.sin(time * 6) * 2 + (airborne ? -6 : 0);
            ctx.strokeStyle = '#141018';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-3, -36);
            ctx.quadraticCurveTo(-11, -34 + sway * .3, -14 + sway * .4, -26 + sway);
            ctx.stroke();

            // pernas
            ctx.strokeStyle = '#0c0f18';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(-3, -14);
            ctx.lineTo(-4 - tuck * 3, -14 + legLen);
            ctx.moveTo(3, -14);
            ctx.lineTo(4 + tuck * 2, -14 + legLen);
            ctx.stroke();
            ctx.strokeStyle = '#2f7dff';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(-4 - tuck * 3, -14 + legLen - 2);
            ctx.lineTo(-4 - tuck * 3, -14 + legLen);
            ctx.moveTo(4 + tuck * 2, -14 + legLen - 2);
            ctx.lineTo(4 + tuck * 2, -14 + legLen);
            ctx.stroke();

            // tronco
            ctx.fillStyle = '#10131d';
            roundRect(-6.5, -30, 13, 18, 4);
            ctx.fill();
            // símbolo (asa azul)
            ctx.strokeStyle = '#3f9bff';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(-6.5, -28);
            ctx.lineTo(0, -21);
            ctx.lineTo(6.5, -28);
            ctx.stroke();

            // braços + bastão
            ctx.strokeStyle = '#10131d';
            ctx.lineWidth = 3.6;
            ctx.beginPath();
            if (tuck) {
                ctx.moveTo(-5, -27); ctx.lineTo(-2, -19);
                ctx.moveTo(5, -27); ctx.lineTo(3, -18);
            } else if (charging) {
                ctx.moveTo(-5, -27); ctx.lineTo(-11, -20);
                ctx.moveTo(5, -27); ctx.lineTo(-9, -22);
            } else {
                ctx.moveTo(-5, -27); ctx.lineTo(-8, -17);
                ctx.moveTo(5, -27); ctx.lineTo(9, -18);
            }
            ctx.stroke();
            ctx.strokeStyle = '#5fb0ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (tuck) {
                ctx.moveTo(-7, -14); ctx.lineTo(8, -24);
            } else if (charging) {
                ctx.moveTo(-20, -15); ctx.lineTo(-2, -26);
            } else {
                ctx.moveTo(9, -10); ctx.lineTo(9, -26);
            }
            ctx.stroke();

            // cabeça
            ctx.fillStyle = '#e3b394';
            ctx.beginPath();
            ctx.arc(0, -36, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#141018';
            ctx.beginPath();
            ctx.arc(0, -37.5, 6.2, Math.PI * 1.05, Math.PI * 1.95);
            ctx.lineTo(4, -38);
            ctx.lineTo(-6, -36);
            ctx.fill();
            // máscara
            ctx.fillStyle = '#0a0c12';
            roundRect(-5.5, -37.5, 11, 3.6, 1.6);
            ctx.fill();
            ctx.fillStyle = '#e9f3ff';
            ctx.fillRect(-3.6, -36.6, 2.4, 1.4);
            ctx.fillRect(1.4, -36.6, 2.4, 1.4);

            ctx.restore();
            ctx.globalAlpha = 1;

            if (charging) drawChargeBar();
        }

        function drawBoss() {
            const b = boss;
            const bob = Math.sin(time * 2.2) * 6;
            const enterOffset = (1 - easeInOut(b.enter)) * -160;
            const x = b.x;
            const y = b.y + bob + enterOffset;
            const shake = b.hit > 0 ? Math.sin(time * 70) * 4 * b.hit : 0;
            const m = b.morph;

            ctx.save();
            ctx.translate(x + shake, y);

            if (m < 1) {
                // a sombra: uma nuvem escura com olhinhos bravos
                ctx.globalAlpha = 1 - m;
                const k = 1 - m * .6;
                const puffs = [[-34, 6, 26], [-12, -14, 30], [16, -10, 28], [36, 8, 24], [0, 14, 30], [-20, 22, 20], [22, 24, 20]];
                ctx.fillStyle = `rgba(150, 80, 255, ${.1 + .05 * Math.sin(time * 4)})`;
                puffs.forEach(([px, py, r]) => {
                    ctx.beginPath();
                    ctx.arc(px * k, (py + Math.sin(time * 3 + px) * 2) * k, (r + 7) * k, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.fillStyle = b.hit > .5 ? '#6b4a8f' : '#170f24';
                puffs.forEach(([px, py, r]) => {
                    ctx.beginPath();
                    ctx.arc(px * k, (py + Math.sin(time * 3 + px) * 2) * k, r * k, 0, Math.PI * 2);
                    ctx.fill();
                });
                // fiapos
                ctx.strokeStyle = '#170f24';
                ctx.lineWidth = 4 * k;
                ctx.lineCap = 'round';
                [-26, -6, 14, 30].forEach((fx, i) => {
                    ctx.beginPath();
                    ctx.moveTo(fx * k, 36 * k);
                    ctx.quadraticCurveTo((fx + Math.sin(time * 4 + i) * 8) * k, 48 * k, (fx - 4) * k, 58 * k);
                    ctx.stroke();
                });
                // olhos
                ctx.fillStyle = '#ff5a8a';
                ctx.save();
                ctx.translate(-15 * k, 2 * k);
                ctx.rotate(.3);
                ctx.beginPath();
                ctx.ellipse(0, 0, 7 * k, 3.6 * k, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                ctx.save();
                ctx.translate(15 * k, 2 * k);
                ctx.rotate(-.3);
                ctx.beginPath();
                ctx.ellipse(0, 0, 7 * k, 3.6 * k, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                ctx.strokeStyle = '#ff5a8a';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(0, 26 * k, 9 * k, Math.PI * 1.2, Math.PI * 1.8);
                ctx.stroke();
                ctx.fillStyle = 'rgba(214, 200, 240, .6)';
                ctx.font = 'italic 700 9px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('as sombras', 0, -50 * k);
                ctx.globalAlpha = 1;
            }

            if (m > 0) {
                const s = 8 + easeInOut(m) * 20 + Math.sin(time * 5) * 1.5 * m;
                ctx.globalAlpha = m;
                ctx.fillStyle = '#f3a6c8';
                drawHeartPath(0, 0, s);
                ctx.fill();
                ctx.fillStyle = '#3a1526';
                ctx.beginPath();
                ctx.arc(-s * .28, -s * .12, s * .07, 0, Math.PI * 2);
                ctx.arc(s * .28, -s * .12, s * .07, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#3a1526';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.arc(0, s * .05, s * .18, Math.PI * .15, Math.PI * .85);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
            ctx.restore();
        }

        function drawShots() {
            shots.forEach(shot => {
                const top = arena.top - shot.h;
                ctx.globalAlpha = shot.dead ? Math.max(0, shot.fade) : 1;
                ctx.fillStyle = shot.big ? '#2a1438' : '#1a1428';
                roundRect(shot.x, top, shot.w, shot.h - 2, 7);
                ctx.fill();
                ctx.strokeStyle = shot.big ? 'rgba(200, 120, 255, .75)' : 'rgba(160, 130, 220, .5)';
                ctx.lineWidth = 1.2;
                ctx.stroke();
                ctx.fillStyle = shot.big ? '#e7c6ff' : '#d6cfe8';
                ctx.font = `700 ${shot.big ? 11 : 10}px "Courier New", monospace`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                if (shot.big) {
                    const [first, second] = splitHalf(shot.text);
                    ctx.fillText(first, shot.x + shot.w / 2, top + shot.h / 2 - 7, shot.w - 6);
                    ctx.fillText(second, shot.x + shot.w / 2, top + shot.h / 2 + 6, shot.w - 6);
                } else {
                    ctx.fillText(shot.text, shot.x + shot.w / 2, top + shot.h / 2 - 1, shot.w - 6);
                }
            });
            ctx.globalAlpha = 1;
        }

        function drawHearts() {
            hearts.forEach(h => {
                ctx.fillStyle = '#ff8fbf';
                drawHeartPath(h.x, h.y, 7);
                ctx.fill();
            });
        }

        function drawParticles() {
            particles.forEach(p => {
                ctx.globalAlpha = Math.max(0, p.life / p.max);
                ctx.fillStyle = p.color;
                if (p.heart) {
                    drawHeartPath(p.x, p.y, p.r * 1.8);
                    ctx.fill();
                } else {
                    ctx.fillRect(p.x, p.y, p.r, p.r);
                }
            });
            ctx.globalAlpha = 1;
        }

        function drawFloats() {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            floats.forEach(f => {
                ctx.globalAlpha = Math.min(1, f.life / (f.max * .5));
                ctx.font = `800 ${f.size}px Georgia, serif`;
                ctx.fillStyle = 'rgba(3, 5, 10, .65)';
                ctx.fillText(f.text, f.x + 1, f.y + 1.5);
                ctx.fillStyle = f.color;
                ctx.fillText(f.text, f.x, f.y);
            });
            ctx.globalAlpha = 1;
        }

        function drawBanner() {
            const a = Math.min(1, banner.life / .4, (banner.max - banner.life) / .25 + .2);
            ctx.globalAlpha = Math.max(0, a);
            ctx.font = 'italic 600 14px Georgia, serif';
            const w = Math.min(W - 30, ctx.measureText(banner.text).width + 30);
            const x = (W - w) / 2;
            const y = state === 'boss' || state === 'bossDown' ? 84 : 66;
            ctx.fillStyle = 'rgba(5, 8, 16, .82)';
            roundRect(x, y, w, 30, 15);
            ctx.fill();
            ctx.strokeStyle = 'rgba(143, 208, 255, .28)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = '#e8eefc';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(banner.text, W / 2, y + 15.5);
            ctx.globalAlpha = 1;
        }

        function drawBossBar() {
            const pct = boss ? 1 - boss.hp / BOSS_HP : 0;
            const x = 20;
            const y = 52;
            const w = W - 40;
            ctx.fillStyle = 'rgba(4, 6, 12, .8)';
            roundRect(x, y, w, 22, 11);
            ctx.fill();
            const g = ctx.createLinearGradient(x, 0, x + w, 0);
            g.addColorStop(0, '#ff5a6e');
            g.addColorStop(.5, '#c78bff');
            g.addColorStop(1, '#f3a6c8');
            ctx.fillStyle = g;
            roundRect(x + 3, y + 3, Math.max(8, (w - 6) * pct), 16, 8);
            ctx.fill();
            ctx.fillStyle = '#f2f4fa';
            ctx.font = '700 9px "Courier New", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const label = pct >= 1 ? 'CÉU LIMPO ♡' : pct >= .5 ? 'CLAREANDO' : 'NUBLADA';
            ctx.fillText(`GOTHAM: ${label}`, W / 2, y + 11.5);
        }

        // ---------- visibilidade / tamanho ----------
        if ('ResizeObserver' in window) {
            new ResizeObserver(() => resize()).observe(shell || canvas);
        }
        window.addEventListener('resize', resize);

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(entries => {
                visible = entries.some(entry => entry.isIntersecting);
                if (visible) {
                    resize();
                    startLoop();
                } else {
                    stopLoop();
                    if (charging) {
                        charging = false;
                        charge = 0;
                    }
                }
            }, { threshold: .05 }).observe(canvas);
        } else {
            visible = true;
            startLoop();
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopLoop();
            else startLoop();
        });

        resize();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRooftops1812, { once: true });
    } else {
        initRooftops1812();
    }
})();

// =========================================================
// BIRDFLASH · 24.12.2026 — COLINHO À DISTÂNCIA (NATAL)
// Joguinho em pixel art, desenhado todo no canvas (156 x 224).
// Começa com neve; o termômetro conta a verdade (37º) e cada objeto
// do quarto vira um cuidado. As falas ficam todas em FALAS.
// =========================================================
(() => {
    const W = 156;
    const H = 224;
    const CUIDADOS = ['ar', 'bolsa', 'doce', 'filme', 'luz'];
    const FALAS = {
        inicio: 'noite de natal. lá fora a neve cai devagarinho, e aqui dentro tem alguém precisando de colo.',
        susto: 'ué.',
        calor: 'peraí. 37º?? KKKKKKK que calor infernal, amor. o boneco de neve não durou nem dois minutos.',
        convite: 'tá, neve eu não consegui. mas colinho eu trouxe. toca nas coisinhas do quarto, sem pressa.',
        final: 'cheguei. agora tu não precisa fazer mais nada. só fica aqui quietinha comigo.',
        convidar: 'agora segura o dedo na tela. é um abraço.',
        abracando: ['isso. tô aqui.', 'respira devagarinho comigo.', 'não precisa soltar ainda.'],
        soltou: 'ei, volta. eu ainda não terminei de te abraçar.',
        abracada: 'abraço entregue. e tem uma cartinha aqui embaixo pra ti.',
        termometro: ['37º. e eu ainda queria estar grudada em ti.'],
        arvore: ['até a árvore de natal tá pedindo arrego nesse calor infernal.'],
        herois: [
            'o nightwing que me perdoe, mas a pessoa mais linda desse quarto é tu.',
            'a buffy cuida dos vampiros. de ti cuido eu.'
        ],
        livro: ['amanhecer na colheita, chegando pra ti dia 27. eu queria ir junto na caixa.'],
        ar: [
            'ar-condicionado no 17. item obrigatório da nossa casa, já tá anotado.',
            'olha aí a neve que eu te prometi.'
        ],
        bolsa: [
            'eu sei, bolsa quente nesse calor infernal. mas é pra cólica, confia em mim.',
            'se eu tivesse aí, era a minha mão no lugar dela.'
        ],
        doce: [
            'eu acho caribe de banana horrível. e mesmo assim compraria 700 pra ti.',
            'são todos teus. sério. eu não vou nem pedir um pedacinho.'
        ],
        filme: [
            'jogos vorazes, do começo, contigo no meu colo. eu passava o dia inteirinho assim.',
            'que a sorte esteja sempre a teu favor. e o meu colo também.'
        ],
        luz: [
            'luz baixinha. e se precisar de mim, é só acender o sinal.',
            'se der vontade de chorar, pode. eu não vou a lugar nenhum.'
        ],
        cafune: [
            'cafuné. mais um pouquinho.',
            'tu é a coisinha mais perfeita do mundo pra mim.',
            'minha primeira escolha. sempre, sempre mesmo.'
        ]
    };

    const INK = '#1d1430';
    const LETRAS = {
        0: '777 7.7 7.7 7.7 777', 1: '.7. 77. .7. .7. 777', 2: '777 ..7 777 7.. 777', 3: '777 ..7 .77 ..7 777',
        4: '7.7 7.7 777 ..7 ..7', 5: '777 7.. 777 ..7 777', 6: '777 7.. 777 7.7 777', 7: '777 ..7 ..7 .7. .7.',
        8: '777 7.7 777 7.7 777', 9: '777 7.7 777 ..7 777', '-': '... ... 777 ... ...', 'º': '77. 77. ... ... ...',
        x: '... 7.7 .7. 7.7 ...', B: '77. 7.7 77. 7.7 77.', U: '7.7 7.7 7.7 7.7 777', F: '777 7.. 77. 7.. 7..',
        Y: '7.7 7.7 .7. .7. .7.', D: '77. 7.7 7.7 7.7 77.', A: '777 7.7 777 7.7 7.7'
    };
    const MORCEGO = [
        '.......x.x.......', '..x....xxx....x..', '.xx...xxxxx...xx.', 'xxxxxxxxxxxxxxxxx',
        'xxxxxxxxxxxxxxxxx', '.xx.xxxxxxxxx.xx.', '.....x.xxx.x.....', '........x........'
    ];
    const NIGHTWING = [
        'x...............x', 'xx......x......xx', 'xxxx...xxx...xxxx', '.xxxxx.xxx.xxxxx.',
        '..xxxxxxxxxxxxx..', '....xxxxxxxxx....', '......xxxxx......', '.......xxx.......', '........x........'
    ];
    const CORACAO = ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];

    function initColinho2412() {
        const root = document.getElementById('colo-2412');
        const tela = document.getElementById('colo-tela-2412');
        if (!root || !tela || root.dataset.pronto === 'true') return;
        root.dataset.pronto = 'true';

        const ctx = tela.getContext('2d');
        const fala = document.getElementById('colo-fala-2412');
        const leitor = document.getElementById('colo-leitor-2412');
        const vidas = [...root.querySelectorAll('.colo-vidas-2412 i')];
        const musica = document.getElementById('colo-musica-2412');
        const denovo = document.getElementById('colo-denovo-2412');
        const abraco = document.getElementById('colo-abraco-2412');
        const carta = document.getElementById('colo-carta-2412');
        const botoes = [...root.querySelectorAll('[data-colo-item]')];
        const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ---------- pincéis ----------
        const R = (c, x, y, w, h, cor) => {
            c.fillStyle = cor;
            c.fillRect(Math.round(x), Math.round(y), w, h);
        };
        function bola(c, cx, cy, r, cor) {
            c.fillStyle = cor;
            for (let y = -r; y <= r; y += 1) {
                const w = Math.floor(Math.sqrt(r * r + r * .8 - y * y));
                c.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1);
            }
        }
        function mapa(c, linhas, x, y, cor) {
            c.fillStyle = cor;
            linhas.forEach((linha, j) => [...linha].forEach((p, i) => {
                if (p !== '.') c.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
            }));
        }
        function texto(c, t, x, y, cor) {
            [...String(t)].forEach((l, i) => {
                if (LETRAS[l]) mapa(c, LETRAS[l].split(' '), x + i * 4, y, cor);
            });
        }
        function folha(w, h, desenhar) {
            const s = document.createElement('canvas');
            s.width = w;
            s.height = h;
            desenhar(s.getContext('2d'));
            return s;
        }
        // Sprite com contorno de 1px, como nos joguinhos.
        function sprite(w, h, desenhar) {
            const cru = folha(w + 2, h + 2, c => {
                c.translate(1, 1);
                desenhar(c);
            });
            const sombra = folha(w + 2, h + 2, c => {
                c.drawImage(cru, 0, 0);
                c.globalCompositeOperation = 'source-in';
                R(c, 0, 0, w + 2, h + 2, INK);
            });
            return folha(w + 2, h + 2, c => {
                [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => c.drawImage(sombra, x, y));
                c.drawImage(cru, 0, 0);
            });
        }
        const por = (s, x, y) => ctx.drawImage(s, Math.round(x) - 1, Math.round(y) - 1);

        // ---------- personagens (38 x 66) ----------
        function pessoa(p) {
            const TRACO = '#b04a62';
            return humor => sprite(38, 66, c => {
                const faixa = (y, w, cor, h = 1) => R(c, 19 - w / 2, y, w, h, cor);
                const par = (x, y, w, h, cor) => {
                    R(c, x, y, w, h, cor);
                    R(c, 38 - x - w, y, w, h, cor);
                };
                // cabelo liso, atrás
                const fim = p.comprimento;
                [14, 20, 24, 26, 28, 30, 32, 32].forEach((w, y) => faixa(y, w, p.cabelo));
                faixa(8, 34, p.cabelo, fim - 8);
                par(3, fim, 7, 2, p.cabelo);
                par(5, fim + 2, 4, 1, p.cabelo);
                par(2, 18, 2, fim - 20, p.escuro);
                // corpo
                faixa(24, 8, p.sombra, 6);
                faixa(29, 18, p.roupa);
                faixa(30, 22, p.roupa);
                faixa(31, 24, p.roupa, 35);
                faixa(29, 8, p.pele);
                faixa(30, 6, p.pele);
                par(7, 34, 1, 32, p.roupaEscura);
                p.estampa(c);
                // mechas caindo na frente dos ombros
                par(4, 22, 4, fim - 24, p.cabelo);
                par(8, 27, 1, fim - 31, p.escuro);
                // rosto redondinho, com a testa aparecendo
                faixa(4, 22, p.pele, 2);
                faixa(6, 24, p.pele, 15);
                [24, 22, 20, 16].forEach((w, i) => faixa(21 + i, w, p.pele));
                faixa(25, 10, p.sombra);
                // risca no meio e cabelo aberto pros lados
                [12, 11, 9, 7, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1].forEach((w, i) => par(7, 4 + i, w, 1, p.cabelo));
                faixa(1, 2, p.escuro, 3);
                par(10, 2, 5, 1, p.brilho);
                par(8, 3, 3, 1, p.brilho);
                par(6, 5, 2, 2, p.brilho);
                par(9, 20, 4, 2, '#ff9fab');
                // olhos
                if (humor === 'calma') {
                    [11, 22].forEach(x => {
                        R(c, x, 16, 1, 1, INK);
                        R(c, x + 1, 17, 3, 1, INK);
                        R(c, x + 4, 16, 1, 1, INK);
                    });
                } else {
                    [11, 23].forEach((x, i) => {
                        R(c, x, 14, 4, 5, INK);
                        R(c, x + 1, 13, 2, 1, INK);
                        R(c, x + 1, 17, 2, 1, p.olho);
                        R(c, x + 1, 14, 2, 1, '#fff');
                        R(c, x + 1, 15, 1, 1, '#fff');
                        R(c, i ? x + 4 : x - 1, 14, 1, 1, INK);
                    });
                    if (humor === 'triste') {
                        par(14, 9, 2, 1, p.escuro);
                        par(12, 10, 2, 1, p.escuro);
                    } else par(12, 10, 3, 1, p.escuro);
                }
                if (humor === 'triste') {
                    faixa(21, 2, TRACO);
                    par(17, 22, 1, 1, TRACO);
                } else {
                    par(16, 20, 1, 1, TRACO);
                    faixa(21, 4, TRACO);
                }
                if (p.oculos) {
                    const ARO = '#6b3f45';
                    [9, 21].forEach(x => {
                        R(c, x + 1, 12, 6, 1, ARO);
                        R(c, x + 1, 20, 6, 1, ARO);
                        R(c, x, 13, 1, 7, ARO);
                        R(c, x + 7, 13, 1, 7, ARO);
                        R(c, x + 5, 14, 1, 1, '#fff');
                    });
                    faixa(15, 4, ARO);
                }
            });
        }
        const fazer = p => {
            const f = pessoa(p);
            return { triste: f('triste'), melhor: f('melhor'), calma: f('calma') };
        };
        const julia = fazer({
            cabelo: '#3b2a3d', escuro: '#281b2c', brilho: '#6d536c', pele: '#ffe3d3', sombra: '#f0bfae', olho: '#6b4636',
            roupa: '#28345c', roupaEscura: '#1c2545', comprimento: 46,
            estampa: c => mapa(c, NIGHTWING, 10, 34, '#4cc3ff')
        });
        const duda = fazer({
            cabelo: '#6e4a33', escuro: '#4e3222', brilho: '#966b4b', pele: '#ffe6d8', sombra: '#f2c5b3', olho: '#6b4636',
            roupa: '#efe3d0', roupaEscura: '#cdbba6', comprimento: 43, oculos: true,
            estampa: c => mapa(c, CORACAO, 16, 35, '#e5506b')
        });
        const gorro = sprite(40, 20, c => {
            bola(c, 20, 2, 2, '#fff');
            R(c, 15, 4, 10, 2, '#d8405a');
            R(c, 10, 6, 20, 3, '#d8405a');
            R(c, 7, 9, 26, 4, '#d8405a');
            R(c, 27, 8, 3, 5, '#ad2c47');
            R(c, 3, 13, 34, 5, '#fff');
            R(c, 3, 17, 34, 1, '#d5dcf0');
        });
        const mao = sprite(9, 17, c => {
            R(c, 2, 0, 6, 11, '#28345c');
            R(c, 1, 8, 6, 5, '#28345c');
            R(c, 2, 0, 1, 9, '#1c2545');
            R(c, 3, 12, 5, 4, '#ffe3d3');
        });
        const maoDir = folha(11, 19, c => {
            c.scale(-1, 1);
            c.drawImage(mao, -11, 0);
        });

        // ---------- objetos ----------
        const boneco = sprite(19, 27, c => {
            bola(c, 9, 20, 6, '#fff');
            bola(c, 9, 10, 4, '#fff');
            R(c, 4, 23, 11, 1, '#c9d8f2');
            R(c, 7, 9, 1, 1, INK);
            R(c, 11, 9, 1, 1, INK);
            R(c, 9, 10, 4, 1, '#ff9238');
            R(c, 9, 18, 1, 1, INK);
            R(c, 9, 21, 1, 1, INK);
            R(c, 5, 14, 9, 2, '#d8405a');
        });
        const cartola = sprite(11, 6, c => {
            R(c, 2, 0, 7, 4, '#3a2c4e');
            R(c, 2, 3, 7, 1, '#d8405a');
            R(c, 0, 4, 11, 1, '#3a2c4e');
        });
        const arCond = sprite(48, 16, c => {
            R(c, 0, 0, 48, 15, '#f4f1fa');
            R(c, 0, 0, 48, 2, '#fff');
            R(c, 0, 10, 48, 5, '#d6d0e4');
            R(c, 3, 12, 42, 2, '#5b5272');
            R(c, 32, 3, 13, 7, '#2b2140');
            R(c, 4, 5, 8, 1, '#c7bfd8');
        });
        const termo = sprite(17, 43, c => {
            R(c, 1, 0, 15, 43, '#fff3e0');
            R(c, 0, 1, 17, 41, '#fff3e0');
            R(c, 1, 41, 15, 1, '#e2cdb8');
            R(c, 6, 3, 5, 22, '#cfc3d6');
            R(c, 7, 4, 3, 21, '#fff');
            bola(c, 8, 27, 3, '#e5384f');
            R(c, 7, 26, 1, 1, '#ff9aa6');
            [6, 11, 16, 21].forEach(y => R(c, 12, y, 2, 1, INK));
        });
        const posterNight = sprite(24, 30, c => {
            R(c, 0, 0, 24, 30, '#141c3a');
            R(c, 0, 20, 24, 10, '#1f2c58');
            [[1, 17, 4], [6, 14, 5], [12, 18, 4], [17, 13, 6]].forEach(([x, y, w]) => R(c, x, y, w, 30 - y, '#0c1126'));
            [[7, 17], [9, 20], [19, 16], [21, 20], [2, 21], [14, 22]].forEach(([x, y]) => R(c, x, y, 1, 1, '#ffd76a'));
            mapa(c, NIGHTWING, 3, 3, '#38b6ff');
        });
        const posterBuffy = sprite(24, 30, c => {
            R(c, 0, 0, 24, 30, '#4b1530');
            bola(c, 12, 10, 8, '#ffe9b8');
            // estaca e cruz
            for (let i = 0; i < 13; i += 1) {
                const g = i > 10 ? 1 : i > 7 ? 2 : 4;
                R(c, 17 - i - 1, 3 + i, g + 2, 1, INK);
                R(c, 17 - i, 3 + i, g, 1, i < 2 ? '#e0a06a' : '#a8683c');
            }
            R(c, 5, 2, 2, 8, '#8d93b8');
            R(c, 3, 4, 6, 2, '#8d93b8');
            texto(c, 'BUFFY', 2, 22, '#ffd0dc');
        });
        const prateleira = folha(40, 26, c => {
            const boneq = sprite(9, 14, k => {
                R(k, 1, 0, 7, 3, '#231a2e');
                R(k, 1, 2, 7, 5, '#ffd9c4');
                R(k, 1, 3, 7, 2, '#17131f');
                R(k, 2, 3, 2, 1, '#fff');
                R(k, 5, 3, 2, 1, '#fff');
                R(k, 1, 7, 7, 6, '#1b2340');
                R(k, 1, 7, 7, 1, '#38b6ff');
                R(k, 4, 8, 1, 2, '#38b6ff');
                R(k, 4, 11, 1, 2, '#0d1226');
            });
            c.drawImage(boneq, 1, 5);
            [['#e5506b', 13, 3], ['#ffd34d', 11, 3], ['#38b6ff', 13, 2], ['#7c5fc4', 12, 3], ['#f4f1fa', 10, 2]].reduce((x, [cor, h, w]) => {
                R(c, x, 20 - h - 1, w + 2, h + 1, INK);
                R(c, x + 1, 20 - h, w, h, cor);
                R(c, x + 1, 20 - h + 2, w, 1, INK);
                return x + w + 1;
            }, 13);
            // caneca do morcego
            R(c, 32, 12, 7, 8, INK);
            R(c, 33, 13, 5, 7, '#ffd34d');
            R(c, 34, 15, 3, 2, INK);
            R(c, 0, 20, 40, 5, INK);
            R(c, 1, 21, 38, 3, '#b0714a');
            R(c, 1, 21, 38, 1, '#d9986b');
        });
        const arvore = sprite(27, 58, c => {
            R(c, 11, 44, 5, 5, '#7a4526');
            [[6, 5], [16, 9], [27, 13]].forEach(([y0, larg]) => {
                for (let i = 0; i < 15; i += 1) {
                    const w = Math.round((i + 2) / 16 * larg);
                    R(c, 13 - w, y0 + i, w * 2 + 1, 1, i > 11 ? '#256b56' : '#38936f');
                    R(c, 13 - w, y0 + i, Math.max(1, Math.floor(w * .6)), 1, i > 11 ? '#2f8063' : '#4fb286');
                }
            });
            mapa(c, ['...x...', '...x...', 'xxxxxxx', '.xxxxx.', '.xx.xx.', '.x...x.'], 10, 0, '#ffd34d');
            R(c, 6, 48, 15, 2, '#e5506b');
            R(c, 7, 50, 13, 8, '#c43a57');
        });
        const abajur = [true, false].map(forte => sprite(18, 24, c => {
            R(c, 4, 0, 10, 3, forte ? '#fff0b8' : '#f0b45c');
            R(c, 2, 3, 14, 5, forte ? '#ffe694' : '#dd9a4a');
            R(c, 0, 8, 18, 5, forte ? '#ffda73' : '#c9853d');
            mapa(c, MORCEGO, 1, 3, INK);
            R(c, 8, 13, 2, 8, '#6d5a86');
            R(c, 4, 21, 10, 3, '#6d5a86');
        }));
        const criado = sprite(26, 42, c => {
            R(c, 0, 0, 26, 42, '#9c5f47');
            R(c, 0, 0, 26, 3, '#c98660');
            R(c, 3, 6, 20, 13, '#b0714a');
            R(c, 3, 22, 20, 13, '#b0714a');
            R(c, 11, 11, 4, 2, '#ffd34d');
            R(c, 11, 27, 4, 2, '#ffd34d');
        });
        const bolsa = sprite(18, 21, c => {
            R(c, 6, 0, 6, 4, '#ffd3da');
            R(c, 3, 4, 12, 2, '#f0647f');
            R(c, 1, 6, 16, 14, '#f0647f');
            R(c, 2, 20, 14, 1, '#c94562');
            R(c, 15, 7, 2, 12, '#c94562');
            R(c, 2, 7, 2, 5, '#ff9caf');
            mapa(c, CORACAO, 5, 9, '#ffe3e8');
        });
        const doce = sprite(16, 7, c => {
            R(c, 1, 0, 14, 7, '#ffd34d');
            [0, 2, 4, 6].forEach(y => {
                R(c, 0, y, 1, 1, '#ffd34d');
                R(c, 15, y, 1, 1, '#ffd34d');
            });
            R(c, 2, 0, 12, 1, '#fff0a6');
            R(c, 4, 4, 7, 2, '#8a4d24');
            R(c, 10, 2, 2, 3, '#8a4d24');
            R(c, 5, 3, 5, 1, '#8a4d24');
        });
        const notebook = sprite(30, 24, c => {
            R(c, 2, 0, 26, 19, '#5c5478');
            R(c, 2, 0, 26, 1, '#8b82aa');
            bola(c, 15, 9, 7, '#ffc94d');
            bola(c, 15, 9, 5, '#5c5478');
            mapa(c, ['.......x', 'xx...xx.', '.xxxxx..', '..xxxxx.', '..xx....', '.x......'], 11, 6, '#ffc94d');
            R(c, 9, 14, 1, 1, '#ffc94d');
            R(c, 21, 4, 1, 1, '#ffc94d');
            R(c, 0, 20, 30, 3, '#aaa2c4');
            R(c, 1, 23, 28, 1, '#7d759a');
        });
        const notebookFechado = sprite(30, 5, c => {
            R(c, 0, 0, 30, 4, '#8b82aa');
            R(c, 0, 0, 30, 1, '#b9b1d1');
            R(c, 12, 1, 6, 1, '#ffc94d');
        });
        const livro = sprite(17, 21, c => {
            R(c, 2, 2, 15, 19, '#fff0dc');
            R(c, 0, 0, 15, 20, '#d9532f');
            R(c, 0, 0, 2, 20, '#a83a22');
            bola(c, 8, 13, 3, '#ffc94d');
            R(c, 2, 15, 13, 5, '#7d2433');
            R(c, 4, 3, 9, 1, '#ffe9c4');
            R(c, 5, 5, 7, 1, '#ffe9c4');
            R(c, 11, 0, 2, 20, '#fff');
            R(c, 9, 1, 2, 2, '#ff9caf');
            R(c, 13, 1, 2, 2, '#ff9caf');
        });

        // ---------- cenários que não mudam ----------
        const J = { x: 8, y: 25, w: 54, h: 52 };
        const ceuQuente = folha(J.w, J.h, c => {
            ['#1c1a4a', '#2b2058', '#472a68', '#743b70', '#a84f6c', '#d86d5e', '#f59a5c'].forEach((cor, i) => R(c, 0, i * 6, J.w, 8, cor));
            [[5, 4], [13, 9], [21, 3], [30, 8], [27, 14], [47, 16], [9, 17]].forEach(([x, y]) => R(c, x, y, 1, 1, '#fff'));
            bola(c, 43, 8, 5, '#fff0c0');
            R(c, 41, 6, 2, 2, '#ead79c');
            R(c, 0, 40, J.w, 12, '#8a3f4a');
            R(c, 0, 43, J.w, 9, '#c96f4a');
            [[8, 18, 25], [20, 25, 18], [47, 22, 21]].forEach(([x, y, h]) => {
                R(c, x, y, 2, h, '#2a1838');
                [[-6, 0, 5, 1], [3, 0, 5, 1], [-5, -3, 4, 2], [3, -3, 4, 2], [-2, -5, 2, 5], [2, -5, 2, 5], [0, -6, 2, 6], [-4, 2, 3, 2], [3, 2, 3, 2]]
                    .forEach(([a, b, w, k]) => R(c, x + a, y + b, w, k, '#2a1838'));
            });
        });
        const ceuFrio = folha(J.w, J.h, c => {
            ['#2a3f74', '#3b5690', '#5473ab', '#7393c5', '#97b2da', '#b7cbea', '#cfdef4'].forEach((cor, i) => R(c, 0, i * 6, J.w, 8, cor));
            [[8, 14], [21, 20], [48, 16]].forEach(([x, y]) => {
                for (let i = 0; i < 26; i += 1) {
                    const w = 1 + (i % 9) * .55 + i * .12;
                    R(c, x - Math.floor(w), y + i, Math.floor(w) * 2 + 1, 1, i % 9 < 2 ? '#eef5ff' : '#35566f');
                }
            });
            R(c, 0, 40, J.w, 12, '#f4f8ff');
            R(c, 0, 38, 20, 3, '#f4f8ff');
            R(c, 0, 46, J.w, 2, '#d7e4f8');
        });
        const quarto = folha(W, H, c => {
            R(c, 0, 0, W, H, '#4c3566');
            for (let y = 0; y < 190; y += 10) for (let x = (y / 10 % 2) * 6; x < W; x += 12) {
                R(c, x + 1, y + 4, 1, 1, '#5d4479');
                R(c, x, y + 5, 3, 1, '#5d4479');
                R(c, x + 1, y + 6, 1, 1, '#5d4479');
            }
            R(c, 0, 186, W, 5, INK);
            R(c, 0, 187, W, 3, '#7a5590');
            R(c, 0, 190, W, 34, '#9b5f52');
            for (let y = 197; y < H; y += 8) R(c, 0, y, W, 1, '#7f4a45');
            [[30, 190], [90, 190], [12, 198], [140, 198], [60, 206], [148, 214], [8, 214]].forEach(([x, y]) => R(c, x, y, 1, 8, '#7f4a45'));
            R(c, 6, 210, 144, 14, INK);
            R(c, 7, 211, 142, 13, '#38b6ff');
            R(c, 9, 213, 138, 11, '#1f2c58');
            // bastões do nightwing na parede
            for (let i = 0; i < 19; i += 1) {
                R(c, 69 + i, 81 + i, 3, 2, INK);
                R(c, 87 - i, 81 + i, 3, 2, INK);
            }
            for (let i = 0; i < 18; i += 1) {
                R(c, 70 + i, 82 + i, 1, 1, i < 5 || i > 12 ? '#38b6ff' : '#a9b2d6');
                R(c, 88 - i, 82 + i, 1, 1, i < 5 || i > 12 ? '#38b6ff' : '#a9b2d6');
            }
            // cabeceira e travesseiros
            R(c, 27, 124, 102, 74, INK);
            R(c, 29, 122, 98, 3, INK);
            R(c, 28, 125, 100, 73, '#b0714a');
            R(c, 30, 123, 96, 2, '#d9986b');
            R(c, 32, 129, 92, 60, '#c98660');
            [[37, 143], [79, 143]].forEach(([x, y]) => {
                R(c, x, y - 1, 40, 24, INK);
                R(c, x - 1, y, 42, 22, INK);
                R(c, x, y, 40, 22, '#fbf3f6');
                R(c, x, y + 18, 40, 4, '#dccfe0');
            });
        });
        const coberta = folha(116, 58, c => {
            const lado = y => Math.max(0, 6 - Math.floor(y / 7));
            for (let y = 0; y < 56; y += 1) {
                const a = lado(y);
                R(c, a, y, 116 - a * 2, 1, INK);
                if (y > 0 && y < 55) R(c, a + 1, y, 114 - a * 2, 1, '#b5304e');
            }
            for (let x = 14; x < 110; x += 16) R(c, x, 12, 4, 43, '#9c2443');
            for (let y = 18; y < 54; y += 14) R(c, lado(y) + 1, y, 114 - lado(y) * 2, 4, 'rgba(255,208,150,.2)');
            R(c, 5, 1, 106, 10, '#fff6f0');
            R(c, 5, 8, 106, 3, '#e8d3d8');
            R(c, 5, 11, 106, 1, INK);
        });

        // ---------- estado ----------
        let feitos = new Set();
        let toques = {};
        let timers = [];
        let verao = false;
        let final = false;
        let humor = 'triste';
        let v = {};
        let segurando = false;
        let fase = 'cuidados'; // cuidados, chegada, abraco, carta
        let caribes = 3;
        let coracoes = [];
        let relogio = 0;
        const flocos = Array.from({ length: 34 }, (_, i) => [(i * 37) % J.w, (i * 23) % J.h, 7 + (i % 4) * 3, i % 3 ? 1 : 2]);
        const zerar = () => {
            v = { calor: 0, ar: 0, bolsa: 0, doce: 0, filme: 0, luz: 0, duda: 0, abraco: 0 };
        };
        zerar();

        function atualizar(dt) {
            const ir = (nome, alvo, seg) => {
                v[nome] = calmo ? alvo : Math.min(alvo, v[nome] + dt / seg);
            };
            ir('calor', verao ? 1 : 0, 2.4);
            CUIDADOS.forEach(nome => ir(nome, feitos.has(nome) ? 1 : 0, nome === 'doce' ? 1.8 : 1));
            ir('duda', final ? 1 : 0, 1.1);
            if (fase === 'abraco') {
                const antes = v.abraco;
                v.abraco = Math.max(0, Math.min(1, antes + (segurando ? dt / 6 : -dt / 12)));
                [[.02, 0], [.36, 1], [.7, 2]].forEach(([marco, i]) => {
                    if (segurando && antes < marco && v.abraco >= marco) dizer(FALAS.abracando[i]);
                });
                if (v.abraco === 1) entregarAbraco();
            }
            coracoes = coracoes.filter(c => (c.t += dt) < 1.8);
        }
        const suave = t => t * t * (3 - 2 * t);

        // ---------- cena ----------
        function brilho(cx, cy, r, cor, forca) {
            for (let i = 4; i > 0; i -= 1) {
                ctx.globalAlpha = forca / 4;
                bola(ctx, cx, cy, Math.round(r * i / 4), cor);
            }
            ctx.globalAlpha = 1;
        }

        function desenhar() {
            const t = relogio;
            const pulo = Math.floor(t * 2) % 2;
            ctx.drawImage(quarto, 0, 0);

            // janela
            ctx.save();
            ctx.beginPath();
            ctx.rect(J.x, J.y, J.w, J.h);
            ctx.clip();
            ctx.drawImage(ceuQuente, J.x, J.y);
            const frio = 1 - Math.min(1, Math.max(0, v.calor * 2 - .5));
            ctx.globalAlpha = Math.round(frio * 6) / 6;
            ctx.drawImage(ceuFrio, J.x, J.y);
            flocos.forEach(([x, y, vel, tam]) => R(ctx, J.x + (x + Math.sin(t + y) * 3 + J.w) % J.w, J.y + (y + t * vel) % J.h, tam, tam, '#fff'));
            ctx.globalAlpha = 1;
            const derrete = suave(Math.min(1, v.calor * 1.15));
            if (derrete > .3) {
                const w = Math.round(22 * derrete);
                R(ctx, 41 - w / 2, 71, w, 3, '#9fd3ff');
                R(ctx, 43 - w / 2, 70, w - 4, 1, '#d4edff');
            }
            const alt = Math.round(29 * (1 - derrete));
            if (alt > 2) ctx.drawImage(boneco, 31, 74 - alt, 21, alt);
            por(cartola, 36, 74 - Math.max(6, alt - 1) - (alt > 6 ? 0 : 1));
            ctx.restore();
            const moldura = (x, y, w, h) => {
                R(ctx, x - 1, y - 1, w + 2, h + 2, INK);
                R(ctx, x, y, w, h, '#f3dfc8');
            };
            moldura(5, 22, 60, 3);
            moldura(5, 77, 60, 3);
            moldura(5, 22, 3, 57);
            moldura(62, 22, 3, 57);
            moldura(34, 25, 2, 52);
            moldura(8, 49, 54, 2);
            R(ctx, 2, 80, 66, 5, INK);
            R(ctx, 3, 81, 64, 3, '#f3dfc8');
            if (frio > .1) {
                ctx.globalAlpha = Math.round(frio * 4) / 4;
                [[4, 9, 2], [14, 14, 4], [30, 12, 3], [43, 16, 4], [60, 6, 2]].forEach(([x, w, h]) => R(ctx, x, 81 - h, w, h, '#fff'));
                ctx.globalAlpha = 1;
            }
            const vento = v.ar > .5 && !calmo ? Math.round(Math.sin(t * 2.4) * 1.3) : 0;
            [[2, 1], [55, -1]].forEach(([x, dir]) => {
                for (let y = 0; y < 60; y += 1) {
                    const w = Math.max(7, 13 - Math.floor(y / 8));
                    const dx = Math.round(vento * y / 60) + (dir < 0 ? 13 - w : 0);
                    R(ctx, x + dx - 1, 19 + y, w + 2, 1, INK);
                    R(ctx, x + dx, 19 + y, w, 1, '#e0607a');
                    R(ctx, x + dx + 2, 19 + y, 2, 1, '#b5405f');
                    if (w > 8) R(ctx, x + dx + 6, 19 + y, 2, 1, '#b5405f');
                }
            });
            R(ctx, 0, 16, 71, 4, INK);
            R(ctx, 0, 17, 70, 2, '#ffc94d');

            // parede
            por(termo, 71, 26);
            const grau = verao ? Math.round(-5 + 42 * Math.min(1, v.calor * 1.4)) : -5;
            const nivel = Math.round(3 + 17 * (grau + 5) / 42);
            R(ctx, 78, 51 - nivel, 3, nivel, '#e5384f');
            const rotulo = `${grau}º`;
            texto(ctx, rotulo, 80 - rotulo.length * 2 + 1, 61, grau > 30 ? '#c9223c' : '#2f5fa8');
            por(arCond, 98, 23);
            if (v.ar > .3) texto(ctx, '17º', 132, 27, '#6df0c2');
            else R(ctx, 142, 29, 1, 1, '#e5384f');
            por(posterNight, 98, 49);
            por(posterBuffy, 127, 49);
            ctx.drawImage(prateleira, 114, 88);
            por(arvore, 1, 134);
            [[9, 152], [18, 156], [8, 164], [16, 168], [22, 166], [5, 177], [13, 175], [22, 178]].forEach(([x, y], i) => {
                const aceso = (i + Math.floor(t * 1.5)) % 3;
                R(ctx, x, y, 2, 2, aceso ? ['#ffd34d', '#ff8fa8', '#6fd0ff'][i % 3] : '#8b6a5c');
            });
            por(criado, 129, 154);
            por(abajur[v.luz > .5 ? 1 : 0], 133, 129);

            // plaquinha do lugar guardado
            if (!final) {
                R(ctx, 43, 145, 28, 13, INK);
                R(ctx, 44, 146, 26, 11, '#ffe69a');
                texto(ctx, 'DUDA', 46, 149, '#8a3a4e');
                mapa(ctx, ['x.x', 'xxx', '.x.'], 64, 150, '#e5506b');
            }

            // as duas
            const perto = Math.round(3 * suave(v.abraco));
            const respira = Math.sin(t * 1.5) > 0 ? 1 : 0;
            if (v.duda > 0) por(duda.calma, 40 + Math.round(3 * suave(v.duda) + 4 * suave(v.abraco)), 121 + Math.round(48 * (1 - suave(v.duda))) + respira);
            const piscando = t % 4.2 > 4.05 && humor !== 'calma';
            por(julia[piscando ? 'calma' : humor], 79 - perto, 120 + respira);
            if (humor === 'triste' && t % 4 > 1.6 && t % 4 < 3.2) R(ctx, 103, 139 + respira + Math.floor((t % 4 - 1.6) * 5), 2, 3, '#7cc4ff');
            const sai = suave(Math.min(1, v.calor * 1.3));
            if (sai < 1) {
                ctx.globalAlpha = 1 - Math.floor(sai * 5) / 5;
                por(gorro, 78, 107 + respira - Math.round(sai * 16));
                ctx.globalAlpha = 1;
            }
            if (v.abraco > .2) {
                // a mão da duda, que passou o braço por trás dela
                const x = 107 - perto;
                const y = 151 + respira;
                R(ctx, x, y, 8, 9, INK);
                R(ctx, x - 1, y + 1, 9, 7, INK);
                R(ctx, x + 5, y + 1, 3, 7, '#efe3d0');
                R(ctx, x, y + 1, 5, 7, '#ffe6d8');
                R(ctx, x, y + 3, 3, 1, '#f2c5b3');
                R(ctx, x, y + 5, 3, 1, '#f2c5b3');
            }
            ctx.drawImage(coberta, 20, 163);

            // cuidados
            const b = suave(v.bolsa);
            por(bolsa, 34 + (55 - perto) * b, 184 - 21 * b - Math.sin(b * Math.PI) * 14);
            if (v.bolsa === 1) {
                [0, 1].forEach(i => {
                    const f = (t * .6 + i * .5) % 1;
                    ctx.globalAlpha = Math.round((1 - f) * 4) / 5;
                    R(ctx, 93 + i * 8 + Math.round(Math.sin(f * 7)), 160 - f * 10, 2, 3, '#fff');
                });
                ctx.globalAlpha = 1;
            }
            por(mao, 80 - perto, 160 + respira);
            ctx.drawImage(maoDir, 106 - perto, 159 + respira);

            [[98, 205], [113, 206], [106, 199], [91, 199], [120, 199], [98, 193], [113, 193], [105, 187], [89, 206], [121, 187]].forEach(([x, y], i) => {
                const f = i < 3 ? 1 : Math.min(1, Math.max(0, v.doce * 2.2 - i * .12));
                if (f > 0) por(doce, x, y - Math.round((1 - f) * 40));
            });
            if (v.doce > 0) {
                caribes = v.doce === 1 ? 700 : Math.max(3, Math.round(700 * v.doce * v.doce));
                const n = `x${caribes}`;
                R(ctx, 113, 176, n.length * 4 + 5, 11, INK);
                R(ctx, 114, 177, n.length * 4 + 3, 9, '#fff3c4');
                texto(ctx, n, 116, 179, '#a34a2c');
            }
            if (v.filme > .3) por(notebook, 56, 188);
            else por(notebookFechado, 56, 206);
            por(livro, 137, 199);

            // luz
            if (frio > 0) {
                ctx.globalAlpha = .16 * frio;
                R(ctx, 0, 0, W, H, '#4d8bff');
                ctx.globalAlpha = 1;
            }
            if (v.luz > 0) {
                ctx.globalAlpha = .13 * v.luz;
                R(ctx, 0, 0, W, H, '#150c33');
                ctx.globalAlpha = 1;
            }
            brilho(142, 138, 34, '#ffd27a', .34 - .16 * v.luz);
            if (v.filme > .5) brilho(71, 190, 26 + pulo, '#9fc6ff', .2);
            if (v.luz > .4) {
                // o sinal
                ctx.globalAlpha = Math.min(1, (v.luz - .4) * 2);
                for (let y = -9; y <= 9; y += 1) {
                    const w = Math.floor(16 * Math.sqrt(1 - y * y / 90));
                    R(ctx, 34 - w, 105 + y, w * 2 + 1, 1, '#ffe88f');
                }
                mapa(ctx, MORCEGO, 26, 101, INK);
                ctx.globalAlpha = 1;
            }

            // ar gelado
            if (v.ar === 1) {
                for (let i = 0; i < 16; i += 1) {
                    const f = (t * .32 + i * .137) % 1;
                    const x = 102 + (i * 17) % 42 - f * 26 + Math.sin(t * 2 + i) * 2;
                    ctx.globalAlpha = Math.ceil((1 - f) * 5) / 5;
                    if (i % 3) R(ctx, x, 41 + f * 62, 1, 1, '#eaf8ff');
                    else {
                        R(ctx, x - 1, 41 + f * 62, 3, 1, '#c9ecff');
                        R(ctx, x, 40 + f * 62, 1, 3, '#c9ecff');
                    }
                }
                ctx.globalAlpha = 1;
            }

            // pisca-pisca
            for (let x = 0; x < W; x += 1) R(ctx, x, 4 + Math.round(Math.sin(x / 26 * Math.PI) ** 2 * 4), 1, 1, INK);
            for (let i = 0; i < 6; i += 1) {
                const x = 12 + i * 26;
                const cor = ['#ff6f91', '#ffd34d', '#5fe0a8', '#6fc8ff', '#d79bff', '#ff9f5a'][i];
                const aceso = (i + Math.floor(t * 1.2)) % 3 !== 0;
                if (aceso) brilho(x + 1, 11, 6, cor, .4);
                R(ctx, x - 1, 7, 5, 8, INK);
                R(ctx, x, 6, 3, 2, INK);
                R(ctx, x, 9, 3, 5, aceso ? cor : '#75648c');
                if (aceso) R(ctx, x, 9, 1, 2, '#fff');
            }

            coracoes.forEach(c => {
                if (c.t < 0) return;
                ctx.globalAlpha = c.t > 1.3 ? .5 : 1;
                mapa(ctx, CORACAO, c.x + Math.sin(c.t * 5) * 2, c.y - c.t * 16, c.cor);
                ctx.globalAlpha = 1;
            });

            // o abraço: um coração enchendo e batendo devagar
            if (fase === 'abraco') {
                const batida = t % 1.3;
                const e = batida < .15 || (batida > .3 && batida < .45) ? 5 : 4;
                ctx.globalAlpha = Math.round(v.abraco * 5) / 20;
                R(ctx, 0, 0, W, H, '#ff6f7f');
                ctx.globalAlpha = 1;
                const x0 = Math.round(80 - 3.5 * e);
                const y0 = Math.round(96 - 3 * e);
                brilho(80, 95, 20 + e, '#ffb0c0', .3);
                const cheio = CORACAO.length * e * (1 - v.abraco);
                CORACAO.forEach((linha, j) => [...linha].forEach((p, i) => {
                    if (p !== '.') R(ctx, x0 + i * e - 1, y0 + j * e - 1, e + 2, e + 2, INK);
                }));
                CORACAO.forEach((linha, j) => [...linha].forEach((p, i) => {
                    if (p === '.') return;
                    for (let k = 0; k < e; k += 1) R(ctx, x0 + i * e, y0 + j * e + k, e, 1, j * e + k >= cheio ? '#ff4f72' : '#6d4a6e');
                }));
                R(ctx, x0 + e, y0 + e, e, e, '#ffd3dc');
            }

            // setinhas do que ainda dá pra tocar
            const seta = (x, y) => {
                const d = y + pulo;
                R(ctx, x - 4, d - 1, 9, 3, INK);
                R(ctx, x - 3, d + 2, 7, 1, INK);
                R(ctx, x - 2, d + 3, 5, 1, INK);
                R(ctx, x - 1, d + 4, 3, 1, INK);
                R(ctx, x - 3, d, 7, 1, '#fff');
                R(ctx, x - 2, d + 1, 5, 1, '#fff');
                R(ctx, x - 1, d + 2, 3, 1, '#fff');
                R(ctx, x, d + 3, 1, 1, '#fff');
            };
            if (!verao) seta(79, 17);
            else if (v.calor === 1) {
                Object.entries({ ar: [122, 15], bolsa: [43, 175], doce: [114, 189], filme: [71, 197], luz: [142, 120] })
                    .forEach(([nome, [x, y]]) => {
                        if (!feitos.has(nome)) seta(x, y);
                    });
            }
        }

        // ---------- falas ----------
        const depois = (fn, ms) => timers.push(setTimeout(fn, ms));
        const cancelar = () => {
            timers.forEach(clearTimeout);
            timers = [];
        };
        let digitando = 0;
        function dizer(t) {
            clearInterval(digitando);
            leitor.textContent = t;
            const visivel = document.createElement('span');
            const resto = document.createElement('span');
            resto.className = 'colo-resto-2412';
            fala.replaceChildren(visivel, resto);
            let n = calmo ? t.length : 0;
            const mostrar = () => {
                visivel.textContent = t.slice(0, n);
                resto.textContent = t.slice(n);
            };
            mostrar();
            if (calmo) return;
            digitando = setInterval(() => {
                n += 1;
                mostrar();
                if (n >= t.length) clearInterval(digitando);
            }, 26);
        }

        function mostrarVidas() {
            vidas.forEach((vida, i) => vida.classList.toggle('is-cheia', i < feitos.size));
        }

        function esquentar() {
            verao = true;
            dizer(FALAS.susto);
            depois(() => dizer(FALAS.calor), 2300);
            depois(() => dizer(FALAS.convite), 8200);
        }

        function terminar() {
            final = true;
            fase = 'chegada';
            humor = 'calma';
            dizer(FALAS.final);
            chuvaDeCoracoes(70);
            depois(() => {
                fase = 'abraco';
                abraco.hidden = false;
                dizer(FALAS.convidar);
            }, 4800);
        }

        function entregarAbraco() {
            if (fase !== 'abraco') return;
            fase = 'carta';
            segurando = false;
            v.abraco = 1;
            abraco.hidden = true;
            chuvaDeCoracoes(60);
            chuvaDeCoracoes(84);
            dizer(FALAS.abracada);
            carta.hidden = false;
            musica.hidden = false;
            denovo.hidden = false;
            depois(() => carta.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }), 3200);
        }

        function segurar() {
            if (fase === 'abraco') segurando = true;
        }

        function soltar() {
            if (!segurando) return;
            segurando = false;
            if (fase === 'abraco') dizer(FALAS.soltou);
        }

        function chuvaDeCoracoes(x) {
            for (let i = 0; i < 6; i += 1) {
                coracoes.push({ x: x + i * 7, y: 116 + (i % 3) * 5, t: -i * .13, cor: i % 2 ? '#ff8fa8' : '#ff5f83' });
            }
        }

        function tocar(nome) {
            if (!verao) {
                if (nome === 'termometro') esquentar();
                return;
            }
            if (fase === 'chegada' || fase === 'abraco') return;
            cancelar();
            const falas = FALAS[nome];
            const vez = toques[nome] || 0;
            toques[nome] = vez + 1;
            if (CUIDADOS.includes(nome)) {
                feitos.add(nome);
                if (feitos.size >= 2 && !final) humor = 'melhor';
                mostrarVidas();
            }
            if (nome === 'cafune') chuvaDeCoracoes(78);
            dizer(falas[vez % falas.length]);
            if (feitos.size === CUIDADOS.length && !final) depois(terminar, 5200);
        }

        function recomecar() {
            cancelar();
            feitos = new Set();
            toques = {};
            verao = false;
            final = false;
            fase = 'cuidados';
            segurando = false;
            humor = 'triste';
            coracoes = [];
            zerar();
            mostrarVidas();
            abraco.hidden = true;
            carta.hidden = true;
            musica.hidden = true;
            denovo.hidden = true;
            dizer(FALAS.inicio);
            root.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
        }

        botoes.forEach(botao => botao.addEventListener('click', () => tocar(botao.dataset.coloItem)));
        denovo.addEventListener('click', recomecar);

        abraco.addEventListener('pointerdown', event => {
            abraco.setPointerCapture?.(event.pointerId);
            segurar();
        });
        ['pointerup', 'pointercancel', 'blur'].forEach(tipo => abraco.addEventListener(tipo, soltar));
        abraco.addEventListener('contextmenu', event => event.preventDefault());
        // O iPhone abre a lupa em toque longo; aqui o toque longo é o abraço.
        abraco.addEventListener('touchstart', event => event.preventDefault(), { passive: false });
        abraco.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (!event.repeat) segurar();
        });
        abraco.addEventListener('keyup', soltar);
        // Leitor de tela só consegue tocar, sem segurar: o abraço vem do mesmo jeito.
        abraco.addEventListener('click', event => {
            if (event.detail === 0) entregarAbraco();
        });

        // ---------- laço, em 15 quadros por segundo ----------
        let quadro = 0;
        let antes = 0;
        function rodar(agora) {
            quadro = requestAnimationFrame(rodar);
            const dt = (agora - antes) / 1000;
            if (dt < 1 / 15) return;
            antes = agora;
            if (!calmo) relogio += Math.min(dt, .2);
            atualizar(Math.min(dt, .2));
            desenhar();
        }
        const ligar = () => {
            if (!quadro) quadro = requestAnimationFrame(rodar);
        };
        const desligar = () => {
            cancelAnimationFrame(quadro);
            quadro = 0;
        };

        dizer(FALAS.inicio);
        desenhar();
        // Fora da tela, o quarto descansa (e a bateria também).
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([visto]) => (visto.isIntersecting ? ligar() : desligar())).observe(tela);
        } else ligar();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initColinho2412, { once: true });
    } else {
        initColinho2412();
    }
})();
