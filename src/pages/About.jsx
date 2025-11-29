import React, { useRef, useEffect } from "react";
import AboutCard from "../components/AboutCard";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const horizontalRef = useRef(null);
  const ikaraaRef = useRef(null);
  const mobileIkaraaRef = useRef(null);

  useEffect(() => {
    const horizontal = horizontalRef.current;
    const container = containerRef.current;
    
    if (!horizontal || !container) return;

    // Check if mobile
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      // Minimal animation for mobile - simple fade-in for heading only
      gsap.fromTo(
        mobileIkaraaRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: mobileIkaraaRef.current,
            start: "top 90%",
            end: "top 80%",
            scrub: false,
            once: true, // Only animate once for better performance
          },
        }
      );

      // No animation for cards on mobile - just static display
      // This improves load time and performance
    } else {
      // Desktop: horizontal scroll animation (UNCHANGED)
      const totalWidth = horizontal.scrollWidth;
      const viewportWidth = window.innerWidth;

      // Animate "What About Ikaraa"
      gsap.fromTo(
        ikaraaRef.current,
        { y: 150, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ikaraaRef.current,
            start: "top 90%",
            end: "top 70%",
            scrub: false,
          },
        }
      );

      // Horizontal scroll for cards
      gsap.to(horizontal, {
        x: -(totalWidth - viewportWidth),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div>
      {/* Desktop: Horizontal scroll layout - ALL ANIMATIONS UNCHANGED */}
      <section
        ref={containerRef}
        className="hidden lg:flex w-full h-screen items-center overflow-hidden relative pt-16"
      >
        <div ref={horizontalRef} className="flex h-full items-center gap-8 px-8">
          <div
            ref={ikaraaRef}
            className="shrink-0 flex items-center justify-center min-w-[500px] px-8"
          >
            <h1 className="text-6xl xl:text-8xl font-extrabold leading-tight text-gray-900">
              What About Ikaraa?
            </h1>
          </div>

          {/* Your AboutCard component with all cards */}
          <AboutCard />
        </div>
      </section>

      {/* Mobile & Tablet: Vertical scroll layout - minimal animations */}
      <section className="lg:hidden w-full min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 py-16 sm:py-20 gap-8 sm:gap-10">
        <div
          ref={mobileIkaraaRef}
          className="w-full flex items-center justify-center text-center px-2"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
            What About Ikaraa?
          </h1>
        </div>

        {/* AboutCard component - no animations on mobile for better performance */}
        <div className="w-full flex flex-col gap-6 sm:gap-8 items-center">
          <AboutCard />
        </div>
      </section>
    </div>
  );
}