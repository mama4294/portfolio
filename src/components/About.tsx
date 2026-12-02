import { experience } from "../data/experience";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-pipe/50 py-20 sm:py-28">
      <div className="container-page grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <h2
          id="about-title"
          className="wdth-expanded text-4xl font-extrabold tracking-tight sm:text-5xl md:sticky md:top-[calc(var(--header-h)+2rem)] md:self-start"
        >
          About
        </h2>

        <div className="max-w-[40rem]">
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              I'm a chemical engineer who has spent nearly a decade building and running fermentation plants. I joined
              MycoTechnology as a process engineer on a new $40M plant in Aurora, Colorado, and left as VP of Operations
              running it.
            </p>
            <p>
              In between, I scaled up new products, led plant expansions and designed a facility overseas. I also wrote
              much of the control code that runs the equipment and built the software that engineers and operators use
              every day. Most of the projects on this site came out of that work.
            </p>
          </div>

          <h3 className="wdth-wide mt-14 border-b-2 border-ink pb-3 text-lg font-bold">Experience</h3>
          <ol className="mt-8 space-y-12">
            {experience.map((employer) => (
              <li key={employer.company}>
                <p className="wdth-wide text-xl font-bold">{employer.company}</p>
                <p className="mt-1 text-steel">{employer.location}</p>

                {/* Roles hang off a line, like stations on the hero's process line */}
                <ol className="mt-6 space-y-8 border-l-2 border-pipe pl-7">
                  {employer.roles.map((role) => (
                    <li key={role.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-[0.4rem] -left-[calc(1.75rem+8px)] size-3.5 rounded-full border-2 border-ink bg-paper"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="text-lg font-semibold">{role.title}</h4>
                        <p className="text-[0.95rem] text-steel tabular-nums">{role.dates}</p>
                      </div>
                      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-steel marker:text-pipe">
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
