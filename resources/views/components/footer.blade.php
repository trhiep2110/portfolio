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

                <div class="footer-profile__socials">

                    {{-- GitHub --}}
                    <a href="https://github.com/trhiep2110" target="_blank" rel="noopener noreferrer"
                        aria-label="GitHub">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                    </a>


                    {{-- LinkedIn --}}
                    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                        </svg>
                    </a>


                    {{-- Facebook --}}
                    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                    </a>


                    {{-- Email --}}
                    <a href="mailto:tranhiep211023@gmail.com" aria-label="Email">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                        </svg>
                    </a>

                </div>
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
