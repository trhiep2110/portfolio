document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initScrollProgress();
    initPortraitParallax();
    initProjectCards();
    initPolaroids();
    initContactForm();
});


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
   PORTRAIT PARALLAX
======================================== */

function initPortraitParallax() {
    if (
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {
        return;
    }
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


