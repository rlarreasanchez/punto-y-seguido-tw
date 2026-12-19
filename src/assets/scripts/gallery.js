import Swiper from "swiper";
import { A11y, Navigation, Pagination } from "swiper/modules";

/**
 * Galería de la portada con Swiper. Sin autoplay (WCAG 2.2.2): avanza solo
 * cuando la persona usa los botones, los puntos, el teclado o el gesto táctil.
 */
export function initGallery() {
  const gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  new Swiper(gallery.querySelector("[data-gallery-viewport]"), {
    modules: [A11y, Navigation, Pagination],
    // Swiper localiza el contenedor y las diapositivas por clase: se le pasan
    // utilidades de Tailwind en lugar de las clases de swiper.css
    wrapperClass: "flex",
    slideClass: "shrink-0",
    slidesPerView: 1.12,
    spaceBetween: 16,
    speed: reducedMotion ? 0 : 500,
    breakpoints: {
      768: { slidesPerView: 2.1, spaceBetween: 24 },
      1024: { slidesPerView: 2.6, spaceBetween: 32 },
    },
    navigation: {
      prevEl: gallery.querySelector("[data-gallery-prev]"),
      nextEl: gallery.querySelector("[data-gallery-next]"),
    },
    pagination: {
      el: gallery.querySelector("[data-gallery-pagination]"),
      clickable: true,
      // El punto es pequeño, pero el botón conserva un área táctil de 24 px (WCAG 2.5.8).
      // El punto activo se marca con aria-current, que añade el módulo A11y.
      renderBullet: (_index, className) =>
        `<button type="button" class="${className} size-6 cursor-pointer border-0 p-0 [background:radial-gradient(circle,var(--color-ink-soft)_0_4px,transparent_5px)] aria-[current=true]:[background:radial-gradient(circle,var(--color-coral)_0_6px,transparent_7px)] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-brand"></button>`,
    },
    a11y: {
      containerMessage: "Galería de imágenes",
      containerRoleDescriptionMessage: "carrusel",
      itemRoleDescriptionMessage: "imagen",
      slideLabelMessage: "Imagen {{index}} de {{slidesLength}}",
      prevSlideMessage: "Imagen anterior",
      nextSlideMessage: "Imagen siguiente",
      firstSlideMessage: "Esta es la primera imagen",
      lastSlideMessage: "Esta es la última imagen",
      paginationBulletMessage: "Ir a la imagen {{index}}",
    },
  });
}
