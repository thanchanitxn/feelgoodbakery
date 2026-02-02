"use client";

import { motion } from "framer-motion";
import React from "react";

const HowTo = () => {
  const steps = [
    { id: 1, title: "Step 1" },
    { id: 2, title: "Step 2" },
    { id: 3, title: "Step 3" },
  ];

  return (
    <section id="how-to" className="py-24 bg-[#1a1a1a] text-center px-6">
      <h2 className="text-4xl md:text-5xl font-bold tracking-widest text-white mb-20 uppercase">
        How to Order
      </h2>
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 relative">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full md:w-64 aspect-[3/4] bg-gray-400/80 rounded-2xl flex flex-col items-center justify-start p-8 shadow-xl"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-xl font-bold text-gray-800 mb-6 italic shadow-md">
                {step.id}
              </div>
              <h3 className="text-3xl font-cursive text-gray-900 italic">{step.title}</h3>
            </motion.div>
            
            {/* เส้นประเชื่อมระหว่าง Step (แสดงเฉพาะบน Desktop) */}
            {index < steps.length - 1 && (
              <div className="hidden md:block w-16 border-t-2 border-dashed border-gray-500 mx-2" />
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* ภาพแป้งขนมปังด้านล่าง */}
      <div className="mt-20 max-w-5xl mx-auto h-[300px] rounded-3xl overflow-hidden shadow-2xl">
        <img src="/flour-bg.jpg" className="w-full h-full object-cover" alt="Baking process" />
      </div>
    </section>
  );
};

export default HowTo;