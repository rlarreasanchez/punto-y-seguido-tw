/**
 * Marks the current page in the header navigation. Each page declares which one
 * it is with data-page on the body, so it works with or without the .html
 * extension in the URL
 */
export function initNav() {
  const { page } = document.body.dataset;
  const link = document.querySelector(`header a[data-nav="${page}"]`);
  if (!link) return;

  link.setAttribute("aria-current", "page");
}
