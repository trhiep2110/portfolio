import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

export function initSmoothScroll() {

    const reducedMotion =
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

    /*
     * Nếu người dùng yêu cầu giảm chuyển động,
     * không khởi tạo smooth scrolling.
     */
    if (reducedMotion.matches) {
        return null;
    }


    lenis = new Lenis({

        autoRaf: true,

        smoothWheel: true,

        syncTouch: false,

        wheelMultiplier: 0.9,

        touchMultiplier: 1,

    });


    /*
     * Anchor link
     *
     * href="#projects"
     */
    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(link => {

            link.addEventListener(
                'click',
                event => {

                    const href =
                        link.getAttribute('href');

                    if (
                        !href ||
                        href === '#'
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            href
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    lenis.scrollTo(
                        target,
                        {

                            offset: -100,

                            duration: 1.15,

                        }
                    );

                }
            );

        });


    /*
     * Nếu OS đổi Reduced Motion
     * trong lúc website đang chạy.
     */
    reducedMotion.addEventListener(
        'change',
        event => {

            if (
                event.matches &&
                lenis
            ) {

                lenis.destroy();

                lenis = null;

            }

        }
    );


    /*
     * Cho code khác dùng nếu cần.
     */
    window.portfolioLenis =
        lenis;


    return lenis;

}


export function getLenis() {

    return lenis;

}



const goTop =
    document.getElementById('goTop');


if (goTop) {

    const toggleGoTop = () => {

        goTop.classList.toggle(
            'is-visible',
            window.scrollY > 400
        );

    };


    window.addEventListener(
        'scroll',
        toggleGoTop,
        {
            passive: true
        }
    );


    toggleGoTop();


    goTop.addEventListener(
        'click',
        () => {

            if (lenis) {

                lenis.scrollTo(0, {
                    duration: 1.1
                });

            } else {

                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

            }

        }
    );

}
