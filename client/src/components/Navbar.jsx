import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUp } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`
          fixed z-50 transition-all duration-700 ease-in-out
          flex items-center justify-between
          /* KUNCI CLEAR GLASS: Blur tinggi, bg tipis, border tipis */
          backdrop-blur-2xl border border-white/40
          ${
            scrolled
              ? "top-6 left-6 w-auto rounded-2xl px-2 py-2 bg-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] gap-3"
              : "top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl rounded-full px-6 py-3 bg-white/20 shadow-none"
          }
        `}
      >
        {/* ====== Logo Nomnom ====== */}
        <div
          className="flex items-center gap-2 cursor-pointer shrink-0"
          onClick={scrollToTop}
        >
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-orange-500/30">
            N
          </div>
          <span
            className={`
              font-bold text-gray-900 transition-all duration-500 tracking-tight
              ${scrolled ? "max-w-0 opacity-0 hidden" : "max-w-[100px] opacity-100 text-lg sm:block"}
            `}
          >
            Nomnom
          </span>
        </div>

        {/* ====== Links Desktop ====== */}
        <div className={`flex items-center transition-all duration-500 ${scrolled ? "hidden" : "hidden md:flex"}`}>
          <ul className="flex items-center gap-1">
            {["Home", "Menu", "Categories", "Contact"].map((item) => (
              <li
                key={item}
                onClick={() => handleScroll(item.toLowerCase())}
                className="cursor-pointer px-4 py-1.5 rounded-full text-sm font-semibold text-gray-800 hover:text-orange-500 transition-all"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ====== Actions ====== */}
        <div className="flex items-center gap-2">
          <button
            onClick={scrolled ? scrollToTop : () => handleScroll('contact')}
            className={`
              rounded-full font-bold text-white bg-orange-500/90
              hover:bg-orange-600 transition-all duration-300 flex items-center justify-center
              ${scrolled ? "w-9 h-9 p-0" : "px-6 py-2.5 text-xs uppercase tracking-widest"}
            `}
          >
            {scrolled ? <ArrowUp size={18} strokeWidth={3} /> : "Order Now"}
          </button>

          <button
            className="p-1 text-gray-900 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ====== Mobile Menu Clear Glass ====== */}
      <div
        className={`fixed z-40 top-24 left-6 w-64 bg-white/30 backdrop-blur-3xl border border-white/40 rounded-3xl p-3 shadow-2xl transition-all duration-500 ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-10 invisible"
        }`}
      >
        {["Home", "Menu", "Categories", "Contact"].map((item) => (
          <button
            key={item}
            onClick={() => handleScroll(item.toLowerCase())}
            className="block w-full text-left px-5 py-3.5 rounded-2xl text-gray-900 font-bold hover:bg-white/40 transition-all mb-1 last:mb-0"
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;