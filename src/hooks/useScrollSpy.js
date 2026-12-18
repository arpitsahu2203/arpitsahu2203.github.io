import { useEffect, useState } from "react";

export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [supportsNativeTimeline, setSupportsNativeTimeline] = useState(false);

  useEffect(() => {
    const hasScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()");
    setSupportsNativeTimeline(hasScrollTimeline);

    if (!hasScrollTimeline) {
      const updateProgress = () => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable <= 0) {
          setScrollProgress(0);
          return;
        }
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      return () => {
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
      };
    }
  }, []);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[visible.length - 1].target.id);
        }
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );

    const handleBottomScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    for (const el of elements) {
      observer.observe(el);
    }
    window.addEventListener("scroll", handleBottomScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleBottomScroll);
    };
  }, [sectionIds]);

  return { activeId, scrollProgress, supportsNativeTimeline };
}
