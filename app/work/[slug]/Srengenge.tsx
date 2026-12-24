import Image, { getImageProps } from "next/image";
import { External } from "../../../components/Shared";
import { shot, type Project } from "../../../lib/content";
import styles from "./srengenge.module.css";

type SurfProject = Extract<Project, { story: object }>;

function TripView({ project, index }: { project: SurfProject; index: 1 | 2 }) {
  const hero = index === 1;
  const alt = project.captions[index - 1];
  const { props: desktop } = getImageProps({
    src: shot(project, index),
    width: 1440,
    height: 960,
    alt,
    sizes: "88vw",
    quality: 90,
    loading: hero ? "eager" : "lazy",
  });
  const { props: mobile } = getImageProps({
    src: hero
      ? "/images/projects/srengenge/mobile.webp"
      : "/images/projects/srengenge/pricing-mobile.webp",
    width: 780,
    height: 1688,
    alt,
    sizes: "88vw",
    quality: 90,
  });

  return (
    <figure>
      <div className={`case-shot reveal ${hero ? styles.hero : styles.pricing}`}>
        <picture className="media">
          <source
            media="(max-width: 700px)"
            srcSet={mobile.srcSet}
            sizes={mobile.sizes}
            width={mobile.width}
            height={mobile.height}
          />
          <img {...desktop} />
        </picture>
      </div>
      <figcaption>
        {hero ? "01 / Surf trip homepage" : "02 / Group pricing and trip inquiries"}
      </figcaption>
    </figure>
  );
}

export function Srengenge({ project }: { project: SurfProject }) {
  const { story, stack } = project;
  return (
    <>
      <TripView project={project} index={1} />
      <div className="case-info">
        <div>
          <h2>The challenge</h2>
          <p>{story.challenge}</p>
        </div>
        <div>
          <h2>One catalog, three uses</h2>
          <p>{story.approach}</p>
        </div>
      </div>
      <TripView project={project} index={2} />
      <div className="case-info">
        <div>
          <h2>From price to inquiry</h2>
          <p>{story.pricing}</p>
          <p>{story.availability}</p>
        </div>
        <div>
          <h2>Life on the coast</h2>
          <p>{story.gallery}</p>
        </div>
      </div>
      <figure>
        <div className={`case-shot reveal ${styles.gallery}`}>
          <Image
            className="media"
            src={story.galleryImage}
            alt="Six trip photographs showing surfers, friends at their cabin and a hike through the forest"
            width={1440}
            height={1200}
            sizes="88vw"
            quality={90}
          />
        </div>
        <figcaption>03 / The trip gallery</figcaption>
      </figure>
      <div className="case-info">
        <div>
          <h2 className={styles.metric}>≈72%</h2>
          <p>Less data transferred on mobile</p>
        </div>
        <div>
          <h2>Mobile benchmark</h2>
          <p>
            In controlled local tests at 390 × 844 with an empty cache,
            page transfer fell from a median of 3.55 MB to 0.96 MB and
            0.99 MB in two Phase 8 runs. The comparison covers transfer
            size only.
          </p>
          <External href={story.benchmark}>View benchmark</External>
        </div>
      </div>
      <div className="case-info details">
        <div>
          <h2>Engineering</h2>
          <p>{story.engineering}</p>
          <p>{story.testing}</p>
        </div>
        <div>
          <h2>Technology</h2>
          <p>{stack.join(" · ")}</p>
        </div>
      </div>
    </>
  );
}
