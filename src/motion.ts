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
    gsap.to(".architecture", {
      yPercent: 3,
      scrollTrigger: {
        trigger: ".hero",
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
