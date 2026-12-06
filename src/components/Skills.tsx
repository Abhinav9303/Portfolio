import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { skillGroups } from '../data/portfolio';

interface SkillsProps {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
}

export default function Skills({ selectedTech, onSelectTech }: SkillsProps) {
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    languages: true,
    backend: true,
    llm: true,
    databases: false,
    frontend: false,
    cloud: false,
  });

  const normalizedQuery = query.trim().toLowerCase();

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="px-3 pt-4 md:px-6">
      <section id="skills" className="editorial-section">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-label mb-3 text-amber-400/90">04 / Toolkit</p>
            <h2 className="editorial-title text-4xl sm:text-6xl">
              <span className="block font-light text-zinc-200">My</span>
              <span className="block font-extrabold text-white">Skills</span>
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack (e.g. WebRTC)"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-2 pl-9 pr-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear skill filter"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {selectedTech && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-100">
            <span>
              Highlighting projects using <strong>{selectedTech}</strong>
            </span>
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="font-mono uppercase tracking-wider text-amber-300 hover:text-white"
            >
              Clear
            </button>
          </div>
        )}

        <div className="divide-y divide-white/[0.1]">
          {skillGroups.map((group) => {
            const matchingItems = normalizedQuery
              ? group.items.filter((item) => item.toLowerCase().includes(normalizedQuery))
              : group.items;

            if (normalizedQuery && matchingItems.length === 0) return null;

            const isOpen = normalizedQuery ? true : !!openGroups[group.id];

            return (
              <div key={group.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between py-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-100">
                      {group.label}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      ({matchingItems.length})
                    </span>
                  </div>

                  <span
                    className={`h-2 w-2 border-b-[1.5px] border-r-[1.5px] border-zinc-400 transition-transform duration-300 group-hover:border-white ${
                      isOpen ? '-rotate-[135deg] translate-y-0.5' : 'rotate-45 -translate-y-0.5'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="flex flex-wrap gap-2 pb-5">
                    {matchingItems.map((item) => {
                      const isSelected = selectedTech === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            const next = isSelected ? null : item;
                            onSelectTech(next);
                            if (next) {
                              document
                                .getElementById('projects')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                            isSelected
                              ? 'border-amber-400 bg-amber-400 text-black font-semibold'
                              : 'border-white/10 bg-white/[0.04] text-zinc-200 hover:border-white/25 hover:bg-white/[0.1]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
