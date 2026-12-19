import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

function pointerEffects(signal: AbortSignal) {
  const art = document.querySelector<HTMLElement>(".art");
  const layers = gsap.utils.toArray<HTMLElement>(".sculpture, .drop");
  const moves = layers.map((layer, i) => ({
    x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
    y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
    depth: [17, -30, 45][i],
  }));
  art?.parentElement?.addEventListener(
    "pointermove",
    (e) => {
      const x = e.clientX / innerWidth - 0.5,
        y = e.clientY / innerHeight - 0.5;
      moves.forEach((m) => {
        m.x(x * m.depth);
        m.y(y * m.depth);
      });
    },
    { signal },
  );
  art?.parentElement?.addEventListener(
    "pointerleave",
    () => {
      moves.forEach((m) => {
        m.x(0);
        m.y(0);
      });
    },
    { signal },
  );
  document
    .querySelectorAll<HTMLElement>(".magnetic, .project-visual, .glass")
    .forEach((el) => {
      const cursor = el.querySelector<HTMLElement>(".preview");
      const target = cursor ?? el;
      const xTo = gsap.quickTo(target, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(target, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
      el.addEventListener(
        "pointermove",
        (e) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - r.left,
            y = e.clientY - r.top;
          if (el.classList.contains("glass")) {
            el.style.setProperty("--shine", x + "px " + y + "px");
          } else {
            xTo((x - r.width / 2) * (cursor ? 0.58 : 0.085));
            yTo((y - r.height / 2) * (cursor ? 0.62 : 0.16));
          }
        },
        { signal },
      );
      el.addEventListener(
        "pointerleave",
        () => {
          xTo(0);
          yTo(0);
          el.style.removeProperty("--shine");
        },
        { signal },
      );
    });
}

export function animatePage() {
  const desktop = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const controller = new AbortController();
  const lenis = desktop
    ? new Lenis({ lerp: 0.13, anchors: true, stopInertiaOnNavigate: true })
    : null;
  const tick = (seconds: number) => lenis?.raf(seconds * 1000);
  if (lenis) {
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);
  }
  const ctx = gsap.context(() => {
    if (desktop) pointerEffects(controller.signal);
    gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
      const split = SplitText.create(el, { type: "words" });
      gsap.from(split.words, {
        yPercent: 24,
        opacity: 0,
        duration: 0.62,
        stagger: 0.038,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>(".highlight").forEach((row) => {
      gsap.from(row, {
        opacity: 0,
        y: 16,
        ease: "power3.out",
        duration: 0.68,
        scrollTrigger: { trigger: row, start: "top 95%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        gsap.from(el, {
          clipPath: "inset(5% 0 28% 0)",
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      }
      if (desktop) {
        const photo = el.classList.contains("photo");
        gsap.fromTo(
          el.querySelector(".media"),
          { scale: photo ? 1.12 : 1.05, yPercent: photo ? -3 : 0 },
          {
            scale: photo ? 1.1 : 1,
            yPercent: photo ? 3 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      }
    });
    gsap.utils.toArray<HTMLElement>(".dark").forEach((el) => {
      gsap.from(el, {
        backgroundColor: "#353431",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "top 42%",
          scrub: true,
        },
      });
    });
    if (document.querySelector(".art") && desktop) {
      gsap.to(".art", {
        yPercent: 13,
        scale: 0.94,
        rotation: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  });
  return () => {
    controller.abort();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
