"use client";

import { useState, useEffect, useRef } from "react";

const getLink = () => ["https://onlyfans", ".com/mona", "flower35/c3"].join("");

const BLOCKED_UA = [
  "facebookexternalhit", "facebot", "twitterbot", "linkedinbot",
  "googlebot", "bingbot", "yandexbot", "duckduckbot", "baiduspider",
  "ahrefsbot", "semrushbot", "scrapy", "curl", "wget", "python-requests",
];

/** A random spot on the visible part of the screen, in pixels. */
const randomSpot = () => ({
  x: window.innerWidth * (0.08 + Math.random() * 0.82),
  y: window.innerHeight * (0.08 + Math.random() * 0.75),
});

export function ButterflyGame() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [popPos, setPopPos] = useState<{ x: number; y: number } | null>(null);
  const emojiRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const visible = pos !== null;
  const popped = popPos !== null;

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (BLOCKED_UA.some((bot) => ua.includes(bot))) return;
    const show = () => setPos((p) => p ?? randomSpot());
    window.addEventListener("mousemove", show, { once: true });
    window.addEventListener("touchstart", show, { once: true, passive: true });
    const fallback = setTimeout(show, 1500);
    return () => {
      window.removeEventListener("mousemove", show);
      window.removeEventListener("touchstart", show);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!visible || popped) return;
    const fly = () => setPos(randomSpot());
    const first = setTimeout(fly, 50);
    const timer = setInterval(fly, 3500);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [visible, popped]);

  // On small screens the button can appear below the fold, so bring it into view.
  useEffect(() => {
    if (!popped) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    linkRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  }, [popped]);

  // Burst where the emoji is on screen right now, not where it was heading.
  const handleCatch = () => {
    const box = emojiRef.current?.getBoundingClientRect();
    if (box) setPopPos({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  return (
    // Holds the button's place so nothing jumps when it appears.
    <div className="flex justify-center w-full min-h-18">
      {visible && !popped && (
        <button
          ref={emojiRef}
          onClick={handleCatch}
          className="fly fixed left-0 top-0 z-50 cursor-pointer select-none bg-transparent border-none p-2 leading-none"
          style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}
          aria-label="Catch the emoji"
        >
          <span className="fly-bob">🌸</span>
        </button>
      )}

      {popped && (
        <div
          className="fixed left-0 top-0 z-50 pointer-events-none"
          style={{ transform: `translate(${popPos.x}px, ${popPos.y}px) translate(-50%, -50%)` }}
        >
          {["✨","🌸","💫","⭐","🌺","✨","💖","🌸"].map((p, i) => (
            <span key={i} className="absolute text-xl"
              style={{ animation: `burst-${i % 4} 0.7s ease-out forwards`, animationDelay: `${i * 0.04}s` }}>
              {p}
            </span>
          ))}
        </div>
      )}

      {popped && (
        <div className="flex flex-col items-center gap-3 mt-6 w-full max-w-sm animate-fade-in">
          <a
            ref={(el) => { linkRef.current = el; if (el) el.href = getLink(); }}
            target="_blank"
            rel="noopener noreferrer"
            className="scroll-mb-8 flex items-center justify-center gap-2.5 w-full px-6 py-3.5 rounded-full bg-blue-500 text-white font-medium text-sm transition-[background-color,transform] duration-300 hover:bg-blue-400 hover:scale-[1.02] active:scale-[0.98]"
          >
            OnlyFans
          </a>
        </div>
      )}
    </div>
  );
}
