import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const containerRef = useRef(null);
  const [hoveredWord, setHoveredWord] = useState(null);

  useEffect(() => {
    const video = videoRef.current;
    const hero = heroRef.current;
    const container = containerRef.current;

    if (!video || !hero || !container) return;

    // Move hero text up and reduce opacity as you scroll (subtle)
    gsap.to(hero.querySelector(".hero-text"), {
      opacity: 0,
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    // Video scale / borderRadius animation as it enters view
 gsap.fromTo(
  video,
  { scale: 0.7, yPercent: 20, borderRadius: "24px" },
  {
    scale: 1,
    yPercent: 0,      // moves video to full top
    borderRadius: "0px",
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top bottom",    // video enters view
      end: "top top+=100",    // scroll a bit more
      scrub: 1,
    },
  }
);

    // Pin the video for a portion of scrolling to act as hero background
    ScrollTrigger.create({
      trigger: container,
      start: "center center",
      end: "+=1%",
      
      scrub: 1,
      anticipatePin: 1,
    });

    // cleanup
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // AnimatedWord supports both strings and JSX children (no split error)
  const AnimatedWord = ({ children, index, delay = 0 }) => {
    const isString = typeof children === "string";

    return (
      <motion.span
        className="inline-block relative cursor-pointer px-2"
        onHoverStart={() => setHoveredWord(index)}
        onHoverEnd={() => setHoveredWord(null)}
        initial={{ y: 30 }} // only y anim (no opacity fade here)
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
      >
        {/* highlight background when hovered */}
        {hoveredWord === index && (
          <motion.span
            className="absolute inset-0 rounded-lg -z-10"
            style={{ background:
              "linear-gradient(90deg, rgba(59,130,246,0.06), rgba(139,92,246,0.06), rgba(236,72,153,0.06))" }}
            layoutId="highlight"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}

        <span className="inline-block">
          {isString
            ? children.split("").map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  animate={
                    hoveredWord === index
                      ? {
                          y: -6,
                          color: "#2563eb",
                          transition: { duration: 0.2, delay: i * 0.02 },
                        }
                      : { y: 0, color: "#1f2937", transition: { duration: 0.18 } }
                  }
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))
            : children}
        </span>

        {/* floating dots on hover (restored) */}
        {hoveredWord === index && (
          <>
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-blue-500 rounded-full"
                style={{
                  left: `${25 + i * 20}%`,
                  top: "50%",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  y: [0, -15, -30],
                  x: [(Math.random() - 0.5) * 15],
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 0.3,
                }}
              />
            ))}
          </>
        )}
      </motion.span>
    );
  };

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 md:px-12 lg:px-16 py-16 sm:py-24 lg:py-32 relative gap-8 lg:gap-12 overflow-hidden"
      >
        {/* HERO TEXT (wider so fewer lines) */}
        <div className="hero-text flex-1 w-full max-w-5xl flex flex-col gap-4 sm:gap-6 z-30 relative">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-gray-900">
            <AnimatedWord index={0} delay={0.05}>Global</AnimatedWord>{" "}
            <AnimatedWord index={1} delay={0.08}>design</AnimatedWord>{" "}
            <AnimatedWord index={2} delay={0.11}>agency</AnimatedWord>{" "}
            <AnimatedWord index={3} delay={0.14}>that</AnimatedWord>{" "}
            <AnimatedWord index={4} delay={0.17}>creates</AnimatedWord>
            <br />
            <AnimatedWord index={5} delay={0.2}>
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                holistic,
              </span>
            </AnimatedWord>{" "}
            <AnimatedWord index={6} delay={0.23}>
              <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                well-balanced
              </span>
            </AnimatedWord>
            <br />
            <AnimatedWord index={7} delay={0.26}>design</AnimatedWord>{" "}
            <AnimatedWord index={8} delay={0.29}>solutions</AnimatedWord>
          </h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            for inspiring brands
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4 sm:gap-8 mt-2 sm:mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xl sm:text-2xl font-bold text-gray-900">iKARAA</span>
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.8 + i * 0.08, duration: 0.4, type: "spring" }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="text-xs sm:text-sm md:text-base text-gray-500 font-medium uppercase tracking-wider"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Web Development • Branding • UX/UI • Social Media • Advertisement • Strategy
          </motion.div>

          <motion.div
            className="mt-4 sm:mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 text-gray-400 animate-bounce">
              <span className="text-xs sm:text-sm">Scroll to explore</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* RIGHT-SIDE ANIMATIONS (kept intact, moved slightly up with -mt to balance) */}
        <div className="flex-1 flex items-center justify-center mt-0 lg:-mt-12 z-30 w-full">
          <motion.div
            className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* Center Glowing Orb */}
            <motion.div
              className="absolute w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full blur-2xl"
              style={{ background: "linear-gradient(135deg,#60a5fa,#a78bfa,#f472b6)", opacity: 0.4 }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.6, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Rotating Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border-2"
                style={{
                  width: `${90 + i * 45}px`,
                  height: `${90 + i * 45}px`,
                  borderColor: i === 0 ? '#3b82f6' : i === 1 ? '#8b5cf6' : '#ec4899',
                  opacity: 0.28,
                }}
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotate: {
                    duration: 20 - i * 5,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              />
            ))}

            {/* Floating Geometric Shapes */}
            <motion.div
              className="absolute w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-2xl shadow-2xl"
              style={{ top: '10%', left: '15%', background: 'linear-gradient(135deg,#3b82f6,#2563eb)' }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <motion.div
              className="absolute w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 rounded-full shadow-2xl"
              style={{ top: '15%', right: '20%', background: 'linear-gradient(135deg,#8b5cf6,#7c3aed)' }}
              animate={{
                y: [0, 25, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />

            <motion.div
              className="absolute shadow-2xl"
              style={{
                width: '64px',
                height: '64px',
                bottom: '20%',
                left: '10%',
                background: 'linear-gradient(135deg,#f472b6,#fb7185)',
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />

            <motion.div
              className="absolute rounded-xl shadow-2xl"
              style={{ width: '56px', height: '56px', bottom: '15%', right: '15%', background: 'linear-gradient(135deg,#fbbf24,#fb923c)' }}
              animate={{
                y: [0, 20, 0],
                x: [0, 10, 0],
                rotate: [0, -15, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
            />

            {/* Orbiting Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full shadow-lg"
                style={{ left: '50%', top: '50%', background: `linear-gradient(90deg,#60a5fa,#8b5cf6)` }}
                animate={{
                  x: Math.cos((i * Math.PI * 2) / 12) * 120,
                  y: Math.sin((i * Math.PI * 2) / 12) * 120,
                  opacity: [0.3, 1, 0.3],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.2
                }}
              />
            ))}

            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.18 }}>
              <motion.circle
                cx="50%"
                cy="50%"
                r="60"
                stroke="url(#grad1)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="10 5"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="50%"
                cy="50%"
                r="90"
                stroke="url(#grad2)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="8 4"
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>

            {/* Floating Code Symbols */}
            {['<>', '{}', '()'].map((symbol, i) => (
              <motion.div
                key={i}
                className="absolute text-xl sm:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent"
                style={{ left: `${30 + i * 25}%`, top: `${40 + (i % 2) * 20}%`, background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)' }}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
              >
                {symbol}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VIDEO SECTION (scroll-triggered hero video) */}
      <section
        ref={containerRef}
        className="w-full h-screen left-0 right-0 z-10 overflow-hidden"
      >
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/levo127/video/upload/v1761596237/3141208-uhd_3840_2160_25fps_jbieqq.mp4"
          className="w-full h-full object-cover shadow-2xl rounded-3xl scale-[0.7]"
          autoPlay
          loop
          muted
          playsInline
        />
      </section>

      
    </div>
  );
}