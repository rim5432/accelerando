// How a layer draws: one seek path. The timeline only declares the composition's duration; the
// runtime seeks it and then dispatches `hf-seek`, and the layer draws from the event's time alone.
import { FILM } from "/stages/stage2/timing.js";

export function mountLayer(id, paint) {
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: FILM.duration }, 0);
  window.__timelines[id] = tl;
  window.addEventListener("hf-seek", (event) => paint(event.detail.time));
  paint(0);
}
