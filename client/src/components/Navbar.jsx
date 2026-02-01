import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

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

  return (
    <>
      <nav
        className={`
          fixed z-50 transition-all duration-500 ease-in-out
          flex items-center justify-between
          backdrop-blur-xl border border-white/20
          shadow-[0_8px_32px_rgba(0,0,0,0.05)]
          ${
            scrolled
              ? "top-6 left-6 w-auto rounded-2xl px-3 py-2 bg-white/80 gap-3"
              : "top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl rounded-full px-6 py-3 bg-white/60"
          }
        `}
      >
        {/* ====== Logo Nomnom ====== */}
        <div
          className="flex items-center gap-2 cursor-pointer shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-orange-200">
            N
          </div>
          <span
            className={`
              font-bold text-[#111827] transition-all duration-500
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
                className="cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium text-gray-600 hover:bg-black/5 hover:text-orange-500 transition-all"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ====== Actions ====== */}
        <div className="flex items-center gap-2">
          <button
            className={`
              rounded-full font-semibold text-white bg-orange-500
              hover:bg-orange-600 transition-all duration-300 flex items-center justify-center
              ${scrolled ? "w-8 h-8 p-0" : "px-5 py-2 text-sm"}
            `}
          >
            {scrolled ? <ArrowRight size={16} /> : "Order Now"}
          </button>

          <button
            className="p-1 text-[#111827] md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ====== Mobile Menu ====== */}
      <div
        className={`fixed z-40 top-24 left-6 w-64 bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"
        }`}
      >
        {["Home", "Menu", "Categories", "Contact"].map((item) => (
          <button
            key={item}
            onClick={() => handleScroll(item.toLowerCase())}
            className="block w-full text-left px-4 py-3 rounded-xl text-[#111827] font-medium hover:bg-orange-50 hover:text-orange-500 transition-all"
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;