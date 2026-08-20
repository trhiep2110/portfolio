<article class="project-card js-project-card" id="{{ $project['id'] }}" data-cursor="View">

    <div class="project-card__visual">

        <div class="project-card__grid"></div>

        <div class="project-card__glow"></div>


        <header class="project-card__header">

            <div class="project-brand">

                <span class="project-brand__icon">

                    @if (($project['icon'] ?? '') === 'layout')
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <path d="M3 9h18" />
                            <path d="M8 9v11" />
                        </svg>
                    @else
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m8 9-4 3 4 3" />
                            <path d="m16 9 4 3-4 3" />
                            <path d="m14 5-4 14" />
                        </svg>
                    @endif

                </span>


                <span class="project-brand__name">

                    {{ $project['label'] }}

                </span>

            </div>


            <span class="project-category">

                {{ $project['category'] }}

            </span>

        </header>


        <div class="project-stats">

            <div class="project-stat">

                <span>
                    {{ $project['scale'] }}
                </span>

            </div>


            <div class="project-stat">

                <span>
                    {{ $project['rating'] }}
                </span>

            </div>

        </div>

    </div>



    <div class="project-card__body">

        <div>

            <h3 class="project-card__title">

                {{ $project['title'] }}

            </h3>


            <p class="project-card__description">

                {{ $project['description'] }}

            </p>

        </div>



        <div class="project-meta-grid">

            <div class="project-meta">

                <h4>
                    Tính năng
                </h4>

                <div class="project-meta__items">

                    @foreach ($project['features'] as $feature)
                        <span>
                            {{ $feature }}
                        </span>
                    @endforeach

                </div>

            </div>


            <div class="project-meta">

                <h4>
                    Đóng góp
                </h4>

                <div class="project-meta__items">

                    @foreach ($project['contributions'] as $contribution)
                        <span>
                            {{ $contribution }}
                        </span>
                    @endforeach

                </div>

            </div>

        </div>



        <div class="project-card__footer">

            <div class="project-stack">

                @foreach ($project['stack'] as $technology)
                    <span>
                        {{ $technology }}
                    </span>
                @endforeach

            </div>



            @if (!empty($project['link']) || !empty($project['github']))

                <div class="project-links">

                    @if (!empty($project['link']))
                        <a href="{{ $project['link'] }}" target="_blank" rel="noopener noreferrer"
                            class="project-link">
                            Live Demo

                            <svg viewBox="0 0 24 24">
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                            </svg>

                        </a>
                    @endif


                    @if (!empty($project['github']))
                        <a href="{{ $project['github'] }}" target="_blank" rel="noopener noreferrer"
                            class="project-link">
                            GitHub

                            <svg viewBox="0 0 24 24">
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                            </svg>

                        </a>
                    @endif

                </div>

            @endif

        </div>

    </div>

</article>
