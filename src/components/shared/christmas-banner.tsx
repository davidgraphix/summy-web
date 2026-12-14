"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gift } from "lucide-react";

const slides = [
  { title: "Megadealers Christmas Sale", text: "Upgrade your home before the family arrives." },
  { title: "Bigger screens, merrier nights", text: "Shop TVs for the holiday movie marathon." },
  { title: "Keep the jollof fresh", text: "Fridges and freezers ready for Christmas cooking." },
  { title: "Stay cool this Detty December", text: "Air conditioners for a full house of guests." },
];

// Fixed values (not Math.random) to avoid hydration errors
const flakes = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 41) % 100,
  size: 3 + (i % 4),
  duration: 5 + (i % 5),
  delay: -((i * 7) % 10),
}));

const bulbColors = ["#ffd166", "#4ade80", "#60a5fa", "#ffffff"];

export function ChristmasBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [paused]);
const slide = slides[index % slides.length]!;

  return (
    <section
      aria-label="Christmas promo"
      className="mx-auto w-full max-w-7xl px-4 py-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-r from-[#a30d22] via-[#d3142f] to-[#a30d22] text-white shadow-lg shadow-red-900/20 dark:from-[#0b1d45] dark:via-[#6d0f24] dark:to-[#0b1d45] dark:ring-1 dark:ring-white/10">
        {/* String lights */}
        <div aria-hidden className="absolute inset-x-0 top-0 flex justify-between border-t border-white/30 px-3">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className={`xb-bulb h-2.5 w-1.5 rounded-b-full ${i > 13 ? "hidden sm:block" : ""}`}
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
              <span className="block rounded-full bg-white/70" style={{ width: f.size, height: f.size }} />
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 px-5 pb-5 pt-7 text-center sm:flex-row sm:px-8 sm:text-left">
          <div aria-hidden className="xb-gift hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 sm:grid">
            <Gift className="h-8 w-8 text-[#ffd166]" />
          </div>

          <div key={index} className="xb-slide min-h-[4.5rem] flex-1">
            <h2 className="text-xl font-extrabold tracking-tight sm:text-3xl">{slide.title}</h2>
            <p className="mt-1 text-sm text-white/85 sm:text-base">{slide.text}</p>
          </div>

          <Link
            href="/products"
            className="shrink-0 rounded-full bg-[#ffd166] px-6 py-3 text-sm font-bold text-[#3b0a12] transition hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Shop Christmas deals
          </Link>
        </div>
      </div>
    </section>
  );
}

const css = `
.xb-bulb { animation: xb-twinkle 1.4s ease-in-out infinite; box-shadow: 0 0 10px 2px currentColor; }
.xb-flake { animation: xb-fall linear infinite; }
.xb-gift { animation: xb-swing 2.5s ease-in-out infinite; }
.xb-slide { animation: xb-in .6s ease-out; }
@keyframes xb-twinkle { 50% { opacity: .3; } }
@keyframes xb-fall { from { transform: translateY(-10%); } to { transform: translateY(105%); } }
@keyframes xb-swing { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
@keyframes xb-in { from { opacity: 0; transform: translateX(30px); } }
@media (prefers-reduced-motion: reduce) {
  .xb-bulb, .xb-flake, .xb-gift, .xb-slide { animation: none; }
}
`;