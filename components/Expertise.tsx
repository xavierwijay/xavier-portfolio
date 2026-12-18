"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { expertise } from "../lib/content";

export function Expertise() {
  const [current, setCurrent] = useState(0);
  return (
    <section className="expert section" id="expertise" data-section="Expertise">
      <div>
        <p className="eyebrow">What I do</p>
        <h2 data-words>Expertise.</h2>
      </div>
      <div>
        {expertise.map(([title, copy, tech], i) => (
          <div className="skill" key={title}>
            <h3>
              <button
                aria-expanded={i === current}
                aria-controls={"skill-" + i}
                onClick={() => setCurrent(i === current ? -1 : i)}
              >
                <span className="mono">0{i + 1}</span>
                {title}
                <Plus aria-hidden="true" />
              </button>
            </h3>
            <div
              id={"skill-" + i}
              className="skill-detail"
              aria-hidden={i !== current}
            >
              <div>
                <p>{copy}</p>
                <strong>{tech}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
