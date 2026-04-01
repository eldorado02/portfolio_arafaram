import { useLayoutEffect, useRef, RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Hook pour les animations de révélation au scroll
export const useScrollReveal = <T extends HTMLElement>(
  options: {
    y?: number;
    x?: number;
    opacity?: number;
    duration?: number;
    delay?: number;
    start?: string;
    stagger?: number;
    childSelector?: string;
  } = {}
): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const {
      y = 50,
      x = 0,
      opacity = 0,
      duration = 1,
      delay = 0,
      start = "top 85%",
      stagger = 0,
      childSelector,
    } = options;

    const target = childSelector
      ? ref.current.querySelectorAll(childSelector)
      : ref.current;

    const ctx = gsap.context(() => {
      gsap.from(target, {
        y,
        x,
        opacity,
        duration,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [options]);

  return ref as RefObject<T>;
};

// Hook pour l'effet parallax
export const useParallax = <T extends HTMLElement>(speed: number = 0.5): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        yPercent: -20 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return ref as RefObject<T>;
};

// Hook pour l'animation de texte lettre par lettre
export const useTextReveal = <T extends HTMLElement>(
  options: {
    duration?: number;
    stagger?: number;
    delay?: number;
  } = {}
): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const { duration = 0.8, stagger = 0.02, delay = 0 } = options;

    const ctx = gsap.context(() => {
      gsap.from(ref.current?.querySelectorAll(".char") || [], {
        opacity: 0,
        y: 20,
        rotateX: -90,
        duration,
        stagger,
        delay,
        ease: "back.out(1.7)",
      });
    });

    return () => ctx.revert();
  }, [options]);

  return ref as RefObject<T>;
};

// Hook pour hover glow effect
export const useGlowHover = <T extends HTMLElement>(): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const handleMouseEnter = () => {
      gsap.to(element, {
        boxShadow: "0 0 20px rgba(0, 255, 136, 0.4)",
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        boxShadow: "0 0 0px rgba(0, 255, 136, 0)",
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return ref as RefObject<T>;
};

// Hook pour effet de tilt 3D au hover
export const use3DTilt = <T extends HTMLElement>(
  intensity: number = 10
): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -intensity;
      const rotateY = ((x - centerX) / centerX) * intensity;

      gsap.to(element, {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [intensity]);

  return ref as RefObject<T>;
};

// Hook pour animation de compteur
export const useCounter = <T extends HTMLElement>(
  endValue: number,
  options: {
    duration?: number;
    delay?: number;
  } = {}
): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const { duration = 2, delay = 0 } = options;

    const ctx = gsap.context(() => {
      const obj = { value: 0 };
      gsap.to(obj, {
        value: endValue,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.round(obj.value).toString();
          }
        },
      });
    });

    return () => ctx.revert();
  }, [endValue, options]);

  return ref as RefObject<T>;
};

// Hook pour magnetic effect (boutons)
export const useMagnetic = <T extends HTMLElement>(
  intensity: number = 0.3
): RefObject<T> => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        x: x * intensity,
        y: y * intensity,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [intensity]);

  return ref as RefObject<T>;
};

// Enregistrer un refresh global de ScrollTrigger pour la navigation
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};
