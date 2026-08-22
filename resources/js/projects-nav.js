export function initProjectsNav() {

    const links =
        document.querySelectorAll(
            '[data-project-nav]'
        );


    if (!links.length) {
        return;
    }


    const sections = [];


    links.forEach(link => {

        const id =
            link.getAttribute('href');


        const section =
            document.querySelector(id);


        if (section) {

            sections.push({
                link,
                section
            });

        }

    });


    if (!sections.length) {
        return;
    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    sections.forEach(item => {

                        item.link.classList.toggle(
                            'is-active',
                            item.section ===
                            entry.target
                        );

                    });

                });

            },
            {
                rootMargin:
                    '-30% 0px -55% 0px',

                threshold: 0
            }
        );


    sections.forEach(item => {
        observer.observe(
            item.section
        );
    });

}