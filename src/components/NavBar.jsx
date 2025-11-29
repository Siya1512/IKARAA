import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import logo from "../assets/logo.png";

export default function Navbar({ handleNavigate }) {
  const menuItems = ["Home", "About", "Work", "Contact"];
  const sectionIds = ["home", "about", "work", "contact"];
  const btnRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleMenuClick = (sectionId) => {
    handleNavigate(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/80">
         <div
        className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 lg:px-10 py-3 lg:py-5"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* ===== LOGO ===== */}
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.08, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleNavigate("home")}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.span
            className="relative inline-flex items-center justify-center p-2 bg-white rounded-2xl shadow-md"
            animate={{
              y: [0, -3, 0],
              boxShadow: [
                "0 4px 10px rgba(0,0,0,0.1)",
                "0 6px 20px rgba(59,130,246,0.25)",
                "0 4px 10px rgba(0,0,0,0.1)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.img
              src={logo}
              alt="iKARAA Logo"
              className="h-6 sm:h-8 w-auto object-contain"
              whileHover={{ rotate: [0, 3, -3, 0], transition: { duration: 0.8 } }}
            />
          </motion.span>
        </motion.div>

        {/* ===== DESKTOP MENU ===== */}
        <ul className="hidden lg:flex gap-2 items-center">
          {menuItems.map((item, index) => (
            <motion.li
              key={index}
              className="relative cursor-pointer px-5 py-2"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => handleNavigate(sectionIds[index])}
            >
              {/* Hover BG */}
              {hoveredIndex === index && (
                <motion.div
                  layoutId="hoverBackground"
                  className="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              {/* Text */}
              <span className="relative z-10 text-base font-semibold text-gray-700 inline-block">
                {item.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: 0 }}
                    whileHover={{
                      y: [-2, -8, 0],
                      color: ["#374151", "#3b82f6", "#374151"],
                      transition: {
                        duration: 0.5,
                        delay: i * 0.03,
                        repeat: 0,
                      },
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>

              {/* Blue Underline */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: hoveredIndex === index ? 1 : 0,
                  opacity: hoveredIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Blue Dots */}
              {hoveredIndex === index &&
                [...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-blue-500 rounded-full"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: "50%",
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                      y: [0, -20, -40],
                      x: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 40],
                    }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                    }}
                  />
                ))}
            </motion.li>
          ))}
        </ul>

        {/* ===== DESKTOP BUTTON ===== */}
        <motion.button
          ref={btnRef}
          className="hidden lg:block relative px-6 xl:px-8 py-2 xl:py-3 font-semibold rounded-full overflow-hidden group border-2 border-black"
          style={{ x: springX, y: springY }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleNavigate("contact")}
        >
          {/* Animated Dot */}
          <motion.span
            className="absolute left-3 xl:left-5 top-1/2 w-2 h-2 rounded-full"
            animate={{
              y: [0, -5, 0],
              opacity: [1, 0.5, 1],
              backgroundColor: ["#22c55e", "#ec4899", "#22c55e"],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <span className="relative z-10 text-blue-500 text-lg xl:text-xl font-semibold">
            Let's Talk
          </span>
        </motion.button>

        {/* ===== MOBILE MENU BUTTON ===== */}
        <motion.button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <motion.span
            className="w-6 h-0.5 bg-gray-700 rounded"
            animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-gray-700 rounded"
            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-gray-700 rounded"
            animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -8 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </div>

      {/* ===== MOBILE MENU ===== */}
      <motion.div
        className="lg:hidden overflow-hidden backdrop-blur-xl bg-white/95"
        initial={{ height: 0 }}
        animate={{ height: isMobileMenuOpen ? "auto" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <ul className="px-4 py-4 space-y-2">
          {menuItems.map((item, index) => (
            <motion.li
              key={index}
              className="relative cursor-pointer px-4 py-3 rounded-lg hover:bg-linear-to-r hover:from-blue-500/10 hover:via-purple-500/10 hover:to-pink-500/10"
              onClick={() => handleMenuClick(sectionIds[index])}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : -20 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <span className="text-base font-semibold text-gray-700">
                {item}
              </span>
            </motion.li>
          ))}
          <motion.li
            className="pt-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : -20 }}
            transition={{ delay: 0.4, duration: 0.3 }}
          >
            <button
              className="w-full px-6 py-3 font-semibold rounded-full border-2 border-black bg-white hover:bg-gray-50 transition-colors relative overflow-hidden"
              onClick={() => handleMenuClick("contact")}
            >
              <motion.span
                className="absolute left-4 top-1/2 w-2 h-2 rounded-full"
                animate={{
                  y: [0, -5, 0],
                  opacity: [1, 0.5, 1],
                  backgroundColor: ["#22c55e", "#ec4899", "#22c55e"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10 text-blue-500 text-lg font-semibold">
                Let's Talk
              </span>
            </button>
          </motion.li>
        </ul>
      </motion.div>
    </nav>
  );
}