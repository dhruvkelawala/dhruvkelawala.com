import {memo, useCallback, useEffect, useRef, useState} from "react";

interface Link {
  label: string;
  href: string;
  handle: string;
  desc: string;
}

const LINKS: Link[] = [
  {
    label: "github",
    href: "https://github.com/dhruvkelawala",
    handle: "dhruvkelawala",
    desc: "code lives here"
  },
  {
    label: "x.com",
    href: "https://x.com/dhruv_kelawala",
    handle: "dhruv_kelawala",
    desc: "thoughts at 11pm"
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/dhruvrk2000/",
    handle: "dhruvrk2000",
    desc: "the professional one"
  }
];

const MagneticButton = memo(function MagneticButton({link}: {link: Link}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number | null>(null);
  const latest = useRef({x: 0, y: 0, rect: null as DOMRect | null});
  const [hovered, setHovered] = useState(false);

  const update = useCallback(() => {
    const rect = latest.current.rect;
    if (!rect || !btnRef.current) {
      rafRef.current = null;
      return;
    }
    const x = latest.current.x - rect.left - rect.width / 2;
    const y = latest.current.y - rect.top - rect.height / 2;
    btnRef.current.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0)`;
    rafRef.current = null;
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      latest.current = {
        x: e.clientX,
        y: e.clientY,
        rect: e.currentTarget.getBoundingClientRect()
      };

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(update);
      }
    },
    [update]
  );

  const onMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (btnRef.current) {
      btnRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    setHovered(false);
  }, []);

  useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  return (
    <a
      ref={btnRef}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onMouseLeave}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: "24px 28px",
        border: "1px solid",
        borderColor: hovered ? "var(--accent)" : "var(--border)",
        textDecoration: "none",
        transform: "translate3d(0, 0, 0)",
        transition: "transform 0.15s ease, border-color 0.2s, background 0.2s",
        background: hovered ? "var(--accent-dim)" : "var(--surface)",
        flex: 1,
        minWidth: 160,
        willChange: "transform"
      }}
      data-cursor-hover
    >
      <span
        className="font-mono"
        style={{
          fontSize: 10,
          color: "var(--accent)",
          letterSpacing: 2,
          textTransform: "uppercase"
        }}
      >
        {link.label}
      </span>
      <span
        className="font-display"
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: "var(--text)",
          letterSpacing: -0.5
        }}
      >
        /{link.handle}
      </span>
      <span
        style={{
          fontSize: 11,
          color: "var(--dim)",
          fontFamily: "JetBrains Mono, monospace"
        }}
      >
        {link.desc}
      </span>
    </a>
  );
});

export default function Contact() {
  return (
    <section
      id="contact"
      className="reveal-section"
      style={{padding: "100px 40px", maxWidth: 900, margin: "0 auto"}}
    >
      <p
        className="font-mono"
        style={{
          color: "var(--accent)",
          fontSize: 11,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 16
        }}
      >
        // ping
      </p>
      <h2
        className="font-display"
        style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 800,
          letterSpacing: -2,
          marginBottom: 16,
          lineHeight: 1
        }}
      >
        Let's talk about
        <br />
        interesting problems
      </h2>
      <p
        style={{
          fontSize: 16,
          color: "var(--dim)",
          marginBottom: 56,
          maxWidth: 480,
          lineHeight: 1.7
        }}
      >
        Open to conversations at the intersection of crypto, AI, and things that
        shouldn't work but do.
      </p>

      <div
        style={{display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40}}
      >
        {LINKS.map(link => (
          <MagneticButton key={link.label} link={link} />
        ))}
      </div>

      <div style={{display: "flex", alignItems: "center", gap: 16}}>
        <div style={{flex: 1, height: 1, background: "var(--border)"}} />
        <span
          className="font-mono"
          style={{fontSize: 11, color: "var(--dim)", letterSpacing: 2}}
        >
          or just email
        </span>
        <div style={{flex: 1, height: 1, background: "var(--border)"}} />
      </div>

      <div style={{marginTop: 16, textAlign: "center"}}>
        <a
          href="mailto:dhruv@kelawala.com"
          className="font-display"
          style={{
            fontSize: "clamp(18px, 3vw, 32px)",
            fontWeight: 700,
            color: "var(--text)",
            textDecoration: "none",
            letterSpacing: -1,
            transition: "color 0.2s"
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text)")}
          data-cursor-hover
        >
          dhruv@kelawala.com
        </a>
      </div>
    </section>
  );
}
