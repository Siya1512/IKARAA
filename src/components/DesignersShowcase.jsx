import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DesignersShowcase() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const designersRef = useRef(null);
  const [activeDesigner, setActiveDesigner] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const designers = [
    {
      name: "Priyanshu Verma",
      role: "Founder & Developer",
      specialty: "WebDesign",
      rating: "4.9/5",
      avatar: "👩‍🎨",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
    },
    {
      name: "Siya Agrawal",
      role: "Senior Brand Designer",
      specialty: "Logo & Identity",
      rating: "4.6/5",
      avatar: "👩‍💻",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
    },
    {
      name: "Reena Pandey",
      role: "Social Media Manager",
      specialty: "Videos & Posts",
      rating: "4.7/5",
      avatar: "👩‍💻",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
    },
    {
      name: "Piyush Nirapure",
      role: "Web Designer",
      specialty: "Responsive Layouts",
      rating: "4.9/5",
      avatar: "👨‍🎨",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/30",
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
    const title = titleRef.current;
    const designersEl = designersRef.current;

    if (isMobile) {
      // 📱 MOBILE: Simple fade-in animations
      
      // Title section - simple fade
      gsap.timeline({
        scrollTrigger: {
          trigger: title,
          start: "top top",
          end: "+=400",
          scrub: 1,
          pin: true,
        },
      })
      .fromTo(
        title.querySelectorAll(".word"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.3 }
      )
      .to(
        title.querySelectorAll(".word"),
        { opacity: 0, y: -20, stagger: 0.03, duration: 0.2 },
        0.5
      );

      // Designer cards - simple stagger
      gsap.timeline({
        scrollTrigger: {
          trigger: designersEl,
          start: "top top",
          end: "+=800",
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.floor(progress * 4);
            setActiveDesigner(Math.min(index, 3));
          },
        },
      })
      .fromTo(
        designersEl.querySelectorAll(".designer-card"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.3 }
      );

    } else {
      // 💻 DESKTOP: Full animations
      
      // Title section scroll animation
      gsap.timeline({
        scrollTrigger: {
          trigger: title,
          start: "top top",
          end: "+=800",
          scrub: 1,
          pin: true,
        },
      })
      .fromTo(
        title.querySelectorAll(".word"),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.3, ease: "power2.out" }
      )
      .to(
        title.querySelectorAll(".word"),
        { y: -50, opacity: 0, stagger: 0.05, duration: 0.2 },
        0.7
      );

      // Designer cards animation
      const designersTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: designersEl,
          start: "top top",
          end: "+=1500",
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.floor(progress * 4);
            setActiveDesigner(Math.min(index, 3));
          },
        },
      });

      const designerCards = designersEl.querySelectorAll(".designer-card");
      designersTimeline.fromTo(
        designerCards,
        { scale: 0.8, y: 100, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, stagger: 0.15, duration: 0.4, ease: "back.out(1.5)" }
      );

      // Floating animation
      designerCards.forEach((card, i) => {
        gsap.to(card, {
          y: "+=15",
          duration: 2 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-linear-to-br from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Section 1: Title */}
      <section
        ref={titleRef}
        className="h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[4rem_4rem]" />
        
        {/* Background blobs - smaller on mobile */}
        <div className={`absolute top-1/4 left-1/4 ${isMobile ? 'w-48 h-48' : 'w-96 h-96'} bg-blue-500/20 rounded-full blur-[120px] ${!isMobile && 'animate-pulse'}`} />
        <div
          className={`absolute bottom-1/4 right-1/4 ${isMobile ? 'w-48 h-48' : 'w-96 h-96'} bg-purple-500/20 rounded-full blur-[120px] ${!isMobile && 'animate-pulse'}`}
          style={{ animationDelay: "1s" }}
        />

        <div className="text-center z-10 px-4 max-w-6xl">
          {/* Stars - fewer on mobile */}
          <div className="mb-6 md:mb-8 flex justify-center gap-2 md:gap-3">
            {[...Array(isMobile ? 3 : 5)].map((_, i) => (
              <div
                key={i}
                className={`text-3xl md:text-5xl ${!isMobile && 'animate-bounce'}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                ⭐
              </div>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 md:mb-6 leading-tight">
            <span className="word inline-block">Each of our </span>
            <span className="word inline-block text-blue-400">designers </span>
            <span className="word inline-block">was the </span>
            <span className="word inline-block text-purple-400">best </span>
            <span className="word inline-block">among </span>
            <span className="word inline-block text-orange-400">several </span>
            <span className="word inline-block text-green-400">thousand </span>
            <span className="word inline-block">others</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto">
            Our elite team brings unparalleled creativity to every project
          </p>
        </div>
      </section>

      {/* Section 2: Designers Cards */}
      <section
        ref={designersRef}
        className="h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[4rem_4rem]" />

        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-6 md:mb-12">
            Meet Our Elite Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
            {designers.map((designer, index) => (
              <div
                key={index}
                className={`designer-card group relative backdrop-blur-xl bg-slate-900/50 rounded-2xl md:rounded-3xl p-4 md:p-6 border-2 ${designer.borderColor} cursor-pointer transition-all duration-500 hover:scale-105 ${
                  activeDesigner === index
                    ? "ring-2 ring-white/50 scale-105 bg-slate-800/60"
                    : ""
                }`}
              >
                <div
                  className={`absolute inset-0 bg-linear-to-br ${designer.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl md:rounded-3xl`}
                ></div>

                <div className={`relative text-4xl md:text-6xl mb-3 md:mb-4 text-center transform ${!isMobile && 'group-hover:scale-110 group-hover:rotate-12'} transition-transform duration-500`}>
                  {designer.avatar}
                </div>

                <h3 className="relative text-lg md:text-xl font-bold text-white text-center mb-1 md:mb-2">
                  {designer.name}
                </h3>

                <p className="relative text-xs md:text-sm text-gray-300 text-center mb-1">
                  {designer.role}
                </p>

                <p className="relative text-xs text-gray-400 text-center mb-2 md:mb-3">
                  {designer.specialty}
                </p>

                <div className="relative flex justify-center items-center pt-2 md:pt-3 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-base md:text-lg font-bold text-white">
                      {designer.rating}
                    </div>
                    <div className="text-xs text-gray-400">Rating</div>
                  </div>
                </div>

                {/* Corner decorations - desktop only */}
                {!isMobile && (
                  <>
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-white/20 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-white/20 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Progress indicators */}
          <div className="flex justify-center gap-2 mt-6 md:mt-8">
            {designers.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeDesigner >= index ? "w-8 md:w-12 bg-white" : "w-4 md:w-6 bg-white/30"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}