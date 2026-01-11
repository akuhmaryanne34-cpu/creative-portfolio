
 document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     GSAP HERO
  ========================= */
  gsap.from(".gsap-intro", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    ease: "power3.out",
  });

  gsap.from(".gsap-title", {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    delay: 0.6,
    ease: "power4.out",
  });

  gsap.from(".gsap-desc", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 1.2,
    ease: "power3.out",
  });

  gsap.from(".gsap-btn", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 1.5,
    ease: "power3.out",
  });

  /* =========================
     SERVICES
  ========================= */
  gsap.from(".service-item", {
    y: 20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    delay: 1.7,
    ease: "power3.out",
  });

  /* =========================
     TESTIMONIALS
  ========================= */
  gsap.from(".testimonial-label", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
  });

  gsap.from(".testimonial-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power4.out",
  });

  gsap.from(".testimonial-description", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.4,
    ease: "power3.out",
  });

  gsap.from(".testimonial-card", {
    y: 40,
    opacity: 0,
    duration: 0.9,
    stagger: 0.2,
    delay: 0.6,
    ease: "power3.out",
  });

  /* =========================
     SCROLL TO TOP (FIXED)
  ========================= */
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (!scrollTopBtn) return;

  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("show", window.scrollY > 200);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});