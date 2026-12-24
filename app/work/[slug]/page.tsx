import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { External, Footer } from "../../../components/Shared";
import { projects, shot, site, type Project } from "../../../lib/content";
import { Srengenge } from "./Srengenge";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

async function projectFor({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const p = await projectFor(props);
  return {
    title: p.title,
    description: p.overview,
    alternates: { canonical: "/work/" + p.slug },
    openGraph: {
      title: p.title + " — Xavier",
      description: p.overview,
      images: [shot(p, 1)],
    },
  };
}

export default async function CaseStudy(props: Props) {
  const p = await projectFor(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <main className={"case section " + p.slug} id="main" data-section="Work">
        <Link href="/#work" className="inline-flex items-center gap-2">
          <ArrowLeft size={17} /> All work
        </Link>
        {p.story && <p className="eyebrow">{p.title}</p>}
        <h1>
          {p.story ? (
            <>Rebuilding a <em>Coastal Experience</em></>
          ) : (
            p.title
          )}
          <span>.</span>
        </h1>
        <div className="case-head">
          <p>{p.overview}</p>
          <div className="flex flex-wrap items-center gap-6">
            <External href={site.github + "/" + p.repo}>GitHub</External>
            {p.live && <External href={p.live}>Live site</External>}
          </div>
        </div>
        {p.story ? <Srengenge project={p} /> : <ProjectDetails project={p} />}
        <Link className="next-project" href={"/work/" + next.slug}>
          <span className="eyebrow">Next project</span>
          <span>
            {next.title} <ArrowUpRight />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}

type StandardProject = Extract<Project, { features: string[] }>;

function ProjectDetails({ project: p }: { project: StandardProject }) {
  const mobile = p.slug === "abby-coffee";
  return (
    <>
      {([1, 2] as const).map((n) => (
        <article key={n}>
          <figure>
            <div className="case-shot reveal">
              <Image
                className="media"
                src={shot(p, n)}
                alt={p.captions[n - 1]}
                width={mobile ? 780 : 1440}
                height={mobile ? 1688 : 960}
                sizes={mobile ? "(max-width:700px) 70vw, 34vw" : "86vw"}
                quality={90}
                preload={n === 1}
              />
            </div>
            <figcaption>
              0{n} / {p.captions[n - 1]} ·{" "}
              {p.note || "Local build screenshot"}
            </figcaption>
          </figure>
          <div className="case-info">
            {(n === 1
              ? [
                  ["Context", p.context],
                  ["The problem", p.problem],
                ]
              : [
                  ["Technical approach", p.approach],
                  ["The solution", p.solution],
                ]
            ).map(([label, copy]) => (
              <div key={label}>
                <h2>{label}</h2>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </article>
      ))}
      <div className="case-info details">
        <div>
          <h2>Features</h2>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Technology</h2>
          <p>{p.stack.join(" · ")}</p>
        </div>
      </div>
    </>
  );
}
