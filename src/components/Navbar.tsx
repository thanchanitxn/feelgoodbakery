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
    // ปรับ bg-black/60 เป็น bg-transparent และเอา border-b ออก
    <nav className="fixed top-0 w-full z-50 bg-transparent transition-all duration-300">
      <div className="max-w-7xl mx-auto px-10 h-24 flex items-center justify-between">
        <div 
          className="text-3xl font-bold text-white tracking-tight cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          Feel <span className="text-[#d4a373]">Good</span> Bakery
        </div>
        
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              // ปรับสีตัวอักษรให้ขาวนวล และเพิ่ม tracking-wide ให้ดูแพงแบบในรูป
              className="text-[15px] font-normal text-white/90 hover:text-white transition-colors cursor-pointer tracking-wide"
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