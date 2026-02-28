import {lazy, Suspense, useEffect, useRef, useState} from "react";
import {gsap} from "gsap";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

export default function Hero() {
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [showCanvas, setShowCanvas] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setShowCanvas(true), {
        timeout: 1200
      });
      return () => window.cancelIdleCallback(id);
    }
    const rafId = requestAnimationFrame(() => setShowCanvas(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({delay: 0.3});
    tl.fromTo(
      headingRef.current,
      {opacity: 0, y: 60, skewY: 3},
      {opacity: 1, y: 0, skewY: 0, duration: 1.1, ease: "power4.out"}
    )
      .fromTo(
        subRef.current,
        {opacity: 0, y: 30},
        {opacity: 1, y: 0, duration: 0.8, ease: "power3.out"},
        "-=0.6"
      )
      .fromTo(
        ctaRef.current,
        {opacity: 0, y: 20},
        {opacity: 1, y: 0, duration: 0.6, ease: "power3.out"},
        "-=0.5"
      );
  }, []);

  return (
    <section
      id="top"
      className="relative h-screen min-h-[700px] flex items-center overflow-hidden"
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          {showCanvas ? <HeroCanvas /> : null}
        </Suspense>
      </div>

      {/* Gradient vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, var(--color-bg) 80%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[200px] z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--color-bg))",
        }}
      />

      {/* Content */}
      <div className="relative z-[2] px-6 sm:px-10 max-w-[900px] mx-auto w-full">
        <p className="font-mono text-accent text-xs tracking-[4px] uppercase mb-6">
          dhruvkelawala.com
        </p>

        <div
          ref={headingRef}
          className="opacity-0 will-change-[transform,opacity] translate-z-0"
        >
          <h1 className="font-display text-[clamp(48px,12vw,120px)] sm:text-[clamp(64px,10vw,120px)] font-extrabold leading-[0.9] tracking-[-0.03em] sm:tracking-[-4px] mb-8">
            <span className="block">Dhruv</span>
            <span className="block">Kela<span className="text-accent">wala</span></span>
          </h1>
        </div>

        <div
          ref={subRef}
          className="opacity-0 max-w-[520px] will-change-[transform,opacity] translate-z-0"
        >
          <p className="text-lg leading-[1.7] text-dim font-normal">
            Building agent-native products that feel invisible.{" "}
          </p>

          <p className="text-sm text-dim mt-2 font-light">
            Senior Frontend Engineer · Ready · London
          </p>
        </div>

        <div
          ref={ctaRef}
          className="opacity-0 mt-10 flex gap-4 flex-wrap will-change-[transform,opacity] translate-z-0"
        >
          <a
            href="#work"
            data-cursor-hover
            className="inline-flex items-center gap-2 px-7 py-3 bg-accent text-bg no-underline text-[13px] font-bold tracking-[1px] uppercase font-mono"
          >
            See the work →
          </a>
          <a
            href="#contact"
            data-cursor-hover
            className="inline-flex items-center gap-2 px-7 py-3 border border-border text-text no-underline text-[13px] font-semibold tracking-[1px] uppercase font-mono transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Ping me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-6 sm:left-10 z-[2] flex flex-col items-start gap-2">
        <div
          className="w-px h-[60px] animate-scroll-pulse"
          style={{
            background: "linear-gradient(to bottom, var(--color-accent), transparent)",
          }}
        />
      </div>
    </section>
  );
}
