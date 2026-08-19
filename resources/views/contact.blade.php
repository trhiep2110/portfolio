@extends('layouts.app')


@section('title', 'Contact | Portfolio')


@section(
'description',
'Liên hệ trao đổi dự án website WordPress, Laravel và thiết kế website.'
)


@section('content')


<section class="contact-page">

    <div class="portfolio-container">


        <div class="contact-page__grid">


            {{-- LEFT --}}
            <div class="contact-page__intro reveal">

                <p class="contact-page__eyebrow" data-vi="LIÊN HỆ" data-en="CONTACT">
                    LIÊN HỆ
                </p>


                <h1>

                    <span data-vi="Cùng tạo ra" data-en="Let's build">
                        Cùng tạo ra
                    </span>

                    <span data-vi="một điều tuyệt vời." data-en="something great.">
                        một điều tuyệt vời.
                    </span>

                </h1>


                <p class="contact-page__description"
                    data-vi="Nếu bạn đang cần xây dựng website, landing page, hệ thống Laravel hoặc tùy chỉnh WordPress/WooCommerce, hãy gửi cho tôi một vài thông tin về dự án."
                    data-en="If you need a website, landing page, Laravel system or custom WordPress/WooCommerce development, send me a few details about your project.">
                    Nếu bạn đang cần xây dựng website,
                    landing page, hệ thống Laravel hoặc tùy chỉnh
                    WordPress/WooCommerce, hãy gửi cho tôi một vài
                    thông tin về dự án.
                </p>


                <div class="contact-info-list">

                    <a href="mailto:yourmail@gmail.com" class="contact-info-item">

                        <span class="contact-info-item__icon">

                            <svg viewBox="0 0 24 24">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m4 7 8 6 8-6" />
                            </svg>

                        </span>


                        <span>

                            <small>
                                Email
                            </small>

                            <strong>
                                yourmail@gmail.com
                            </strong>

                        </span>

                    </a>


                    <a href="tel:+84000000000" class="contact-info-item">

                        <span class="contact-info-item__icon">

                            <svg viewBox="0 0 24 24">
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                            </svg>

                        </span>


                        <span>

                            <small data-vi="Điện thoại" data-en="Phone">
                                Điện thoại
                            </small>

                            <strong>
                                0000 000 000
                            </strong>

                        </span>

                    </a>


                    <div class="contact-info-item">

                        <span class="contact-info-item__icon">

                            <svg viewBox="0 0 24 24">
                                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
                                <circle cx="12" cy="10" r="2.5" />
                            </svg>

                        </span>


                        <span>

                            <small data-vi="Địa điểm" data-en="Location">
                                Địa điểm
                            </small>

                            <strong>
                                Việt Nam
                            </strong>

                        </span>

                    </div>

                </div>


                <div class="contact-socials">

                    <a href="#" target="_blank">
                        GitHub
                    </a>

                    <a href="#" target="_blank">
                        LinkedIn
                    </a>

                    <a href="#" target="_blank">
                        Facebook
                    </a>

                </div>

            </div>



            {{-- RIGHT FORM --}}
            <div class="contact-form-card reveal reveal-delay">

                <div class="contact-form-card__heading">

                    <h2 data-vi="Gửi tin nhắn" data-en="Send a message">
                        Gửi tin nhắn
                    </h2>


                    <p data-vi="Tôi thường phản hồi trong thời gian sớm nhất có thể."
                        data-en="I usually respond as soon as possible.">
                        Tôi thường phản hồi trong thời gian
                        sớm nhất có thể.
                    </p>

                </div>


                @if(session('success'))

                <div class="form-alert form-alert--success" id="contactSuccess">
                    {{ session('success') }}
                </div>

                @endif


                <form action="{{ route('contact.store') }}" method="POST" class="contact-form" id="contactForm">

                    @csrf


                    <div class="contact-form__row">

                        <div class="form-field">

                            <label for="name">

                                <span data-vi="Họ và tên" data-en="Name">
                                    Họ và tên
                                </span>

                                <span>*</span>

                            </label>


                            <input type="text" id="name" name="name" value="{{ old('name') }}" autocomplete="name"
                                placeholder="Trần Văn A">


                            @error('name')

                            <small class="field-error">
                                {{ $message }}
                            </small>

                            @enderror

                        </div>


                        <div class="form-field">

                            <label for="email">

                                Email

                                <span>*</span>

                            </label>


                            <input type="email" id="email" name="email" value="{{ old('email') }}" autocomplete="email"
                                placeholder="hello@example.com">


                            @error('email')

                            <small class="field-error">
                                {{ $message }}
                            </small>

                            @enderror

                        </div>

                    </div>



                    <div class="contact-form__row">

                        <div class="form-field">

                            <label for="phone">

                                <span data-vi="Số điện thoại" data-en="Phone">
                                    Số điện thoại
                                </span>

                            </label>


                            <input type="text" id="phone" name="phone" value="{{ old('phone') }}" autocomplete="tel"
                                placeholder="09xx xxx xxx">


                            @error('phone')

                            <small class="field-error">
                                {{ $message }}
                            </small>

                            @enderror

                        </div>


                        <div class="form-field">

                            <label for="subject">

                                <span data-vi="Chủ đề" data-en="Subject">
                                    Chủ đề
                                </span>

                            </label>


                            <input type="text" id="subject" name="subject" value="{{ old('subject') }}"
                                placeholder="Website doanh nghiệp">


                            @error('subject')

                            <small class="field-error">
                                {{ $message }}
                            </small>

                            @enderror

                        </div>

                    </div>



                    <div class="form-field">

                        <label for="message">

                            <span data-vi="Nội dung" data-en="Message">
                                Nội dung
                            </span>

                            <span>*</span>

                        </label>


                        <textarea id="message" name="message" rows="7"
                            placeholder="Bạn có thể mô tả ngắn về dự án, yêu cầu và thời gian dự kiến...">{{ old('message') }}</textarea>


                        <div class="field-footer">

                            @error('message')

                            <small class="field-error">
                                {{ $message }}
                            </small>

                            @else

                            <span></span>

                            @enderror


                            <small class="message-count" id="messageCount">
                                0 / 5000
                            </small>

                        </div>

                    </div>



                    <button type="submit" class="contact-submit">

                        <span data-vi="Gửi tin nhắn" data-en="Send message">
                            Gửi tin nhắn
                        </span>


                        <svg viewBox="0 0 24 24">
                            <path d="M22 2 11 13" />
                            <path d="m22 2-7 20-4-9-9-4Z" />
                        </svg>

                    </button>

                </form>

            </div>

        </div>

    </div>

</section>


@endsection