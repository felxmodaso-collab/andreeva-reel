"use client";
import { useEffect, useRef, useState } from "react";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (p: string) => `${BP}${p.startsWith("/") ? p : `/${p}`}`;

type Slide = {
  video: string;
  poster: string;
  title: React.ReactNode;
  caption?: React.ReactNode;
  cta?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    video: "m1-coach",
    poster: "hero-m1-coach.jpg",
    title: (
      <>
        Чемпионка <span className="text-blood">мира</span>
        <br />и <span className="text-blood">Европы</span>
      </>
    ),
    caption: "По боксу и кикбоксингу",
  },
  {
    video: "m2-action",
    poster: "hero-m2-action.jpg",
    title: (
      <>
        <span className="text-blood">ЛИЧНО</span>
        <br />работает с каждым.
      </>
    ),
    caption: "Не группа. Не ассистент. Я.",
  },
  {
    video: "m3-pads",
    poster: "hero-m3-pads.jpg",
    title: (
      <>
        Не отпуск.
        <br /><span className="text-blood">Сборы.</span>
      </>
    ),
    caption: "9 дней · 13 тренировок",
  },
  {
    video: "m4-spar",
    poster: "hero-m4-spar.jpg",
    title: (
      <>
        13 тренировок
        <br /><span className="text-blood">+ видеоразбор</span>
      </>
    ),
    caption: "Каждый день. На молекулы.",
  },
  {
    video: "m5-tech",
    poster: "hero-m5-tech.jpg",
    title: (
      <>
        Шаг. Уклон.
        <br /><span className="text-blood">Удар.</span>
      </>
    ),
    caption: "40 минут на один элемент",
  },
  {
    video: "m6-cross",
    poster: "hero-m6-cross.jpg",
    title: (
      <>
        Финальный
        <br /><span className="text-blood">кросс</span>
        <br />на гору.
      </>
    ),
    caption: "Проверка характера",
  },
  {
    video: "m7-bag",
    poster: "hero-m7-bag.jpg",
    title: (
      <>
        Без алкоголя.
        <br /><span className="text-blood">Без мата.</span>
      </>
    ),
    caption: "Опоздал — ночной кросс",
  },
  {
    video: "m8-camp",
    poster: "hero-m8-camp.jpg",
    title: (
      <>
        <span className="text-blood">Чемальский</span>
        <br />Алтай.
      </>
    ),
    caption: "Сосновый лес. Река Катунь.",
  },
  {
    video: "m9-strict",
    poster: "hero-m9-strict.jpg",
    title: (
      <>
        Дисциплина.
        <br /><span className="text-blood">Не фитнес.</span>
      </>
    ),
    caption: "У других — фитнес. У меня — дисциплина.",
  },
  {
    video: "m10-finish",
    poster: "hero-m10-finish.jpg",
    title: (
      <>
        3—11 июня
        <br /><span className="text-blood">2026.</span>
      </>
    ),
    caption: "Алтай. Сборы Светланы Андреевой.",
    cta: { label: "Забронировать место →", href: "https://t.me/+79151009929" },
  },
];

