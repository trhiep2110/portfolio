import {
    Mesh,
    Program,
    Renderer,
    Triangle
} from 'ogl';


const vertex = `
attribute vec2 position;

void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;


const fragment = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;

uniform vec2 uFlowSpeed;

uniform float uScale;
uniform float uBrightness;
uniform int uIterations;

uniform vec3 uColorLow;
uniform vec3 uColorHigh;
uniform vec3 uBackground;

uniform vec4 uFade;


/* ================================
   FLOW FUNCTION
================================ */

float flow(vec2 p) {

    return
        sin(
            p.x +
            sin(
                p.y +
                uTime * uFlowSpeed.x
            )
        )
        *
        sin(
            p.y * p.x * 0.1 +
            uTime * uFlowSpeed.y
        );
}


/* ================================
   FADE
================================ */

float fadeCurve(float distanceValue) {

    float value =
        clamp(
            1.0 - distanceValue,
            0.0,
            1.0
        );

    return
        value *
        value *
        (
            3.0 -
            2.0 * value
        );
}


/* ================================
   FRAGMENT
================================ */

void main() {

    vec2 uv =
        gl_FragCoord.xy /
        uResolution;


    vec2 p =
        uv -
        0.5;


    /*
     * Aspect correction
     *
     * Nếu không có dòng này,
     * circular flow trên màn hình rộng
     * sẽ thành ellipse.
     */

    p.x *=
        uResolution.x /
        uResolution.y;


    p *= uScale;


    vec2 direction =
        vec2(
            sin(uTime * 0.25),
            cos(uTime * 0.25)
        ) * 0.1;


    vec2 gradient =
        vec2(0.0);


    vec2 epsilon =
        vec2(
            0.05,
            0.0
        );


    for (
        int i = 0;
        i < 24;
        i++
    ) {

        if (
            i >= uIterations
        ) {
            break;
        }


        float center =
            flow(p);


        float x =
            flow(
                p +
                epsilon.xy
            );


        float y =
            flow(
                p +
                epsilon.yx
            );


        gradient =
            vec2(
                x - center,
                y - center
            ) * 20.0;


        p +=
            vec2(
                -gradient.y,
                gradient.x
            ) * 0.5
            +
            gradient * 0.005
            +
            direction;

    }


    float intensity =
        clamp(
            length(gradient) * 0.5,
            0.0,
            1.0
        );


    vec3 shaderColor =
        mix(
            uColorLow,
            uColorHigh,
            intensity
        );


    shaderColor *=
        uBrightness;


    /* ================================
       ASPECT CORRECT CIRCULAR FADE
    ================================ */

    vec2 fadeUV =
        vec2(
            uv.x,
            1.0 - uv.y
        );


    float aspect =
        uResolution.x /
        uResolution.y;


    float fadeX =
        (
            (
                fadeUV.x -
                uFade.x
            )
            *
            aspect
        )
        /
        uFade.z;


    float fadeY =
        (
            fadeUV.y -
            uFade.y
        )
        /
        uFade.w;


    float distanceValue =
        sqrt(
            fadeX * fadeX +
            fadeY * fadeY
        );


    float alpha =
        fadeCurve(
            distanceValue
        );


    /*
     * Quan trọng:
     *
     * shader fade trực tiếp về
     * background của website.
     */

    vec3 finalColor =
        mix(
            uBackground,
            shaderColor,
            alpha
        );


    gl_FragColor =
        vec4(
            finalColor,
            1.0
        );

}
`;


/* ========================================
   COLOR PARSER
======================================== */

function parseColor(value) {

    if (!value) {
        return null;
    }


    value =
        value.trim();


    /* HEX */

    if (
        value.startsWith('#')
    ) {

        let hex =
            value.slice(1);


        if (
            hex.length === 3
        ) {

            hex =
                hex
                    .split('')
                    .map(
                        character =>
                            character +
                            character
                    )
                    .join('');

        }


        if (
            hex.length !== 6
        ) {
            return null;
        }


        const number =
            parseInt(
                hex,
                16
            );


        return [

            (
                (
                    number >> 16
                )
                &
                255
            ) / 255,

            (
                (
                    number >> 8
                )
                &
                255
            ) / 255,

            (
                number
                &
                255
            ) / 255,

        ];

    }


    /* RGB */

    const rgb =
        value.match(
            /[\d.]+/g
        );


    if (
        !rgb ||
        rgb.length < 3
    ) {
        return null;
    }


    return [

        Number(rgb[0]) / 255,

        Number(rgb[1]) / 255,

        Number(rgb[2]) / 255,

    ];

}


