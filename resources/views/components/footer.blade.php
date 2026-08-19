<footer class="site-footer">

    <div class="portfolio-container">

        <div class="footer-main">

            <div class="footer-brand">

                <a href="{{ route('home') }}" class="footer-logo">
                    HIEP<span>.</span>
                </a>


                <p data-vi="Web Developer tập trung vào WordPress, Laravel và trải nghiệm web."
                    data-en="Web Developer focused on WordPress, Laravel and web experiences.">
                    Web Developer tập trung vào WordPress,
                    Laravel và trải nghiệm web.
                </p>

            </div>


            <nav class="footer-nav">

                <a href="{{ route('home') }}">
                    <span data-vi="Trang chủ" data-en="Home">
                        Trang chủ
                    </span>
                </a>


                <a href="{{ route('projects') }}">
                    <span data-vi="Dự án" data-en="Projects">
                        Dự án
                    </span>
                </a>


                <a href="{{ route('about') }}">
                    <span data-vi="Giới thiệu" data-en="About">
                        Giới thiệu
                    </span>
                </a>


                <a href="{{ route('contact') }}">
                    <span data-vi="Liên hệ" data-en="Contact">
                        Liên hệ
                    </span>
                </a>

            </nav>

        </div>


        <div class="footer-bottom">

            <p>
                © {{ date('Y') }} Hiep. All rights reserved.
            </p>


            <div class="footer-socials">

                <a href="#" target="_blank" rel="noopener noreferrer">
                    GitHub
                </a>

                <a href="#" target="_blank" rel="noopener noreferrer">
                    Facebook
                </a>

                <a href="#" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                </a>

            </div>

        </div>

    </div>

</footer>