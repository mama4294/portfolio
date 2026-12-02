import { Link } from "react-router";
import { links } from "../data/projects";
import { GitHubIcon, LinkedInIcon } from "./Icons";

// Career path drawn as a process line with ISA-style instrument bubbles.
const STAGES = [
  {
    tag: "PE",
    loop: "101",
    title: "Process",
    text: "Chemical engineer by training, working on fermentation, sterilization and clean-in-place.",
  },
  {
    tag: "CE",
    loop: "102",
    title: "Controls",
    text: "Sequences, interlocks and high-performance operator screens on ABB Freelance DCS.",
  },
  {
    tag: "SE",
    loop: "103",
    title: "Software",
    text: "React apps, Power Apps and dashboards for the people who run the plant.",
  },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28">
      <div className="lg:grid lg:grid-cols-[auto_1fr] lg:items-end lg:gap-20">
        <h1
          id="hero-title"
          className="hero-in wdth-expanded text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.035em]"
        >
          Matthew <br />
          Malone
        </h1>
        <div className="lg:pb-2">
          <p className="hero-in mt-8 max-w-[34rem] lg:mt-0 text-xl leading-relaxed text-steel [animation-delay:120ms]">
            I'm a chemical engineer who has designed, commissioned and operated production plants. I enjoy building
            tools that simplify complicated problems.
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3 [animation-delay:200ms]">
            <Link
              to={{ hash: "#projects" }}
              className="rounded-sm bg-signal px-5 py-3 font-semibold text-signal-ink transition-opacity hover:opacity-90"
            >
              See my projects
            </Link>
            <Link
              to={{ hash: "#contact" }}
              className="rounded-sm border border-pipe px-5 py-3 font-semibold transition-colors hover:border-ink"
            >
              Get in touch
            </Link>
            <a href={links.github} className="grid size-12 place-items-center text-steel hover:text-ink">
              <GitHubIcon className="size-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={links.linkedin} className="-ml-2 grid size-12 place-items-center text-steel hover:text-ink">
              <LinkedInIcon className="size-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <ProcessLine />
    </section>
  );
}

function ProcessLine() {
  return (
    <div className="relative mt-16 sm:mt-24">
      <h2 className="sr-only">Career path</h2>
      {/* The pipe: vertical on small screens, horizontal from md up */}
      <div
        aria-hidden="true"
        className="pipe absolute top-8 bottom-0 left-[31px] w-0.5 bg-pipe md:top-[31px] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto"
      >
        <svg
          viewBox="0 0 12 12"
          className="absolute -bottom-1 -left-[5px] size-3 rotate-90 text-pipe md:top-[-5px] md:-right-1 md:bottom-auto md:left-auto md:rotate-0"
        >
          <path d="M0 0l12 6-12 6z" fill="currentColor" />
        </svg>
      </div>

      <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {STAGES.map((stage, i) => (
          <li key={stage.tag} className="flex gap-6 md:flex-col md:gap-5">
            <Bubble tag={stage.tag} loop={stage.loop} delay={500 + i * 350} />
            <div className="stage-text max-w-[22rem] pt-2 md:pt-0" style={{ animationDelay: `${700 + i * 350}ms` }}>
              <h3 className="wdth-wide text-xl font-bold">{stage.title}</h3>
              <p className="mt-2 leading-relaxed text-steel">{stage.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Bubble({ tag, loop, delay }: { tag: string; loop: string; delay: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="bubble size-16 shrink-0 text-ink"
      style={{ animationDelay: `${delay}ms` }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
      <line x1="2" y1="32" x2="62" y2="32" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="32"
        y="26"
        textAnchor="middle"
        className="wdth-condensed"
        fontSize="15"
        fontWeight="700"
        fill="currentColor"
      >
        {tag}
      </text>
      <text x="32" y="49" textAnchor="middle" className="wdth-condensed" fontSize="13" fill="var(--steel)">
        {loop}
      </text>
    </svg>
  );
}
