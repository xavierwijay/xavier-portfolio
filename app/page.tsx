import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { images, site, projects, shot } from "../lib/content";
import { Sculptures } from "../components/Sculptures";
import { Beyond } from "../components/Beyond";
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
        {projects.map((p, i) => {
          const card = (
            <Link
              key={p.slug}
              href={"/work/" + p.slug}
              className={p.story ? "block" : "project " + p.slug}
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
                      src={n === 2 && p.story ? p.story.galleryImage : shot(p, n)}
                      width={i === 3 ? 780 : 1440}
                      height={i === 3 ? 1688 : p.story && n === 2 ? 1200 : 960}
                      alt={p.story && n === 2 ? "" : p.captions[n - 1]}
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
          );
          if (!p.story) return card;
          return (
            <article key={p.slug} className={"project " + p.slug}>
              {card}
              <div className="mt-3 flex flex-wrap gap-x-6">
                <External href={site.github + "/" + p.repo}>GitHub</External>
                <External href={p.live}>Live site</External>
              </div>
            </article>
          );
        })}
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
            <div className="intro-lines reveal" aria-hidden="true">
              <svg viewBox="0 0 600 330" fill="none" className="media">
                {Array.from({ length: 36 }, (_, i) => (
                  <path
                    key={i}
                    d={`M-5 ${235 - i * 4} C160 ${260 - i * 9} 190 ${-145 + i * 16} 300 165 S455 ${270 - i * 8} 605 ${70 + i * 5}`}
                    stroke={i === 18 ? "var(--accent)" : "currentColor"}
                    strokeWidth={i === 18 ? 3 : 0.9}
                  />
                ))}
              </svg>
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
              build websites and web apps, from the first screen a customer sees
              to the database behind it.
            </p>
            <p>
              For{" "}
              <Link className="story-link" href="/work/peopleflow">
                PeopleFlow
              </Link>
              , I built a directory in React and connected it to an Express API
              that searches employee records in MongoDB. I like working on both
              sides of that exchange.
            </p>
            <p>
              If we work together, I’ll ask what you need people to do, share a
              working version early and explain the trade-offs before we settle
              on a direction.
            </p>
            <a className="underline-link" href="#contact">
              Let’s talk <ArrowDownRight size={20} />
            </a>
          </div>
          <div className="photo reveal">
            <Image
              {...images.portrait}
              fill
              unoptimized
              className="media"
            />
          </div>
        </section>
        <Beyond />
        <Expertise />
      </main>
      <Footer />
    </>
  );
}
