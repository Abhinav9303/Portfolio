import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function AnimatedFooter() {
  return (
    <footer className="mt-10 border-t border-white/10 px-3 pb-10 pt-8 md:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden">
          <p className="editorial-title select-none text-[18vw] font-extrabold leading-[0.85] tracking-[-0.055em] text-white/95 sm:text-[13vw] md:text-[138px]">
            {profile.firstName}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-zinc-400">
          <span>
            © {new Date().getFullYear()} {profile.fullName} · {profile.location}. Built with React,
            TypeScript &amp; falling-leaves.
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-medium text-zinc-200 transition hover:text-amber-300"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
