import {
    Renderer,
    Program,
    Mesh,
    Triangle,
    Transform,
    Texture
} from 'ogl';


const VERTEX = `
attribute vec2 position;
varying vec2 vUv;

void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
}
`;


const FRAGMENT = `
precision highp float;

uniform sampler2D uTexA;
uniform sampler2D uTexB;

uniform vec2 uResolution;
uniform vec2 uImageSizeA;
uniform vec2 uImageSizeB;

uniform vec2 uOrigin;
uniform vec2 uDirection;

uniform float uProgress;
uniform float uTime;

varying vec2 vUv;


/* ========================================
   COVER UV
======================================== */

vec2 coverUv(
    vec2 uv,
    vec2 imageSize
) {

    float containerAspect =
        uResolution.x /
        uResolution.y;

    float imageAspect =
        imageSize.x /
        imageSize.y;


    vec2 result = uv;


    if (
        containerAspect >
        imageAspect
    ) {

        float scale =
            containerAspect /
            imageAspect;

        result.y =
            (uv.y - 0.5) /
            scale +
            0.5;

    } else {

        float scale =
            imageAspect /
            containerAspect;

        result.x =
            (uv.x - 0.5) /
            scale +
            0.5;

    }


    return result;
}


/* ========================================
   NOISE
======================================== */

float hash(vec2 p) {

    return fract(
        sin(
            dot(
                p,
                vec2(127.1, 311.7)
            )
        )
        *
        43758.5453
    );
}


float noise(vec2 p) {

    vec2 i =
        floor(p);

    vec2 f =
        fract(p);


    f =
        f *
        f *
        (
            3.0 -
            2.0 * f
        );


    return mix(
        mix(
            hash(i),
            hash(i + vec2(1.0, 0.0)),
            f.x
        ),
        mix(
            hash(i + vec2(0.0, 1.0)),
            hash(i + vec2(1.0, 1.0)),
            f.x
        ),
        f.y
    );
}


float fbm(vec2 p) {

    float value = 0.0;
    float amplitude = 0.5;


    for (
        int i = 0;
        i < 4;
        i++
    ) {

        value +=
            amplitude *
            noise(p);

        p *= 2.0;

        amplitude *= 0.5;

    }


    return value;
}


/* ========================================
   MAIN
======================================== */

void main() {

    vec2 uv =
        vUv;


    float progress =
        uProgress;


    float bell =
        4.0 *
        progress *
        (
            1.0 -
            progress
        );


    vec2 direction =
        normalize(
            uDirection +
            vec2(0.0001)
        );


    float directionalField =
        dot(
            uv -
            uOrigin,
            direction
        );


    float gradient =
        (
            directionalField +
            1.4
        )
        /
        2.8;


    float warp =
        (
            fbm(
                uv * 2.0 +
                uTime * 0.04
            )
            -
            0.5
        )
        *
        0.55;


    warp +=
        (
            fbm(
                uv * 5.0 -
                uTime * 0.03 +
                10.0
            )
            -
            0.5
        )
        *
        0.18;


    float field =
        gradient +
        warp;


    float threshold =
        mix(
            -0.25,
            1.25,
            progress
        );


    float edgeWidth =
        0.07;


    float mask =
        1.0 -
        smoothstep(
            threshold -
            edgeWidth,

            threshold +
            edgeWidth,

            field
        );


    float edge =
        1.0 -
        smoothstep(
            0.0,

            edgeWidth *
            1.7,

            abs(
                field -
                threshold
            )
        );


    vec2 perpendicular =
        vec2(
            -direction.y,
            direction.x
        );


    float ripple =
        sin(
            (
                field -
                threshold
            )
            *
            14.0
        );


    vec2 distortedUv =
        uv +
        perpendicular *
        ripple *
        edge *
        bell *
        0.018;


    vec2 uvA =
        coverUv(
            distortedUv,
            uImageSizeA
        );


    vec2 uvB =
        coverUv(
            distortedUv,
            uImageSizeB
        );


    vec4 colorA =
        texture2D(
            uTexA,
            uvA
        );


    vec4 colorB =
        texture2D(
            uTexB,
            uvB
        );


    vec4 color =
        mix(
            colorA,
            colorB,
            mask
        );


    color.rgb *=
        1.0 -
        edge *
        bell *
        0.22;


    gl_FragColor =
        color;
}
`;


