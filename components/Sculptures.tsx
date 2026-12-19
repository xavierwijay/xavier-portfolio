"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images } from "../lib/content";

const intervalMs = 5000;
const items = images.sculptures;
export function Sculptures() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () =>
      setVisible(onScreen && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.3;
        update();
      },
      { threshold: 0.3 },
    );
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
    if (!visible || touching || focused) return;
    const timer = window.setTimeout(() => step(1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [index, visible, touching, focused]);

  function step(n: number) {
    setIndex((i) => (i + n + items.length) % items.length);
  }
  return (
    <>
      <div
        ref={art}
        className="art"
        data-running={visible && !focused}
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
        className="slide-nav"
        role="group"
        aria-label="Chrome sculptures"
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            setFocused(true);
            step(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <span className="sr-only" aria-live={focused ? "polite" : "off"}>
          {items[index].alt}, {index + 1} of {items.length}
        </span>
        <button
          type="button"
          aria-label="Previous sculpture"
          onClick={() => step(-1)}
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <span className="counter" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
          <i
            style={
              {
                "--index": index,
                "--count": items.length,
              } as React.CSSProperties
            }
          />
          <span>{String(items.length).padStart(2, "0")}</span>
        </span>
        <button
          type="button"
          aria-label="Next sculpture"
          onClick={() => step(1)}
        >
          <ArrowRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </>
  );
}
