import { Link, Navigate, useParams } from "react-router";
import { CATEGORIES, formatStarted, projects } from "../data/projects";
import { Gallery } from "../components/Gallery";
import { ChevronIcon, ExternalIcon, GitHubIcon } from "../components/Icons";
import { NotFound } from "./NotFound";

export function ProjectPage({ legacy = false }: { legacy?: boolean }) {
  const { slug, legacyTitle } = useParams();

  // Old links used the project title as the path, e.g. /Batch%20Scheduler
  if (legacy) {
    const match = projects.find((p) => p.title === legacyTitle);
    return match ? <Navigate to={`/projects/${match.slug}`} replace /> : <NotFound />;
  }

  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;

  const next = projects[(index + 1) % projects.length]!;
  const category = CATEGORIES.find((c) => c.id === project.category);

  return (
    <article className="container-page pt-10 pb-20 sm:pt-14 sm:pb-28">
      <title>{`${project.title} — Matthew Malone`}</title>
      <meta name="description" content={project.summary} />

      <Link
        to={{ pathname: "/", hash: "#projects" }}
        className="-ml-1 inline-flex items-center gap-1 py-2 text-[0.95rem] text-steel hover:text-ink"
      >
        <ChevronIcon direction="left" className="size-4" />
        All projects
      </Link>

      <header className="mt-8 max-w-[48rem]">
        <p className="text-steel">
          {category?.label}
          {project.started && <>, started {formatStarted(project.started, "long")}</>}
        </p>
        <h1 className="wdth-expanded mt-2 text-[clamp(2.25rem,6vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          {project.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-steel">{project.summary}</p>

        {(project.liveUrl || project.codeUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="inline-flex items-center gap-2 rounded-sm bg-signal px-5 py-3 font-semibold text-signal-ink hover:opacity-90"
              >
                Open live site <ExternalIcon className="size-4" />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                className="inline-flex items-center gap-2 rounded-sm border border-pipe px-5 py-3 font-semibold hover:border-ink"
              >
                <GitHubIcon className="size-4" /> View code
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-12">
        <Gallery images={project.images} title={project.title} />
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="max-w-[40rem] space-y-10">
          <section>
            <h2 className="wdth-wide text-xl font-bold">Overview</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.overview}</p>
          </section>
          <section>
            <h2 className="wdth-wide text-xl font-bold">My role</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.role}</p>
          </section>
        </div>

        <div className="space-y-10">
          <DetailList title="Built with" items={project.technologies} />
          <DetailList title="Features" items={project.features} />
        </div>
      </div>

      <nav aria-label="More projects" className="mt-20 border-t border-pipe/50 pt-8">
        <Link to={`/projects/${next.slug}`} className="group inline-block">
          <span className="text-steel">Next project</span>
          <span className="wdth-expanded mt-1 flex items-center gap-2 text-2xl font-extrabold tracking-tight group-hover:text-signal sm:text-3xl">
            {next.title}
            <ChevronIcon className="size-6 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </nav>
    </article>
  );
}

function DetailList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section>
      <h2 className="wdth-wide border-b-2 border-ink pb-3 text-lg font-bold">{title}</h2>
      <ul className="divide-y divide-pipe/40">
        {items.map((item) => (
          <li key={item} className="py-2.5 text-steel">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
