export function initVelocityMarquee() {
    const marquees = document.querySelectorAll('.velocity-marquee');

    if (
        !marquees.length ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    let lastY = scrollY;
    let velocity = 0;

    addEventListener('scroll', () => {
        velocity = scrollY - lastY;
        lastY = scrollY;
    }, { passive: true });

    marquees.forEach(marquee => {
        const track = marquee.querySelector('.velocity-marquee__track');
        const group = marquee.querySelector('.velocity-marquee__group');

        if (!track || !group) return;

        // Tự nhân bản cho tới khi dư đủ chiều rộng màn hình
        const count = Math.ceil(innerWidth / group.offsetWidth) + 2;

        for (let i = 1; i < count; i++) {
            const clone = group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        }

        let x = 0;
        const direction = marquee.dataset.direction === 'right' ? 1 : -1;
        const baseSpeed = Number(marquee.dataset.speed) || 0.4;

        if (direction > 0) {
            x = -group.offsetWidth;
        }

        function loop() {
            const boost = Math.min(Math.abs(velocity) * 0.025, 2);

            x += (baseSpeed + boost) * direction;

            if (x <= -group.offsetWidth) x += group.offsetWidth;
            if (x >= 0) x -= group.offsetWidth;

            track.style.transform = `translate3d(${x}px, 0, 0)`;

            velocity *= 0.9;

            requestAnimationFrame(loop);
        }

        loop();
    });
}
