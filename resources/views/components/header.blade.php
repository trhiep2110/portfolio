<nav class="portfolio-nav" aria-label="Điều hướng chính">

    <div class="portfolio-nav__inner">

        <a href="{{ route('home') }}" class="nav-item {{ request()->routeIs('home') ? 'active' : '' }}">
            <span class="nav-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
                </svg>
            </span>

            <span>
                Trang chủ
            </span>
        </a>


        <a href="{{ route('projects') }}" class="nav-item {{ request()->routeIs('projects') ? 'active' : '' }}">
            <span class="nav-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" />
                </svg>
            </span>

            <span>
                Sản phẩm
            </span>
        </a>


        <a href="{{ route('about') }}" class="nav-item {{ request()->routeIs('about') ? 'active' : '' }}">
            <span class="nav-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                </svg>
            </span>

            <span>
                Giới thiệu
            </span>
        </a>


        <a href="{{ route('contact') }}" class="nav-item {{ request()->routeIs('contact') ? 'active' : '' }}">
            <span class="nav-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                </svg>
            </span>

            <span>
                Liên hệ
            </span>
        </a>


        <div class="nav-divider"></div>


        <div class="language-switcher">

            <button type="button" class="language-btn active" data-lang="vi">
                VI
            </button>

            <button type="button" class="language-btn" data-lang="en">
                EN
            </button>

        </div>


        <button type="button" class="theme-toggle" id="themeToggle" aria-label="Đổi giao diện">

            <span class="theme-icon theme-icon--moon">
                <svg viewBox="0 0 24 24">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
                </svg>
            </span>

            <span class="theme-icon theme-icon--sun">
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path
                        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
            </span>

        </button>

    </div>

</nav>