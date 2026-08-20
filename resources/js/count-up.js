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


    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.count
            );


        if (
            Number.isNaN(target)
        ) {
            return;
        }


        const suffix =
            counter.dataset.suffix || '';


        counter.textContent =
            `0${suffix}`;


        inView(
            counter,
            () => {

                const state = {
                    value: 0
                };


                animate(
                    state,
                    {
                        value: target
                    },
                    {
                        duration: 1.4,

                        ease:
                            'easeOut',

                        onUpdate:
                            latest => {

                                counter.textContent =
                                    `${Math.round(latest.value)}${suffix}`;

                            }
                    }
                );

            },
            {
                amount: 0.6
            }
        );

    });

}
