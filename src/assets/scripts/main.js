/**
 * Import dependencies from node_modules
 * see commented examples below
 */

import AOS from "aos";

import { initCountdown } from "./countdown";
import { initGallery } from "./gallery";
import { initMarquee } from "./marquee";
import { initNav } from "./nav";
import { initPoster } from "./poster";

/**
 * Write any other JavaScript below
 */

AOS.init({
  once: true,
  duration: 700,
  easing: "ease-out-cubic",
  offset: 60,
  disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
});

initCountdown();
initGallery();
initMarquee();
initNav();
initPoster();