export default function Reel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.idx);
          const v = refs.current[i];
          if (!v) continue;
          if (e.isIntersecting && e.intersectionRatio > 0.6) {
            setActive(i);
            v.currentTime = 0;
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { root: container, threshold: [0, 0.6, 1] }
    );

    const sections = container.querySelectorAll<HTMLElement>("[data-slide]");
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const next = () => {
    const c = containerRef.current;
    if (!c) return;
    c.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="reel-scroll relative">
      {slides.map((s, i) => (
        <section
          key={i}
          data-slide
          data-idx={i}
          className="slide relative bg-ink overflow-hidden"
        >
          <video
            ref={(el) => {
              refs.current[i] = el;
            }}
            loop
            muted
            playsInline
            preload={i <= 1 ? "auto" : "metadata"}
            poster={asset(`/posters/${s.poster}`)}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "saturate(0.95) contrast(1.08) brightness(0.85)" }}
          >
            <source src={asset(`/video/hero/${s.video}.webm`)} type="video/webm" />
            <source src={asset(`/video/hero/${s.video}.mp4`)} type="video/mp4" />
          </video>

          {/* Dark gradient + side scrim для текста */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/30 pointer-events-none" />

          {/* Header (только на первой) */}
          {i === 0 && (
            <div className="absolute top-0 left-0 right-0 px-5 md:px-12 pt-[calc(env(safe-area-inset-top)+1rem)] pb-4 flex justify-between items-center text-xs uppercase tracking-[0.22em] text-bone/85 z-10">
              <span>КИТЭК · АЛТАЙ 2026</span>
              <a href="tel:+79151009929" className="hover:text-bone">
                8-915-100-99-29
              </a>
            </div>
          )}

          {/* Slide content */}
          <div className="relative z-10 h-full flex flex-col justify-end px-5 md:px-12 pb-[calc(env(safe-area-inset-bottom)+2.5rem)] md:pb-20 max-w-screen-xl mx-auto">
            <p
              className="text-[0.7rem] md:text-xs uppercase tracking-[0.28em] text-bloodLight mb-4 md:mb-6 font-medium"
              style={{
                opacity: active === i ? 1 : 0,
                transform: active === i ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.5s ease, transform 0.5s ease",
                transitionDelay: active === i ? "0.15s" : "0s",
              }}
            >
              {String(i + 1).padStart(2, "0")} · {slides.length}
            </p>
            <h2
              className="font-display font-black leading-[0.92] tracking-tight text-bone"
              style={{
                fontSize: "clamp(2.8rem, 9vw, 6.5rem)",
                opacity: active === i ? 1 : 0,
                transform: active === i ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.7s cubic-bezier(.22,.61,.36,1), transform 0.7s cubic-bezier(.22,.61,.36,1)",
                transitionDelay: active === i ? "0.25s" : "0s",
              }}
            >
              {s.title}
            </h2>
            {s.caption && (
              <p
                className="mt-4 md:mt-6 text-base md:text-2xl text-bone/85 font-medium max-w-2xl"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: active === i ? "translateY(0)" : "translateY(20px)",
                  transition: "opacity 0.7s cubic-bezier(.22,.61,.36,1), transform 0.7s cubic-bezier(.22,.61,.36,1)",
                  transitionDelay: active === i ? "0.45s" : "0s",
                }}
              >
                {s.caption}
              </p>
            )}
            {s.cta && (
              <div
                className="mt-6 md:mt-10"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: active === i ? "translateY(0)" : "translateY(20px)",
                  transition: "opacity 0.7s cubic-bezier(.22,.61,.36,1), transform 0.7s cubic-bezier(.22,.61,.36,1)",
                  transitionDelay: active === i ? "0.6s" : "0s",
                }}
              >
                <a
                  href={s.cta.href}
                  className="inline-flex items-center gap-2 bg-blood text-bone font-bold uppercase tracking-wider px-7 md:px-10 py-4 md:py-5 hover:bg-bloodLight transition-colors text-base md:text-lg"
                >
                  {s.cta.label}
                </a>
              </div>
            )}
          </div>

          {/* Side progress (всегда) */}
          <div className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-10">
            {slides.map((_, k) => (
              <span
                key={k}
                className={`w-[2px] rounded-full transition-all duration-500 ${
                  k === active ? "h-7 bg-blood" : "h-3 bg-bone/30"
                }`}
                aria-hidden
              />
            ))}
          </div>

          {/* Down indicator (на всех кроме последней) */}
          {i < slides.length - 1 && (
            <button
              type="button"
              onClick={next}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-bone/65 hover:text-bone z-10"
              aria-label="Дальше"
              style={{
                animation: active === i ? "reelArrow 1.6s ease-in-out infinite" : "none",
              }}
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7 fill-none stroke-current" strokeWidth="2">
                <path d="M6 10l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </section>
      ))}

      <style jsx>{`
        @keyframes reelArrow {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 6px); }
        }
      `}</style>
    </div>
  );
}
