import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutCard() {
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  const glassElement1Ref = useRef(null);
  const glassElement2Ref = useRef(null);
  const glassElement3Ref = useRef(null);

  const [hoveredCard, setHoveredCard] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Only run ScrollTrigger animations on desktop
    if (window.innerWidth >= 1024) {
      const cards = [
        { card: card1Ref.current, glassElement: glassElement1Ref.current },
        { card: card2Ref.current, glassElement: glassElement2Ref.current },
        { card: card3Ref.current, glassElement: glassElement3Ref.current },
      ];

      cards.forEach(({ card, glassElement }) => {
        if (!card || !glassElement) return;

        // Glass element parallax - floats across card
        ScrollTrigger.create({
          trigger: card,
          start: "left right",
          end: "right left",
          scrub: 1.5,
          onUpdate: (self) => {
            const moveX = -30 + (self.progress * 60);
            const moveY = Math.sin(self.progress * Math.PI * 2) * 20;
            gsap.to(glassElement, {
              x: `${moveX}%`,
              y: `${moveY}px`,
              rotation: (self.progress - 0.5) * 15,
              ease: "power1.inOut",
              overwrite: true,
            });
          },
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const CardWrapper = ({ children, cardRef, cardIndex, bgGradient, glassColor, iconColor, dotColor }) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
      if (isMobile) return; // Disable mouse tracking on mobile
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      setMousePosition({ x, y });
    };

    const handleMouseLeave = () => {
      if (isMobile) return;
      setMousePosition({ x: 0, y: 0 });
    };

    return (
      <div
        ref={cardRef}
        className={`shrink-0 w-full lg:w-[75%] h-auto lg:h-[85%] min-h-[400px] lg:min-h-0 ${bgGradient} rounded-3xl p-6 sm:p-8 flex flex-col items-start gap-4 relative overflow-hidden shadow-2xl border border-white/20 transition-all duration-500 ${!isMobile ? 'cursor-pointer' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => !isMobile && setHoveredCard(cardIndex)}
        style={{
          transform: !isMobile 
            ? `perspective(1000px) rotateX(${-mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg) scale(${hoveredCard === cardIndex ? 1.02 : 1})`
            : 'none',
          transition: 'transform 0.3s ease-out',
        }}
      >
        {/* Animated dots - only on desktop */}
        {!isMobile && [...Array(8)].map((_, i) => (
          <div
            key={`dot-${i}`}
            className={`absolute w-1.5 h-1.5 ${dotColor} rounded-full pointer-events-none`}
            style={{
              left: `${15 + i * 12}%`,
              top: '50%',
              animation: hoveredCard === cardIndex 
                ? `float-up 1s ease-in-out ${i * 0.1}s infinite`
                : 'none',
              opacity: 0.4,
              boxShadow: '0 0 10px currentColor'
            }}
          />
        ))}

        {/* Bubble particles on hover - only on desktop */}
        {!isMobile && hoveredCard === cardIndex &&
          [...Array(15)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className={`absolute w-2 h-2 ${iconColor} rounded-full animate-float-particle pointer-events-none`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                opacity: 0.6,
                boxShadow: '0 0 20px currentColor'
              }}
            />
          ))}

        {/* Animated gradient overlay on hover - only on desktop */}
        {!isMobile && hoveredCard === cardIndex && (
          <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-white/5 animate-gradient-shift pointer-events-none" />
        )}

        {children}

        {/* Corner accents - simplified on mobile */}
        <div 
          className={`absolute top-0 left-0 w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 border-t-2 border-l-2 ${iconColor} rounded-tl-3xl transition-all duration-300`}
          style={{
            borderColor: !isMobile && hoveredCard === cardIndex ? 'currentColor' : 'rgba(255,255,255,0.3)',
            transform: !isMobile && hoveredCard === cardIndex ? 'scale(1.2)' : 'scale(1)',
            opacity: !isMobile && hoveredCard === cardIndex ? 1 : 0.5,
          }}
        />
        <div 
          className={`absolute bottom-0 right-0 w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 border-b-2 border-r-2 ${iconColor} rounded-br-3xl transition-all duration-300`}
          style={{
            borderColor: !isMobile && hoveredCard === cardIndex ? 'currentColor' : 'rgba(255,255,255,0.3)',
            transform: !isMobile && hoveredCard === cardIndex ? 'scale(1.2)' : 'scale(1)',
            opacity: !isMobile && hoveredCard === cardIndex ? 1 : 0.5,
          }}
        />
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 w-full lg:h-full items-center lg:items-center">
      {/* Card 1 - Blue Glassmorphism */}
      <CardWrapper 
        cardRef={card1Ref} 
        cardIndex={0} 
        bgGradient="bg-gradient-to-br from-blue-50 to-blue-100" 
        glassColor="bg-blue-400/20"
        iconColor="border-blue-500"
        dotColor="bg-blue-500"
      >
        {/* Glassmorphism floating element - static on mobile */}
        <div 
          ref={glassElement1Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] sm:w-[65%] h-[50%] sm:h-[55%] rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(59,130,246,0.2)]"
          style={{
            transform: !isMobile && hoveredCard === 0 ? 'translate(-50%, -50%) scale(1.05)' : 'translate(-50%, -50%) scale(1)',
            boxShadow: !isMobile && hoveredCard === 0 ? '0 8px 32px 0 rgba(59, 130, 246, 0.37)' : '0 8px 32px 0 rgba(59, 130, 246, 0.2)'
          }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-blue-400/30 via-blue-300/20 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-24 sm:w-28 lg:w-32 h-24 sm:h-28 lg:h-32">
              <div 
                className="absolute inset-0 border-2 sm:border-4 border-blue-400/40 rounded-2xl"
                style={{
                  animation: !isMobile ? 'spin-slow 20s linear infinite' : 'none',
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                }}
              ></div>
              
              <div 
                className="absolute inset-3 sm:inset-4 bg-blue-400/20 rounded-full backdrop-blur-sm"
                style={{ animation: !isMobile ? 'pulse-glow 3s ease-in-out infinite' : 'none' }}
              ></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-10 sm:w-12 h-10 sm:h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Floating mini glass cards - hidden on mobile */}
          {!isMobile && (
            <>
              <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 animate-float-slow"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 animate-float-slower"></div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="relative z-10 mt-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3 font-bold text-gray-800">
            {!isMobile && hoveredCard === 0 ? (
              <span className="inline-block">
                {'We help clients make an online presence'.split('').map((char, i) => (
                  <span
                    key={i}
                    className="inline-block hover:text-blue-600 transition-colors duration-200"
                    style={{
                      animation: `wave 0.5s ease-in-out ${i * 0.03}s`,
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ) : (
              'We help clients make an online presence'
            )}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Creating websites, branding, and digital strategies.
          </p>
        </div>
      </CardWrapper>

      {/* Card 2 - Orange Glassmorphism */}
      <CardWrapper 
        cardRef={card2Ref} 
        cardIndex={1} 
        bgGradient="bg-gradient-to-br from-orange-50 to-orange-100"
        glassColor="bg-orange-400/20"
        iconColor="border-orange-500"
        dotColor="bg-orange-500"
      >
        <div 
          ref={glassElement2Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] sm:w-[65%] h-[50%] sm:h-[55%] rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(249,115,22,0.2)]"
          style={{
            transform: !isMobile && hoveredCard === 1 ? 'translate(-50%, -50%) scale(1.05)' : 'translate(-50%, -50%) scale(1)',
            boxShadow: !isMobile && hoveredCard === 1 ? '0 8px 32px 0 rgba(249, 115, 22, 0.37)' : '0 8px 32px 0 rgba(249, 115, 22, 0.2)'
          }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-orange-400/30 via-orange-300/20 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-24 sm:w-28 lg:w-32 h-24 sm:h-28 lg:h-32">
              <div 
                className="absolute inset-0 border-2 sm:border-4 border-orange-400/40 rounded-2xl"
                style={{ animation: !isMobile ? 'spin-reverse 18s linear infinite' : 'none' }}
              ></div>
              
              <div 
                className="absolute inset-3 sm:inset-4 bg-orange-400/20 backdrop-blur-sm"
                style={{ 
                  animation: !isMobile ? 'pulse-glow 3s ease-in-out infinite' : 'none',
                  transform: 'rotate(45deg)',
                  borderRadius: '20%'
                }}
              ></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-10 sm:w-12 h-10 sm:h-12 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
            </div>
          </div>

          {!isMobile && (
            <>
              <div className="absolute top-4 left-4 w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 animate-float-slow" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 animate-float-slower"></div>
            </>
          )}
        </div>

        <div className="relative z-10 mt-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3 font-bold text-gray-800">
            {!isMobile && hoveredCard === 1 ? (
              <span className="inline-block">
                {'Design & UX/UI Solutions'.split('').map((char, i) => (
                  <span
                    key={i}
                    className="inline-block hover:text-orange-600 transition-colors duration-200"
                    style={{
                      animation: `wave 0.5s ease-in-out ${i * 0.03}s`,
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ) : (
              'Design & UX/UI Solutions'
            )}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            User-centric design for web and mobile applications.
          </p>
        </div>
      </CardWrapper>

      {/* Card 3 - Green Glassmorphism */}
      <CardWrapper 
        cardRef={card3Ref} 
        cardIndex={2} 
        bgGradient="bg-gradient-to-br from-green-50 to-green-100"
        glassColor="bg-green-400/20"
        iconColor="border-green-500"
        dotColor="bg-green-500"
      >
        <div 
          ref={glassElement3Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] sm:w-[65%] h-[50%] sm:h-[55%] rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(34,197,94,0.2)]"
          style={{
            transform: !isMobile && hoveredCard === 2 ? 'translate(-50%, -50%) scale(1.05)' : 'translate(-50%, -50%) scale(1)',
            boxShadow: !isMobile && hoveredCard === 2 ? '0 8px 32px 0 rgba(34, 197, 94, 0.37)' : '0 8px 32px 0 rgba(34, 197, 94, 0.2)'
          }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-green-400/30 via-green-300/20 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-24 sm:w-28 lg:w-32 h-24 sm:h-28 lg:h-32">
              <div 
                className="absolute inset-0 border-2 sm:border-4 border-green-400/40"
                style={{
                  animation: !isMobile ? 'spin-slow 22s linear infinite' : 'none',
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                  borderRadius: '25%'
                }}
              ></div>
              
              <div 
                className="absolute inset-4 sm:inset-6 bg-green-400/20 backdrop-blur-sm"
                style={{ 
                  animation: !isMobile ? 'pulse-glow 3s ease-in-out infinite' : 'none',
                  clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                }}
              ></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-10 sm:w-12 h-10 sm:h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          {!isMobile && (
            <>
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 animate-float-slow" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-4 left-6 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 animate-float-slower" style={{ animationDelay: '0.3s' }}></div>
            </>
          )}
        </div>

        <div className="relative z-10 mt-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3 font-bold text-gray-800">
            {!isMobile && hoveredCard === 2 ? (
              <span className="inline-block">
                {'Marketing & Strategy'.split('').map((char, i) => (
                  <span
                    key={i}
                    className="inline-block hover:text-green-600 transition-colors duration-200"
                    style={{
                      animation: `wave 0.5s ease-in-out ${i * 0.03}s`,
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ) : (
              'Marketing & Strategy'
            )}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Boost visibility and growth with digital marketing.
          </p>
        </div>
      </CardWrapper>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-40px) scale(0.8);
            opacity: 0.2;
          }
        }

        @keyframes float-particle {
          0% {
            transform: translate(0, 0) scale(0);
            opacity: 0;
          }
          50% {
            opacity: 0.8;
            transform: translate(var(--tx, 0), var(--ty, -30px)) scale(1);
          }
          100% {
            transform: translate(calc(var(--tx, 0) * 2), calc(var(--ty, -60px))) scale(0);
            opacity: 0;
          }
        }

        @keyframes gradient-shift {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes pulse-glow {
          0%, 100% { 
            opacity: 0.4;
            transform: scale(1);
          }
          50% { 
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes float-slower {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }

        .animate-float-particle {
          --tx: ${Math.random() * 40 - 20}px;
          --ty: ${Math.random() * -60 - 20}px;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: float-slower 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}