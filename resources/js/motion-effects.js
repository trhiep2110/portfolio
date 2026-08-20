import {
    animate,
    inView,
    stagger
} from 'motion';


const reducedMotionQuery =
    window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );


function shouldReduceMotion() {

    return reducedMotionQuery.matches;

}


/* ========================================
   HERO
======================================== */

function initHeroMotion() {

    const hero =
        document.querySelector(
            '.hero'
        );


    if (!hero) {
        return;
    }


    const name =
        hero.querySelector(
            '.hero-name'
        );


    const headingLines =
        hero.querySelectorAll(
            '.hero-heading__line'
        );


    const description =
        hero.querySelector(
            '.hero-description'
        );


    const actions =
        hero.querySelector(
            '.hero-actions'
        );


    const portrait =
        hero.querySelector(
            '.hero-portrait-wrap'
        );


    /*
     * Reduced Motion:
     *
     * không translate/scale lớn.
     * Chỉ fade nhẹ.
     */
    if (shouldReduceMotion()) {

        const elements = [
            name,
            ...headingLines,
            description,
            actions,
            portrait
        ].filter(Boolean);


        animate(
            elements,
            {
                opacity: [
                    0,
                    1
                ]
            },
            {
                duration: 0.25
            }
        );


        return;

    }


    if (name) {

        animate(
            name,
            {
                opacity: [
                    0,
                    1
                ],

                y: [
                    14,
                    0
                ]
            },
            {
                duration: 0.55,

                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        );

    }


    if (headingLines.length) {

        animate(
            headingLines,
            {
                opacity: [
                    0,
                    1
                ],

                y: [
                    32,
                    0
                ]
            },
            {
                duration: 0.85,

                delay:
                    stagger(
                        0.08,
                        {
                            startDelay:
                                0.08
                        }
                    ),

                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        );

    }


    if (description) {

        animate(
            description,
            {
                opacity: [
                    0,
                    1
                ],

                y: [
                    20,
                    0
                ]
            },
            {
                duration: 0.7,

                delay: 0.25,

                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        );

    }


    if (actions) {

        animate(
            actions,
            {
                opacity: [
                    0,
                    1
                ],

                y: [
                    16,
                    0
                ]
            },
            {
                duration: 0.65,

                delay: 0.34,

                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        );

    }


    if (portrait) {

        animate(
            portrait,
            {
                opacity: [
                    0,
                    1
                ],

                scale: [
                    0.96,
                    1
                ],

                y: [
                    18,
                    0
                ]
            },
            {
                duration: 0.9,

                delay: 0.18,

                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        );

    }

}



/* ========================================
   SCROLL REVEAL
======================================== */

function initRevealMotion() {

    const elements =
        document.querySelectorAll(
            '[data-motion-reveal]'
        );


    elements.forEach(element => {

        /*
         * Đặt trạng thái ban đầu.
         */
        if (shouldReduceMotion()) {

            element.style.opacity =
                '0';

        } else {

            element.style.opacity =
                '0';

            element.style.transform =
                'translateY(28px)';

        }


        inView(
            element,
            () => {

                if (shouldReduceMotion()) {

                    animate(
                        element,
                        {
                            opacity: 1
                        },
                        {
                            duration: 0.25
                        }
                    );

                } else {

                    animate(
                        element,
                        {
                            opacity: 1,

                            y: 0
                        },
                        {
                            duration: 0.75,

                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        }
                    );

                }


                /*
                 * Chỉ chạy một lần.
                 */
                return () => { };

            },
            {
                amount: 0.16
            }
        );

    });

}



/* ========================================
   PROJECT STAGGER
======================================== */

function initProjectMotion() {

    const groups =
        document.querySelectorAll(
            '[data-motion-projects]'
        );


    groups.forEach(group => {

        const cards =
            group.querySelectorAll(
                '.project-card'
            );


        if (!cards.length) {
            return;
        }


        cards.forEach(card => {

            card.style.opacity =
                '0';

            if (
                !shouldReduceMotion()
            ) {

                card.style.transform =
                    'translateY(32px)';

            }

        });


        inView(
            group,
            () => {

                if (shouldReduceMotion()) {

                    animate(
                        cards,
                        {
                            opacity: 1
                        },
                        {
                            duration: 0.25
                        }
                    );

                } else {

                    animate(
                        cards,
                        {
                            opacity: 1,

                            y: 0
                        },
                        {
                            duration: 0.7,

                            delay:
                                stagger(
                                    0.09
                                ),

                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        }
                    );

                }

            },
            {
                amount: 0.1
            }
        );

    });

}



/* ========================================
   BUTTON HOVER
======================================== */

function initButtonMotion() {

    if (shouldReduceMotion()) {
        return;
    }


    const buttons =
        document.querySelectorAll(
            '.hero-btn, .project-link, .contact-card__button'
        );


    buttons.forEach(button => {

        button.addEventListener(
            'mouseenter',
            () => {

                animate(
                    button,
                    {
                        scale: 1.025
                    },
                    {
                        duration: 0.2
                    }
                );

            }
        );


        button.addEventListener(
            'mouseleave',
            () => {

                animate(
                    button,
                    {
                        scale: 1
                    },
                    {
                        duration: 0.25
                    }
                );

            }
        );

    });

}



/* ========================================
   INIT
======================================== */

export function initMotionEffects() {

    initHeroMotion();

    initRevealMotion();

    initProjectMotion();

    initButtonMotion();

}
