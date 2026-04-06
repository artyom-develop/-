import { useEffect, useRef } from 'react';

export const useAnimation = (
  animationFn: (element: HTMLElement) => any,
  dependencies: any[] = []
) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      animationFn(ref.current);
    }
  }, dependencies);

  return ref;
};

export const useScrollAnimation = (
  animationFn: (element: HTMLElement) => void
) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          animationFn(ref.current);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [animationFn]);

  return ref;
};
