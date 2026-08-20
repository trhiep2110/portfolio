@extends('layouts.app')

@section('title', 'Portfolio | Trang chủ')

@section('description', 'Portfolio cá nhân - Web Developer')

@section('content')

    <section class="hero">

        <div class="portfolio-container">

            <div class="hero-grid">

                {{-- CONTENT --}}
                <div class="hero-content reveal">

                    <p class="hero-name" data-vi="Trần Hiệp" data-en="Tran Hiep">
                        Trần Hiệp
                    </p>


                    <h1 class="hero-heading">

                        <span class="hero-heading__line scramble-text" data-vi="Web Developer" data-en="Web Developer">
                            Web Developer
                        </span>

                        <span class="hero-heading__line scramble-text" data-vi="WordPress & Laravel Developer"
                            data-en="WordPress & Laravel Developer">
                            WordPress & Laravel Developer
                        </span>

                    </h1>


                    <p class="hero-description"
                        data-vi="Tôi phát triển website tập trung vào trải nghiệm người dùng, hiệu năng và khả năng quản trị — từ website doanh nghiệp, thương mại điện tử đến các hệ thống Laravel."
                        data-en="I build websites focused on user experience, performance and maintainability — from corporate websites and e-commerce platforms to Laravel systems.">
                        Tôi phát triển website tập trung vào trải nghiệm người dùng,
                        hiệu năng và khả năng quản trị — từ website doanh nghiệp,
                        thương mại điện tử đến các hệ thống Laravel.
                    </p>


                    <div class="hero-actions">

                        <a href="{{ route('contact') }}" class="hero-btn hero-btn--primary magnetic">
                            <span data-vi="Liên hệ với tôi" data-en="Contact me">
                                Liên hệ với tôi
                            </span>
                        </a>


                        <a href="{{ route('projects') }}" class="hero-btn hero-btn--secondary magnetic">

                            <span data-vi="Xem dự án" data-en="View projects">
                                Xem dự án
                            </span>

                            <svg class="btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>

                        </a>

                    </div>

                </div>


                {{-- PORTRAIT --}}
                <div class="hero-portrait" id="heroPortrait">

                    <div class="portrait-morph" data-portrait-morph data-src-a="{{ asset('assets/images/tranhiep.jpg') }}"
                        data-src-b="{{ asset('assets/images/tranhiep_wave.jpg') }}" role="img"
                        aria-label="Ảnh chân dung Trần Hiệp">

                        <img src="{{ asset('assets/images/tranhiep.jpg') }}" alt="Ảnh chân dung Trần Hiệp"
                            class="portrait-morph__fallback" draggable="false">

                    </div>

                </div>

            </div>

        </div>

    </section>


    {{-- TECH MARQUEE --}}
    <section class="velocity-marquee" data-speed="0.4" data-direction="left">
        <div class="velocity-marquee__track">

            <div class="velocity-marquee__group">
                <span>Laravel</span>
                <span>WordPress</span>
                <span>PHP</span>
                <span>JavaScript</span>
                <span>MySQL</span>
                <span>WooCommerce</span>
            </div>

        </div>
    </section>

    <section class="projects-section">

        <div class="portfolio-container">

            <div class="projects-heading js-scroll-reveal">

                <h2 data-vi="Sản phẩm và dự án" data-en="Products and projects">
                    Sản phẩm và dự án
                </h2>


                <p data-vi="Một số website và hệ thống tôi đã thiết kế và phát triển."
                    data-en="Selected websites and systems that I have designed and developed.">
                    Một số website và hệ thống tôi đã thiết kế
                    và phát triển.
                </p>

            </div>


            <div class="projects-grid" data-motion-projects>

                @foreach ($projects as $project)
                    @include('components.project-card', ['project' => $project])
                @endforeach

            </div>


            <div class="projects-more">

                <a href="{{ route('projects') }}" class="projects-more__button">

                    <span data-vi="Xem tất cả dự án" data-en="View all projects">
                        Xem tất cả dự án
                    </span>


                    <svg viewBox="0 0 24 24">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                    </svg>

                </a>

            </div>

        </div>

    </section>

    @include('components.contact-card')

@endsection
