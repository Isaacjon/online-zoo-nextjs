"use client";

import { useEffect, useRef } from "react";

export type UseInfiniteLoopScrollOptions = {
  onScrollActivity?: () => void;
};

export function useInfiniteLoopScroll<T>(
  items: T[] | null | undefined,
  enabled: boolean,
  options?: UseInfiniteLoopScrollOptions
) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const onScrollActivity = options?.onScrollActivity;

  useEffect(() => {
    if (!enabled || !items?.length) return;
    const carousel = scrollRef.current;
    const prevBtn = prevRef.current;
    const nextBtn = nextRef.current;
    if (!carousel || !prevBtn || !nextBtn) return;

    let scrollEndTimeout: number | null = null;

    function handleScrollEnd(): void {
      const node = scrollRef.current;
      if (!node) return;
      const sw = node.scrollWidth / 2;
      const left = node.scrollLeft;
      if (left >= sw) {
        node.style.scrollBehavior = "auto";
        node.scrollLeft = left - sw;
        node.style.scrollBehavior = "";
      } else if (left <= 0) {
        node.style.scrollBehavior = "auto";
        node.scrollLeft = sw + left;
        node.style.scrollBehavior = "";
      }
    }

    function onScroll(): void {
      onScrollActivity?.();
      if (scrollEndTimeout !== null) window.clearTimeout(scrollEndTimeout);
      scrollEndTimeout = window.setTimeout(() => {
        scrollEndTimeout = null;
        handleScrollEnd();
      }, 200);
    }

    carousel.addEventListener("scroll", onScroll, { passive: true });

    function onPrev(): void {
      const node = scrollRef.current;
      if (!node) return;
      const pw = node.clientWidth;
      const sw = node.scrollWidth / 2;
      if (node.scrollLeft <= 0) {
        node.style.scrollBehavior = "auto";
        node.scrollLeft = sw;
        node.style.scrollBehavior = "";
        node.scrollBy({ left: -pw, behavior: "smooth" });
      } else {
        node.scrollBy({ left: -pw, behavior: "smooth" });
      }
    }

    function onNext(): void {
      const node = scrollRef.current;
      if (!node) return;
      const pw = node.clientWidth;
      const sw = node.scrollWidth / 2;
      const left = node.scrollLeft;
      if (left >= sw) {
        node.style.scrollBehavior = "auto";
        node.scrollLeft = left - sw;
        node.style.scrollBehavior = "";
      }
      node.scrollBy({ left: pw, behavior: "smooth" });
    }

    prevBtn.addEventListener("click", onPrev);
    nextBtn.addEventListener("click", onNext);

    const onResize = () => {
      onScrollActivity?.();
      handleScrollEnd();
    };
    window.addEventListener("resize", onResize);

    return () => {
      carousel.removeEventListener("scroll", onScroll);
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      window.removeEventListener("resize", onResize);
      if (scrollEndTimeout !== null) window.clearTimeout(scrollEndTimeout);
    };
  }, [items, enabled, onScrollActivity]);

  return { scrollRef, prevRef, nextRef };
}
