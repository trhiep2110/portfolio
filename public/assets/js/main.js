document.addEventListener('DOMContentLoaded', () => {

    initTheme();
    initLanguage();
    initScrollProgress();
    initPortraitParallax();
    initProjectCards();
    initScrollReveal();

    initPolaroids();
    initStackPlayground();

    initContactForm();
});


/* ========================================
   THEME
======================================== */

function initTheme() {

    const toggle = document.getElementById('themeToggle');

    if (!toggle) {
        return;
    }

    toggle.addEventListener('click', () => {

        const html = document.documentElement;

        html.classList.toggle('dark');

        const theme =
            html.classList.contains('dark')
                ? 'dark'
                : 'light';

        localStorage.setItem(
            'portfolio-theme',
            theme
        );

    });

}


/* ========================================
   LANGUAGE
======================================== */

function initLanguage() {

    const buttons =
        document.querySelectorAll('.language-btn');

    if (!buttons.length) {
        return;
    }

    const savedLanguage =
        localStorage.getItem('portfolio-language') || 'vi';

    setLanguage(savedLanguage);


    buttons.forEach(button => {

        button.addEventListener('click', () => {

            const language =
                button.dataset.lang;

            setLanguage(language);

        });

    });

}


function setLanguage(language) {

    document.documentElement.lang = language;

    localStorage.setItem(
        'portfolio-language',
        language
    );


    document
        .querySelectorAll('[data-vi][data-en]')
        .forEach(element => {

            element.textContent =
                language === 'en'
                    ? element.dataset.en
                    : element.dataset.vi;

        });


    document
        .querySelectorAll('.language-btn')
        .forEach(button => {

            button.classList.toggle(
                'active',
                button.dataset.lang === language
            );

        });

}


/* ========================================
   SCROLL PROGRESS
======================================== */

function initScrollProgress() {

    const progress =
        document.getElementById('scrollProgress');

    if (!progress) {
        return;
    }


    function updateProgress() {

        const scrollTop =
            window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percent =
            scrollHeight > 0
                ? scrollTop / scrollHeight
                : 0;

        progress.style.width =
            `${percent * 100}%`;

    }


    window.addEventListener(
        'scroll',
        updateProgress,
        {
            passive: true
        }
    );


    updateProgress();

}


/* ========================================
   PROJECT CARD TILT
======================================== */

function initProjectCards() {

    const cards =
        document.querySelectorAll(
            '.js-project-card'
        );


    if (!cards.length) {
        return;
    }


    cards.forEach(card => {

        card.addEventListener(
            'mousemove',
            event => {
                if (
                    card.classList.contains('js-project-reveal') &&
                    !card.classList.contains('is-visible')
                ) {
                    return;
                }
                if (
                    window.innerWidth <= 900
                ) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left
                    ) /
                    rect.width -
                    0.5;


                const y =
                    (
                        event.clientY -
                        rect.top
                    ) /
                    rect.height -
                    0.5;


                const rotateY =
                    x * 3;


                const rotateX =
                    -y * 3;


                card.style.transform =
                    `
                        perspective(1000px)
                        rotateY(${rotateY}deg)
                        rotateX(${rotateX}deg)
                        scale(1.005)
                    `;

            }
        );


        card.addEventListener(
            'mouseleave',
            () => {

                card.style.transform =
                    `
                        perspective(1000px)
                        rotateY(0deg)
                        rotateX(0deg)
                        scale(1)
                    `;

            }
        );

    });

}

/* ========================================
   SCROLL REVEAL
======================================== */
function initScrollReveal() {

    const elements =
        document.querySelectorAll(
            '.js-scroll-reveal, .js-project-reveal'
        );


    if (!elements.length) {
        return;
    }


    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    entry.target
                        .classList
                        .add('is-visible');


                    observer.unobserve(
                        entry.target
                    );

                });

            },

            {
                threshold: 0.12
            }

        );


    let projectIndex = 0;


    elements.forEach(element => {

        if (
            element.classList.contains(
                'js-project-reveal'
            )
        ) {

            element.style.transitionDelay =
                `${(projectIndex % 2) * 100}ms`;

            projectIndex++;

        }


        observer.observe(element);

    });

}
/* ========================================
   PORTRAIT PARALLAX
======================================== */

function initPortraitParallax() {

    const portrait =
        document.getElementById('heroPortrait');

    if (!portrait) {
        return;
    }


    function updatePortrait() {

        const y =
            window.scrollY * 0.08;

        portrait.style.transform =
            `translateY(${y}px)`;

    }


    window.addEventListener(
        'scroll',
        updatePortrait,
        {
            passive: true
        }
    );



}


/* ========================================
   POLAROID POINTER
======================================== */

function initPolaroids() {

    const cards =
        document.querySelectorAll(
            '.js-polaroid'
        );


    if (!cards.length) {
        return;
    }


    cards.forEach(card => {

        card.addEventListener(
            'pointermove',
            event => {

                if (window.innerWidth <= 768) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const centerX =
                    rect.left +
                    rect.width / 2;


                const centerY =
                    rect.top +
                    rect.height / 2;


                let moveX =
                    (
                        event.clientX -
                        centerX
                    ) * 0.18;


                let moveY =
                    (
                        event.clientY -
                        centerY
                    ) * 0.18;


                moveX =
                    Math.max(
                        -18,
                        Math.min(
                            18,
                            moveX
                        )
                    );


                moveY =
                    Math.max(
                        -18,
                        Math.min(
                            18,
                            moveY
                        )
                    );


                card.style.translate =
                    `${moveX}px ${moveY}px`;

            }
        );


        card.addEventListener(
            'pointerleave',
            () => {

                card.style.translate =
                    '0 0';

            }
        );

    });

}



