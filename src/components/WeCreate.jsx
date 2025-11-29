import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WeCreate() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      title: "Web Design",
      subtitle: "Responsive Websites",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
      icon: "🌐",
      description: "Modern & Interactive",
    },
    {
      title: "Social Media",
      subtitle: "Content Strategy",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
      icon: "📱",
      description: "Engaging posts & stories",
    },
    {
      title: "Marketing",
      subtitle: "Digital Campaigns",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
      icon: "📊",
      description: "ROI focused strategies",
    },
    {
      title: "Logo Design",
      subtitle: "Brand Identity",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/30",
      icon: "✨",
      description: "Memorable brand marks",
    },
    {
      title: "Graphic Design",
      subtitle: "Visual Content",
      color: "from-indigo-500/20 to-purple-500/20",
      borderColor: "border-indigo-500/30",
      icon: "🎨",
      description: "Print & digital graphics",
    },
    {
      title: "Advertisement",
      subtitle: "Ad Campaigns",
      color: "from-pink-500/20 to-rose-500/20",
      borderColor: "border-pink-500/30",
      icon: "📢",
      description: "Creative ad solutions",
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    const title = titleRef.current;
    const grid = gridRef.current;
    const cards = grid.querySelectorAll(".project-card");
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      // Mobile: Simple fade animations, no pinning
      gsap.fromTo(
        title,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -50,
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "top -10%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        grid,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: grid,
            start: "top 80%",
            end: "top 50%",
            scrub: true,
          },
        }
      );

      // Simple stagger for cards
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 70%",
              scrub: true,
            },
          }
        );
      });
    } else {
      // Desktop: Full animation with pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=4000",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        title,
        { scale: 1, opacity: 1 },
        { 
          scale: 0.5, 
          opacity: 0, 
          duration: 0.3,
          ease: "power2.in"
        }
      );

      tl.fromTo(
        grid,
        { 
          scale: 5, 
          opacity: 0,
          rotation: 15
        },
        { 
          scale: 1, 
          opacity: 1,
          rotation: 0,
          duration: 0.7,
          ease: "power2.out"
        },
        0.3
      );

      cards.forEach((card, index) => {
        tl.fromTo(
          card,
          {
            scale: 0,
            rotation: 180,
            opacity: 0,
          },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.15,
            ease: "back.out(2)",
          },
          0.4 + index * 0.08
        );
      });

      cards.forEach((card, index) => {
        gsap.to(card, {
          y: "+=20",
          duration: 2 + index * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "+=4000",
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress < 0.3) {
            setCurrentIndex(-1);
          } else {
            const cardIndex = Math.floor((progress - 0.3) / 0.7 * projects.length);
            setCurrentIndex(Math.min(cardIndex, projects.length - 1));
          }
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden py-12 lg:py-0"
    >
      {/* Animated background elements - Simplified on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[4rem_4rem]"></div>
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-blue-500/20 rounded-full blur-[100px] lg:blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-purple-500/20 rounded-full blur-[100px] lg:blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="hidden lg:block absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* "We Create" Title */}
      <div
        ref={titleRef}
        className="relative lg:absolute inset-0 flex items-center justify-center z-20 min-h-[50vh] lg:min-h-0 pb-8 lg:pb-0"
      >
        <div className="text-center px-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[10rem] xl:text-[12rem] font-black text-white leading-none mb-4 lg:mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            We Create
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light tracking-widest">
            CREATIVE DIGITAL SOLUTIONS
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-6 lg:mt-8">
            <div className="w-12 lg:w-20 h-px bg-white/30"></div>
            <div className="w-2 h-2 rounded-full bg-white animate-ping"></div>
            <div className="w-12 lg:w-20 h-px bg-white/30"></div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div
        ref={gridRef}
        className="relative lg:absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:p-8 z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-7xl w-full">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`project-card group relative backdrop-blur-xl bg-slate-900/50 rounded-2xl lg:rounded-3xl p-6 lg:p-8 border-2 ${project.borderColor} cursor-pointer transition-all duration-500 hover:scale-105 hover:bg-slate-800/50 hover:shadow-2xl ${
                currentIndex === index ? 'ring-2 ring-white/50 scale-105 bg-slate-800/60' : ''
              }`}
              style={{
                boxShadow: currentIndex === index 
                  ? '0 20px 60px rgba(255,255,255,0.1), 0 0 40px rgba(255,255,255,0.2)' 
                  : '0 10px 30px rgba(0,0,0,0.3)'
              }}
            >
              <div className={`absolute inset-0 bg-linear-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl lg:rounded-3xl`}></div>
              
              <div className="relative text-4xl sm:text-5xl lg:text-6xl mb-3 lg:mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                {project.icon}
              </div>

              <h3 className="relative text-xl sm:text-2xl font-bold text-white mb-2 transition-all duration-300">
                {project.title}
              </h3>

              <p className="relative text-xs sm:text-sm text-gray-300 mb-2 lg:mb-3">
                {project.subtitle}
              </p>

              <p className="relative text-xs text-gray-400">
                {project.description}
              </p>

              <div className="absolute inset-0 rounded-2xl lg:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className={`absolute inset-0 bg-linear-to-br ${project.color} blur-xl opacity-50`}></div>
              </div>

              <div className="absolute top-0 right-0 w-16 lg:w-20 h-16 lg:h-20 border-t-2 border-r-2 border-white/20 rounded-tr-2xl lg:rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-16 lg:w-20 h-16 lg:h-20 border-b-2 border-l-2 border-white/20 rounded-bl-2xl lg:rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress indicator - Hidden on mobile */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-2 z-30">
        {projects.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all duration-300 ${
              currentIndex >= index ? 'w-8 bg-white' : 'w-4 bg-white/30'
            }`}
          ></div>
        ))}
      </div>

      {/* Scroll hint - Desktop only */}
      <div className="hidden lg:flex absolute bottom-20 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce z-30 opacity-60">
        <div className="text-gray-400 text-sm">Scroll to explore</div>
        <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Floating particles - Desktop only for performance */}
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="hidden lg:block absolute w-2 h-2 bg-white/20 rounded-full pointer-events-none animate-float-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 5}s`,
          }}
        ></div>
      ))}

      <style jsx>{`
        @keyframes float-particle {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            opacity: 0;
          }
        }

        .animate-float-particle {
          animation: float-particle ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}