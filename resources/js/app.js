import { initPageBackdrop } from './page-backdrop';

import { initMotionEffects } from './motion-effects';

import { initSmoothScroll } from './smooth-scroll';

import { initCustomCursor } from './custom-cursor';

import { initMagneticButtons } from './magnetic';

import { initTextScramble } from './text-scramble';

import { initCountUp } from './count-up';

import { initVelocityMarquee } from './velocity-marquee';

import { initTechStackPhysics } from './tech-stack-physics';

import { initThemeTransition } from './theme-transition';

import { initPortraitMorph } from './portrait-morph';

import { initProjectsNav } from './projects-nav';

document.addEventListener(
    'DOMContentLoaded',
    () => {
        initSmoothScroll();
        initPageBackdrop();
        initMotionEffects();
        initCustomCursor();
        initMagneticButtons();
        initTextScramble();
        initCountUp();
        initVelocityMarquee();
        initTechStackPhysics();
        initThemeTransition();
        initPortraitMorph();
        initProjectsNav();
    }
);
