import {
    animate
} from 'motion';


export function initMagneticButtons() {

    const reducedMotion =
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );


    const finePointer =
        window.matchMedia(
            '(pointer: fine)'
        );


    if (
        reducedMotion.matches ||
        !finePointer.matches
    ) {
        return;
    }


    const elements =
        document.querySelectorAll(
            '.magnetic'
        );


    if (!elements.length) {
        return;
    }


    elements.forEach(element => {

        element.addEventListener(
            'mousemove',
            event => {

                const rect =
                    element.getBoundingClientRect();


                const centerX =
                    rect.left +
                    rect.width / 2;


                const centerY =
                    rect.top +
                    rect.height / 2;


                const deltaX =
                    event.clientX -
                    centerX;


                const deltaY =
                    event.clientY -
                    centerY;


                animate(
                    element,
                    {
                        x:
                            deltaX * 0.18,

                        y:
                            deltaY * 0.18
                    },
                    {
                        duration: 0.22,

                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    }
                );

            }
        );


        element.addEventListener(
            'mouseleave',
            () => {

                animate(
                    element,
                    {
                        x: 0,
                        y: 0
                    },
                    {
                        duration: 0.55,

                        ease: [
                            0.16,
                            1,
                            0.3,
                            1
                        ]
                    }
                );

            }
        );

    });

}
