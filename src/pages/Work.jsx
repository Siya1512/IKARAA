import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Work() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;

    // 🎥 Setup Three.js Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: !isMobile // Disable antialiasing on mobile for performance
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    // ✨ Create Enhanced "Thread" with gradient colors
    const pointCount = isMobile ? 80 : 150; // Reduce points on mobile
    const points = [];
    for (let i = 0; i <= pointCount; i++) {
      const x = i * 0.08;
      const y = Math.sin(i * 0.3) * 0.5;
      const z = Math.cos(i * 0.25) * 0.3;
      points.push(new THREE.Vector3(x, y, z));
    }
    
    const curve = new THREE.CatmullRomCurve3(points);
    const geometry = new THREE.TubeGeometry(curve, isMobile ? 200 : 400, 0.03, 16, false);
    
    // Gradient material with glow
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.8
    });
    const tube = new THREE.Mesh(geometry, material);
    scene.add(tube);

    // Add glow effect with another tube
    const glowGeometry = new THREE.TubeGeometry(curve, isMobile ? 200 : 400, 0.05, 16, false);
    const glowMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.3
    });
    const glowTube = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glowTube);

    // Add floating particles around thread (reduce on mobile)
    const particleCount = isMobile ? 20 : 50;
    const particleGeometry = new THREE.SphereGeometry(0.02, 8, 8);
    const particleMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xec4899,
      transparent: true,
      opacity: 0.6
    });
    
    const particleMeshes = [];
    for (let i = 0; i < particleCount; i++) {
      const particle = new THREE.Mesh(particleGeometry, particleMaterial.clone());
      const t = Math.random();
      const pos = curve.getPoint(t);
      particle.position.copy(pos);
      particle.userData = { 
        t: t,
        offset: Math.random() * Math.PI * 2,
        speed: 0.001 + Math.random() * 0.002
      };
      scene.add(particle);
      particleMeshes.push(particle);
    }

    // Adjust camera position for mobile
    camera.position.z = isMobile ? 4 : 3;
    camera.position.x = isMobile ? -1.5 : -2.5;
    camera.position.y = 0.5;

    // 🌀 Enhanced Animation setup
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: isMobile ? "bottom+=2000 top" : "bottom+=4000 top",
        scrub: 2,
        pin: !isMobile, // Disable pinning on mobile
      },
    });

    // Thread rotation and transformation
    tl.to(tube.rotation, { z: Math.PI * (isMobile ? 2 : 3), duration: 1 })
      .to(tube.scale, { x: isMobile ? 1.8 : 2.5, y: 1.5, z: isMobile ? 1.8 : 2.5, duration: 1 }, 0)
      .to(glowTube.rotation, { z: Math.PI * (isMobile ? 2 : 3), duration: 1 }, 0)
      .to(glowTube.scale, { x: isMobile ? 1.8 : 2.5, y: 1.5, z: isMobile ? 1.8 : 2.5, duration: 1 }, 0)
      .to(camera.position, { x: 0, y: 0, z: isMobile ? 3 : 2, duration: 1 }, 0);

    // Color transition
    tl.to(material, {
      color: new THREE.Color(0xec4899),
      duration: 0.5,
    }, 0.5);

    tl.to(glowMaterial, {
      color: new THREE.Color(0xf472b6),
      duration: 0.5,
    }, 0.5);

    // 🌟 Animate text with wave effect
    const chars = textRef.current?.querySelectorAll(".char");
    
    if (chars && chars.length > 0) {
      gsap.to(chars, {
        color: "#ffffff",
        textShadow: "0 0 20px rgba(59, 130, 246, 0.8)",
        stagger: {
          each: 0.05,
          from: "start",
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: isMobile ? "bottom+=2000 top" : "bottom+=4000 top",
          scrub: 2,
        },
      });

      // Wave animation for each character (disable on mobile for performance)
      if (!isMobile) {
        chars.forEach((char, i) => {
          gsap.to(char, {
            y: -10,
            repeat: -1,
            yoyo: true,
            duration: 1.5,
            delay: i * 0.05,
            ease: "sine.inOut"
          });
        });
      }
    }

    // Render Loop with particle animation
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Animate particles along the curve
      particleMeshes.forEach(particle => {
        particle.userData.t += particle.userData.speed;
        if (particle.userData.t > 1) particle.userData.t = 0;
        
        const pos = curve.getPoint(particle.userData.t);
        particle.position.x = pos.x + Math.sin(Date.now() * 0.001 + particle.userData.offset) * 0.3;
        particle.position.y = pos.y + Math.cos(Date.now() * 0.001 + particle.userData.offset) * 0.3;
        particle.position.z = pos.z;
        
        // Pulsing effect
        const scale = 1 + Math.sin(Date.now() * 0.003 + particle.userData.offset) * 0.3;
        particle.scale.setScalar(scale);
      });

      // Gentle rotation
      tube.rotation.y = Math.sin(Date.now() * 0.0001) * 0.1;
      glowTube.rotation.y = Math.sin(Date.now() * 0.0001) * 0.1;
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Generate floating UI particles (reduce on mobile)
    const uiParticles = [];
    const particleUICount = isMobile ? 10 : 20;
    for (let i = 0; i < particleUICount; i++) {
      uiParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 3
      });
    }
    setParticles(uiParticles);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      scene.clear();
    };
  }, []);

  const text =
    "Majority of people can run a 100 meter dash, but only a dozen can do it in under 9.8 seconds.";

  return (
    <section ref={containerRef} className="relative min-h-screen w-full bg-linear-to-br from-black via-slate-900 to-black overflow-hidden py-20 lg:py-0">
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-pink-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Floating UI particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-blue-400/30 animate-float-ui pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
            boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
          }}
        />
      ))}

      {/* Text Content with enhanced styling */}
      <div className="relative lg:absolute left-4 sm:left-6 md:left-8 lg:left-16 top-auto lg:top-1/2 lg:-translate-y-1/2 z-10 max-w-xl lg:max-w-2xl px-4 sm:px-0 pt-12 sm:pt-16 lg:pt-24">
        <div
          ref={textRef}
          className="text-gray-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-tight"
        >
          {text.split("").map((char, i) => (
            <span 
              key={i} 
              className="char inline-block transition-all duration-300"
              style={{
                display: char === " " ? 'inline' : 'inline-block'
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
        
        <div className="mt-6 sm:mt-8 lg:mt-10 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 italic font-light">
          <span className="inline-flex items-center gap-2">
            <span className="w-8 sm:w-12 h-px bg-linear-to-r from-blue-500 to-pink-500"></span>
            we are best among thousands
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          </span>
        </div>

        {/* Stats cards */}
        <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
          <div className="backdrop-blur-md bg-white/5 rounded-xl lg:rounded-2xl p-3 sm:p-4 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105">
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-400">Best</div>
            <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Designs</div>
          </div>
          <div className="backdrop-blur-md bg-white/5 rounded-xl lg:rounded-2xl p-3 sm:p-4 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:scale-105">
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-pink-400">99%</div>
            <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Client Satisfaction</div>
          </div>
          <div className="backdrop-blur-md bg-white/5 rounded-xl lg:rounded-2xl p-3 sm:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-400">24/7</div>
            <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Support</div>
          </div>
        </div>

        {/* CTA Button */}
        <button className="mt-6 sm:mt-8 group relative px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-blue-500 to-pink-500 rounded-full text-white text-sm sm:text-base font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
          <span className="relative z-10">View Our Work</span>
          <div className="absolute inset-0 bg-linear-to-r from-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>

      {/* Thread (Three.js Canvas) */}
      <canvas
        ref={canvasRef}
        className="absolute right-0 top-0 w-full h-full pointer-events-none opacity-60 lg:opacity-100"
      ></canvas>

      {/* Scroll indicator - Hidden on mobile */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce">
        <div className="text-gray-500 text-sm">Scroll to explore</div>
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-blue-500 rounded-full animate-scroll-down"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-ui {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
          }
        }

        @keyframes scroll-down {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }

        .animate-float-ui {
          animation: float-ui 4s ease-in-out infinite;
        }

        .animate-scroll-down {
          animation: scroll-down 1.5s ease-in-out infinite;
        }
      `}</style>
      
    </section>
  );
}