/* ========================================
   STACK PLAYGROUND
======================================== */

function initStackPlayground() {

    const playground =
        document.getElementById(
            'stackPlayground'
        );


    if (!playground) {
        return;
    }


    const chips =
        Array.from(
            playground.querySelectorAll(
                '.stack-chip'
            )
        );


    const resetButton =
        document.getElementById(
            'stackReset'
        );


    if (!chips.length) {
        return;
    }


    function randomizeStack() {

        const bounds =
            playground.getBoundingClientRect();


        chips.forEach((chip, index) => {

            const chipWidth =
                chip.offsetWidth;


            const chipHeight =
                chip.offsetHeight;


            const maxX =
                Math.max(
                    10,
                    bounds.width -
                    chipWidth -
                    20
                );


            const maxY =
                Math.max(
                    10,
                    bounds.height -
                    chipHeight -
                    20
                );


            const x =
                10 +
                Math.random() *
                (
                    maxX -
                    10
                );


            const y =
                10 +
                Math.random() *
                (
                    maxY -
                    10
                );


            const rotation =
                -8 +
                Math.random() *
                16;


            chip.dataset.x =
                String(x);


            chip.dataset.y =
                String(y);


            chip.style.transform =
                `
                    translate3d(
                        ${x}px,
                        ${y}px,
                        0
                    )
                    rotate(
                        ${rotation}deg
                    )
                `;


            chip.style.zIndex =
                String(index + 1);

        });

    }


    chips.forEach(chip => {

        let dragging = false;

        let offsetX = 0;

        let offsetY = 0;


        chip.addEventListener(
            'pointerdown',
            event => {

                dragging = true;


                chip.setPointerCapture(
                    event.pointerId
                );


                const chipRect =
                    chip.getBoundingClientRect();


                offsetX =
                    event.clientX -
                    chipRect.left;


                offsetY =
                    event.clientY -
                    chipRect.top;


                chip.style.zIndex =
                    '100';

            }
        );


        chip.addEventListener(
            'pointermove',
            event => {

                if (!dragging) {
                    return;
                }


                const parentRect =
                    playground.getBoundingClientRect();


                const chipWidth =
                    chip.offsetWidth;


                const chipHeight =
                    chip.offsetHeight;


                let x =
                    event.clientX -
                    parentRect.left -
                    offsetX;


                let y =
                    event.clientY -
                    parentRect.top -
                    offsetY;


                x =
                    Math.max(
                        0,
                        Math.min(
                            parentRect.width -
                            chipWidth,
                            x
                        )
                    );


                y =
                    Math.max(
                        0,
                        Math.min(
                            parentRect.height -
                            chipHeight,
                            y
                        )
                    );


                chip.dataset.x =
                    String(x);


                chip.dataset.y =
                    String(y);


                chip.style.transform =
                    `
                        translate3d(
                            ${x}px,
                            ${y}px,
                            0
                        )
                    `;

            }
        );


        chip.addEventListener(
            'pointerup',
            () => {

                dragging = false;

            }
        );


        chip.addEventListener(
            'pointercancel',
            () => {

                dragging = false;

            }
        );

    });


    if (resetButton) {

        resetButton.addEventListener(
            'click',
            randomizeStack
        );

    }


    randomizeStack();


    let resizeTimer;


    window.addEventListener(
        'resize',
        () => {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(
                    randomizeStack,
                    150
                );

        }
    );

}


/* ========================================
   CONTACT FORM
======================================== */

function initContactForm() {

    const form =
        document.getElementById(
            'contactForm'
        );


    if (!form) {
        return;
    }


    const textarea =
        document.getElementById(
            'message'
        );


    const counter =
        document.getElementById(
            'messageCount'
        );


    const submitButton =
        form.querySelector(
            '.contact-submit'
        );


    if (textarea && counter) {

        function updateCounter() {

            const length =
                textarea.value.length;


            counter.textContent =
                `${length} / 5000`;


            if (length > 5000) {

                counter.style.color =
                    '#ef4444';

            } else {

                counter.style.color = '';

            }

        }


        textarea.addEventListener(
            'input',
            updateCounter
        );


        updateCounter();

    }


    form.addEventListener(
        'submit',
        () => {

            if (!submitButton) {
                return;
            }


            submitButton.disabled = true;


            const text =
                submitButton.querySelector(
                    'span'
                );


            if (text) {

                const language =
                    document.documentElement.lang;


                text.textContent =
                    language === 'en'
                        ? 'Sending...'
                        : 'Đang gửi...';

            }

        }
    );



    const success =
        document.getElementById(
            'contactSuccess'
        );


    if (success) {

        setTimeout(
            () => {

                success.style.transition =
                    'opacity .35s ease';


                success.style.opacity =
                    '0';


                setTimeout(
                    () => success.remove(),
                    350
                );

            },
            5000
        );

    }

}