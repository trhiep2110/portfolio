import {
    animate,
    inView
} from 'motion';


export function initCountUp() {

    const counters =
        document.querySelectorAll(
            '[data-count]'
        );


    if (!counters.length) {
        return;
    }


    const reducedMotion =
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;


    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.count
            );


        const suffix =
            counter.dataset.suffix || '';


        if (
            Number.isNaN(target)
        ) {
            return;
        }


        /*
         * Reduced motion:
         * hiện số cuối luôn.
         */
        if (reducedMotion) {

            counter.textContent =
                `${target}${suffix}`;

            return;
        }


        inView(
            counter,
            () => {

                /*
                 * Không chạy lại lần 2.
                 */
                if (
                    counter.dataset.counted ===
                    'true'
                ) {
                    return;
                }


                counter.dataset.counted =
                    'true';


                animate(
                    0,
                    target,
                    {

                        duration: 1.2,

                        ease:
                            [0.22, 1, 0.36, 1],


                        onUpdate:
                            value => {

                                counter.textContent =
                                    `${Math.round(value)}${suffix}`;

                            },

                    }
                );

            },
            {
                amount: 0.35
            }
        );

    });

}
