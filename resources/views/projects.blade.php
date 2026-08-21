@extends('layouts.app')


@section('title', 'Projects | Portfolio')


@section('description', 'Các dự án website và hệ thống đã thực hiện.')


@section('content')

    @php $stats = config('portfolio.stats', []); @endphp

    <section class="projects-page-hero">

        <div class="portfolio-container">

            <div class="projects-page-hero__content reveal">

                <h1 data-vi="Dự án" data-en="Projects">
                    Dự án
                </h1>


                <p data-vi="Các website, hệ thống và sản phẩm tôi đã tham gia thiết kế và phát triển."
                    data-en="Websites, systems and digital products that I have designed and developed.">
                    Các website, hệ thống và sản phẩm tôi đã
                    tham gia thiết kế và phát triển.
                </p>

            </div>

        </div>

    </section>

    {{-- PROJECT NUMBERS --}}
    <section class="work-stats" data-motion-reveal>
        <div class="portfolio-container">

            <div class="work-stats__grid">

                @foreach (config('portfolio.stats', []) as $stat)
                    <div class="work-stat">

                        <div class="work-stat__number">

                            <span data-count="{{ $stat['value'] }}" data-suffix="{{ $stat['suffix'] ?? '' }}">
                                {{ $stat['value'] }}{{ $stat['suffix'] ?? '' }}
                            </span>

                        </div>

                        <p class="work-stat__label">
                            {{ $stat['label'] }}
                        </p>

                    </div>
                @endforeach

            </div>

        </div>
    </section>

    @php

        $projects = collect(config('portfolio.projects', []));
        $projectGroups = config('portfolio.project_groups', []);

    @endphp


    <div class="work-groups">

        @foreach ($projectGroups as $groupKey => $group)

            @php

                $groupProjects = $projects->where('group', $groupKey)->values();

            @endphp


            @if ($groupProjects->isNotEmpty())
                <section class="work-group" id="{{ $groupKey }}" data-motion-reveal>

                    <div class="portfolio-container">


                        {{-- GROUP INTRO --}}
                        <div class="work-group__heading">


                            <div class="work-group__index">

                                {{ $group['number'] }}
                                <span>/</span>
                                {{ $group['label'] }}

                            </div>


                            <div class="work-group__intro">

                                <h2>
                                    {{ $group['title'] }}
                                </h2>


                                <p>
                                    {{ $group['description'] }}
                                </p>


                                {{-- TECHNOLOGY --}}
                                @if (!empty($group['stack']))
                                    <div class="work-group__stack">

                                        @foreach ($group['stack'] as $technology)
                                            <span>
                                                {{ $technology }}
                                            </span>
                                        @endforeach

                                    </div>
                                @endif

                            </div>

                        </div>


                        <div class="work-projects">

                            @foreach ($groupProjects as $project)
                                @include('components.project-card', [
                                    'project' => $project,
                                ])
                            @endforeach

                        </div>


                    </div>

                </section>
            @endif

        @endforeach

    </div>

    {{-- WORDPRESS LAB --}}

    @php
        $plugins = config('portfolio.plugins', []);
    @endphp

    @if (!empty($plugins))

        <section class="plugin-lab" data-motion-reveal>

            <div class="portfolio-container">

                <div class="plugin-lab__heading">

                    <div class="plugin-lab__label">
                        WORDPRESS LAB
                    </div>

                    <div class="plugin-lab__intro">

                        <h2>
                            Plugin & công cụ
                            <span>WordPress hữu ích.</span>
                        </h2>

                        <p>
                            Những plugin, module và tiện ích tôi phát triển
                            trong quá trình xử lý các yêu cầu thực tế của
                            website WordPress và WooCommerce.
                        </p>

                    </div>

                </div>


                <div class="plugin-list">

                    @foreach ($plugins as $plugin)
                        <article class="plugin-item">

                            <div class="plugin-item__number">
                                {{ $plugin['number'] }}
                            </div>


                            <div class="plugin-item__content">

                                <div class="plugin-item__head">

                                    <div>

                                        <span class="plugin-item__status">
                                            {{ $plugin['status'] }}
                                        </span>

                                        <h3>
                                            {{ $plugin['name'] }}
                                        </h3>

                                    </div>


                                    @if (!empty($plugin['url']))
                                        <a href="{{ $plugin['url'] }}" target="_blank" rel="noopener noreferrer"
                                            class="plugin-item__link" aria-label="Xem {{ $plugin['name'] }}">
                                            ↗
                                        </a>
                                    @endif

                                </div>


                                <p class="plugin-item__description">
                                    {{ $plugin['description'] }}
                                </p>


                                <div class="plugin-item__meta">

                                    <div>

                                        <span class="plugin-item__meta-title">
                                            FEATURES
                                        </span>

                                        <div class="plugin-item__tags">

                                            @foreach ($plugin['features'] as $feature)
                                                <span>
                                                    {{ $feature }}
                                                </span>
                                            @endforeach

                                        </div>

                                    </div>


                                    <div>

                                        <span class="plugin-item__meta-title">
                                            STACK
                                        </span>

                                        <div class="plugin-item__tags plugin-item__tags--stack">

                                            @foreach ($plugin['stack'] as $technology)
                                                <span>
                                                    {{ $technology }}
                                                </span>
                                            @endforeach

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </article>
                    @endforeach

                </div>

            </div>

        </section>

    @endif

    @php
        $clients = config('portfolio.clients', []);
    @endphp


    @if (!empty($clients))

        <section class="clients-section" data-motion-reveal>

            <div class="portfolio-container">

                <div class="clients-section__heading">

                    <span>
                        CLIENTS & COLLABORATIONS
                    </span>

                    <h2>
                        Khách hàng & đơn vị
                        <span>đã hợp tác.</span>
                    </h2>

                </div>


                <div class="clients-grid">

                    @foreach ($clients as $client)
                        <div class="client-logo">

                            <img src="{{ asset($client['logo']) }}" alt="{{ $client['name'] }}" loading="lazy">

                        </div>
                    @endforeach

                </div>

            </div>

        </section>

    @endif


    @php
        $services = config('portfolio.services', []);
    @endphp


    @if (!empty($services))

        <section class="services-section" data-motion-reveal>

            <div class="portfolio-container">

                <div class="services-section__heading">

                    <span>
                        WHAT I DO
                    </span>

                    <h2>
                        Dịch vụ
                        <span>tôi cung cấp.</span>
                    </h2>

                </div>


                <div class="services-list">

                    @foreach ($services as $service)
                        <article class="service-item">

                            <span class="service-item__number">
                                {{ $service['number'] }}
                            </span>


                            <h3>
                                {{ $service['title'] }}
                            </h3>


                            <p>
                                {{ $service['description'] }}
                            </p>

                        </article>
                    @endforeach

                </div>

            </div>

        </section>

    @endif
@endsection
