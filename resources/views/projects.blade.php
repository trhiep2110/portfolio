@extends('layouts.app')


@section(
'title',
'Projects | Portfolio'
)


@section(
'description',
'Các dự án website và hệ thống đã thực hiện.'
)


@section('content')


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



<section class="projects-section projects-section--page">

    <div class="portfolio-container">


        <div class="projects-grid">

            @foreach($projects as $project)

            @include(
            'components.project-card',
            ['project' => $project]
            )

            @endforeach

        </div>


    </div>

</section>


@endsection