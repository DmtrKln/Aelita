const profileSliders = document.querySelectorAll(".spec-slider");

if (profileSliders.length && window.Swiper) {
  const narrow = window.matchMedia("(max-width: 768px)");

  const syncProfileSliders = () => {
    profileSliders.forEach((slider) => {
      const procedures = slider.matches(".spec-procedures__slider");
      const desktopSlider = procedures || slider.matches(".spec-reviews__slider");

      if (!desktopSlider && !narrow.matches) {
        slider.swiper?.destroy(true, true);
        slider.querySelector(".swiper-pagination").replaceChildren();
        return;
      }

      if (slider.swiper) return;

      new window.Swiper(slider, {
        cssMode: true,
        slidesPerView: "auto",
        spaceBetween: slider.matches(".spec-documents__slider") ? 20 : 10,
        loop: desktopSlider,
        a11y: { enabled: false },
        breakpoints: {
          769: { slidesPerView: 2, spaceBetween: 24 },
          1025: {
            slidesPerView: procedures ? 3 : 2,
            spaceBetween: procedures ? 20 : 24,
          },
        },
        pagination: {
          el: slider.querySelector(".swiper-pagination"),
          bulletElement: "button",
          clickable: true,
        },
      });
    });
  };

  narrow.addEventListener("change", syncProfileSliders);
  syncProfileSliders();
}
