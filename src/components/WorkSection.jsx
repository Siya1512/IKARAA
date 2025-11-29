import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WorkSection = ({ onComplete }) => {
  const containerRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const circlesRef = useRef([]);

  const addCircleRef = (el) => {
    if (el && !circlesRef.current.includes(el)) {
      circlesRef.current.push(el);
    }
  };

  const splitText = (text) =>
    text.split("").map((char, i) => (
      <span key={i} className="char text-gray-400">
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    
    const ctx = gsap.context(() => {
      const totalChars = leftTextRef.current.querySelectorAll(".char").length +
        rightTextRef.current.querySelectorAll(".char").length;

      // Desktop: Faster scroll (reduced from +=100% to +=60%)
      // Mobile: Even faster (+=40%)
      const scrollDuration = isMobile ? "+=40%" : "+=60%";

      // Animate left text chars
      gsap.to(leftTextRef.current.querySelectorAll(".char"), {
        color: "#fff",
        stagger: 1 / totalChars,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: scrollDuration,
          scrub: true,
          pin: true,
          onLeave: onComplete,
        },
      });

      // Animate right text chars
      gsap.to(rightTextRef.current.querySelectorAll(".char"), {
        color: "#fff",
        stagger: 1 / totalChars,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: scrollDuration,
          scrub: true,
        },
      });

      // Circles float animation - Only on desktop for performance
      if (!isMobile) {
        circlesRef.current.forEach((circle) => {
          gsap.fromTo(
            circle,
            { y: -50 + Math.random() * 100, x: -50 + Math.random() * 100, opacity: 0.2 },
            {
              y: 50 + Math.random() * 100,
              x: 50 + Math.random() * 100,
              opacity: 0.3 + Math.random() * 0.2,
              duration: 10 + Math.random() * 5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
  const circleCount = isMobile ? 5 : 10; // Fewer circles on mobile
  const circles = Array.from({ length: circleCount }, (_, i) => i);

  const leftText = `Majority of people can 
run a 100 meter dash, 
but only a dozen can 
do it in under 9.8 seconds`;

  const rightText = `We are best in thousands people`;

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-black flex items-center justify-between overflow-hidden px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Left Text */}
      <div className="w-full lg:w-1/2 z-10">
        <h1
          ref={leftTextRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
        >
          {splitText(leftText)}
        </h1>
      </div>

      {/* Right Bottom Text */}
      <div className="absolute bottom-8 sm:bottom-12 lg:bottom-16 right-4 sm:right-8 lg:right-16 z-10">
        <p
          ref={rightTextRef}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-right"
        >
          {splitText(rightText)}
        </p>
      </div>

      {/* Background circles - Reduced on mobile */}
      {circles.map((_, i) => (
        <div
          key={i}
          ref={addCircleRef}
          className="absolute rounded-full bg-gray-700 opacity-20"
          style={{
            width: isMobile 
              ? `${30 + Math.random() * 50}px` 
              : `${50 + Math.random() * 100}px`,
            height: isMobile 
              ? `${30 + Math.random() * 50}px` 
              : `${50 + Math.random() * 100}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        ></div>
      ))}
    </section>
  );
};

export default WorkSection;