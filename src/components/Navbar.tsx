"use client";

import React from "react";

const Navbar = () => {
  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Product", id: "product" },
    { name: "How To Order", id: "how-to" },
    { name: "Contact", id: "contact" },
  ];

  // ฟังก์ชันสำหรับการ Scroll แบบสมูท
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="text-2xl font-bold text-white tracking-tighter cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          Feel <span className="text-orange-400">Good</span> Bakery
        </div>
        
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;