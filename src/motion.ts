import { walkthrough } from "./camera";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const media = gsap.matchMedia();
  const contact = document.querySelector<HTMLElement>("#contact")!;
  const garden = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        contact.classList.add("nearby");
        garden.disconnect();
      }
    },
    { rootMargin: "1200px 0px" },
  );
  garden.observe(contact);
  // Leave the exhibit in flow where a fixed reading stage cannot fit.
  media.add(
    "(prefers-reduced-motion: no-preference) and (min-height: 540px)",
    walkthrough,
  );
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".copy > *", {
      y: 12,
      opacity: 0.55,
      duration: 0.7,
      stagger: 0.09,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  });
  // Each layer travels a small fixed distance regardless of document height.
  media.add(
    {
      mobile: "(max-width:800px)",
      desktop: "(min-width:801px)",
      motion: "(prefers-reduced-motion:no-preference)",
    },
    (ctx) => {
      if (!ctx.conditions?.motion) return;
      const mobile = ctx.conditions.mobile;
      const hero = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: mobile ? 0.36 : 0.25,
        },
      });
      hero
        .to(".foreground", { x: mobile ? -1 : -6, y: mobile ? 1 : 3 }, 0)
        .to(".scene", { scale: mobile ? 0.996 : 0.987 }, 0)
        .to(".architecture", { y: mobile ? 2 : 8 }, 0);
      gsap.to(".lintel", {
        scaleY: mobile ? 1.06 : 1.18,
        scaleX: 1.015,
        ease: "sine.inOut",
        scrollTrigger: {
          trigger: ".lintel",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.3,
        },
      });
    },
  );
  return () => {
    garden.disconnect();
    media.revert();
  };
}
