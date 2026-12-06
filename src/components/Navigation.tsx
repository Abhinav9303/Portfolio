import { useEffect, useState } from 'react';
import { ArrowUpRight, Leaf } from 'lucide-react';

export type LeafMode = 'gentle' | 'breeze' | 'off';

interface NavigationProps {
  activeSection: string;
  leafMode: LeafMode;
  onCycleLeafMode: () => void;
  onTriggerContact: () => void;
}

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation({
  activeSection,
  leafMode,
  onCycleLeafMode,
  onTriggerContact,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    if (id === 'contact') {
      onTriggerContact();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const leafLabel =
    leafMode === 'gentle' ? 'Autumn: Calm' : leafMode === 'breeze' ? 'Autumn: Breeze' : 'Leaves: Off';

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
          <button
            type="button"
            onClick={() => jumpTo('home')}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100 backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
            <span>Abhinav</span>
            <span className="hidden text-zinc-400 sm:inline">· {activeSection}</span>
          </button>

          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onCycleLeafMode}
              title="Toggle falling autumn leaves intensity"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-wide backdrop-blur-md transition ${
                leafMode === 'off'
                  ? 'border-white/15 bg-black/50 text-zinc-400 hover:text-zinc-200'
                  : 'border-amber-400/40 bg-black/60 text-amber-200 hover:border-amber-300'
              }`}
            >
              <Leaf size={13} className={leafMode === 'breeze' ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">{leafLabel}</span>
            </button>

            <button
              type="button"
              onClick={onTriggerContact}
              className="hidden items-center gap-1 rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-100 backdrop-blur-md transition hover:border-white hover:bg-white hover:text-black sm:inline-flex"
            >
              <span>Contact</span>
              <ArrowUpRight size={13} />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group flex h-10 w-10 flex-col items-end justify-center gap-[7px] rounded-full border border-white/15 bg-black/60 px-2.5 backdrop-blur-md transition hover:border-white/35"
            >
              <span
                className={`block h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? 'w-5 translate-y-[4.25px] rotate-45' : 'w-5'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? 'w-5 -translate-y-[4.25px] -rotate-45' : 'w-3 group-hover:w-5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 flex flex-col justify-center bg-[#0b0b0d]/95 px-8 backdrop-blur-xl transition-opacity duration-300 md:px-20 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="mx-auto w-full max-w-4xl">
          <p className="editorial-label mb-6 text-amber-400/90">Navigation</p>
          <div className="flex flex-col gap-2">
            {navLinks.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="group flex items-baseline gap-4 py-1 text-left transition"
              >
                <span className="font-mono text-xs text-zinc-500 transition group-hover:text-amber-400">
                  0{idx + 1}
                </span>
                <span
                  className={`editorial-title text-4xl font-extrabold transition-colors sm:text-6xl ${
                    activeSection === item.id
                      ? 'text-amber-400'
                      : 'text-zinc-100 group-hover:text-zinc-400'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
