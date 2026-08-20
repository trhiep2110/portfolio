import Matter from 'matter-js';


export function initTechStackPhysics() {

    const container =
        document.getElementById(
            'stackPlayground'
        );


    if (!container) {
        return;
    }


    const elements =
        Array.from(
            container.querySelectorAll(
                '[data-stack-chip]'
            )
        );


    if (!elements.length) {
        return;
    }


    /*
     * Reduced motion:
     * không chạy physics.
     */
    if (
        matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {

        elements.forEach(
            (element, index) => {

                element.style.position =
                    'relative';

                element.style.display =
                    'inline-flex';

                element.style.margin =
                    '6px';

                element.style.transform =
                    'none';

                element.style.pointerEvents =
                    'auto';

            }
        );


        return;
    }


    const {
        Engine,
        Runner,
        Bodies,
        Body,
        Composite,
        Mouse,
        MouseConstraint,
        Events
    } = Matter;


    const engine =
        Engine.create({
            gravity: {
                x: 0,
                y: 1.15,
                scale: 0.001
            }
        });


    const world =
        engine.world;


    const runner =
        Runner.create();


    let bodies = [];
    let walls = [];


    /* ========================================
       SIZE
    ======================================== */

    function getSize() {

        return {
            width:
                container.clientWidth,

            height:
                container.clientHeight
        };

    }


    /* ========================================
       WALLS
    ======================================== */

    function createWalls() {

        walls.forEach(
            wall =>
                Composite.remove(
                    world,
                    wall
                )
        );


        const {
            width,
            height
        } = getSize();


        const thickness = 80;


        walls = [

            /*
             * Bottom
             */
            Bodies.rectangle(
                width / 2,
                height + thickness / 2 - 3,
                width + thickness * 2,
                thickness,
                {
                    isStatic: true
                }
            ),


            /*
             * Left
             */
            Bodies.rectangle(
                -thickness / 2,
                height / 2,
                thickness,
                height * 2,
                {
                    isStatic: true
                }
            ),


            /*
             * Right
             */
            Bodies.rectangle(
                width + thickness / 2,
                height / 2,
                thickness,
                height * 2,
                {
                    isStatic: true
                }
            ),

        ];


        Composite.add(
            world,
            walls
        );

    }


    /* ========================================
       CREATE CHIPS
    ======================================== */

    function createBodies() {

        bodies.forEach(
            item =>
                Composite.remove(
                    world,
                    item.body
                )
        );


        bodies = [];


        const {
            width
        } = getSize();


        elements.forEach(
            (element, index) => {

                const chipWidth =
                    element.offsetWidth;


                const chipHeight =
                    element.offsetHeight;


                /*
                 * Random spawn phía trên.
                 */
                const x =
                    40 +
                    Math.random() *
                    Math.max(
                        1,
                        width - 80
                    );


                const y =
                    -60 -
                    index * 38;


                const body =
                    Bodies.rectangle(
                        x,
                        y,
                        chipWidth,
                        chipHeight,
                        {

                            restitution: 0.45,

                            friction: 0.15,

                            frictionAir: 0.018,

                            density: 0.002,

                            chamfer: {
                                radius: 12
                            },

                        }
                    );


                Body.setAngle(
                    body,
                    (
                        Math.random() -
                        0.5
                    ) * 0.5
                );


                Composite.add(
                    world,
                    body
                );


                bodies.push({
                    body,
                    element,
                    width:
                        chipWidth,
                    height:
                        chipHeight
                });

            }
        );

    }


    /* ========================================
       DOM SYNC
    ======================================== */

    Events.on(
        engine,
        'afterUpdate',
        () => {

            bodies.forEach(
                item => {

                    const {
                        body,
                        element,
                        width,
                        height
                    } = item;


                    element.style.transform =
                        `
                            translate3d(
                                ${body.position.x - width / 2}px,
                                ${body.position.y - height / 2}px,
                                0
                            )
                            rotate(
                                ${body.angle}rad
                            )
                        `;

                }
            );

        }
    );


    /* ========================================
       MOUSE DRAG
    ======================================== */

    const mouse =
        Mouse.create(
            container
        );


    const mouseConstraint =
        MouseConstraint.create(
            engine,
            {

                mouse,

                constraint: {

                    stiffness: 0.2,

                    render: {
                        visible: false
                    },

                },

            }
        );


    Composite.add(
        world,
        mouseConstraint
    );


    /*
     * Matter mouse phải nhận event,
     * DOM badge không chặn pointer.
     */
    mouseConstraint.mouse.element =
        container;


    /* ========================================
       RESET
    ======================================== */

    function reset() {

        bodies.forEach(
            (item, index) => {

                const {
                    width
                } = getSize();


                Body.setPosition(
                    item.body,
                    {

                        x:
                            40 +
                            Math.random() *
                            Math.max(
                                1,
                                width - 80
                            ),

                        y:
                            -60 -
                            index * 36,

                    }
                );


                Body.setVelocity(
                    item.body,
                    {
                        x:
                            (
                                Math.random() -
                                0.5
                            ) * 2,

                        y: 0
                    }
                );


                Body.setAngularVelocity(
                    item.body,
                    (
                        Math.random() -
                        0.5
                    ) * 0.04
                );


                Body.setAngle(
                    item.body,
                    (
                        Math.random() -
                        0.5
                    ) * 0.5
                );

            }
        );

    }


    document
        .getElementById(
            'stackReset'
        )
        ?.addEventListener(
            'click',
            reset
        );


    /* ========================================
       RESIZE
    ======================================== */

    let resizeTimer;


    const observer =
        new ResizeObserver(
            () => {

                clearTimeout(
                    resizeTimer
                );


                resizeTimer =
                    setTimeout(
                        () => {

                            createWalls();

                            reset();

                        },
                        150
                    );

            }
        );


    observer.observe(
        container
    );


    /* ========================================
       START
    ======================================== */

    createWalls();

    createBodies();

    Runner.run(
        runner,
        engine
    );

}
