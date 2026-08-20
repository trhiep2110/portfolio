<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="@yield('description', 'Portfolio cá nhân')">
    <title> @yield('title', 'Portfolio') </title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
        rel="stylesheet">


    {{-- LOAD THEME TRƯỚC CSS --}}
    <script>
        (() => {
            const saved = localStorage.getItem('theme');

            const theme =
                saved ??
                (window.matchMedia('(prefers-color-scheme: dark)').matches ?
                    'dark' :
                    'light');

            document.documentElement.classList.toggle(
                'dark',
                theme === 'dark'
            );

            document.documentElement.dataset.theme = theme;
        })();
    </script>

    {{-- CSS --}}
    <link rel="stylesheet" href="{{ asset('assets/css/main.css') }}">
    @vite(['resources/js/app.js'])
    @stack('styles')

</head>

<body>

    <div class="page-backdrop" aria-hidden="true">
        <div class="page-backdrop__shader" id="pageBackdropShader"></div>
    </div>
    <div class="site-frame site-frame--top"></div>
    <div class="site-frame site-frame--left"></div>
    <div class="site-frame site-frame--right"></div>

    <span class="scroll-progress" id="scrollProgress"></span>

    @include('components.header')


    <main id="main-content">
        @yield('content')
    </main>

    <button type="button" class="go-top" id="goTop" aria-label="Lên đầu trang">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-arrow-up h-5 w-5" aria-hidden="true">
            <path d="m5 12 7-7 7 7"></path>
            <path d="M12 19V5"></path>
        </svg>
    </button>
    @include('components.footer')
    <script src="{{ asset('assets/js/main.js') }}"></script>
    @stack('scripts')

</body>

</html>
