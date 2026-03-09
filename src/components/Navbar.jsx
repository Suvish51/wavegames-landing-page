import React, { useEffect, useState } from "react";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div
      className={`fixed top-1 left-0 w-full z-50
      px-4 sm:px-8 md:px-16
      py-4 md:py-6
      flex items-center justify-between
      transition-all duration-500
      ${scrolled ? "-translate-y-full" : "translate-y-0"}`}
      
      style={{
        backgroundColor: scrolled ? "#667299" : "transparent",
        boxShadow: scrolled ? "0 5px 20px rgba(255,107,74,0.25)" : "none"
      }}
    >

      {/* LOGO */}

      <div className="flex items-center gap-2 md:gap-4">

        <img 
          src="/wavegames_logo.png"
          alt="logo"
          className="w-10 h-10 md:w-12 md:h-12"
        />

        <div className="text-3xl  sm:text-3xl md:text-6xl font-bold tracking-widest">
          <span className="text-[#ff6b4a]">WAVE</span>
          <span className="text-white">GAMES</span>
        </div>

      </div>

    </div>

  );
}

export default Navbar;