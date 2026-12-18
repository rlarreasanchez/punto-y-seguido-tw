/**
 * Botón de pausa de la cinta de texto de la portada: un contenido que se mueve
 * solo durante más de cinco segundos debe poder detenerse (WCAG 2.2.2)
 */
export function initMarquee() {
  const marquee = document.querySelector("[data-marquee]");
  if (!marquee) return;

  const button = marquee.querySelector("[data-marquee-button]");

  button.addEventListener("click", () => {
    const paused = marquee.toggleAttribute("data-paused");
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute(
      "aria-label",
      paused ? "Reanudar la cinta de texto" : "Pausar la cinta de texto",
    );
  });
}
