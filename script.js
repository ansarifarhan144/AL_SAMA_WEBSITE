console.log("JS running");

// Navbar Scroll Effect
// const navbar = document.querySelector('.navbar');
// if (navbar) {
//   window.addEventListener('scroll', () => {
//     if (window.scrollY > 50) {
//       navbar.classList.add('scrolled');
//     } else {
//       navbar.classList.remove('scrolled');
//     }
//   });
// }


/* =====================
   MOBILE MENU TOGGLE
===================== */
function initMobileMenu() {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    });

    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("active") &&
        !mobileMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        mobileMenu.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    });
  }
}

initMobileMenu();

/* ======================
   HERO INTERACTIVE ANIMATION
====================== */
const heroSection = document.querySelector(".hero");
const bgSlides = document.querySelectorAll(".hero-bg-layer img");
const mainSlides = document.querySelectorAll(".hero-main-layer img");
const heroTextEl = document.querySelector(".hero-text");
const goldSpan = document.querySelector(".gold-segment");
const cyanSpan = document.querySelector(".cyan-segment");

let slideIndex = 0;
let slideInterval;
let typingInterval;

const GOLD_TEXT = "Crafting Signs";
const CYAN_TEXT = "That Define Spaces";

function startHeroAnimation() {
  // Reset Slides
  slideIndex = 0;

  // Reset both layers
  [bgSlides, mainSlides].forEach(slides => {
    if (slides.length) {
      slides.forEach((img, i) => {
        img.classList.remove("active");
        if (i === 0) img.classList.add("active");
      });
    }
  });

  // Reset Text State
  if (heroTextEl) {
    heroTextEl.classList.remove("hidden");
    heroTextEl.classList.remove("visible");
    if (goldSpan) goldSpan.textContent = "";
    if (cyanSpan) cyanSpan.textContent = "";

    // Trigger Fade In
    setTimeout(() => heroTextEl.classList.add("visible"), 100);

    // Typewriting Logic
    let charIdx = 0;
    function typeGold() {
      if (goldSpan && charIdx < GOLD_TEXT.length) {
        goldSpan.textContent += GOLD_TEXT[charIdx];
        charIdx++;
        typingInterval = setTimeout(typeGold, 70);
      } else {
        charIdx = 0;
        setTimeout(typeCyan, 200);
      }
    }

    function typeCyan() {
      if (cyanSpan && charIdx < CYAN_TEXT.length) {
        cyanSpan.textContent += CYAN_TEXT[charIdx];
        charIdx++;
        typingInterval = setTimeout(typeCyan, 70);
      } else {
        // Start Slideshow after typing begins/ends
        startHeroSlideshow();
      }
    }

    typeGold();
  } else {
    // If no text element (fallback), just start slides
    startHeroSlideshow();
  }
}

function startHeroSlideshow() {
  if (slideInterval) clearInterval(slideInterval);

  slideInterval = setInterval(() => {
    // Remove active from current
    if (bgSlides.length > slideIndex) bgSlides[slideIndex].classList.remove("active");
    if (mainSlides.length > slideIndex) mainSlides[slideIndex].classList.remove("active");

    // Fade out text after the first slide transition starts
    if (slideIndex === 0 && heroTextEl) {
      heroTextEl.classList.add("hidden");
    }

    // Next index (assuming both lists are same length)
    const totalSlides = mainSlides.length || bgSlides.length;
    if (totalSlides > 0) {
      slideIndex = (slideIndex + 1) % totalSlides;

      if (bgSlides.length > slideIndex) bgSlides[slideIndex].classList.add("active");
      if (mainSlides.length > slideIndex) mainSlides[slideIndex].classList.add("active");
    }
  }, 5000);
}

function stopHeroAnimation() {
  if (slideInterval) clearInterval(slideInterval);
  if (typingInterval) clearTimeout(typingInterval);
  heroTextEl.classList.remove("visible");
  heroTextEl.classList.remove("hidden");
  goldSpan.textContent = "";
  cyanSpan.textContent = "";
}

if (heroSection && heroTextEl) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startHeroAnimation();
      } else {
        stopHeroAnimation();
      }
    });
  }, { threshold: 0.3 });

  heroObserver.observe(heroSection);
}

/* ======================
   SPLIT TEXT ANIMATION
====================== */
const splitTexts = document.querySelectorAll(".split-text");

