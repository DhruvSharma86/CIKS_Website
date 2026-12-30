import { lightweight } from "./quality";
import { walkthrough } from "./camera";
import { scrollTiming } from "./data/animation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function startMotion() {
  const media = gsap.matchMedia();
  const board = document.querySelector<HTMLElement>(".chess-section")!;
  const contact = document.querySelector<HTMLElement>("#garden")!;
  const upcoming = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target === board) {
          if (board.closest(".guided")) continue;
          board.closest<HTMLElement>(".passage")!.dataset.board = "";
        } else entry.target.classList.add("nearby");
        upcoming.unobserve(entry.target);
      }
    },
    { rootMargin: "1200px 0px" },
  );
  upcoming.observe(contact);
  upcoming.observe(board);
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
      const mobile = lightweight || ctx.conditions.mobile;
      const downLag = mobile
        ? scrollTiming.downMobileScrub
        : scrollTiming.downScrub;
      const upLag = mobile ? scrollTiming.upMobileScrub : scrollTiming.upScrub;
      const hero = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: downLag,
        },
      });
      hero
        .to(".foreground", { x: mobile ? -1 : -6, y: mobile ? 1 : 3 }, 0)
        .to(".scene", { scale: mobile ? 0.996 : 0.987 }, 0)
        .to(".architecture", { y: mobile ? 2 : 8 }, 0);
      const lintel = gsap.to(".lintel", {
        scaleY: mobile ? 1.06 : 1.18,
        scaleX: 1.015,
        ease: "sine.inOut",
        scrollTrigger: {
          trigger: ".lintel",
          start: "top bottom",
          end: "bottom top",
          scrub: downLag,
        },
      });
      let lastY = scrollY;
      let goingDown = true;
      const onScroll = () => {
        const y = scrollY;
        if (Math.abs(y - lastY) < 1) return;
        const down = y > lastY;
        lastY = y;
        if (down === goingDown) return;
        goingDown = down;
        const lag = down ? downLag : upLag;
        hero.scrollTrigger?.getTween()?.duration(lag);
        lintel.scrollTrigger?.getTween()?.duration(lag);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    },
  );
  return () => {
    upcoming.disconnect();
    media.revert();
  };
}