/* ========================================
   GET THEME BACKGROUND
======================================== */

function getBackgroundColor() {

    const root =
        document.documentElement;


    const styles =
        getComputedStyle(
            root
        );


    const variable =
        styles
            .getPropertyValue(
                '--background'
            )
            .trim();


    let color =
        parseColor(
            variable
        );


    if (color) {
        return color;
    }


    /*
     * Browser resolve CSS variable
     * trong trường hợp var() phức tạp.
     */

    const probe =
        document.createElement(
            'div'
        );


    probe.style.cssText = `
        position:fixed;
        visibility:hidden;
        pointer-events:none;
        background:var(--background);
    `;


    document.body.appendChild(
        probe
    );


    const resolved =
        getComputedStyle(
            probe
        ).backgroundColor;


    probe.remove();


    color =
        parseColor(
            resolved
        );


    return color || [
        1,
        1,
        1
    ];

}


/* ========================================
   SHADER
======================================== */

export function createShaderFlow(
    container,
    options = {}
) {

    if (!container) {
        return;
    }


    const settings = {

        brightness: 3,

        iterations: 10,

        flowSpeed: [
            0,
            0.1
        ],

        scale: 6,

        fadeCenterX: 0.5,

        fadeCenterY: 0,

        fadeRadiusX: 1.4,

        fadeRadiusY: 0.65,

        ...options,

    };

    const reducedMotion =
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

    /* ================================
       WEBGL
    ================================ */

    const renderer =
        new Renderer({

            dpr:
                Math.min(
                    window.devicePixelRatio || 1,
                    1.5
                ),

            alpha: false,

            antialias: false,

            powerPreference:
                'high-performance',

        });


    const gl =
        renderer.gl;


    gl.canvas.className =
        'shader-flow-canvas';


    container.appendChild(
        gl.canvas
    );


    /* ================================
       GEOMETRY
    ================================ */

    const geometry =
        new Triangle(gl);


    const program =
        new Program(
            gl,
            {

                vertex,

                fragment,

                uniforms: {

                    uResolution: {
                        value: [
                            1,
                            1
                        ]
                    },

                    uTime: {
                        value: 0
                    },

                    uFlowSpeed: {
                        value:
                            settings.flowSpeed
                    },

                    uScale: {
                        value:
                            settings.scale
                    },

                    uBrightness: {
                        value:
                            settings.brightness
                    },

                    uIterations: {
                        value:
                            settings.iterations
                    },

                    uColorLow: {
                        value: [
                            0.18,
                            0.20,
                            0.30
                        ]
                    },

                    uColorHigh: {
                        value: [
                            0.55,
                            0.38,
                            0.32
                        ]
                    },

                    uBackground: {
                        value:
                            getBackgroundColor()
                    },

                    uFade: {

                        value: [

                            settings.fadeCenterX,

                            settings.fadeCenterY,

                            settings.fadeRadiusX,

                            settings.fadeRadiusY,

                        ]

                    },

                },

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


    /* ================================
       RESIZE
    ================================ */

    function resize() {

        const width =
            container.clientWidth;


        const height =
            container.clientHeight;


        if (
            width <= 0 ||
            height <= 0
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

                gl.drawingBufferHeight,

            ];

    }


    resize();


    const resizeObserver =
        new ResizeObserver(
            resize
        );


    resizeObserver.observe(
        container
    );


    /* ================================
       THEME SYNC
    ================================ */

    function syncTheme() {

        program
            .uniforms
            .uBackground
            .value =
            getBackgroundColor();

    }


    const themeObserver =
        new MutationObserver(
            syncTheme
        );


    themeObserver.observe(
        document.documentElement,
        {

            attributes: true,

            attributeFilter: [
                'class',
                'data-theme'
            ],

        }
    );


    /* ================================
       VISIBILITY
    ================================ */

    let visible =
        true;


    const intersectionObserver =
        new IntersectionObserver(

            entries => {

                visible =
                    entries[0]
                        ?.isIntersecting
                    ?? true;

            },

            {
                rootMargin:
                    '100px'
            }

        );


    intersectionObserver.observe(
        container
    );


    /* ================================
       RENDER
    ================================ */

    const start =
        performance.now();


    function render(time) {

        requestAnimationFrame(
            render
        );


        if (
            document.hidden ||
            !visible
        ) {
            return;
        }


        program
            .uniforms
            .uTime
            .value =
            reducedMotion
                ? 0
                : (
                    time -
                    start
                ) / 1000;


        renderer.render({
            scene: mesh
        });

    }


    requestAnimationFrame(
        render
    );

}
