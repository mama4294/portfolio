import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Contact } from "../components/Contact";
import { About } from "../components/About";
import { skills } from "../data/projects";

export function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-pipe/50 bg-surface py-20 sm:py-28">
      <div className="container-page">
        <h2 id="skills-title" className="wdth-expanded text-4xl font-extrabold tracking-tight sm:text-5xl">
          Skills
        </h2>
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3 className="wdth-wide border-b-2 border-ink pb-3 text-lg font-bold">{group}</h3>
              <ul className="divide-y divide-pipe/40">
                {items.map((item) => (
                  <li key={item} className="py-2.5 text-steel">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
