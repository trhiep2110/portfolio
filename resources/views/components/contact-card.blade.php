<section class="contact-cta-section">

    <div class="portfolio-container">

        <div class="contact-cta">

            {{-- LEFT --}}
            <div class="contact-cta__content">
                <h2> Biến ý tưởng thành<span>sản phẩm</span></h2>
                <p>
                    Nếu bạn quan tâm đến WordPress, phát triển sản phẩm web hoặc muốn cùng xây dựng một sản phẩm thực
                    tế, hãy liên hệ với tôi.
                </p>

                <div class="contact-cta__actions">

                    <a href="{{ route('contact') }}" class="contact-cta__btn contact-cta__btn--primary magnetic">
                        Liên hệ

                        <svg viewBox="0 0 24 24">
                            <path d="M7 17 17 7" />
                            <path d="M7 7h10v10" />
                        </svg>
                    </a>

                    <a href="#" class="contact-cta__btn contact-cta__btn--secondary" download>
                        Tải CV

                        <svg viewBox="0 0 24 24">
                            <path d="M12 3v12" />
                            <path d="m7 10 5 5 5-5" />
                            <path d="M5 21h14" />
                        </svg>
                    </a>

                </div>

            </div>


            {{-- RIGHT --}}
            <div class="contact-profile-card">

                <p class="contact-profile-card__name">
                    TRẦN HIỆP
                </p>


                <div class="contact-profile-card__socials">

                    {{-- Email --}}
                    <a href="mailto:tranhiep211023@gmail.com" aria-label="Email" title="Email">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                        </svg>
                    </a>


                    {{-- Phone --}}
                    <a href="tel:+84XXXXXXXXX" aria-label="Số điện thoại" title="Số điện thoại">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                        </svg>
                    </a>


                    {{-- GitHub --}}
                    <a href="https://github.com/trhiep2110" target="_blank" rel="noopener noreferrer"
                        aria-label="GitHub" title="GitHub">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                    </a>


                    {{-- LinkedIn --}}
                    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                        </svg>
                    </a>


                    {{-- Facebook --}}
                    <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                    </a>

                </div>


                <p class="contact-profile-card__copyright">
                    {{ date('Y') }} © Xây dựng với Laravel
                </p>

            </div>

        </div>

    </div>

</section>
