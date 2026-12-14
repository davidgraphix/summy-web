"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Gift } from "lucide-react";

const slides = [
  { title: "Mega Dealers Christmas Promo", text: "Buy one, get a free gift on selected items." },
  { title: "Buy a TV, unwrap a bonus", text: "Movie nights come with a little extra this season." },
  { title: "Buy a fridge, get a festive gift", text: "More room for Christmas food, plus a gift from us." },
  { title: "Stay cool and collect a gift", text: "Selected air conditioners come with a Christmas bonus." },
];

// Fixed values (not Math.random) to avoid hydration errors
const flakes = Array.from({ length: 20 }, (_, i) => ({
  left: (i * 41) % 100,
  size: 2 + (i % 4),
  duration: 4 + (i % 5),
  delay: -((i * 7) % 10),
}));

const bulbColors = ["#ffd166", "#4ade80", "#60a5fa", "#ffffff"];

export function ChristmasBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [paused, index]);

  const slide = slides[index % slides.length]!;

  // Scrolls so the content below the banner sits just under the sticky header
  const scrollToDeals = () => {
    const section = sectionRef.current;
    if (!section) return;
    const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
    const top = section.getBoundingClientRect().bottom + window.scrollY - headerHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Christmas promo"
      className="mx-auto w-full max-w-7xl px-3 py-2 sm:px-5 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-r from-[#8f0a1e] via-[#d3142f] to-[#8f0a1e] text-white shadow-lg shadow-red-900/20 dark:from-[#0b1d45] dark:via-[#7a1028] dark:to-[#0b1d45] dark:ring-1 dark:ring-[#ffd166]/25">
        {/* String lights */}
        <div aria-hidden className="absolute inset-x-0 top-0 flex justify-between border-t border-white/30 px-3">
          {Array.from({ length: 32 }, (_, i) => (
            <span
              key={i}
              className={`xb-bulb h-2 w-1.5 rounded-b-full ${i > 15 ? "hidden sm:block" : ""}`}
              style={{
                color: bulbColors[i % 4],
                background: "currentColor",
                animationDelay: `${(i % 4) * 0.35}s`,
              }}
            />
          ))}
        </div>

        {/* Snow */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {flakes.map((f, i) => (
            <span
              key={i}
              className="xb-flake absolute inset-y-0"
              style={{
                left: `${f.left}%`,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
              }}
            >
              <span className="block rounded-full bg-white/60" style={{ width: f.size, height: f.size }} />
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 px-4 pb-5 pt-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:text-left">
          <div aria-hidden className="xb-gift hidden h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15 sm:grid">
            <Gift className="h-6 w-6 text-[#ffd166]" />
          </div>

          <div key={index} className="xb-slide flex min-h-[3.5rem] flex-1 flex-col justify-center">
            <h2 className="text-lg font-extrabold leading-tight tracking-tight sm:text-2xl">{slide.title}</h2>
            <p className="text-xs text-white/85 sm:text-sm">{slide.text}</p>
          </div>

          <button
            type="button"
            onClick={scrollToDeals}
            className="xb-shine relative flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-[#ffd166] px-5 py-2.5 text-sm font-bold text-[#3b0a12] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Shop Christmas deals
            <ChevronDown aria-hidden className="h-4 w-4" />
          </button>
        </div>

        {/* Slide dots */}
        <div className="absolute inset-x-0 bottom-0.5 flex justify-center">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show promo ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="grid h-4 place-items-center px-0.5"
            >
              <span className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-[#ffd166]" : "w-1.5 bg-white/50"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
.xb-bulb { animation: xb-twinkle 1.4s ease-in-out infinite; box-shadow: 0 0 8px 2px currentColor; }
.xb-flake { animation: xb-fall linear infinite; }
.xb-gift { animation: xb-swing 2.5s ease-in-out infinite; }
.xb-slide { animation: xb-in .6s ease-out; }
.xb-shine::after { content: ""; position: absolute; top: 0; bottom: 0; width: 30%; left: -40%; transform: skewX(-20deg); background: rgba(255,255,255,.7); animation: xb-shine 3s ease-in-out infinite; }
@keyframes xb-twinkle { 50% { opacity: .3; } }
@keyframes xb-fall { from { transform: translateY(-10%); } to { transform: translateY(105%); } }
@keyframes xb-swing { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
@keyframes xb-in { from { opacity: 0; transform: translateY(12px); } }
@keyframes xb-shine { 60%,100% { left: 130%; } }
@media (prefers-reduced-motion: reduce) {
  .xb-bulb, .xb-flake, .xb-gift, .xb-slide, .xb-shine::after { animation: none; }
}
`;