<article class="work-project-card">


    {{-- IMAGE --}}
    <div class="work-project-card__media">
        @php
            $projectImage = $project['image'] ?? 'assets/images/project-placeholder.svg';
        @endphp

        <img src="{{ asset($projectImage) }}" alt="{{ $project['title'] ?? 'Project' }}" loading="lazy" draggable="false">
    </div>


    {{-- CONTENT --}}
    <div class="work-project-card__content">

        <h3>{{ $project['title'] }}</h3>

        <p>{{ $project['description'] }}</p>

        <div class="work-project-card__actions">

            @if (!empty($project['url']))
                <a href="{{ $project['url'] }}" class="work-project-card__button">

                    <span>Xem dự án</span>

                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="1.8"
                            stroke-linecap="round" stroke-linejoin="round" />
                    </svg>

                </a>
            @else
                <span class="work-project-card__button is-disabled">
                    <span>Xem dự án</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-external-link h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true">
                        <path d="M15 3h6v6"></path>
                        <path d="M10 14 21 3"></path>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    </svg>
                </span>
            @endif

        </div>

    </div>

</article>
