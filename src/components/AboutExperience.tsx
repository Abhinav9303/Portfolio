import { useEffect, useRef, useState } from 'react';
import { ChevronRight, GraduationCap } from 'lucide-react';
import { approachPillars, education, experiences, profile } from '../data/portfolio';

export default function AboutExperience() {
  const [activePillar, setActivePillar] = useState(approachPillars[0].id);
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [pointerY, setPointerY] = useState(0);
  const [reachedIndices, setReachedIndices] = useState<number[]>([0]);

  useEffect(() => {
    let cur = 0;
    let target = 0;
    let raf = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const step = () => {
      cur = reduced ? target : cur + (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.4) cur = target;

      setPointerY(cur);

      const reached: number[] = [];
      itemRefs.current.forEach((el, idx) => {
        if (el && el.offsetTop + 32 <= cur) {
          reached.push(idx);
        }
      });
      setReachedIndices(reached.length > 0 ? reached : [0]);

      if (cur !== target) {
        raf = requestAnimationFrame(step);
      } else {
        raf = 0;
      }
    };

    const updateTarget = () => {
      const tl = timelineRef.current;
      if (!tl) return;
      const rect = tl.getBoundingClientRect();
      target = Math.max(0, Math.min(rect.height, window.innerHeight * 0.58 - rect.top));
      if (!raf) raf = requestAnimationFrame(step);
    };

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);
    updateTarget();

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const selectedPillar =
    approachPillars.find((p) => p.id === activePillar) ?? approachPillars[0];

  return (
    <div className="space-y-4 px-3 pt-6 md:px-6">
      {/* ABOUT SECTION */}
      <section id="about" className="editorial-section">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <p className="editorial-label mb-3 text-amber-400/90">01 / Profile</p>
              <h2 className="editorial-title mb-7 text-4xl sm:text-6xl">
                <span className="block font-light text-zinc-200">About</span>
                <span className="block font-extrabold text-white">Me</span>
              </h2>

              <p className="text-xl font-medium leading-snug tracking-[-0.02em] text-zinc-100 sm:text-2xl">
                Full-stack engineer with <strong className="font-extrabold text-white">2+ years</strong>{' '}
                building production logistics systems at{' '}
                <strong className="font-extrabold text-amber-300">{profile.company}</strong>.
              </p>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
                Proven expertise in API latency optimization, real-time WebSocket systems handling
                100+ concurrent operations, third-party government API integrations, and full-stack
                deployment with Docker, AWS, PostgreSQL, and Redis — focused on distributed systems
                and infrastructure.
              </p>
            </div>

            {/* Key Resume Metrics Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profile.summaryMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                >
                  <p className="editorial-title text-2xl font-extrabold text-amber-300">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-zinc-400">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Approach Explorer */}
          <div className="glass-card flex flex-col justify-between p-6 md:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="editorial-label">Engineering Focus</p>
                <span className="font-mono text-[10px] text-amber-400">Interactive</span>
              </div>

              <div className="space-y-2">
                {approachPillars.map((pillar) => {
                  const isActive = pillar.id === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                        isActive
                          ? 'border-amber-400/50 bg-amber-400/10 text-white'
                          : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                      }`}
                    >
                      <span className="font-medium">{pillar.title}</span>
                      <ChevronRight
                        size={15}
                        className={`transition-transform ${
                          isActive ? 'rotate-90 text-amber-400' : 'text-zinc-500'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
                {selectedPillar.shortDesc}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                {selectedPillar.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section id="experience" className="editorial-section">
        <p className="editorial-label mb-3 text-amber-400/90">02 / Journey</p>
        <h2 className="editorial-title mb-9 text-4xl sm:text-6xl">
          <span className="block font-light text-zinc-200">Work</span>
          <span className="block font-extrabold text-white">Experience</span>
        </h2>

        <div ref={timelineRef} className="relative pl-8 sm:pl-10">
          {/* Background rail */}
          <div className="absolute bottom-0 left-[7px] top-0 w-[2px] rounded-full bg-white/15" />

          {/* Glowing progress trail */}
          <div
            className="absolute left-[7px] top-0 w-[2px] rounded-full bg-gradient-to-b from-transparent via-amber-400/80 to-white"
            style={{ height: `${pointerY}px` }}
          />

          {/* Eased scroll-following orb */}
          <div
            className="pointer-events-none absolute left-[3px] z-10 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_3px_rgba(245,185,113,0.75)]"
            style={{ top: `${pointerY}px` }}
          />

          <div className="space-y-5">
            {experiences.map((exp, idx) => {
              const isReached = reachedIndices.includes(idx);
              return (
                <article
                  key={exp.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`glass-card relative p-5 transition-all duration-500 sm:p-7 ${
                    isReached ? 'border-white/20 opacity-100' : 'opacity-45'
                  }`}
                >
                  {/* Milestone dot on rail */}
                  <span
                    className={`absolute -left-[29px] top-7 h-3 w-3 rounded-full border-[1.5px] transition-all duration-300 sm:-left-[37px] ${
                      isReached
                        ? 'scale-110 border-amber-300 bg-amber-300 shadow-[0_0_10px_rgba(245,185,113,0.65)]'
                        : 'border-zinc-500 bg-[#121215]'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="editorial-title text-2xl font-extrabold text-white sm:text-3xl">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-amber-300/90">{exp.period}</span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-zinc-400">
                    {exp.company} · {exp.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{exp.summary}</p>

                  <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet.title} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span className="leading-relaxed text-zinc-300">
                          <strong className="font-semibold text-white">{bullet.title}:</strong>{' '}
                          {bullet.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="chip-editorial text-[11px] text-zinc-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Education Sub-Block */}
        <div className="glass-card mt-7 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="editorial-label text-amber-300/90">Education</p>
              <h3 className="mt-1 text-lg font-bold text-white">{education.institution}</h3>
              <p className="text-sm text-zinc-300">{education.degree}</p>
            </div>
          </div>
          <div className="text-left font-mono text-xs text-zinc-400 sm:text-right">
            <p className="text-zinc-200">{education.period}</p>
            <p className="mt-0.5">{education.location}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
