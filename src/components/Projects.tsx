import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { CATEGORIES, formatStarted, projects, type CategoryId, type Project } from "../data/projects";

const STORAGE_KEY = "project-category";

const isCategoryId = (value: unknown): value is CategoryId => CATEGORIES.some((c) => c.id === value);

function useStoredCategory() {
  const [category, setCategory] = useState<CategoryId>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isCategoryId(saved) ? saved : "web";
  });
  const update = (id: CategoryId) => {
    setCategory(id);
    localStorage.setItem(STORAGE_KEY, id);
  };
  return [category, update] as const;
}

export function Projects() {
  const [category, setCategory] = useStoredCategory();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const visible = projects.filter((p) => p.category === category);
  const isMobile = category === "mobile";
  // Avoid leaving a single card alone on the last row of a three-column grid.

  // Arrow keys move between tabs, per the WAI-ARIA tabs pattern.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + CATEGORIES.length) % CATEGORIES.length;
    setCategory(CATEGORIES[next]!.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-pipe/50 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="projects-title" className="wdth-expanded text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects
          </h2>
          <div role="tablist" aria-label="Project type" className="grid grid-cols-3 gap-1 rounded-sm bg-surface p-1 ring-1 ring-pipe/50 sm:flex">
            {CATEGORIES.map((c, i) => {
              const selected = c.id === category;
              const count = projects.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="project-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCategory(c.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`rounded-[2px] px-2 py-2 text-[0.95rem] whitespace-nowrap sm:px-4 font-medium transition-colors ${
                    selected ? "bg-ink text-paper" : "text-steel hover:text-ink"
                  }`}
                >
                  <span className="sm:hidden">{c.short}</span>
                  <span className="hidden sm:inline">{c.label}</span>
                  <span className={`ml-2 tabular-nums ${selected ? "opacity-70" : "opacity-60"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`tab-${category}`}
          className={`mt-12 grid gap-x-6 gap-y-12 ${
            isMobile ? "grid-cols-2 lg:grid-cols-4" : visible.length % 3 === 1 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visible.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} tall={isMobile} eager={i < 3} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  tall: boolean;
  eager: boolean;
}

function ProjectCard({ project, tall, eager }: ProjectCardProps) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block rounded-sm">
      <div
        className={`overflow-hidden rounded-sm bg-surface ring-1 ring-pipe/50 transition-shadow group-hover:ring-2 group-hover:ring-signal ${
          tall ? "aspect-[3/4]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={project.images[0]}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="size-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="wdth-wide text-lg leading-snug font-bold group-hover:text-signal">{project.title}</h3>
        {project.started && (
          <p className="text-sm text-steel tabular-nums">
            <span className="sr-only">Started </span>
            {formatStarted(project.started)}
          </p>
        )}
      </div>
      <p className="mt-1 leading-relaxed text-steel">{project.summary}</p>
    </Link>
  );
}
