<!DOCTYPE html>

<html lang="vi">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="description" content="@yield('description', 'Portfolio cá nhân')">

    <title>
        @yield('title', 'Portfolio')
    </title>

    <script>
        (function() {

            const theme = localStorage.getItem('portfolio-theme');

            if (
                theme === 'dark' ||
                (
                    !theme &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches
                )
            ) {
                document.documentElement.classList.add('dark');
            }

        })();
    </script>

    <link rel="stylesheet" href="{{ asset('assets/css/main.css') }}">

    @stack('styles')

</head>


<body>

    {{-- FRAME GIỐNG SOURCE GỐC --}}
    <div class="site-frame site-frame--top"></div>
    <div class="site-frame site-frame--left"></div>
    <div class="site-frame site-frame--right"></div>

    <span class="scroll-progress" id="scrollProgress"></span>

    @include('components.header')


    <main id="main-content">

        @yield('content')

    </main>


    @include('components.footer')


    <script src="{{ asset('assets/js/main.js') }}"></script>

    @stack('scripts')

</body>

</html>