const CHARS =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';


export function initTextScramble() {

    const elements =
        document.querySelectorAll(
            '.scramble-text'
        );


    if (!elements.length) {
        return;
    }


    const reducedMotion =
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;


    if (reducedMotion) {
        return;
    }


    elements.forEach((element, index) => {

        const text =
            element.textContent.trim();


        setTimeout(
            () => scramble(element, text),
            150 + index * 120
        );

    });

}


export function scramble(
    element,
    finalText
) {

    if (!element || !finalText) {
        return;
    }


    let frame = 0;

    const totalFrames =
        Math.max(
            18,
            finalText.length * 2
        );


    const interval =
        setInterval(
            () => {

                const progress =
                    frame / totalFrames;


                const revealed =
                    Math.floor(
                        progress *
                        finalText.length
                    );


                let output = '';


                for (
                    let i = 0;
                    i < finalText.length;
                    i++
                ) {

                    const character =
                        finalText[i];


                    if (
                        character === ' '
                    ) {

                        output += ' ';

                        continue;

                    }


                    if (
                        i < revealed
                    ) {

                        output +=
                            finalText[i];

                    } else {

                        output +=
                            CHARS[
                            Math.floor(
                                Math.random() *
                                CHARS.length
                            )
                            ];

                    }

                }


                element.textContent =
                    output;


                frame++;


                if (
                    frame >
                    totalFrames
                ) {

                    clearInterval(
                        interval
                    );


                    element.textContent =
                        finalText;

                }

            },
            30
        );

}
