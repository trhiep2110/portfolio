@extends('layouts.app')


@section('title', 'About | Portfolio')


@section('description', 'Thông tin giới thiệu, kinh nghiệm, kỹ năng và công nghệ.')


@section('content')



    <section class="about-polaroids">

        <div class="about-polaroids__inner">

            @for ($i = 1; $i <= 6; $i++)
                <div class="polaroid js-polaroid" style="--rotate: {{ [-7, 5, -4, 6, -5, 4][$i - 1] }}deg;">

                    <img src="{{ asset('assets/images/about/photo' . $i . '.jpg') }}" alt="" draggable="false">

                </div>
            @endfor

        </div>

    </section>



    <section class="about-intro-section">

        <div class="about-content-container">

            <div class="about-intro-card js-scroll-reveal">

                <h1>

                    <span data-vi="Xin chào, tôi là" data-en="Hi, I'm">
                        Xin chào, tôi là
                    </span>

                    <span class="about-name">
                        {{ $about['intro']['name'] }}
                    </span>.

                </h1>


                <div class="about-intro-copy">

                    @foreach ($about['intro']['paragraphs'] as $paragraph)
                        <p>
                            {{ $paragraph }}
                        </p>
                    @endforeach

                </div>

            </div>

        </div>

    </section>



    <section class="about-main">

        <div class="about-content-container">

            <div class="about-sections">

                <section class="about-block" data-motion-reveal>

                    <header class="about-block__heading">

                        <h2 data-vi="Kinh nghiệm" data-en="Experience">
                            Kinh nghiệm
                        </h2>

                        <span>
                            2025 — Present
                        </span>

                    </header>


                    <div class="experience-list">

                        @foreach ($about['experiences'] as $experience)
                            <article class="experience-card">

                                <div class="experience-card__top">

                                    <div>

                                        <h3>
                                            {{ $experience['company'] }}
                                        </h3>

                                        <p>
                                            {{ $experience['role'] }}
                                        </p>

                                    </div>


                                    <span class="experience-period">
                                        {{ $experience['period'] }}
                                    </span>

                                </div>


                                <p class="experience-context">
                                    {{ $experience['context'] }}
                                </p>


                                <div class="experience-meta-grid">

                                    <div class="about-meta">

                                        <h4>
                                            RESPONSIBILITIES
                                        </h4>

                                        <div class="about-tags">

                                            @foreach ($experience['responsibilities'] as $responsibility)
                                                <span>
                                                    {{ $responsibility }}
                                                </span>
                                            @endforeach

                                        </div>

                                    </div>


                                    <div class="about-meta">

                                        <h4>
                                            STACK
                                        </h4>

                                        <div class="about-tags about-tags--dark">

                                            @foreach ($experience['stack'] as $technology)
                                                <span>
                                                    {{ $technology }}
                                                </span>
                                            @endforeach

                                        </div>

                                    </div>

                                </div>


                                @if (!empty($experience['projects']))
                                    <div class="experience-projects">

                                        @foreach ($experience['projects'] as $project)
                                            <a href="{{ $project['url'] }}">
                                                {{ $project['label'] }}
                                            </a>
                                        @endforeach

                                    </div>
                                @endif

                            </article>
                        @endforeach

                    </div>

                </section>



                {{-- EDUCATION --}}
                <section class="about-small-block js-scroll-reveal">

                    <h3 class="about-small-title" data-vi="Học vấn" data-en="Education">
                        Học vấn
                    </h3>


                    <div class="education-card">

                        @foreach ($about['education'] as $education)
                            <article class="education-item">

                                <div class="education-logo">
                                    <img src="{{ asset($education['logo']) }}" alt="{{ $education['school'] }}"
                                        loading="lazy" draggable="false">
                                </div>


                                <div class="education-info">

                                    <h4>
                                        {{ $education['school'] }}
                                    </h4>


                                    <p>

                                        {{ $education['degree'] }}

                                        <span>/</span>

                                        {{ $education['period'] }}

                                        <span>/</span>

                                        {{ $education['note'] }}

                                    </p>

                                </div>

                            </article>
                        @endforeach

                    </div>

                </section>



                {{-- SKILLS --}}
                <section class="about-small-block" data-motion-reveal>

                    <h3 class="about-small-title" data-vi="Lĩnh vực quan tâm" data-en="Areas of interest">
                        Lĩnh vực quan tâm
                    </h3>


                    <div class="skills-card">

                        @foreach ($about['skills'] as $skill)
                            <span class="skill-pill">
                                {{ $skill }}
                            </span>
                        @endforeach

                    </div>

                </section>



                {{-- TECH STACK --}}
                <section class="about-small-block tech-stack-section" data-motion-reveal>

                    <div class="stack-heading">

                        <h3 class="about-small-title">
                            Tech Stack
                        </h3>


                        <button type="button" class="stack-reset" id="stackReset" aria-label="Đặt lại Tech Stack"
                            title="Reset">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 12a9 9 0 1 0 3-6.7" />
                                <path d="M3 4v6h6" />
                            </svg>
                        </button>

                    </div>


                    {{-- PHYSICS PLAYGROUND --}}
                    <div class="stack-playground" id="stackPlayground">

                        @foreach ($about['stack'] as $technology)
                            <div class="stack-chip" data-stack-chip>

                                <span class="stack-chip__icon">

                                    <img src="https://cdn.simpleicons.org/{{ $technology['icon'] }}" alt=""
                                        loading="lazy" draggable="false">

                                </span>

                                <span class="stack-chip__name">
                                    {{ $technology['name'] }}
                                </span>

                            </div>
                        @endforeach

                    </div>


                    {{-- STACK GROUPS --}}
                    @if (!empty($about['stack_groups']))

                        <div class="stack-groups">

                            @foreach ($about['stack_groups'] as $group)
                                <div class="stack-group-card">

                                    <p class="stack-group-card__title">
                                        {{ $group['title'] }}
                                    </p>

                                    <div class="stack-group-card__items">

                                        @foreach ($group['items'] as $item)
                                            <span>
                                                {{ $item }}
                                            </span>
                                        @endforeach

                                    </div>

                                </div>
                            @endforeach

                        </div>

                    @endif

                </section>


            </div>

        </div>

    </section>



    @include('components.contact-card')


@endsection
