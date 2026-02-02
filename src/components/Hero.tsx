"use client";

import { motion } from "framer-motion";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image: มั่นใจว่าไฟล์ชื่อ hero-bg.jpg อยู่ใน public/ */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ 
          backgroundImage: "url('/hero.jpg')", 
          filter: 'brightness(0.7)' 
        }}
      />
      
      {/* Overlay ไล่เฉดสีเพื่อให้ตัวหนังสืออ่านง่ายขึ้น */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent z-1" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-10 flex flex-col items-end pt-20">
        <div className="text-right max-w-2xl">
          {/* Main Title: ใช้ฟอนต์ลายมือพริ้วๆ */}
          <motion.h1 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-cursive text-white mb-6 leading-tight drop-shadow-lg"
          >
            Every Bake Made <br /> By Passion.
          </motion.h1>
          
          {/* Contact Us Button: แบบขอบมน Outlined ตามภาพ */}
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="mt-4 px-12 py-3 border-[1.5px] border-white/80 rounded-full text-2xl font-cursive text-white hover:border-white transition-all shadow-lg"
          >
            Contact Us
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Hero;