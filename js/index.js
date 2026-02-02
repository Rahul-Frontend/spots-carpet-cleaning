(function () {
  var menuToggle = document.querySelector('.header__menu-toggle');
  var header = document.querySelector('.header');
  var navLinks = header ? header.querySelectorAll('.header__nav-list a') : [];

  function closeMenu() {
    if (header && header.classList.contains('header--open')) {
      header.classList.remove('header--open');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  function openMenu() {
    if (header) {
      header.classList.add('header--open');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }

  if (menuToggle && header) {
    menuToggle.addEventListener('click', function () {
      if (header.classList.contains('header--open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  /* How We Can Help – step selection & image switch */
  var howSteps = document.querySelectorAll('.how__step');
  var howImage = document.getElementById('how-step-image');

  if (howSteps.length && howImage) {
    howSteps.forEach(function (step) {
      step.addEventListener('click', function () {
        var imageSrc = step.getAttribute('data-image');
        if (imageSrc) {
          howImage.src = imageSrc;
          howImage.alt = step.querySelector('.how__step-title') ? step.querySelector('.how__step-title').textContent : 'How we can help';
        }
        howSteps.forEach(function (s) {
          s.classList.remove('how__step--active');
          s.setAttribute('aria-pressed', 'false');
        });
        step.classList.add('how__step--active');
        step.setAttribute('aria-pressed', 'true');
      });
    });
  }

  /* Testimonials slider with autoplay */
  var testimonialsTrack = document.getElementById('testimonials-track');
  var testimonialsDots = document.getElementById('testimonials-dots');
  var testimonialSlides = testimonialsTrack ? testimonialsTrack.querySelectorAll('.testimonials__slide') : [];
  var totalSlides = testimonialSlides.length;
  var currentSlide = 0;
  var autoplayInterval;

  function goToTestimonialSlide(index) {
    if (!testimonialsTrack || totalSlides === 0) return;
    currentSlide = (index + totalSlides) % totalSlides;
    testimonialsTrack.style.transform = 'translateX(-' + currentSlide * 100 + '%)';
    if (testimonialsDots) {
      var dots = testimonialsDots.querySelectorAll('.testimonials__dot');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('testimonials__dot--active', i === currentSlide);
      });
    }
  }

  function nextTestimonialSlide() {
    goToTestimonialSlide(currentSlide + 1);
  }

  function startTestimonialsAutoplay() {
    autoplayInterval = setInterval(nextTestimonialSlide, 5000);
  }

  function stopTestimonialsAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
    }
  }

  if (testimonialsDots && totalSlides > 0) {
    testimonialsDots.querySelectorAll('.testimonials__dot').forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToTestimonialSlide(i);
        stopTestimonialsAutoplay();
        startTestimonialsAutoplay();
      });
    });
    startTestimonialsAutoplay();
    if (testimonialsTrack) {
      testimonialsTrack.addEventListener('mouseenter', stopTestimonialsAutoplay);
      testimonialsTrack.addEventListener('mouseleave', startTestimonialsAutoplay);
    }
  }

  /* FAQ accordion – one open at a time */
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');
    if (!btn || !answer) return;
    if (!item.classList.contains('faq__item--open')) {
      btn.setAttribute('aria-expanded', 'false');
      answer.setAttribute('aria-hidden', 'true');
    } else {
      btn.setAttribute('aria-expanded', 'true');
      answer.setAttribute('aria-hidden', 'false');
    }
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('faq__item--open');
      faqItems.forEach(function (other) {
        other.classList.remove('faq__item--open');
        var otherBtn = other.querySelector('.faq__question');
        var otherAnswer = other.querySelector('.faq__answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
      });
      if (!isOpen) {
        item.classList.add('faq__item--open');
        btn.setAttribute('aria-expanded', 'true');
        answer.setAttribute('aria-hidden', 'false');
      }
    });
  });

  /* Blog slider (blog page) */
  var blogSliderTrack = document.getElementById('blog-slider-track');
  var blogSliderDots = document.getElementById('blog-slider-dots');
  var blogSliderSection = document.getElementById('blog-slider');
  var blogSlides = blogSliderTrack ? blogSliderTrack.querySelectorAll('.blog-slider__slide') : [];
  var blogTotalSlides = blogSlides.length;
  var blogCurrentSlide = 0;
  var blogAutoplayInterval;

  function goToBlogSlide(index) {
    if (!blogSliderTrack || blogTotalSlides === 0) return;
    blogCurrentSlide = (index + blogTotalSlides) % blogTotalSlides;
    blogSliderTrack.style.transform = 'translateX(-' + blogCurrentSlide * 100 + '%)';
    if (blogSliderDots) {
      var dots = blogSliderDots.querySelectorAll('.blog-slider__dot');
      dots.forEach(function (dot, i) {
        var isActive = i === blogCurrentSlide;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }
  }

  function nextBlogSlide() {
    goToBlogSlide(blogCurrentSlide + 1);
  }

  function startBlogAutoplay() {
    blogAutoplayInterval = setInterval(nextBlogSlide, 5000);
  }

  function stopBlogAutoplay() {
    if (blogAutoplayInterval) {
      clearInterval(blogAutoplayInterval);
    }
  }

  if (blogSliderDots && blogTotalSlides > 0) {
    blogSliderDots.querySelectorAll('.blog-slider__dot').forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToBlogSlide(i);
        stopBlogAutoplay();
        startBlogAutoplay();
      });
    });
    startBlogAutoplay();
    if (blogSliderSection && blogSliderTrack) {
      blogSliderSection.addEventListener('mouseenter', stopBlogAutoplay);
      blogSliderSection.addEventListener('mouseleave', startBlogAutoplay);
    }
  }
})();
