import { useState } from 'react';
import { ArrowUpRight, GitFork, Github, Layers, Star, X } from 'lucide-react';
import { profile, ProjectItem, projects } from '../data/portfolio';
import { useGitHubData } from '../hooks/useGitHubData';

interface ProjectsProps {
  selectedTech: string | null;
  onClearTech: () => void;
}

type CategoryFilter = 'All' | 'AI & Systems' | 'Real-Time' | 'Enterprise';

export default function Projects({ selectedTech, onClearTech }: ProjectsProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const { profile: ghProfile, repos, loading: ghLoading, error: ghError } = useGitHubData(
    profile.githubUsername
  );

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesTech =
      !selectedTech ||
      project.technologies.some((t) => {
        const tl = t.toLowerCase();
        const sl = selectedTech.toLowerCase();
        return tl === sl || tl.includes(sl.split(' ')[0]) || sl.includes(tl.split(' ')[0]);
      });
    return matchesCategory && matchesTech;
  });

  return (
    <div className="px-3 pt-4 md:px-6">
      <section id="projects" className="editorial-section">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="editorial-label mb-3 text-amber-400/90">03 / Selected Work</p>
            <h2 className="editorial-title text-4xl sm:text-6xl">
              <span className="block font-light text-zinc-200">Featured</span>
              <span className="block font-extrabold text-white">Projects</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'AI & Systems', 'Enterprise', 'Real-Time'] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  category === cat
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/35'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {selectedTech && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-100">
            <span>
              Filtered by skill: <strong>{selectedTech}</strong> ({filteredProjects.length} match
              {filteredProjects.length === 1 ? '' : 'es'})
            </span>
            <button
              type="button"
              onClick={onClearTech}
              className="font-mono uppercase tracking-wider text-amber-300 hover:text-white"
            >
              Show All
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-sm text-zinc-400">
              No featured case studies match that exact filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                onClearTech();
              }}
              className="mt-4 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="glass-card group flex cursor-pointer flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-4xl font-extrabold leading-none tracking-[-0.04em] text-white/15 transition group-hover:text-amber-400/35">
                      {project.number}
                    </span>
                    <span className="editorial-label text-[10px]">
                      {project.featured ? 'Featured · ' : ''}
                      {project.label}
                    </span>
                  </div>

                  <h3 className="editorial-title mt-6 text-3xl text-white">
                    <span className="block font-light text-zinc-200">{project.titleLight}</span>
                    <span className="block font-extrabold">{project.titleBold}</span>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 transition group-hover:text-amber-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers size={13} /> Inspect Architecture
                    </span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Dynamic Live GitHub Activity Feed */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Github size={16} className="text-amber-400" />
              <p className="editorial-label text-zinc-200">
                Live GitHub Feed · @{profile.githubUsername}
              </p>
            </div>

            {ghProfile && (
              <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400">
                <span>{ghProfile.public_repos} Public Repos</span>
                <span>{ghProfile.followers} Followers</span>
                <a
                  href={ghProfile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-300 hover:underline"
                >
                  Profile <ArrowUpRight size={12} />
                </a>
              </div>
            )}
          </div>

          {ghLoading ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {[0, 1].map((n) => (
                <div
                  key={n}
                  className="h-24 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
                />
              ))}
            </div>
          ) : ghError || repos.length === 0 ? (
            <div className="glass-card flex items-center justify-between p-4 text-xs text-zinc-400">
              <span>Explore repositories and source code directly on GitHub.</span>
              <a
                href={profile.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white hover:text-amber-300"
              >
                github.com/{profile.githubUsername} <ArrowUpRight size={13} />
              </a>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex flex-col justify-between p-4 transition hover:border-amber-400/40 hover:bg-white/[0.07]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-mono text-sm font-semibold text-zinc-100 group-hover:text-amber-300">
                      {repo.name}
                    </h4>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-zinc-500 transition group-hover:text-amber-300"
                    />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-zinc-400">
                    {repo.description || 'Repository on GitHub.'}
                  </p>
                  <div className="mt-3 flex items-center gap-4 font-mono text-[11px] text-zinc-500">
                    {repo.language && <span className="text-zinc-300">{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork size={11} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Architecture Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="editorial-section w-full max-w-xl border-white/20 bg-[#141418]/95 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="editorial-label text-amber-400">
                  Project {activeProject.number} · {activeProject.category}
                </p>
                <h3 className="editorial-title mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                  {activeProject.titleLight} {activeProject.titleBold}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveProject(null)}
                className="rounded-full border border-white/15 p-2 text-zinc-400 hover:border-white/40 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {activeProject.description}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="editorial-label mb-3">Architecture &amp; Key Highlights</p>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span key={tech} className="chip-editorial">
                  {tech}
                </span>
              ))}
            </div>

            {activeProject.github && (
              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-amber-300"
                >
                  <Github size={14} /> View on GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
