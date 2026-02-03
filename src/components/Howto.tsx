"use client";

import { motion } from "framer-motion";
import React from "react";

const HowTo = () => {
  // เพิ่ม detail ให้ดูมีอะไรมากขึ้น
  const steps = [
    { id: 1, title: "Order", desc: "Choose your favorite cake" },
    { id: 2, title: "Payment", desc: "Transfer & Send Slip" },
    { id: 3, title: "Delivery", desc: "Wait for sweetness!" },
  ];

  return (
    <section id="how-to" className="pt-24 bg-[#121212] text-center">
      <div className="px-6 mb-20">
        <h2 className="text-4xl md:text-5xl font-bold tracking-widest text-white mb-20 uppercase">
          How to Order
        </h2>
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 relative">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <motion.div 
                // Animation: ค่อยๆ ลอยขึ้นมาทีละใบ (Delay ตาม index)
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }} // Staggered Effect
                
                // Hover Effect: เปลี่ยนสีพื้นหลัง + ขยาย + เงาโกลด์
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#ffffff", // เปลี่ยนเป็นสีขาว
                  boxShadow: "0px 10px 30px rgba(212, 163, 115, 0.3)" // เงาสีทองจางๆ
                }}
                
                className="group w-full md:w-80 h-[500px] bg-gray-400/90 rounded-xl flex flex-col items-center justify-center p-10 shadow-2xl transition-colors duration-300 cursor-default"
              >
                {/* วงกลมเลข: ปกติขาว Hover แล้วเป็นสีทอง */}
                <div className="w-20 h-20 bg-white group-hover:bg-[#d4a373] group-hover:text-white transition-colors duration-300 rounded-full flex items-center justify-center text-3xl font-bold text-gray-800 mb-8 italic shadow-md font-cursive">
                  {step.id}
                </div>
                
                {/* ข้อความ: ปกติดำ Hover แล้วเป็นสีทองเข้ม */}
                <h3 className="text-5xl font-cursive text-gray-900 group-hover:text-[#d4a373] transition-colors duration-300 italic tracking-wide mb-4">
                  {step.title}
                </h3>
                
                {/* คำอธิบายเพิ่มเติม */}
                <p className="text-gray-600 group-hover:text-gray-400 font-sans text-lg">
                  {step.desc}
                </p>
              </motion.div>
              
              {/* เส้นประ */}
              {index < steps.length - 1 && (
                <div className="hidden md:block w-16 border-t-[3px] border-dotted border-gray-500/50 mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* รูปภาพด้านล่าง */}
      <div className="w-full h-[450px] overflow-hidden">
        <img 
          src="/howto.jpg" 
          className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105" 
          alt="Baking process" 
        />
      </div>
    </section>
  );
};

export default HowTo;