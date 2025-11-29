import React, { useEffect, useRef, useState } from 'react';

const GlobalBubbleCursor = () => {
  const canvasRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const bubblesRef = useRef([]);
  const lastBubbleTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      { from: '#3b82f6', to: '#60a5fa', glow: 'rgba(59, 130, 246, 0.6)' }, // Blue
      { from: '#ec4899', to: '#f472b6', glow: 'rgba(236, 72, 153, 0.6)' }, // Pink
      { from: '#8b5cf6', to: '#a78bfa', glow: 'rgba(139, 92, 246, 0.6)' }, // Purple
      { from: '#06b6d4', to: '#22d3ee', glow: 'rgba(6, 182, 212, 0.6)' }, // Cyan
    ];

    const createBubble = (x, y, isClick = false) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = isClick ? Math.random() * 20 + 15 : Math.random() * 12 + 8;
      bubblesRef.current.push({
        x,
        y,
        size,
        color,
        velocity: {
          x: (Math.random() - 0.5) * 2,
          y: Math.random() * -3 - 1,
        },
        life: 1,
        isClick,
      });
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      const now = Date.now();
      if (now - lastBubbleTimeRef.current > 30) {
        createBubble(e.clientX, e.clientY, false);
        lastBubbleTimeRef.current = now;
      }
    };

    const handleClick = (e) => {
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const distance = Math.random() * 100 + 50;
        const x = e.clientX + Math.cos(angle) * distance;
        const y = e.clientY + Math.sin(angle) * distance;
        createBubble(x, y, true);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubblesRef.current.forEach((bubble, i) => {
        // Update position
        bubble.x += bubble.velocity.x;
        bubble.y += bubble.velocity.y;
        bubble.velocity.x *= 0.98; // friction
        bubble.velocity.y += 0.1; // gravity
        bubble.life -= 0.01;

        // Draw bubble
        const gradient = ctx.createRadialGradient(
          bubble.x - bubble.size / 3,
          bubble.y - bubble.size / 3,
          0,
          bubble.x,
          bubble.y,
          bubble.size
        );
        gradient.addColorStop(0, bubble.color.from);
        gradient.addColorStop(1, bubble.color.to);

        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.size / 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.shadowColor = bubble.color.glow;
        ctx.shadowBlur = bubble.size;
        ctx.fill();
        ctx.closePath();

        // Remove dead bubbles
        if (bubble.life <= 0) {
          bubblesRef.current.splice(i, 1);
        }
      });

      requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Canvas for bubbles */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      ></canvas>

      {/* Custom cursor */}
      <div
        style={{
          position: 'fixed',
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)',
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: 'white',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
      ></div>
    </>
  );
};

export default GlobalBubbleCursor;
