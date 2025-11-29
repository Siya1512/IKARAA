import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LandingHeroPremium() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  const pages = [
    {
      title: "Design Beyond Pixels",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1500&q=80",
    },
    {
      title: "Crafting Digital Realities",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1500&q=80",
    },
    {
      title: "Where Imagination Meets Code",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1500&q=80",
    },
  ];

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const text = textRef.current;
      const cards = cardsRef.current;

      if (isMobile) {
        // 📱 MOBILE: Simple fade-in animations, no complex 3D
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=2000",
            scrub: 1,
            pin: true,
          },
        });

        // Show text
        tl.fromTo(
          text,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 }
        );

        // Fade out text
        tl.to(text, {
          opacity: 0,
          y: -50,
          duration: 0.6,
        });

        // Show cards one by one with simple fade
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.6 },
            i * 0.3 + 0.5
          );
        });

      } else {
        // 💻 DESKTOP: Full animations with 3D effects
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=4000",
            scrub: 1.2,
            pin: true,
          },
        });

        // 1️⃣ Show "We Create" text
        tl.fromTo(
          text,
          { opacity: 0, scale: 0.8, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }
        );

        // 2️⃣ Minimize text
        tl.to(text, {
          scale: 0.3,
          y: -200,
          duration: 1.2,
          ease: "power2.inOut",
        });

        // 3️⃣ Reveal cards with 3D rotation
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { rotateY: -90, xPercent: 100, opacity: 0, scale: 0.8 },
            { rotateY: 0, xPercent: 0, opacity: 1, scale: 1, duration: 1.2, ease: "expo.out" },
            i * 0.6 + 1
          );
        });

        // 4️⃣ Continuous 3D rotation/float
        cards.forEach((card) => {
          const anim = gsap.to(card, {
            rotateY: 10,
            rotateX: 5,
            y: "+=15",
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            paused: true,
          });

          ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            onEnter: () => anim.play(),
            onEnterBack: () => anim.play(),
            onLeave: () => anim.pause(),
            onLeaveBack: () => anim.pause(),
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-[#0a0a0f] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-black via-[#0a0a0f] to-[#1c1c2b]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,230,180,0.05),transparent_60%)]" />

      {/* "We Create" Text */}
      <div
        ref={textRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20 text-white px-4"
      >
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-extrabold drop-shadow-[0_0_30px_rgba(236,72,153,0.3)]">
          We Create
        </h1>
        <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl mt-2 md:mt-4 tracking-wide">
          Elevating brands through design & experience
        </p>
      </div>

      {/* 3D Landing Page Cards */}
      <div className={`absolute inset-0 flex items-center justify-center gap-4 md:gap-10 px-4 ${!isMobile ? 'perspective-[2000px]' : ''}`}>
        {isMobile ? (
          // 📱 MOBILE: Vertical stack layout
          <div className="flex flex-col gap-6 w-full max-w-sm">
            {pages.map((page, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="w-full h-[300px] bg-black/30 backdrop-blur-xl rounded-2xl overflow-hidden relative border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] opacity-0"
              >
                <img
                  src={page.image}
                  alt={page.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <h2 className="absolute bottom-4 left-4 text-xl font-semibold text-white drop-shadow-lg">
                  {page.title}
                </h2>
              </div>
            ))}
          </div>
        ) : (
          // 💻 DESKTOP: Horizontal 3D cards
          <>
            {pages.map((page, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="w-[400px] lg:w-[600px] h-[500px] lg:h-[700px] bg-black/30 backdrop-blur-xl rounded-[30px] overflow-hidden relative transform-gpu border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] opacity-0"
              >
                <img
                  src={page.image}
                  alt={page.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <h2 className="absolute bottom-6 lg:bottom-10 left-6 lg:left-10 text-2xl lg:text-3xl font-semibold text-white drop-shadow-lg">
                  {page.title}
                </h2>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 text-gray-500 text-xs md:text-sm tracking-wider animate-pulse">
        SCROLL TO REVEAL ↓
      </div>
    </section>
  );
}