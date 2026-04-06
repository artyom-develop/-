import gsap from 'gsap';

export const fadeIn = (element: HTMLElement, duration = 0.6) => {
  return gsap.to(element, {
    opacity: 1,
    duration,
    ease: 'power2.out',
  });
};

export const slideInUp = (element: HTMLElement, duration = 0.6, delay = 0) => {
  return gsap.to(element, {
    y: 0,
    opacity: 1,
    duration,
    delay,
    ease: 'power2.out',
  });
};

export const slideInDown = (element: HTMLElement, duration = 0.6, delay = 0) => {
  return gsap.to(element, {
    y: 0,
    opacity: 1,
    duration,
    delay,
    ease: 'power2.out',
  });
};

export const slideInLeft = (element: HTMLElement, duration = 0.6, delay = 0) => {
  return gsap.to(element, {
    x: 0,
    opacity: 1,
    duration,
    delay,
    ease: 'power2.out',
  });
};

export const slideInRight = (element: HTMLElement, duration = 0.6, delay = 0) => {
  return gsap.to(element, {
    x: 0,
    opacity: 1,
    duration,
    delay,
    ease: 'power2.out',
  });
};

export const scaleIn = (element: HTMLElement, duration = 0.6, delay = 0) => {
  return gsap.to(element, {
    scale: 1,
    opacity: 1,
    duration,
    delay,
    ease: 'back.out',
  });
};
