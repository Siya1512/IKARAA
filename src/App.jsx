import React, { useRef, useState, useEffect } from "react";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import WeCreate from "./components/WeCreate";
import Contact from "./pages/Contact";
import Lenis from "@studio-freight/lenis";
import logo from "./assets/logo.png"
import GlobalBubbleCursor from "./components/GlobalBubbleCursor"

import DesignersShowcase from "./components/DesignersShowcase";
import LandingPageShowcase from "./components/LandingPageShowcase";
import WhatsApp from "./components/Whatsapp";

export default function App() {
  const lenisRef = useRef(null);
  const [transitionActive, setTransitionActive] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => t,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    lenisRef.current = lenis;

    return () => lenis.destroy();
  }, []);

  const handleNavigate = (sectionId) => {
    if (transitionActive) return;
    setTransitionActive(true);

    const overlay = document.getElementById("page-transition-overlay");
    overlay.classList.add("active");

    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: "smooth" });

      setTimeout(() => {
        overlay.classList.remove("active");
        setTransitionActive(false);
      }, 700); // match overlay CSS transition duration
    }, 100);
  };

  return (
    <div className="bg-white text-black font-sans">
      {/* Page transition overlay */}
       
    <div
      id="page-transition-overlay"
      className="flex items-center justify-center">
  <img
    src={logo}  // replace with your logo path
    alt="iKARAA Logo"
    className="w-48 h-auto object-contain"
  />
</div>



      {/* Navbar */}
      <Navbar handleNavigate={handleNavigate} />
      <div className="bubble-cursor">  {/* Add this wrapper class */}
      <GlobalBubbleCursor />
      {/* Your content here */}
    </div>
      {/* Sections */}
      <section id="home">
        <Home />
      </section>
      <section id="about">
        <About />
      </section>
      <div>
        <WeCreate/>
      </div>
      <section id="work">
        <Work />
      </section>
      <section>
        <DesignersShowcase/>
        <LandingPageShowcase/>
      </section>
      <section id="contact">
        <Contact />
      </section>

      <WhatsApp phoneNumber="919131095875" />
    </div>
  );
}
