import Image from "next/image";
import { background, images } from "../lib/content";

export function Beyond() {
  return (
    <section
      className="section beyond"
      id="beyond"
      data-section="About"
      aria-labelledby="beyond-title"
    >
      <h2 id="beyond-title" data-words>
        Beyond the <em>Code.</em>
      </h2>
      <div className="beyond-layout">
        <div className="photo reveal">
          <Image
            {...images.speaking}
            fill
            sizes="(max-width:700px) 90vw, 42vw"
            className="media"
          />
        </div>
        <div className="beyond-story">
          <p>{background.education}</p>
          <dl>
            {background.highlights.map(({ label, title, detail }) => (
              <div className="highlight" key={label}>
                <dt className="mono">{label}</dt>
                <dd>
                  {title}
                  <span>{detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
