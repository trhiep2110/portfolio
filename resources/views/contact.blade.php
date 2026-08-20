@extends('layouts.app')

@section('title', 'Contact | Tran Quang Hiep')

@section('description', 'Liên hệ với Trần Hiệp về phát triển website WordPress, Laravel và các dự án web.')

@section('content')

    <section class="contact-hero">

        <div class="portfolio-container">

            <div class="contact-hero__grid">

                {{-- LEFT --}}
                <div class="contact-hero__content" data-motion-reveal>

                    <div class="contact-badges">

                        <span class="contact-badge">
                            ✦
                            Sẵn sàng hợp tác
                        </span>

                        <span class="contact-badge contact-badge--plain">
                            Việt Nam
                        </span>

                    </div>

                    <div>

                        <h1>
                            Cùng xây dựng
                            <span>một sản phẩm tốt.</span>
                        </h1>

                        <p>
                            Nếu bạn đang cần phát triển website WordPress,
                            Laravel, WooCommerce hoặc một hệ thống web theo
                            yêu cầu, hãy liên hệ với tôi và chia sẻ bối cảnh
                            của dự án.
                        </p>

                    </div>

                    <div class="contact-hero__actions">

                        <a href="mailto:tranhiep211023@gmail.com" class="contact-primary-btn magnetic">
                            Liên hệ
                            <span>↗</span>
                        </a>

                        <a href="mailto:tranhiep211023@gmail.com" class="contact-secondary-btn">
                            Làm việc cùng nhau
                        </a>

                    </div>

                </div>


                {{-- RIGHT --}}
                <div class="contact-direct-card" data-motion-reveal>

                    <div class="contact-direct-card__inner">

                        <div class="contact-direct-card__head">

                            <div>
                                <p>
                                    DIRECT LINE
                                </p>

                                <h2>
                                    Bắt đầu với thông tin
                                </h2>
                            </div>

                            <span class="contact-direct-card__head-icon">
                                ✉
                            </span>

                        </div>


                        <div class="contact-channel-list">

                            {{-- Email --}}
                            <a href="mailto:tranhiep211023@gmail.com" class="contact-channel">
                                <span class="contact-channel__icon">
                                    <svg viewBox="0 0 24 24">
                                        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                    </svg>
                                </span>

                                <span class="contact-channel__text">
                                    <small>Email</small>
                                    <strong>tranhiep211023@gmail.com</strong>
                                </span>

                                <span class="contact-channel__arrow">↗</span>
                            </a>


                            {{-- Phone --}}
                            <a href="tel:+84XXXXXXXXX" class="contact-channel">
                                <span class="contact-channel__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round"
                                        class="lucide lucide-phone h-4 w-4 text-foreground/60 dark:text-white/72"
                                        aria-hidden="true">
                                        <path
                                            d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384">
                                        </path>
                                    </svg>
                                </span>

                                <span class="contact-channel__text">
                                    <small>Phone</small>
                                    <strong>+84 33602 9198</strong>
                                </span>

                                <span class="contact-channel__arrow">↗</span>
                            </a>


                            {{-- GitHub --}}
                            <a href="https://github.com/trhiep2110" target="_blank" rel="noopener noreferrer"
                                class="contact-channel">
                                <span class="contact-channel__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round"
                                        class="lucide lucide-github h-4 w-4 text-foreground/60 dark:text-white/72"
                                        aria-hidden="true">
                                        <path
                                            d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4">
                                        </path>
                                        <path d="M9 18c-4.51 2-5-2-7-2"></path>
                                    </svg>
                                </span>

                                <span class="contact-channel__text">
                                    <small>GitHub</small>
                                    <strong>github.com/trhiep2110</strong>
                                </span>

                                <span class="contact-channel__arrow">↗</span>
                            </a>


                            {{-- LinkedIn --}}
                            <a href="#" target="_blank" rel="noopener noreferrer" class="contact-channel">
                                <span class="contact-channel__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round"
                                        class="lucide lucide-linkedin h-4 w-4 text-foreground/60 dark:text-white/72"
                                        aria-hidden="true">
                                        <path
                                            d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                        </path>
                                        <rect width="4" height="12" x="2" y="9"></rect>
                                        <circle cx="4" cy="4" r="2"></circle>
                                    </svg>
                                </span>

                                <span class="contact-channel__text">
                                    <small>LinkedIn</small>
                                    <strong>LinkedIn Profile</strong>
                                </span>

                                <span class="contact-channel__arrow">↗</span>
                            </a>


                            {{-- Facebook --}}
                            <a href="#" target="_blank" rel="noopener noreferrer" class="contact-channel">
                                <span class="contact-channel__icon">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                    </svg>
                                </span>

                                <span class="contact-channel__text">
                                    <small>Facebook</small>
                                    <strong>Facebook Profile</strong>
                                </span>

                                <span class="contact-channel__arrow">↗</span>
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </section>


    <section class="contact-extra">

        <div class="portfolio-container">

            <div class="contact-extra__grid">

                {{-- SERVICES --}}
                <div class="contact-services-card" data-motion-reveal>

                    <div class="contact-services-card__head">

                        <span class="contact-services-card__icon">
                            ◼
                        </span>

                        <div>
                            <h2>
                                Tôi có thể hỗ trợ
                            </h2>

                            <p>
                                Một số loại dự án tôi thường triển khai.
                            </p>
                        </div>

                    </div>

                    <div class="contact-services-card__tags">

                        <span>Website doanh nghiệp</span>
                        <span>WordPress</span>
                        <span>WooCommerce</span>
                        <span>Laravel</span>
                        <span>Landing Page</span>
                        <span>Custom Feature</span>
                        <span>API Integration</span>
                        <span>Technical SEO</span>

                    </div>

                </div>


                {{-- PROJECT BRIEF --}}
                <div class="contact-brief-card" data-motion-reveal>

                    <p class="contact-brief-card__label">
                        PROJECT BRIEF
                    </p>

                    <div class="contact-brief-card__grid">

                        <div class="contact-brief-item">
                            <span>01</span>
                            <p>
                                Bạn đang muốn xây dựng sản phẩm gì?
                            </p>
                        </div>

                        <div class="contact-brief-item">
                            <span>02</span>
                            <p>
                                Mục tiêu và chức năng chính là gì?
                            </p>
                        </div>

                        <div class="contact-brief-item">
                            <span>03</span>
                            <p>
                                Thời gian dự kiến và phạm vi dự án?
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    </section>

@endsection
