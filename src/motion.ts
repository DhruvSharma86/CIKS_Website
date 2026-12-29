import { walkthrough, connectRooms } from "./camera";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const media = gsap.matchMedia();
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
    connectRooms();
    gsap.to(".foreground", {
      xPercent: () => (innerWidth < 741 ? -0.5 : -2),
      yPercent: 1,
      scrollTrigger: {
        trigger: ".hero",
        scrub: true,
        invalidateOnRefresh: true,
      },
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
  });
  return () => media.revert();
}
