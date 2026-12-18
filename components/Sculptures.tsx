"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { images } from "../lib/content";

const items = images.sculptures;
export function Sculptures() {
  const [index, setIndex] = useState(0);
  const touch = useRef(0);
  function step(n: number) {
    setIndex((i) => (i + n + items.length) % items.length);
  }
  return (
    <>
      <div
        className="art"
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const x = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(x) > 60) step(Math.sign(x));
        }}
      >
        <div className="sculpture">
          <div className="float">
            {items.map((item, i) => (
              <Image
                key={item.src}
                {...item}
                fill
                sizes="(max-width: 700px) 74vw, 45vw"
                quality={90}
                preload={i === 0}
                className={index === i ? "current" : ""}
                aria-hidden={index !== i}
                draggable={false}
              />
            ))}
          </div>
        </div>
        <i className="drop large" />
        <i className="drop small" />
      </div>
      <div
        className="art-controls flex items-center"
        role="group"
        aria-label="Chrome sculptures"
      >
        <span className="counter" aria-live="polite">
          <span className="sr-only">{items[index].alt}, </span>0{index + 1}
          <i style={{ "--index": index } as React.CSSProperties} />
          <span>0{items.length}</span>
        </span>
        <button
          className="circle glass"
          aria-label="Previous sculpture"
          onClick={() => step(-1)}
        >
          <ArrowLeft />
        </button>
        <button
          className="circle glass"
          aria-label="Next sculpture"
          onClick={() => step(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </>
  );
}
