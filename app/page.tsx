import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { images, site, projects, shot } from "../lib/content";
import { Sculptures } from "../components/Sculptures";
import { Expertise } from "../components/Expertise";
import { External, Footer } from "../components/Shared";

export const metadata = { alternates: { canonical: "/" } };

function Hero() {
  return (
    <section className="hero" data-section="" aria-label="Introduction">
      <div className="hero-copy">
        <p className="eyebrow enter">Freelance · {site.location}</p>
        <h1 aria-label={site.fullName}>
          {[...site.name, "."].map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ "--order": i } as React.CSSProperties}
            >
              {letter}
            </span>
          ))}
        </h1>
        <h2 className="enter">
          Full Stack <em>Developer.</em>
        </h2>
        <p className="summary enter">{site.description}</p>
        <div className="actions flex items-center enter">
          <a className="pill magnetic" href="#work">
            Selected Work <ArrowDown size={19} />
          </a>
          <External href={site.github} className="pill secondary magnetic">
            GitHub
          </External>
        </div>
      </div>
      <Sculptures />
      <a className="explore mono" href="#intro">
        <ArrowDown size={16} /> Scroll to explore
      </a>
    </section>
  );
}

function Work() {
  return (
    <section id="work" data-section="Work" className="section work">
      <div className="work-heading flex justify-between items-end">
        <h2 data-words>
          Selected <em>Work.</em>
        </h2>
        <span className="mono">(0{projects.length})</span>
      </div>
      <div className="projects">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={"/work/" + p.slug}
            className={"project " + p.slug}
          >
            <div className="project-visual reveal">
              {p.slug === "abby-coffee" && (
                <Image
                  src={images.coffee}
                  alt=""
                  fill
                  sizes="(max-width:700px) 90vw, 42vw"
                  className="coffee-table"
                />
              )}
              <div className="media">
                {([1, 2] as const).map((n) => (
                  <Image
                    key={n}
                    src={shot(p, n)}
                    width={i === 3 ? 780 : 1440}
                    height={i === 3 ? 1688 : 960}
                    alt={p.captions[n - 1]}
                    quality={85}
                    sizes={i === 3 ? "36vw" : "(max-width: 700px) 90vw, 55vw"}
                  />
                ))}
              </div>
              <span className="preview" aria-hidden="true">
                View project <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="project-title flex justify-between items-center">
              <h3>{p.title}</h3>
              <ArrowUpRight aria-hidden="true" />
            </div>
            <p>{p.summary}</p>
            <span className="project-stack mono">
              {p.stack.slice(0, 3).join("  /  ")}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <section
          className="section intro dark"
          id="intro"
          data-section=""
          data-tone="dark"
        >
          <p className="eyebrow">From idea to interface</p>
          <h2 data-words>
            What should your users be able to <em>do?</em>
          </h2>
          <div className="intro-body">
            <div className="photo reveal">
              <Image
                {...images.workspace}
                fill
                sizes="(max-width:700px) 90vw, 48vw"
                className="media"
              />
            </div>
            <div>
              <p>
                Choose a surf trip. Find a teammate. Order coffee with less
                sugar.
              </p>
              <p>
                I start with the task your customer needs to finish. Then I
                design the steps, build the interface and connect the data
                behind it.
              </p>
              <a className="underline-link" href="#work">
                Explore the work <ArrowDownRight size={20} />
              </a>
            </div>
          </div>
        </section>
        <Work />
        <section className="section about" id="about" data-section="About">
          <div>
            <p className="eyebrow">About me</p>
            <h2 data-words>
              I’m {site.name} <em>{site.familyName}.</em>
            </h2>
            <p>
              I’m a freelance full stack developer based in {site.location}. I
              like figuring out how a design holds up once real people start
              using it.
            </p>
            <p>
              Take a search box. I care about how it feels to type, what you see
              when nothing matches and how the database finds the right records.
              I build all three parts.
            </p>
            <p>
              When we work together, I’ll share working versions early so we can
              try things, talk through trade-offs and decide what to build next.
            </p>
            <a className="underline-link" href="#contact">
              Let’s talk <ArrowDownRight size={20} />
            </a>
          </div>
          <div className="photo reveal">
            <Image
              {...images.portrait}
              fill
              sizes="(max-width:700px) 90vw, 35vw"
              className="media"
            />
          </div>
        </section>
        <Expertise />
      </main>
      <Footer />
    </>
  );
}
