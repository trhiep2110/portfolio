import {
    animate
} from 'motion';


export function initCustomCursor() {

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


    const cursor =
        document.createElement(
            'div'
        );


    cursor.className =
        'custom-cursor';


    cursor.innerHTML = `
        <span class="custom-cursor__glow"></span>
        <span class="custom-cursor__ring"></span>
        <span class="custom-cursor__dot"></span>
    `;


    document.body.appendChild(
        cursor
    );


    const dot =
        cursor.querySelector(
            '.custom-cursor__dot'
        );


    const ring =
        cursor.querySelector(
            '.custom-cursor__ring'
        );
    const glow =
        cursor.querySelector(
            '.custom-cursor__glow'
        );

    let mouseX = 0;
    let mouseY = 0;


    let ringX = 0;
    let ringY = 0;


    let visible = false;


    function showCursor() {

        if (visible) {
            return;
        }


        visible = true;


        cursor.classList.add(
            'is-visible'
        );

    }


    function hideCursor() {

        visible = false;


        cursor.classList.remove(
            'is-visible'
        );

    }


    window.addEventListener(
        'mousemove',
        event => {

            mouseX = event.clientX;
            mouseY = event.clientY;
            cursor.style.setProperty('--cursor-x', `${mouseX}px`);
            cursor.style.setProperty('--cursor-y', `${mouseY}px`);

            dot.style.transform =
                `
                    translate3d(
                        ${mouseX}px,
                        ${mouseY}px,
                        0
                    )
                `;


            showCursor();

        },
        {
            passive: true
        }
    );


    window.addEventListener(
        'mouseleave',
        hideCursor
    );


    document.addEventListener(
        'mouseenter',
        showCursor
    );


    function render() {

        ringX +=
            (
                mouseX -
                ringX
            ) * 0.16;

        ringY +=
            (
                mouseY -
                ringY
            ) * 0.16;


        ring.style.transform =
            `
            translate3d(
                ${ringX}px,
                ${ringY}px,
                0
            )
        `;


        if (glow) {

            glow.style.transform =
                `
                translate3d(
                    ${ringX}px,
                    ${ringY}px,
                    0
                )
                translate(
                    -50%,
                    -50%
                )
            `;

        }


        requestAnimationFrame(
            render
        );

    }


    requestAnimationFrame(
        render
    );


    const interactiveSelector = `
        a,
        button,
        input,
        textarea,
        select,
        [data-cursor],
        .project-card,
        .stack-chip
    `;


    document.addEventListener(
        'mouseover',
        event => {

            const target =
                event.target.closest(
                    interactiveSelector
                );


            if (!target) {
                return;
            }


            cursor.classList.add(
                'is-active'
            );


            const label =
                target.dataset.cursor;


            if (label) {

                cursor.setAttribute(
                    'data-label',
                    label
                );

                cursor.classList.add(
                    'has-label'
                );

            }

        }
    );


    document.addEventListener(
        'mouseout',
        event => {

            const target =
                event.target.closest(
                    interactiveSelector
                );


            if (!target) {
                return;
            }


            const related =
                event.relatedTarget;


            if (
                related &&
                target.contains(
                    related
                )
            ) {
                return;
            }


            cursor.classList.remove(
                'is-active',
                'has-label'
            );


            cursor.removeAttribute(
                'data-label'
            );

        }
    );


    document.addEventListener(
        'mousedown',
        () => {

            animate(
                ring,
                {
                    scale: 0.78
                },
                {
                    duration: 0.12
                }
            );

        }
    );


    document.addEventListener(
        'mouseup',
        () => {

            animate(
                ring,
                {
                    scale: 1
                },
                {
                    duration: 0.18
                }
            );

        }
    );

}
