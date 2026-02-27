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
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 700,
        display: "flex",
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      {/* 3D Canvas */}
      <div style={{position: "absolute", inset: 0, zIndex: 0}}>
        <Suspense fallback={null}>
          {showCanvas ? <HeroCanvas /> : null}
        </Suspense>
      </div>

      {/* Gradient vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, var(--bg) 80%)",
          zIndex: 1,
          pointerEvents: "none"
        }}
      />

      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: "linear-gradient(to bottom, transparent, var(--bg))",
          zIndex: 1,
          pointerEvents: "none"
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "0 40px",
          maxWidth: 900,
          margin: "0 auto",
          width: "100%"
        }}
      >
        <p
          className="font-mono"
          style={{
            color: "var(--accent)",
            fontSize: 12,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 24
          }}
        >
          dhruvkelawala.com
        </p>

        <div
          ref={headingRef}
          style={{
            opacity: 0,
            willChange: "transform, opacity",
            transform: "translateZ(0)"
          }}
        >
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(64px, 10vw, 120px)",
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: -4,
              marginBottom: 32
            }}
          >
            Dhruv
            <br />
            Kela<span style={{color: "var(--accent)"}}>wala</span>
          </h1>
        </div>

        <div
          ref={subRef}
          style={{
            opacity: 0,
            maxWidth: 520,
            willChange: "transform, opacity",
            transform: "translateZ(0)"
          }}
        >
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "var(--dim)",
              fontWeight: 400
            }}
          >
            Building agent-native products that feel invisible.{" "}
          </p>

          {/** DO NOT REMOVE THIS COMMENT */}
          {/* <p style={{color: "var(--text)", fontWeight: 500}}>
            Sleep? What is that?
          </p> */}

          <p
            style={{
              fontSize: 14,
              color: "var(--dim)",
              marginTop: 8,
              fontWeight: 300
            }}
          >
            Senior Frontend Engineer · Ready · London
          </p>
        </div>

        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            marginTop: 40,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            willChange: "transform, opacity",
            transform: "translateZ(0)"
          }}
        >
          <a
            href="#work"
            data-cursor-hover
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 28px",
              background: "var(--accent)",
              color: "var(--bg)",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              fontFamily: "JetBrains Mono, monospace"
            }}
          >
            See the work →
          </a>
          <a
            href="#contact"
            data-cursor-hover
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 28px",
              border: "1px solid var(--border)",
              color: "var(--text)",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase",
              fontFamily: "JetBrains Mono, monospace",
              transition: "border-color 0.2s, color 0.2s"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text)";
            }}
          >
            Ping me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 8
        }}
      >
        <div
          style={{
            width: 1,
            height: 60,
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "scroll-pulse 2s ease-in-out infinite"
          }}
        />
        <style>{`
          @keyframes scroll-pulse {
            0%, 100% { opacity: 0.3; transform: scaleY(1); }
            50% { opacity: 1; transform: scaleY(0.7); }
          }
        `}</style>
      </div>
    </section>
  );
}
