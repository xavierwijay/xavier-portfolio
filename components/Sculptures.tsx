"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { images } from "../lib/content";

const intervalMs = 5000;
const items = images.sculptures;
export function Sculptures() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touching, setTouching] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= 0.3;
      update();
    }, { threshold: 0.3 });
    observer.observe(art.current!);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (paused || !visible || touching) return;
    const timer = window.setTimeout(() => step(1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [index, paused, visible, touching]);

  function step(n: number) {
    setIndex((i) => (i + n + items.length) % items.length);
  }
  return (
    <>
      <div
        ref={art}
        className="art"
        onTouchCancel={() => setTouching(false)}
        onTouchStart={(e) => {
          setTouching(true);
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          setTouching(false);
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
        <span className="counter" aria-live={paused || !visible ? "polite" : "off"}>
          <span className="sr-only">{items[index].alt}, </span>0{index + 1}
          <i style={{ "--index": index } as React.CSSProperties} />
          <span>0{items.length}</span>
        </span>
        <button
          className="circle glass playback"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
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
