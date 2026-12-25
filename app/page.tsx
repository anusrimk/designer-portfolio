"use client";

import { useEffect } from "react";
import GridOverlay from "@/components/GridOverlay";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Archive from "@/components/Archive";
import About from "@/components/About";
import LogoStrip from "@/components/LogoStrip";
import Footer from "@/components/Footer";
import { getLenis } from "@/lib/smooth-scroll";

export default function Home() {
  useEffect(() => {
    let disposed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any;
    const cleanupFns: Array<() => void> = [];

    async function initAnimations() {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      // Reduced motion: native scrolling, no parallax/pin travel/morph, and
      // entrances fade without moving. The Archive switches to its stacked
      // layout via the matching media query in globals.css.
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Smooth scrolling (and smooth #anchor links) come from the site-wide
      // Lenis in <SmoothScroll />; keep ScrollTrigger in step with it.
      const lenis = getLenis();
      if (lenis) cleanupFns.push(lenis.on("scroll", ScrollTrigger.update));

      // Is the browser sitting where the URL's #hash put it? Measured before
      // the Archive pin adds its scroll distance above #about and #contact.
      const hashTarget = document.getElementById(
        window.location.hash.slice(1)
      );
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const atHashTarget =
        hashTarget !== null &&
        Math.abs(
          Math.min(
            hashTarget.getBoundingClientRect().top + window.scrollY,
            maxScroll
          ) - window.scrollY
        ) < 8;

      // Entrances start by hiding their element. Skip that for anything already
      // on screen or scrolled past (e.g. arriving on /#works), or it flashes.
      const isPastStart = (selector: string) => {
        const el = document.querySelector(selector);
        return (
          el !== null &&
          el.getBoundingClientRect().top < window.innerHeight * 0.8
        );
      };
      const skipWorks = isPastStart(".works-list");
      const skipLogos = isPastStart(".logo-strip");
      const skipArchiveTitle = isPastStart("#archive");

      ctx = gsap.context(() => {
        // Hero name stagger is a CSS animation (globals.css, .hero-name .char)
        // so it runs from first paint instead of after this chunk loads.

        // ── Works rows stagger in ──
        if (!skipWorks) gsap.fromTo(
          ".works-row",
          { y: reduceMotion ? 0 : 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".works-list",
              start: "top 80%",
            },
          }
        );

        // ── Dark zone: Archive through Footer ──
        ScrollTrigger.create({
          trigger: "#archive",
          start: "top 56px",
          onEnter: () => {
            document.querySelector(".nav")?.classList.add("nav--dark");
            document.body.classList.add("on-dark");
          },
          onLeaveBack: () => {
            document.querySelector(".nav")?.classList.remove("nav--dark");
            document.body.classList.remove("on-dark");
          },
        });

        // ── Logo strip fade ──
        if (!skipLogos) gsap.fromTo(
          ".logo-strip",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".logo-strip",
              start: "top 80%",
            },
          }
        );

        // ── Achievement pills stagger ──
        // (reduced motion: globals.css drops the pills' initial offset)
        gsap.to(".achievement-pill", {
          opacity: 1,
          x: 0,
          stagger: 0.07,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-achievements",
            start: "top 80%",
          },
        });

        if (reduceMotion) return;

        // ── Works watermark parallax ──
        gsap.to(".works-watermark", {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: ".works",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // ── Morph shape: circle erupts covering screen ──
        const morphTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".works",
            start: "bottom 80%",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        morphTl.to(".morph-shape", { scale: 80, ease: "power2.inOut" });

        // ── Archive title entrance ──
        if (!skipArchiveTitle) gsap.fromTo(
          ".archive-title-wrap",
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#archive",
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );

        // ── Archive: cards fly in and settle into the gallery ──
        // globals.css holds the finished layout, so everything here animates
        // from somewhere else back to rest. Values are functions so they
        // recalculate when the window is resized.
        const mm = gsap.matchMedia();
        cleanupFns.push(() => mm.revert());
        const cards = gsap.utils.toArray<HTMLElement>(".archive-item");

        mm.add("(min-width: 1025px) and (min-height: 600px)", () => {
          const section = document.querySelector<HTMLElement>("#archive")!;
          const lockup = document.querySelector<HTMLElement>(".archive-lockup")!;
          const vw = (n: number) => () => window.innerWidth * n;
          const vh = (n: number) => () => window.innerHeight * n;

          const tl = gsap.timeline({
            scrollTrigger: {
              id: "archive",
              trigger: section,
              start: "top top",
              end: "+=140%",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // While the section is near, keep the title and cards as ready-made
          // layers, so the browser moves them instead of redrawing them at
          // every size. Dropped afterwards to free the memory.
          ScrollTrigger.create({
            trigger: section,
            start: "top 200%",
            end: () => tl.scrollTrigger!.end + window.innerHeight,
            toggleClass: "is-flying",
            onEnter: () => {
              // Have the images ready before they fly in, not halfway through
              section.querySelectorAll("img").forEach((img) => {
                img.loading = "eager";
                img.decode().catch(() => {});
              });
            },
          });

          // The title starts centred at hero size and shrinks up to its place
          tl.fromTo(
            lockup,
            {
              y: () =>
                section.offsetHeight / 2 -
                (lockup.offsetTop + lockup.offsetHeight / 2),
              scale: 1.85,
            },
            { y: 0, scale: 1, duration: 1.2, ease: "power2.inOut" },
            0
          );

          // One from each side: left, below, above, right. x and y ease
          // differently, so the cards swoop in on a curve.
          const flights = [
            { x: vw(-0.6), y: vh(0.5), rotation: -32, scale: 0.75 },
            { x: vw(0.12), y: vh(1.2), rotation: 20, scale: 1.2 },
            { x: vw(-0.14), y: vh(-1.2), rotation: -18, scale: 1.2 },
            { x: vw(0.6), y: vh(0.35), rotation: 34, scale: 0.75 },
          ];
          cards.forEach((card, i) => {
            const from = flights[i % flights.length];
            const at = 0.05 + i * 0.22;
            tl.fromTo(card, { x: from.x }, { x: 0, duration: 1.4, ease: "power2.out" }, at)
              .fromTo(card, { y: from.y }, { y: 0, duration: 1.4, ease: "power3.out" }, at)
              .fromTo(
                card,
                { rotation: from.rotation, scale: from.scale },
                { rotation: 0, scale: 1, duration: 1.4, ease: "back.out(1.3)" },
                at
              );
          });

          // Hold the finished gallery for a moment before the page moves on
          tl.to({}, { duration: 0.6 });

          // Tabbing to a card that hasn't arrived yet brings them all in
          const onFocus = (e: FocusEvent) => {
            const st = tl.scrollTrigger;
            if (!st || st.progress > 0.85) return;
            if (!(e.target as HTMLElement).matches(":focus-visible")) return;
            if (lenis) lenis.scrollTo(st.end - 1, { immediate: true, force: true });
            else window.scrollTo(0, st.end - 1);
          };
          section.addEventListener("focusin", onFocus);
          return () => section.removeEventListener("focusin", onFocus);
        });

        // Tablet and mobile: each card swings in from its side as you reach it
        mm.add("(max-width: 1024px)", () => {
          cards.forEach((card, i) => {
            if (card.getBoundingClientRect().top < window.innerHeight) return;
            const side = i % 2 ? 1 : -1;
            gsap.fromTo(
              card,
              { x: side * 90, y: 60, rotation: side * 8, opacity: 0 },
              {
                x: 0,
                y: 0,
                rotation: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 92%" },
              }
            );
          });
        });

        // ── About watermark parallax ──
        gsap.to(".about-watermark", {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: ".about",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // ── Footer giant name: letters spread apart on scroll ──
        // Moves each letter instead of animating letter-spacing, which would
        // force layout on every scroll update. Desktop only.
        mm.add("(min-width: 1025px)", () => {
          gsap.to(".footer-giant-char", {
            x: (i: number) => i * 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".footer",
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          });
        });
      });

      // The pin just pushed #about and #contact down the page, so jump again.
      if (hashTarget && atHashTarget) {
        ScrollTrigger.refresh();
        // "← Archive" goes to the finished gallery, not the start of the flight
        const archive = ScrollTrigger.getById("archive");
        const toGallery = archive && hashTarget.id === "archive";
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(toGallery ? archive.end - 1 : hashTarget, {
            immediate: true,
            force: true,
          });
        } else {
          hashTarget.scrollIntoView();
        }
        if (toGallery) {
          ScrollTrigger.update();
          archive.getTween()?.progress(1);
        }
      }
    }

    initAnimations();

    return () => {
      disposed = true;
      ctx?.revert();
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <GridOverlay />
      <div className="morph-shape" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Works />
        <Archive />
        <About />
        <LogoStrip />
      </main>
      <Footer />
    </>
  );
}
