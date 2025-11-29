import React, { useEffect, useRef, useState } from "react";

export default function PlayfulContactFloating() {
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  const cardRef = useRef(null);
  const [sparkles, setSparkles] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const emojis = ["💖", "🌸", "✨", "💫", "🌷", "🎀", "🌟"];

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // 🌟 Sparkle trail on mouse move (desktop only)
  useEffect(() => {
    if (isMobile) return;
    
    const handleMouseMove = (e) => {
      if (Math.random() > 0.7) {
        const newSparkle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4,
          color: ["#ec4899", "#f472b6", "#fbcfe8", "#fce7f3"][
            Math.floor(Math.random() * 4)
          ],
        };
        setSparkles((prev) => [...prev.slice(-20), newSparkle]);
        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
        }, 800);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  // 💫 Floating emojis in the background (reduced on mobile)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const emojiCount = isMobile ? 8 : 20;
    const floatingEmojis = Array.from({ length: emojiCount }, () => ({
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      baseY: 0,
      offset: Math.random() * Math.PI * 2,
      speed: 0.002 + Math.random() * 0.004,
      size: isMobile ? 20 + Math.random() * 10 : 30 + Math.random() * 20,
    }));
    floatingEmojis.forEach((s) => (s.baseY = s.y));

    const drawEmoji = (shape) => {
      ctx.font = `${shape.size}px serif`;
      ctx.textBaseline = "middle";
      ctx.fillText(shape.emoji, shape.x, shape.y);
    };

    let raf;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      floatingEmojis.forEach((shape) => {
        shape.offset += shape.speed;
        shape.y = shape.baseY + Math.sin(shape.offset) * 15;
        drawEmoji(shape);
      });
      raf = requestAnimationFrame(animate);
    };
    animate();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isMobile]);

  // 🪄 Floating button — smooth and bouncing around (desktop only, static on mobile)
  useEffect(() => {
    const buttonWrapper = buttonRef.current;
    if (!buttonWrapper) return;
    
    if (isMobile) {
      // Static position on mobile - will be inside card
      return;
    }
    
    let x = Math.random() * (window.innerWidth - 200);
    let y = Math.random() * (window.innerHeight - 100);
    let vx = (Math.random() - 0.5) * 1.2;
    let vy = (Math.random() - 0.5) * 1.2;

    const floatButton = () => {
      x += vx;
      y += vy;

      if (x < 20 || x > window.innerWidth - 220) vx = -vx;
      if (y < 20 || y > window.innerHeight - 120) vy = -vy;

      buttonWrapper.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(floatButton);
    };

    floatButton();
  }, [isMobile]);

  // 💌 Floating contact card (reduced animation on mobile)
  useEffect(() => {
    const card = cardRef.current;
    
    if (isMobile) {
      // Minimal float on mobile
      card.style.transform = `translate(-50%, -50%)`;
      return;
    }
    
    let x = 0;
    let y = 0;
    let vx = 0.1;
    let vy = 0.08;

    const floatCard = () => {
      x += vx;
      y += vy;

      if (x > 10 || x < -10) vx = -vx;
      if (y > 10 || y < -10) vy = -vy;

      card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      requestAnimationFrame(floatCard);
    };
    floatCard();
  }, [isMobile]);

  // Small random styling for fun angles
  const randomStyle = () => {
    const rotate = (Math.random() - 0.5) * 5;
    const tx = (Math.random() - 0.5) * 5;
    const ty = (Math.random() - 0.5) * 5;
    return { transform: `translate(${tx}px, ${ty}px) rotate(${rotate}deg)` };
  };

  // Gentle floating for input fields (desktop only)
  const useFloatingEffect = (ref) => {
    useEffect(() => {
      if (isMobile || !ref.current) return;
      
      const el = ref.current;
      let offset = Math.random() * Math.PI * 2;
      const speed = 0.005 + Math.random() * 0.004;
      const amplitude = 2;

      const animate = () => {
        offset += speed;
        const y = Math.sin(offset) * amplitude;
        el.style.transform = `translateY(${y}px)`;
        requestAnimationFrame(animate);
      };
      animate();
    }, [isMobile]);
  };

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const msgRef = useRef(null);
  useFloatingEffect(nameRef);
  useFloatingEffect(emailRef);
  useFloatingEffect(msgRef);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Sparkles (desktop only) */}
      {!isMobile && sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute rounded-full pointer-events-none z-10 animate-ping"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
            backgroundColor: sparkle.color,
          }}
        />
      ))}

      {/* Floating Card */}
      <div
        ref={cardRef}
        className="absolute top-1/2 left-1/2 bg-pink-50 shadow-2xl rounded-2xl p-4 md:p-8 z-20 w-[90%] max-w-md md:w-96 hover:shadow-pink-300 transition-all duration-300"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <h1 className="text-lg md:text-2xl font-bold text-pink-600 mb-3 md:mb-4 text-center">
          💡 Have a great idea? Tell us about it!
        </h1>

        <div style={isMobile ? {} : randomStyle()}>
          <input
            ref={nameRef}
            type="text"
            placeholder="Your Name"
            className="w-full p-2 rounded mb-3 border border-pink-200 transition-transform duration-300 hover:scale-105 hover:rotate-1 hover:border-pink-400 hover:bg-pink-100 focus:scale-110 focus:border-pink-500 focus:outline-none"
          />
        </div>

        <div style={isMobile ? {} : randomStyle()}>
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded mb-3 border border-pink-200 transition-transform duration-300 hover:scale-105 hover:-rotate-1 hover:border-pink-400 hover:bg-pink-100 focus:scale-110 focus:border-pink-500 focus:outline-none"
          />
        </div>

        <div style={isMobile ? {} : randomStyle()}>
          <textarea
            ref={msgRef}
            placeholder="Your Message"
            className="w-full p-2 rounded mb-3 border border-pink-200 transition-transform duration-300 hover:scale-105 hover:rotate-2 hover:border-pink-400 hover:bg-pink-100 focus:scale-110 focus:border-pink-500 focus:outline-none"
            rows={4}
          />
        </div>
        
        {/* Submit button on mobile (inside card) */}
        {isMobile && (
          <button className="w-full px-6 py-3 rounded-full bg-linear-to-br from-pink-500 via-pink-400 to-pink-500 text-white font-bold shadow-lg text-lg cursor-pointer hover:scale-105 transition-all duration-300">
            Submit ✨
          </button>
        )}
      </div>

      {/* Floating Submit Button (desktop only) */}
      {!isMobile && (
        <div ref={buttonRef} className="absolute z-50">
          <button className="px-12 py-4 rounded-full bg-linear-to-br from-pink-500 via-pink-400 to-pink-500 text-white font-bold shadow-lg text-2xl cursor-pointer hover:scale-110 transition-all duration-300 animate-pulse hover:shadow-pink-400">
            Submit ✨
          </button>
        </div>
      )}
    </div>
  );
}