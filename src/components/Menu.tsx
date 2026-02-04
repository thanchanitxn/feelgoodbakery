"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ข้อมูลเค้ก 
const cakes = [
  {
    id: 0,
    name: "Salted Caramel",
    price: "120",
    desc: "Sweet and salty caramel drizzle over fluffy sponge.",
    img: "/cake2.png",
  },
  {
    id: 1,
    name: "Dark Chocolate",
    price: "180",
    desc: "Rich dark chocolate mousse with almond crunch.",
    img: "/cake4.png",
  },
  {
    id: 2,
    name: "Chocolate Cake",
    price: "150",
    desc: "Rich chocolate cake with creamy frosting.",
    img: "/cake3.png",
  },
];

const Menu = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const getPosition = (index: number) => {
    if (index === activeIndex) return "center";
    if (index === (activeIndex - 1 + 3) % 3) return "left";
    return "right";
  };

  const variants = {
    center: { x: 0, scale: 1.3, zIndex: 20, opacity: 1, filter: "blur(0px)" },
    left: { x: -350, scale: 0.7, zIndex: 10, opacity: 0.8, filter: "blur(2px)" },
    right: { x: 350, scale: 0.7, zIndex: 10, opacity: 0.8, filter: "blur(2px)" },
  };

  return (
    <section
      id="product"
      // 1. ใช้ bg-cover เพื่อให้ภาพเต็มจอ และจัดกึ่งกลาง
      className="min-h-screen py-20 relative overflow-hidden flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        // 2. ใส่ไฟล์ภาพพื้นหลังที่เตรียมไว้ 
        backgroundImage: "url('/bg1.jpg')"
      }}
    >

      {/* 3. เพิ่ม Overlay สีดำโปร่งแสง เพื่อให้ภาพดูมืดลงและขับเน้นเนื้อหา */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* หัวข้อ */}
      <div className="absolute top-10 w-full text-center z-30">
        <h2 className="text-5xl font-bold tracking-widest text-white uppercase drop-shadow-lg">
          Our Menu
        </h2>
      </div>

      {/* พื้นที่แสดงเค้ก */}
      <div className="relative w-full max-w-7xl h-[600px] flex items-center justify-center mt-10 z-20">

        {cakes.map((cake, index) => {
          const position = getPosition(index);
          return (
            <motion.div
              key={cake.id}
              initial="center"
              animate={position}
              variants={variants}
              transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
              onClick={() => setActiveIndex(index)}
              className="absolute cursor-pointer"
              // ปรับตำแหน่งลงมานิดหน่อยให้ดูเหมือนวางอยู่บนโต๊ะในภาพ
              style={{ top: "45%" }}
            >
              <div className="relative">
                <img
                  src={cake.img}
                  alt={cake.name}
                  // เพิ่มเงาให้เข้มและลึกขึ้น เพื่อให้ดูลอยอยู่เหนือพื้นโต๊ะจริง
                  className="w-64 md:w-80 object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]"
                />
              </div>
            </motion.div>
          );
        })}

        {/* Card รายละเอียด (คงเดิม) */}
        <div className="absolute top-0 right-10 md:right-20 z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-80 bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex justify-between items-end mb-6">
                <div className="flex flex-col gap-2 w-full">
                  <span className="text-right text-sm italic text-gray-400 font-cursive text-xl">Detail</span>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-[2px] bg-gray-500/30 w-full rounded-full" />
                  ))}
                </div>
              </div>
              <h3 className="text-3xl font-cursive text-white text-center mb-2">
                {cakes[activeIndex].name}
              </h3>
              <p className="text-gray-400 text-center text-sm font-light mb-8 h-10">
                {cakes[activeIndex].desc}
              </p>
              <div className="flex justify-between items-center text-2xl font-cursive text-white border-t border-white/10 pt-4">
                <span>Price</span>
                <div className="flex items-center gap-2">
                  <span className="bg-white/10 px-4 py-1 rounded text-[#d4a373]">
                    {cakes[activeIndex].price}
                  </span>
                  <span>$</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Menu;