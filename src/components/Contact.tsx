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
      className={`
        flex flex-col gap-1 px-7 py-6 border no-underline flex-1 min-w-[160px] will-change-transform
        transition-[transform,border-color,background] duration-150
        ${hovered ? 'border-accent bg-accent-dim' : 'border-border bg-surface'}
      `}
      style={{ transform: "translate3d(0, 0, 0)" }}
      data-cursor-hover
    >
      <span className="font-mono text-[10px] text-accent tracking-[2px] uppercase">
        {link.label}
      </span>
      <span className="font-display text-lg font-bold text-text tracking-[-0.5px]">
        /{link.handle}
      </span>
      <span className="text-[11px] text-dim font-mono">
        {link.desc}
      </span>
    </a>
  );
});

export default function Contact() {
  return (
    <section
      id="contact"
      className="reveal-section py-[100px] px-10 max-w-[900px] mx-auto"
    >
      <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
        // ping
      </p>
      <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-4 leading-none">
        Let's talk about
        <br />
        interesting problems
      </h2>
      <p className="text-base text-dim mb-14 max-w-[480px] leading-[1.7]">
        Open to conversations at the intersection of crypto, AI, and things that
        shouldn't work but do.
      </p>

      <div className="flex gap-3 flex-wrap mb-10">
        {LINKS.map(link => (
          <MagneticButton key={link.label} link={link} />
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-border" />
        <span className="font-mono text-[11px] text-dim tracking-[2px]">
          or just email
        </span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="mt-4 text-center">
        <a
          href="mailto:dhruv@kelawala.com"
          className="font-display text-[clamp(18px,3vw,32px)] font-bold text-text no-underline tracking-[-1px] transition-colors duration-200 hover:text-accent"
          data-cursor-hover
        >
          dhruv@kelawala.com
        </a>
      </div>
    </section>
  );
}
