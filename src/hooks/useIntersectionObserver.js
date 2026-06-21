import { useEffect } from 'react';

/**
 * Custom hook to apply reveal-on-scroll animations.
 * Finds all elements matching selector and adds class when they enter viewport.
 */
export function useIntersectionObserver(selector = '.reveal', options = {}) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // If we want it to animate only once, we unobserve it
          if (options.triggerOnce !== false) {
            observer.unobserve(entry.target);
          }
        } else if (options.triggerOnce === false) {
          entry.target.classList.remove('reveal-active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -10% 0px', // Trigger slightly before it reaches top
      ...options
    });

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [selector, options]);
}