if (splitTexts.length) {
  const splitObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const el = entry.target;

        if (!el.dataset.built) {
          const text = el.textContent.trim();
          el.innerHTML = text
            .split(" ")
            .map(word => `<span><em>${word}</em></span>`)
            .join(" ");
          el.dataset.built = "true";
        }

        const ems = el.querySelectorAll("em");

        if (entry.isIntersecting) {
          ems.forEach((em, i) => {
            em.style.transition = "transform 0.9s ease";
            em.style.transitionDelay = `${i * 0.08}s`;
            em.style.transform = "translateY(0)";
          });
        } else {
          ems.forEach(em => {
            em.style.transition = "none";
            em.style.transform = "translateY(120%)";
          });
        }
      });
    },
    { threshold: 0.6 }
  );

  splitTexts.forEach(el => splitObserver.observe(el));
}

/* ======================
   REFERENCE IMAGES
====================== */
const referenceItems = document.querySelectorAll(".reference-item");

if (referenceItems.length) {
  const toggleReferenceItems = () => {
    referenceItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.9;

      if (rect.top < triggerPoint && rect.bottom > 0) {
        item.classList.add("show");
      } else {
        item.classList.remove("show");
      }
    });
  };

  let referenceItemsTicking = false;
  const throttledReferenceItems = () => {
    if (!referenceItemsTicking) {
      window.requestAnimationFrame(() => {
        toggleReferenceItems();
        referenceItemsTicking = false;
      });
      referenceItemsTicking = true;
    }
  };

  window.addEventListener("scroll", throttledReferenceItems);
  window.addEventListener("load", toggleReferenceItems);
}

/* ======================
   SERVICES CARD
====================== */
const serviceCards = document.querySelectorAll(".service-card");

if (serviceCards.length) {
  const toggleServiceCards = () => {
    serviceCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.85;

      if (rect.top < triggerPoint && rect.bottom > 0) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });
  };

  let serviceCardsTicking = false;
  const throttledServiceCards = () => {
    if (!serviceCardsTicking) {
      window.requestAnimationFrame(() => {
        toggleServiceCards();
        serviceCardsTicking = false;
      });
      serviceCardsTicking = true;
    }
  };

  window.addEventListener("scroll", throttledServiceCards);
  window.addEventListener("load", toggleServiceCards);
}

/* =====================
   SERVICE IMAGE LIGHTBOX
===================== */
const lightbox = document.getElementById("serviceLightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector(".lightbox-image");
  const btnClose = lightbox.querySelector(".lightbox-close");
  const btnNext = lightbox.querySelector(".lightbox-next");
  const btnPrev = lightbox.querySelector(".lightbox-prev");

  let activeImages = [];
  let currentIndex = 0;

  document.querySelectorAll(".service-images").forEach(group => {
    const images = Array.from(group.querySelectorAll("img"));

    images.forEach((img, index) => {
      img.addEventListener("click", () => {
        activeImages = images;
        currentIndex = index;
        openLightbox();
      });
    });
  });

  function openLightbox() {
    lightbox.classList.add("show");
    updateLightboxImage();
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    const mobileMenu = document.querySelector(".mobile-menu");
    if (mobileMenu) mobileMenu.classList.remove("active");
  }

  function updateLightboxImage() {
    const img = activeImages[currentIndex];
    lightboxImg.src = img.src;

    const caption = lightbox.querySelector(".lightbox-caption");
    if (caption) caption.textContent = img.alt || "";
  }

  btnNext.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % activeImages.length;
    updateLightboxImage();
  });

  btnPrev.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
    updateLightboxImage();
  });

  function closeLightbox() {
    lightbox.classList.remove("show");
    lightboxImg.src = "";
    document.body.style.overflow = "";
    document.body.classList.remove("lightbox-open");
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      setTimeout(() => {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }

  btnClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % activeImages.length;
      updateLightboxImage();
    }

    if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
      updateLightboxImage();
    }

    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener("touchstart", (e) => {
    if (!lightbox.classList.contains("show")) return;
    touchStartX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener("touchend", (e) => {
    if (!lightbox.classList.contains("show")) return;
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < 50) return;

    if (swipeDistance < 0) {
      currentIndex = (currentIndex + 1) % activeImages.length;
      updateLightboxImage();
    } else {
      currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
      updateLightboxImage();
    }
  }
}

/* ======================
   ABOUT STORY FADE-IN
====================== */
const aboutStory = document.querySelector(".about-story");

if (aboutStory) {
  const aboutObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutStory.classList.add("show");
        } else {
          aboutStory.classList.remove("show");
        }
      });
    },
    { threshold: 0.25 }
  );

  aboutObserver.observe(aboutStory);
}

