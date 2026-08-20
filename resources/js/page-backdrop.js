import {
    createShaderFlow
} from './shader-flow';


export function initPageBackdrop() {

    const container =
        document.getElementById(
            'pageBackdropShader'
        );


    if (!container) {
        return;
    }


    createShaderFlow(
        container,
        {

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

        }
    );

}
