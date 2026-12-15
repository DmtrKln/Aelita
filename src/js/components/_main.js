const bookNow = document.querySelector(".bunnert__book-now");

document.addEventListener("click", (events) => {
  if (!bookNow) return;
  const bunnertBookBtn = events.target.closest(".bunnert__book-btn");
  if (bunnertBookBtn) {
    bookNow.classList.toggle("active");
  } else if (!events.target.closest(".bunnert__book-now")) {
    bookNow.classList.remove("active");
  }
});

const closeAllDropdowns = () => {
  document
    .querySelectorAll(".bunnert__dropdown.active")
    .forEach((d) => d.classList.remove("active"));
  document
    .querySelectorAll(".bunnert__book-now-column.open")
    .forEach((c) => c.classList.remove("open"));
};

document.querySelectorAll(".bunnert__book-now-column").forEach((column) => {
  const trigger = column.querySelector(".bunnert__field");
  const dropdown = column.querySelector(".bunnert__dropdown");
  const valueSpan = trigger?.querySelector("span");
  if (!trigger || !dropdown) return;

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.contains("active");
    closeAllDropdowns();
    if (!isOpen) {
      dropdown.classList.add("active");
      column.classList.add("open");
    }
  });

  dropdown.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    const day = e.target.closest(".bunnert__calendar-day");

    if (li) {
      const text = li.querySelector("span")?.textContent.trim();
      if (text && valueSpan) valueSpan.textContent = text;
      dropdown
        .querySelectorAll("li")
        .forEach((x) => x.classList.remove("selected"));
      li.classList.add("selected");
      closeAllDropdowns();
    } else if (day) {
      const text = day.getAttribute("data-date");
      if (text && valueSpan) valueSpan.textContent = text;
      dropdown
        .querySelectorAll(".bunnert__calendar-day")
        .forEach((x) => x.classList.remove("selected"));
      day.classList.add("selected");
      closeAllDropdowns();
    }
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".bunnert__book-now-column")) {
    closeAllDropdowns();
  }
});

const doctorsSlider = document.querySelector(".doctors__slider");

if (doctorsSlider && window.Swiper) {
  const mobile = window.matchMedia("(max-width: 576px)");

  const syncDoctorsSlider = () => {
    if (!mobile.matches) {
      doctorsSlider.swiper?.destroy(true, true);
      return;
    }

    if (doctorsSlider.swiper) return;

    new window.Swiper(".doctors__slider", {
      a11y: { enabled: false },
      cssMode: true,
      spaceBetween: 12,
      slidesPerView: 1,
      loop: true,
      autoHeight: true,
      pagination: {
        el: ".doctors__pagination",
        bulletElement: "button",
        clickable: true,
      },
      on: {
        slideChange(swiper) {
          swiper.updateAutoHeight();
        },
        resize(swiper) {
          swiper.updateAutoHeight();
        },
      },
    });
  };

  mobile.addEventListener("change", syncDoctorsSlider);
  syncDoctorsSlider();
}

const faqItems = [...document.querySelectorAll(".faq details")];
const faqAnimations = new WeakMap();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeQuestion = faqItems.find((details) => details.open);

const animateQuestion = (details, open) => {
  const summary = details.querySelector("summary");
  const startHeight = details.getBoundingClientRect().height;
  const startFontSize = getComputedStyle(summary).fontSize;

  faqAnimations.get(details)?.forEach((animation) => animation.cancel());
  details.open = open;
  const endHeight = details.getBoundingClientRect().height;
  const endFontSize = getComputedStyle(summary).fontSize;

  if (
    reducedMotion.matches ||
    (startHeight === endHeight && startFontSize === endFontSize)
  ) {
    faqAnimations.delete(details);
    return;
  }

  details.open = true;
  const timing = { duration: 250, easing: "ease-in-out", fill: "both" };
  const heightAnimation = details.animate(
    [
      { height: `${startHeight}px`, overflow: "hidden" },
      { height: `${endHeight}px`, overflow: "hidden" },
    ],
    timing,
  );
  const animations = [heightAnimation];

  if (startFontSize !== endFontSize) {
    animations.push(
      summary.animate(
        [{ fontSize: startFontSize }, { fontSize: endFontSize }],
        timing,
      ),
    );
  }
  faqAnimations.set(details, animations);

  heightAnimation.onfinish = () => {
    if (faqAnimations.get(details) !== animations) return;

    details.open = open;
    faqAnimations.delete(details);
    animations.forEach((animation) => animation.cancel());
  };
};

faqItems.forEach((details) => {
  details.removeAttribute("name");

  details.querySelector("summary").addEventListener("click", (event) => {
    event.preventDefault();
    const previous = activeQuestion;
    const open = previous !== details;
    activeQuestion = open ? details : undefined;

    if (previous && open) animateQuestion(previous, false);
    animateQuestion(details, open);
  });
});

window.Fancybox?.bind("[data-fancybox]", {
  Thumbs: {
    autoStart: false,
  },
});

const mobile = window.matchMedia("(max-width: 576px)");
const sliders = document.querySelectorAll(
  ".concerns__slider, .directions__slider, .reviews__slider, .vacancies__slider",
);

const syncSliders = () => {
  sliders.forEach((slider) => {
    const pagination = slider.querySelector(".swiper-pagination");

    if (!mobile.matches) {
      slider.swiper?.destroy(true, true);
      pagination?.replaceChildren();
      return;
    }

    if (slider.swiper || !window.Swiper) return;

    new window.Swiper(slider, {
      a11y: { enabled: false },
      cssMode: true,
      spaceBetween: slider.matches(".vacancies__slider") ? 24 : 12,
      slidesPerView: 1,
      loop: true,
      pagination: {
        el: pagination,
        bulletElement: "button",
        clickable: true,
        dynamicBullets: slider.matches(".concerns__slider"),
      },
    });

    slider.querySelectorAll(".swiper-slide-duplicate[id]").forEach((slide) => {
      slide.removeAttribute("id");
    });
  });
};

mobile.addEventListener("change", syncSliders);
syncSliders();

const booking = document.querySelector(".booking__form");
const contactOptions = booking?.querySelector(".booking__contact");

contactOptions?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  contactOptions.querySelector("button.active")?.classList.remove("active");
  button.classList.add("active");
  booking.elements.contact.value = button.value;
});

booking?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = booking.querySelector(".booking__status");
  status.textContent = "Отправка через сайт пока недоступна.";
  status.hidden = false;
});
