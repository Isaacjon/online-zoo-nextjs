"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const DOTS = 4;

export function SupportAnimalsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActive = useCallback(() => {
    const slider = sliderRef.current;
    const list = listRef.current;
    if (!slider || !list) return;
    const maxScroll = list.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    const positions = Array.from({ length: DOTS }, (_, i) =>
      i === DOTS - 1 ? maxScroll : Math.round((maxScroll * i) / (DOTS - 1))
    );
    const scrollLeft = slider.scrollLeft;
    let best = 0;
    let minDist = Infinity;
    positions.forEach((pos, i) => {
      const dist = Math.abs(scrollLeft - pos);
      if (dist < minDist) {
        minDist = dist;
        best = i;
      }
    });
    setActiveIndex(best);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    queueMicrotask(() => {
      updateActive();
    });
    return () => {
      slider.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [updateActive]);

  function goToPage(index: number): void {
    const slider = sliderRef.current;
    const list = listRef.current;
    if (!slider || !list) return;
    const maxScroll = list.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) return;
    const positions = Array.from({ length: DOTS }, (_, i) =>
      i === DOTS - 1 ? maxScroll : Math.round((maxScroll * i) / (DOTS - 1))
    );
    slider.scrollTo({ left: positions[index] ?? 0, behavior: "smooth" });
  }

  return (
    <section className="support-animals">
      <div className="support-animals__container container">
        <div className="support-animals__header">
          <h3 className="support-animals__title">Care for the animals you love</h3>
          <p className="support-animals__subtitle">
            You can help to look after the animals you love with your gift today
          </p>
        </div>

        <div ref={sliderRef} className="support-animals__slider">
          <ul ref={listRef} className="support-animals__list">
            <li className="support-animals__image">
              <img src="/assets/images/donate/koala.jpg" alt="Koala" />
            </li>

            <li className="support-card">
              <Link href="/animal?animal=panda" className="support-card__link" />
              <div className="support-card__image">
                <img src="/assets/images/donate/panda.jpg" alt="Panda" />
              </div>
              <div className="support-card__content">
                <p className="support-card__text">
                  Your $30 could give Lucas a slice of panda cake, made with our secret
                  recipe.
                </p>
                <Link href="/animal?animal=panda" className="btn_orange-ghost support-card__btn">
                  <span>Feed</span>
                  <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
                </Link>
              </div>
            </li>

            <li className="support-card">
              <Link href="/animal?animal=tiger" className="support-card__link" />
              <div className="support-card__image">
                <img src="/assets/images/donate/tiger.jpg" alt="Tiger" />
              </div>
              <div className="support-card__content">
                <p className="support-card__text">
                  Your $150 will help to care for Senja, a Sumatran tiger, for three weeks.
                </p>
                <Link href="/animal?animal=tiger" className="btn_orange-ghost support-card__btn">
                  <span>Feed</span>
                  <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
                </Link>
              </div>
            </li>

            <li className="support-card">
              <Link href="/animal?animal=lemur" className="support-card__link" />
              <div className="support-card__image">
                <img src="/assets/images/donate/lemur.jpg" alt="Lemur" />
              </div>
              <div className="support-card__content">
                <p className="support-card__text">
                  With your support, we can give Andy his favorite fruits. Especially when
                  it&apos;s not fruit season in its natural habitat.
                </p>
                <Link href="/animal?animal=lemur" className="btn_orange-ghost support-card__btn">
                  <span>Feed</span>
                  <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
                </Link>
              </div>
            </li>

            <li className="support-card">
              <Link href="/animal?animal=eagle" className="support-card__link" />
              <div className="support-card__image">
                <img src="/assets/images/donate/eagle.jpg" alt="Eagles" />
              </div>
              <div className="support-card__content">
                <p className="support-card__text">
                  Sam & Lora have hatched and raised numerous young and will be happy with
                  your help.
                </p>
                <Link href="/animal?animal=eagle" className="btn_orange-ghost support-card__btn">
                  <span>Feed</span>
                  <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
                </Link>
              </div>
            </li>
          </ul>
        </div>

        <ul className="support-animals__pagination">
          {Array.from({ length: DOTS }, (_, i) => (
            <li key={i}>
              <button
                type="button"
                className={`support-animals__pagination-item${i === activeIndex ? " support-animals__pagination-item_active" : ""}`}
                onClick={() => goToPage(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === activeIndex ? "true" : undefined}
              />
            </li>
          ))}
        </ul>

        <Link href="/animal" className="btn_navy-outlined support-animals__btn">
          <span>Choose your favourite</span>
          <img src="/assets/icons/union.svg" alt="" width={24} height={22} className="btn__icon" />
        </Link>
      </div>

      <div className="support-animals__hero">
        <img
          className="support-animals__hero-img"
          src="/assets/images/donate/touch-the-animal.jpg"
          alt="Touch the animal"
        />
      </div>
    </section>
  );
}