/* ========================================
   PUBLIC INIT
======================================== */

export function initPortraitMorph() {

    document
        .querySelectorAll(
            '[data-portrait-morph]'
        )
        .forEach(createPortraitMorph);

}


/* ========================================
   SINGLE PORTRAIT
======================================== */

function createPortraitMorph(container) {

    const srcA =
        container.dataset.srcA;

    const srcB =
        container.dataset.srcB;


    if (
        !srcA ||
        !srcB
    ) {
        return;
    }


    if (
        matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {
        return;
    }


    /* ----------------------------------------
       Renderer
    ---------------------------------------- */

    const renderer =
        new Renderer({

            alpha: true,

            antialias: false,

            premultipliedAlpha: false,

            dpr:
                Math.min(
                    devicePixelRatio || 1,
                    1.5
                )

        });


    const gl =
        renderer.gl;


    gl.canvas.className =
        'portrait-morph__canvas';


    container.appendChild(
        gl.canvas
    );


    /* ----------------------------------------
       Scene
    ---------------------------------------- */

    const scene =
        new Transform();


    const geometry =
        new Triangle(gl);


    const textureA =
        new Texture(
            gl,
            {
                generateMipmaps: false
            }
        );


    const textureB =
        new Texture(
            gl,
            {
                generateMipmaps: false
            }
        );


    const sizeA = [1, 1];
    const sizeB = [1, 1];


    const program =
        new Program(
            gl,
            {

                vertex:
                    VERTEX,

                fragment:
                    FRAGMENT,

                transparent:
                    true,

                uniforms: {

                    uTexA: {
                        value:
                            textureA
                    },

                    uTexB: {
                        value:
                            textureB
                    },

                    uResolution: {
                        value:
                            [1, 1]
                    },

                    uImageSizeA: {
                        value:
                            sizeA
                    },

                    uImageSizeB: {
                        value:
                            sizeB
                    },

                    uOrigin: {
                        value:
                            [0.5, 0.5]
                    },

                    uDirection: {
                        value:
                            [1, 0]
                    },

                    uProgress: {
                        value: 0
                    },

                    uTime: {
                        value: 0
                    }

                }

            }
        );


    const mesh =
        new Mesh(
            gl,
            {
                geometry,
                program
            }
        );


    mesh.setParent(
        scene
    );


    /* ----------------------------------------
       Load images
    ---------------------------------------- */

    function loadTexture(
        src,
        texture,
        size
    ) {

        return new Promise(
            (
                resolve,
                reject
            ) => {

                const image =
                    new Image();


                image.onload =
                    () => {

                        texture.image =
                            image;


                        size[0] =
                            image.naturalWidth;


                        size[1] =
                            image.naturalHeight;


                        resolve();

                    };


                image.onerror =
                    reject;


                image.src =
                    src;

            }
        );

    }


    /* ----------------------------------------
       Resize
    ---------------------------------------- */

    function resize() {

        const width =
            container.clientWidth;


        const height =
            container.clientHeight;


        if (
            !width ||
            !height
        ) {
            return;
        }


        renderer.setSize(
            width,
            height
        );


        program
            .uniforms
            .uResolution
            .value = [

                gl.drawingBufferWidth,

                gl.drawingBufferHeight

            ];

    }


    const resizeObserver =
        new ResizeObserver(
            resize
        );


    resizeObserver.observe(
        container
    );


    resize();


    /* ----------------------------------------
       Interaction state
    ---------------------------------------- */

    let hover =
        false;


    let progress =
        0;


    let time =
        0;


    let previousTime =
        performance.now();


    let pointer = null;


    function getPoint(event) {

        const rect =
            container
                .getBoundingClientRect();


        return {

            x:
                (
                    event.clientX -
                    rect.left
                )
                /
                rect.width,

            y:
                1 -
                (
                    event.clientY -
                    rect.top
                )
                /
                rect.height

        };

    }


    function nearestEdgeDirection(
        x,
        y
    ) {

        const distances = [

            {
                value: x,
                direction: [1, 0]
            },

            {
                value: 1 - x,
                direction: [-1, 0]
            },

            {
                value: y,
                direction: [0, 1]
            },

            {
                value: 1 - y,
                direction: [0, -1]
            }

        ];


        return distances
            .sort(
                (
                    a,
                    b
                ) =>
                    a.value -
                    b.value
            )[0]
            .direction;

    }


    function setEntryDirection(
        point
    ) {

        program
            .uniforms
            .uOrigin
            .value = [

                point.x,
                point.y

            ];


        program
            .uniforms
            .uDirection
            .value =
            nearestEdgeDirection(
                point.x,
                point.y
            );

    }


    function onEnter(event) {

        const point =
            getPoint(event);


        setEntryDirection(
            point
        );


        pointer = {

            ...point,

            time:
                performance.now()

        };


        hover =
            true;

    }


    function onLeave(event) {

        const point =
            getPoint(event);


        const direction =
            nearestEdgeDirection(
                point.x,
                point.y
            );


        program
            .uniforms
            .uOrigin
            .value = [

                point.x,
                point.y

            ];


        program
            .uniforms
            .uDirection
            .value = [

                -direction[0],

                -direction[1]

            ];


        pointer =
            null;


        hover =
            false;

    }


    function onMove(event) {

        const point =
            getPoint(event);


        const now =
            performance.now();


        if (
            pointer &&
            progress <
            0.18
        ) {

            const dx =
                point.x -
                pointer.x;


            const dy =
                point.y -
                pointer.y;


            const length =
                Math.hypot(
                    dx,
                    dy
                );


            if (
                length >
                0.01
            ) {

                program
                    .uniforms
                    .uDirection
                    .value = [

                        dx /
                        length,

                        dy /
                        length

                    ];

            }

        }


        pointer = {

            ...point,

            time:
                now

        };

    }


    /* ----------------------------------------
       Render
    ---------------------------------------- */

    function render(now) {

        const delta =
            Math.min(
                (
                    now -
                    previousTime
                )
                /
                1000,
                0.05
            );


        previousTime =
            now;


        time +=
            delta;


        const target =
            hover
                ? 1
                : 0;


        const speed =
            hover
                ? 2.8
                : 2.4;


        progress +=
            (
                target -
                progress
            )
            *
            (
                1 -
                Math.exp(
                    -speed *
                    delta
                )
            );


        program
            .uniforms
            .uProgress
            .value =
            progress;


        program
            .uniforms
            .uTime
            .value =
            time;


        renderer.render({
            scene
        });


        requestAnimationFrame(
            render
        );

    }


    /* ----------------------------------------
       Start
    ---------------------------------------- */

    Promise.all([

        loadTexture(
            srcA,
            textureA,
            sizeA
        ),

        loadTexture(
            srcB,
            textureB,
            sizeB
        )

    ])
        .then(
            () => {

                const fallback =
                    container.querySelector(
                        '.portrait-morph__fallback'
                    );


                if (fallback) {

                    fallback.style.opacity =
                        '0';

                }


                gl.canvas.addEventListener(
                    'pointerenter',
                    onEnter
                );


                gl.canvas.addEventListener(
                    'pointerleave',
                    onLeave
                );


                gl.canvas.addEventListener(
                    'pointermove',
                    onMove
                );


                requestAnimationFrame(
                    render
                );

            }
        )
        .catch(
            error => {

                console.error(
                    '[PortraitMorph] Image load failed:',
                    error
                );

            }
        );

}
