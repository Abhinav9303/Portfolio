import { MouseEvent, useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import portraitImg from '../images/abhi9303.jpeg';
import { profile } from '../data/portfolio';

interface HeroProps {
  onTriggerContact: () => void;
}

export default function Hero({ onTriggerContact }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrollY(Math.min(window.scrollY, window.innerHeight));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const progress = Math.min(1, scrollY / 520);
  const spotlightMask = `radial-gradient(circle 92px at ${cursor.x}px ${cursor.y}px, #000 0%, rgba(0, 0, 0, 0.7) 48%, transparent 100%)`;

  return (
    <div id="home">
      <section className="relative min-h-[94svh] overflow-hidden bg-[#d8d8d5] text-[#0d0d0d]">
        {/* Subtle atmospheric radial sheen */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(232,139,71,0.16),transparent_48%)]" />

        <div className="relative z-10 mx-auto flex min-h-[94svh] max-w-5xl flex-col justify-between px-5 pb-8 pt-24 md:px-8 md:pt-28">
          {/* Top Giant Name + Editorial Tagline */}
          <div
            style={{
              transform: `translateY(${scrollY * -0.14}px)`,
              opacity: 1 - progress * 0.85,
            }}
          >
            <h1 className="editorial-title select-none text-[17vw] font-extrabold leading-[0.88] tracking-[-0.05em] text-[#0d0d0d] sm:text-[14vw] md:text-[124px]">
              {profile.firstName}
            </h1>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xs">
                <p className="text-[11px] font-medium uppercase leading-[1.85] tracking-[0.22em] text-[#4f4f54]">
                  {profile.taglinePrefix}{' '}
                  <span className="autumn-glow">{profile.taglineHighlight}</span>{' '}
                  {profile.taglineSuffix}
                </p>
                <span className="mt-3 block h-[1.5px] w-8 bg-[#0d0d0d]" />
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-black/15 bg-black/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#27272a] sm:self-auto">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span>
                  {profile.experienceYears} · {profile.company} · {profile.location}
                </span>
              </div>
            </div>
          </div>

          {/* Middle Layer: Split Role Labels + Cursor-Spotlight Zoomed Portrait */}
          <div className="relative my-6 grid items-center gap-6 md:grid-cols-12">
            {/* Left Role */}
            <div
              className="order-2 md:order-1 md:col-span-4"
              style={{ transform: `translateY(${scrollY * -0.08}px)` }}
            >
              <p className="editorial-title text-2xl font-bold text-[#0d0d0d] sm:text-3xl">
                <span className="block">{profile.roleLeft[0]}</span>
                <span className="block">{profile.roleLeft[1]}</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#52525b]">
                React · Node.js · FastAPI
              </p>
            </div>

            {/* Center Portrait Card with Zoom & Cursor Color Spotlight */}
            <div
              className="order-1 flex justify-center md:order-2 md:col-span-4"
              style={{ transform: `translateY(${scrollY * 0.08}px)` }}
            >
              <div
                onMouseMove={handlePortraitMove}
                onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
                className="relative w-56 cursor-crosshair overflow-hidden rounded-3xl border border-black/15 bg-[#c8c8c4] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.32)] sm:w-64"
              >
                {/* Base Black & White Zoomed Portrait */}
                <img
                  src={portraitImg}
                  alt={profile.fullName}
                  className="h-72 w-full origin-[50%_20%] scale-[1.24] object-cover object-[50%_18%] grayscale contrast-110 sm:h-80"
                />

                {/* Full-Color Layer revealed ONLY inside cursor spotlight */}
                <img
                  src={portraitImg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full origin-[50%_20%] scale-[1.24] object-cover object-[50%_18%] transition-opacity duration-300"
                  style={{
                    opacity: cursor.active ? 1 : 0,
                    maskImage: spotlightMask,
                    WebkitMaskImage: spotlightMask,
                  }}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0d0d]/75 via-[#0d0d0d]/25 to-transparent" />
                <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-100">
                  <span>{profile.fullName}</span>
                  <span className="text-amber-300">SDE I</span>
                </div>
              </div>
            </div>

            {/* Right Role */}
            <div
              className="order-3 text-left md:col-span-4 md:text-right"
              style={{ transform: `translateY(${scrollY * -0.08}px)` }}
            >
              <p className="editorial-title text-2xl font-light text-[#0d0d0d] sm:text-3xl">
                <span className="block">{profile.roleRight[0]}</span>
                <span className="block font-bold">{profile.roleRight[1]}</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#52525b]">
                APIs · Redis · AWS · Docker
              </p>
            </div>
          </div>

          {/* Bottom Bar: Socials, Scroll Cue, Contact Pill */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4">
              <a
                href={profile.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full p-1.5 text-[#0d0d0d] transition hover:bg-black/10"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full p-1.5 text-[#0d0d0d] transition hover:bg-black/10"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${profile.contacts.email}`}
                aria-label="Email"
                className="rounded-full p-1.5 text-[#0d0d0d] transition hover:bg-black/10"
              >
                <Mail size={20} />
              </a>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About"
              className="hidden flex-col items-center text-[#0d0d0d]/70 transition hover:text-[#0d0d0d] sm:flex"
              style={{ opacity: Math.max(0, 0.85 - progress * 2.5) }}
            >
              <ChevronDown size={24} className="animate-cue" />
            </a>

            <div className="flex items-center gap-2.5">
              <a
                href="#projects"
                className="hidden rounded-full border border-black/25 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0d0d0d] transition hover:border-black hover:bg-black/5 sm:inline-flex"
              >
                Projects
              </a>
              <button
                type="button"
                onClick={onTriggerContact}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#0d0d0d] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0d0d0d] transition hover:bg-[#0d0d0d] hover:text-[#d8d8d5]"
              >
                <span>Contact</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Editorial Marquee Ticker */}
      <div className="overflow-hidden border-t border-black/15 bg-[#d8d8d5] text-[#0d0d0d]">
        <div className="marquee-track">
          {[...profile.marqueeItems, ...profile.marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className={`whitespace-nowrap py-3.5 text-lg uppercase tracking-[-0.03em] md:text-2xl ${
                idx % 2 === 0 ? 'font-extrabold' : 'font-light'
              }`}
            >
              {item}
              <span className="mx-5 font-light opacity-40">—</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
