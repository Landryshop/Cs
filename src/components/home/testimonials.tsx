"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

export type TestimonialData = {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
};

export function Testimonials({
  testimonials,
}: {
  testimonials: TestimonialData[];
}) {
  const [index, setIndex] = useState(0);
  if (testimonials.length === 0) return null;
  const t = testimonials[index];

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <div className="rounded-2xl bg-navy-950 p-6 text-white">
      <span className="font-heading text-5xl leading-none text-brand-orange">
        &ldquo;
      </span>
      <p className="mt-2 min-h-[96px] text-sm leading-relaxed text-slate-200">
        {t.content}
      </p>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue font-heading font-bold">
          {t.name.charAt(0)}
        </span>
        <div>
          <p className="font-heading font-semibold">{t.name}</p>
          <p className="text-xs text-slate-400">{t.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5 text-brand-orange">
          {Array.from({ length: t.rating }).map((_, i) => (
            <FiStar key={i} className="fill-current" />
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-1.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Témoignage ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-5 bg-brand-orange" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="Précédent"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Suivant"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
