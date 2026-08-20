export function initThemeTransition() {
    const button = document.getElementById('themeToggle');

    if (!button) return;

    button.addEventListener('click', async () => {
        const root = document.documentElement;

        const isDark = root.classList.contains('dark');
        const nextTheme = isDark ? 'light' : 'dark';

        const rect = button.getBoundingClientRect();

        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const radius = Math.hypot(
            Math.max(x, innerWidth - x),
            Math.max(y, innerHeight - y)
        );

        const changeTheme = () => {
            root.classList.toggle('dark', nextTheme === 'dark');

            root.dataset.theme = nextTheme;

            localStorage.setItem('theme', nextTheme);
        };

        // Reduced motion / browser không hỗ trợ
        if (
            !document.startViewTransition ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            changeTheme();
            return;
        }

        const transition =
            document.startViewTransition(changeTheme);

        await transition.ready;

        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${radius}px at ${x}px ${y}px)`
                ]
            },
            {
                duration: 650,
                easing: 'cubic-bezier(.76, 0, .24, 1)',
                pseudoElement: '::view-transition-new(root)'
            }
        );
    });
}
