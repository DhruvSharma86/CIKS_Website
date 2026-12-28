import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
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
    const passage = document.querySelector<HTMLElement>(".passage")!;
    const facade = passage.querySelector<HTMLElement>(".facade")!;
    const sticky = () => "top " + getComputedStyle(facade).top;
    const doors = gsap.timeline({
      scrollTrigger: {
        trigger: passage,
        start: sticky,
        end: () => "+=" + (passage.offsetHeight - facade.offsetHeight),
        scrub: true,
      },
    });
    doors
      .fromTo(
        ".left-door",
        { rotationY: 0 },
        { rotationY: 91, ease: "none" },
        0,
      )
      .fromTo(
        ".right-door",
        { rotationY: 0 },
        { rotationY: -91, ease: "none" },
        0,
      )
      .from(".alcove", { scale: 0.84, opacity: 0.5 }, 0);
    gsap.from(".gateway", {
      scale: 0.89,
      scrollTrigger: {
        trigger: passage,
        start: "top bottom",
        end: sticky,
        scrub: true,
      },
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
  });
  return () => media.revert();
}
