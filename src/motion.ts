import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const dispose = walkthrough();
    gsap.from(".copy > *", {
      y: 12,
      opacity: 0.55,
      duration: 0.7,
      stagger: 0.09,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
    // Use a fresh group for each grid row so deep links never wait for earlier entries.
    const groups = new Map<number, HTMLElement[]>();
    document.querySelectorAll<HTMLElement>("[data-enter]").forEach((el) => {
      if (el.closest("#founders li,.domains")) return;
      const row = Math.round(el.getBoundingClientRect().top);
      groups.set(row, [...(groups.get(row) ?? []), el]);
    });
    groups.forEach((els) => {
      gsap.from(els, {
        y: 16,
        opacity: 0.78,
        duration: 0.72,
        stagger: 0.08,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: els[0], start: "top 95%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>(".bay").forEach((bay, i) => {
      gsap.fromTo(
        bay,
        { scale: 1 / (1 + i * 0.48) },
        {
          scale: 1 / (0.56 + i * 0.48),
          ease: "none",
          scrollTrigger: {
            trigger: ".colonnade",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    const depth = (selector: string, trigger: string, vars: gsap.TweenVars) =>
      gsap.to(selector, {
        ...vars,
        ease: "none",
        scrollTrigger: { trigger, scrub: true, invalidateOnRefresh: true },
      });
    depth(".corridor", ".corridor", { "--shift": "3%" });
    depth(".screen", "#astra", { xPercent: -80 });
    depth("#contact .arcade i", "#contact", { scale: 1.08 });
    depth("#heritage .arcade", "#heritage", { yPercent: 4 });
    depth(".foreground", ".hero", {
      xPercent: () => (innerWidth < 741 ? -0.5 : -2),
      yPercent: 1,
    });
    gsap.to(".scene", {
      scale: 0.97,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.utils.toArray<HTMLElement>(".domains li").forEach((panel, i) => {
      gsap.from(panel, {
        x: i % 2 ? 10 : -10,
        opacity: 0.62,
        duration: 0.65,
        scrollTrigger: { trigger: panel, start: "top 95%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("#founders li").forEach((frame, i) => {
      gsap
        .timeline({
          scrollTrigger: { trigger: frame, start: "top 96%", once: true },
        })
        .from(frame.querySelector(".portrait"), {
          opacity: 0.6,
          duration: 0.6,
          delay: (i % 3) * 0.08,
        })
        .from(
          frame.querySelector("h3"),
          { opacity: 0.6, duration: 0.3 },
          "-=.2",
        );
    });
    gsap.to(".architecture", {
      yPercent: () => (innerWidth < 741 ? 1 : 3),
      scrollTrigger: {
        trigger: ".hero",
        invalidateOnRefresh: true,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.from("#heritage", {
      "--pattern": "-24px",
      scrollTrigger: { trigger: "#heritage", scrub: true },
    });
    return dispose;
  });
  return () => media.revert();
}

// Project each plane from its distance to the same forward-moving camera.
// Depth is in units of the starting distance to the entrance.
function project(node: HTMLElement, distance: number, reference = distance) {
  return (travel: number) => {
    const gap = distance - travel;
    node.hidden = gap < 0.055;
    if (!node.hidden) node.style.transform = "scale(" + reference / gap + ")";
  };
}
function walkthrough() {
  const passage = document.querySelector<HTMLElement>(".passage")!;
  const facade = passage.querySelector<HTMLElement>(".facade")!;
  const targets = [".veranda", ".exterior", ".chamber", ".inner-frame"].map(
    (s) => facade.querySelector<HTMLElement>(s)!,
  );
  const [porch, front, hall, frame] = targets;
  const near = project(porch, 0.76);
  const threshold = project(front, 1);
  const room = project(hall, 2.55, 1.35);
  const camera = { z: 0 };
  const paint = () => {
    near(camera.z);
    threshold(camera.z);
    room(camera.z);
    // Columns share the room transform, so apply only the depth difference.
    frame.style.transform =
      "scale(" + ((2.55 - camera.z) / (1.95 - camera.z)) * 0.568 + ")";
  };
  passage.classList.add("guided");
  paint();
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: passage,
      start: () => "top " + getComputedStyle(facade).top,
      end: () => "+=" + (passage.offsetHeight - facade.offsetHeight),
      scrub: true,
    },
  });
  timeline
    .addLabel("establish", 0)
    .addLabel("approach", 0.2)
    .addLabel("open", 0.35)
    .addLabel("cross", 0.65)
    .addLabel("arrive", 0.85)
    .fromTo(
      camera,
      { z: 0 },
      { z: 0.085, immediateRender: false, duration: 0.2, onUpdate: paint },
      "establish",
    )
    .fromTo(
      camera,
      { z: 0.085 },
      { z: 0.24, immediateRender: false, duration: 0.15, onUpdate: paint },
      "approach",
    )
    .fromTo(
      camera,
      { z: 0.24 },
      { z: 0.45, immediateRender: false, duration: 0.3, onUpdate: paint },
      "open",
    )
    .fromTo(
      camera,
      { z: 0.45 },
      { z: 1.03, immediateRender: false, duration: 0.2, onUpdate: paint },
      "cross",
    )
    .fromTo(
      camera,
      { z: 1.03 },
      {
        z: 1.2,
        immediateRender: false,
        duration: 0.115,
        ease: "power1.out",
        onUpdate: paint,
      },
      "arrive",
    )
    .to({}, { duration: 0.035 }, 0.965)
    .fromTo(
      ".left-door",
      { rotationY: 0 },
      { rotationY: 91, duration: 0.3 },
      "open",
    )
    .fromTo(
      ".right-door",
      { rotationY: 0 },
      { rotationY: -91, duration: 0.3 },
      "open",
    )
    .fromTo(
      ".door",
      { "--shade": 0.15 },
      { "--shade": 0.62, duration: 0.3 },
      "open",
    )
    .fromTo(
      ".chamber",
      { filter: "brightness(.68)" },
      { filter: "brightness(1)", duration: 0.26 },
      0.6,
    );
  return () => {
    passage.classList.remove("guided");
    targets.forEach((el) => {
      el.hidden = false;
      el.style.removeProperty("transform");
    });
  };
}
