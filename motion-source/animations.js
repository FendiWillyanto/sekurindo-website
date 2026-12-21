import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, hover, press } from "motion";
import Lenis from "lenis";

function start() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.context(() => {
    const hero = document.querySelector("main .home-hero, main .page-hero, main .blog-intro, main .contact-form-section, main .certifications-section");
    if (hero) {
      const items = hero.querySelectorAll("h1, .hero-inner > .primary-button, .page-hero .container > p");
      if (items.length) gsap.fromTo(items, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: .75, stagger: .12, ease: "power3.out", clearProps: "opacity,transform"
      });
    }

    const targets = [...document.querySelectorAll("main h2, main .value-item, main .overview-card, main .service-card, main .certification-card, main .blog-post-card, main .detail-image, main .cleaning-detail-image, main .sdm-detail-image, main .iso-home-image")];
    targets.filter(el => !el.parentElement.closest(".value-item,.overview-card,.service-card,.certification-card,.blog-post-card")).forEach(el => {
      // Keep already visible content visible, including when restored by the browser.
      if (el.getBoundingClientRect().top < window.innerHeight * .90) return;
      gsap.fromTo(el, { opacity: .15, y: 22 }, {
        opacity: 1, y: 0, duration: .64, ease: "power2.out", clearProps: "opacity,transform",
        scrollTrigger: { trigger: el, start: "top 93%", once: true }
      });
    });
  });

  // Animate dedicated interactive elements independently of GSAP reveal targets.
  const buttons = [...document.querySelectorAll(".primary-button,.outline-button,.header-cta,.dark-button,.menu-toggle,.read-more")].filter(el => !el.closest("a.overview-card"));
  const controls = new Map();
  const move = (el, scale) => {
    controls.get(el)?.stop();
    controls.set(el, animate(el, { scale }, { duration: .18, ease: "easeOut" }));
  };
  const cancelHover = buttons.length ? hover(buttons, el => {
    move(el, 1.025);
    return () => move(el, 1);
  }) : () => {};
  const cancelPress = buttons.length ? press(buttons, el => {
    move(el, .97);
    return () => move(el, 1);
  }) : () => {};

  // Native touch scrolling keeps mobile and accessibility behavior intact.
  let lenis, tick;
  if (matchMedia("(pointer: fine)").matches && !location.hash) {
    lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: .115,
      prevent: node => !!node.closest(".blog-article-modal, .primary-navigation, textarea, [data-lenis-prevent]") });
    lenis.on("scroll", ScrollTrigger.update);
    tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("sek-smooth-scroll");
  }

  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
  document.fonts?.ready.then(refresh);
  const stop = () => {
    context.revert();
    cancelHover(); cancelPress();
    controls.forEach((animation, el) => { animation.stop(); el.style.removeProperty("transform"); });
    if (tick) gsap.ticker.remove(tick);
    lenis?.destroy();
    document.documentElement.classList.remove("sek-smooth-scroll");
  };
  reduced.addEventListener("change", event => { if (event.matches) stop(); }, { once: true });
  document.documentElement.dataset.sekMotion = "ready";
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
else start();
