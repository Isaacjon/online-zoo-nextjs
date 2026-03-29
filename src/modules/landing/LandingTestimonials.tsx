"use client";

import Link from "next/link";
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Feedback } from "@/lib/api/types";
import type { LandingFeedbackInitial } from "./landingServerTypes";
import { useInfiniteLoopScroll } from "./hooks/useInfiniteLoopScroll";

const ERROR_MESSAGE = "Something went wrong. Please, refresh the page";

function FeedbackTile({ feedback }: { feedback: Feedback }) {
  const meta = `${feedback.city}, ${feedback.month} ${feedback.year}`;
  return (
    <li className="feedback-tile">
      <span className="feedback-tile__quote" aria-hidden="true">
        <img src="/assets/icons/quote.svg" alt="" />
      </span>
      <h4 className="feedback-tile__meta">{meta}</h4>
      <p className="feedback-tile__body">{feedback.text}</p>
      <cite className="feedback-tile__author">{feedback.name}</cite>
    </li>
  );
}

export type LandingTestimonialsProps = {
  initial: LandingFeedbackInitial;
};

export function LandingTestimonials({ initial }: LandingTestimonialsProps) {
  const items: Feedback[] | null =
    initial.status === "ok" ? initial.items : null;
  const [activeDot, setActiveDot] = useState(0);
  const updateActiveDotRef = useRef<() => void>(() => {});
  const notifyScrollActivity = useCallback(() => {
    updateActiveDotRef.current();
  }, []);

  const dotCount = useMemo(() => {
    if (!items?.length) return 4;
    const n = items.length;
    return Math.min(4, Math.max(1, Math.ceil(n / 2)));
  }, [items]);

  const testimonialsScrollEnabled = initial.status === "ok" && !!items?.length;
  const { scrollRef, prevRef, nextRef } = useInfiniteLoopScroll(items, testimonialsScrollEnabled, {
    onScrollActivity: notifyScrollActivity,
  });

  useLayoutEffect(() => {
    updateActiveDotRef.current = () => {
      const slider = scrollRef.current;
      if (!slider || !items?.length) return;
      const setWidth = slider.scrollWidth / 2;
      const maxScroll = setWidth - slider.clientWidth;
      if (maxScroll <= 0) {
        setActiveDot(0);
        return;
      }
      const positions = Array.from({ length: dotCount }, (_, i) =>
        i === dotCount - 1 ? maxScroll : Math.round((maxScroll * i) / (dotCount - 1))
      );
      const scrollLeft = slider.scrollLeft % setWidth;
      let best = 0;
      let minDist = Infinity;
      positions.forEach((pos, i) => {
        const dist = Math.abs(scrollLeft - pos);
        if (dist < minDist) {
          minDist = dist;
          best = i;
        }
      });
      setActiveDot(best);
    };
  }, [items, dotCount, scrollRef]);

  function scrollToDot(index: number): void {
    const slider = scrollRef.current;
    if (!slider || !items?.length) return;
    const setWidth = slider.scrollWidth / 2;
    const maxScroll = setWidth - slider.clientWidth;
    if (maxScroll <= 0) return;
    const positions = Array.from({ length: dotCount }, (_, i) =>
      i === dotCount - 1 ? maxScroll : Math.round((maxScroll * i) / (dotCount - 1))
    );
    const target = positions[index] ?? 0;
    slider.scrollTo({ left: target, behavior: "smooth" });
  }

  const hasItems = initial.status === "ok" && !!items?.length;

  return (
    <section className="testimonials">
      <div className="testimonials__wrapper">
        <div className="testimonials__main">
          <header className="testimonials__intro">
            <h3 className="testimonials__heading">What our users think</h3>
            <p className="testimonials__subtext">
              We are continuously striving to improve the experiences of our future
              guests. Below you can leave your own feedback, or simply view feedback
              from past clients.
            </p>
          </header>

          <div className="testimonials__deck">
            <div ref={scrollRef} className="testimonials__scroll" id="testimonials-scroll">
              {!hasItems && (
                <div className="slider-error">
                  <p className="slider-error__text">{ERROR_MESSAGE}</p>
                </div>
              )}
              {hasItems && items && (
                <ul className="testimonials__list">
                  {items.map((f) => (
                    <FeedbackTile key={f.id} feedback={f} />
                  ))}
                  {items.map((f) => (
                    <FeedbackTile key={`dup-${f.id}`} feedback={f} />
                  ))}
                </ul>
              )}
            </div>

            <nav className="testimonials__nav" aria-label="Testimonials navigation">
              <button
                ref={prevRef}
                type="button"
                className="testimonials__nav-btn testimonials__nav-btn--prev"
                aria-label="Previous"
              >
                <img src="/assets/icons/union.svg" alt="" width={24} height={22} />
              </button>
              <button
                ref={nextRef}
                type="button"
                className="testimonials__nav-btn testimonials__nav-btn--next"
                aria-label="Next"
              >
                <img src="/assets/icons/union.svg" alt="" width={24} height={22} />
              </button>
            </nav>

            <div className="testimonials__pager" role="group" aria-label="Testimonials pagination">
              {Array.from({ length: dotCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`testimonials__pager-dot${i === activeDot ? " testimonials__pager-dot--active" : ""}`}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === activeDot ? "true" : undefined}
                  onClick={() => scrollToDot(i)}
                />
              ))}
            </div>
          </div>
        </div>
        <Link href="/contact" className="testimonials__cta">
          <span>Leave Feedback</span>
          <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
        </Link>
      </div>
    </section>
  );
}
