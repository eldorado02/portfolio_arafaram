import { useEffect, useRef, useCallback, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const StarBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parallax effect on scroll
  useLayoutEffect(() => {
    if (!canvasRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(canvasRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: { x: number; y: number; r: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 220; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.005 + 0.002,
        opacity: Math.random(),
      });
    }

    let frame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now();
      stars.forEach((s) => {
        const o = 0.3 + 0.7 * Math.abs(Math.sin(time * s.speed + s.opacity * Math.PI * 2));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 102, ${o * 0.8})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const cleanup = draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => {
      cleanup?.();
      window.removeEventListener("resize", onResize);
    };
  }, [draw]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
};

export default StarBackground;
