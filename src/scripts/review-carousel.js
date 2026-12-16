export const initReviewCarousels = () => {
  const carousels = document.querySelectorAll('.review-carousel, .review-quotes-carousel');
  if (!carousels.length) return;

  Promise.all([
    import('https://cdn.jsdelivr.net/npm/swiper@11/swiper.min.mjs'),
    import('https://cdn.jsdelivr.net/npm/swiper@11/modules/navigation.min.mjs'),
    import('https://cdn.jsdelivr.net/npm/swiper@11/modules/pagination.min.mjs'),
  ]).then(([{ default: Swiper }, { default: Navigation }, { default: Pagination }]) => {
    carousels.forEach((carousel) => {
      const sliderEl = carousel.querySelector('.review-slider, .review-slider2, .review-quotes-slider');
      if (!sliderEl || sliderEl.swiper) return;

      new Swiper(sliderEl, {
        modules: [Navigation, Pagination],
        slidesPerView: 1,
        spaceBetween: 16,
        loop: true,
        speed: 450,
        watchOverflow: true,
        navigation: {
          prevEl: carousel.querySelector('.review-carousel-prev'),
          nextEl: carousel.querySelector('.review-carousel-next'),
        },
        pagination: {
          el: carousel.querySelector('.swiper-pagination'),
          clickable: true,
        },
        breakpoints: {
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        },
      });
    });
  });
};