/* ======================
   CONTACT FADE-IN
====================== */
const contactSection = document.querySelector("#contact");

if (contactSection) {
  const contactObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          contactSection.classList.add("show");
        } else {
          contactSection.classList.remove("show");
        }
      });
    },
    { threshold: 0.25 }
  );

  contactObserver.observe(contactSection);
}

/* ======================
   CONTACT INFO SECTION
====================== */
const contactInfoSection = document.querySelector(".contact-info-section");
const contactCards = document.querySelectorAll(".contact-card");
const contactBlocks = document.querySelectorAll(".contact-block");

if (contactInfoSection) {
  const infoObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          contactInfoSection.classList.add("show");

          contactCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.15}s`;
            card.classList.add("show");
          });

          contactBlocks.forEach((block, index) => {
            block.style.transitionDelay = `${index * 0.15}s`;
            block.classList.add("show");
          });
        } else {
          contactInfoSection.classList.remove("show");

          contactCards.forEach(card => {
            card.classList.remove("show");
            card.style.transitionDelay = "0s";
          });

          contactBlocks.forEach(block => {
            block.classList.remove("show");
            block.style.transitionDelay = "0s";
          });
        }
      });
    },
    { threshold: 0.2 }
  );

  infoObserver.observe(contactInfoSection);
}

/* ======================
   SERVICES PAGE ANIMATION
====================== */
const animatedItems = document.querySelectorAll(".animate-on-scroll");

if (animatedItems.length) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedItems.forEach(item => observer.observe(item));
}

/* ======================
   VIDEO SHOWCASE - REDESIGNED
====================== */
const showcaseSection = document.querySelector(".video-showcase");
const videos = showcaseSection ? Array.from(showcaseSection.querySelectorAll("video")) : [];
const dotsContainer = showcaseSection ? showcaseSection.querySelector(".video-dots") : null;
const prevBtn = showcaseSection ? showcaseSection.querySelector(".video-prev") : null;
const nextBtn = showcaseSection ? showcaseSection.querySelector(".video-next") : null;

let currentVideo = 0;
let isInView = false;

if (showcaseSection && videos.length) {
  videos.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "video-dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => switchVideo(index));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function switchVideo(index) {
    videos[currentVideo].pause();
    videos[currentVideo].classList.remove("active");
    dots[currentVideo].classList.remove("active");

    currentVideo = index;

    videos[currentVideo].classList.add("active");
    dots[currentVideo].classList.add("active");

    if (isInView) {
      videos[currentVideo].play().catch(() => { });
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      switchVideo((currentVideo - 1 + videos.length) % videos.length);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      switchVideo((currentVideo + 1) % videos.length);
    });
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        isInView = entry.isIntersecting;
        if (isInView) {
          videos[currentVideo].play().catch(() => { });
        } else {
          videos.forEach(v => v.pause());
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(showcaseSection);

  let startX = 0;

  showcaseSection.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  showcaseSection.addEventListener("touchend", e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) < 50) return;

    if (diff < 0) {
      switchVideo((currentVideo + 1) % videos.length);
    } else {
      switchVideo((currentVideo - 1 + videos.length) % videos.length);
    }
  });

  // AUTO-PLAY SEQUENCING
  videos.forEach((video, index) => {
    video.addEventListener('ended', () => {
      switchVideo((index + 1) % videos.length);
    });
  });
}

/* ======================
   GENERIC SCROLL ANIMATIONS
====================== */
const scrollAnimateObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      // Facultative: remove show if you want elements to re-animate
      // entry.target.classList.remove("show");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".animate-on-scroll").forEach(el => {
  scrollAnimateObserver.observe(el);
});


/* ======================
   INFINITE MARQUEE DYNAMIC CLONE
====================== */
document.addEventListener('DOMContentLoaded', () => {
  const tracks = document.querySelectorAll('.marquee-track');

  tracks.forEach(track => {
    if (track.getAttribute('data-cloned') === 'true') return;

    const content = track.innerHTML;
    track.innerHTML = content + content;
    track.setAttribute('data-cloned', 'true');
  });
});
