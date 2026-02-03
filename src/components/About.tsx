"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="min-h-screen bg-[#1a1a1a] py-20 px-6 md:px-20 flex items-center">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
        
        {/* คอลัมน์ 1: รูปแนวตั้งยาว (Chef) */}
        {/* กำหนดความสูง h-[600px] เพื่อให้เป็นแกนหลัก */}
        <div className="h-[400px] md:h-[600px] bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img 
            src="/pl.png" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            alt="Chef" 
          />
        </div>
        
        {/* คอลัมน์ 2: รูปเล็ก 2 รูป (Grid ย่อย) */}
        {/* ใช้ h-full เพื่อให้สูงเท่ากับคอลัมน์ 1 และ Flex เพื่อแบ่งสัดส่วน */}
        <div className="flex flex-col gap-6 h-auto md:h-[600px]">
          
          {/* รูปบน: ย่อขนาดลง (กำหนดความสูงคงที่ หรือใช้ flex-grow น้อยๆ) */}
          <div className="h-[200px] bg-gray-800 rounded-xl overflow-hidden shadow-lg">
             <img 
               src="/ab1.jpg" 
               className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
               alt="Baking" 
             />
          </div>
          
          {/* รูปล่าง: ปรับให้เป็นแนวตั้ง (ใช้ flex-1 เพื่อให้ยืดเต็มพื้นที่ที่เหลือ) */}
          <div className="flex-1 bg-gray-800 rounded-xl overflow-hidden shadow-lg min-h-[200px]">
             <img 
               src="/ab2.jpg" 
               className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
               alt="Ingredients" 
             />
          </div>
        </div>

        {/* คอลัมน์ 3: ข้อความ (Text Content) */}
        <div className="flex flex-col justify-center text-left md:pl-8 space-y-8">
          <h2 className="text-5xl md:text-7xl font-cursive text-white drop-shadow-md">
            About Us
          </h2>
          
          {/* แทนที่เส้นบรรทัดด้วยข้อความจริง */}
          <div className="text-gray-300 space-y-6 font-light leading-relaxed text-lg">
            <p>
              Welcome to <span className="text-[#d4a373] font-medium">Feel Good Bakery</span>, 
              where every crumb tells a story of passion and craftsmanship.
            </p>
            <p>
              We start our day before the sun rises, selecting the finest ingredients 
              to ensure that every loaf, pastry, and cake we bake brings a smile to your face.
            </p>
            <p>
              It's not just about baking; it's about creating memories with the 
              perfect aroma and taste that feels like home.
            </p>
          </div>

          {/* <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start mt-4 px-8 py-2 border border-white/30 rounded-full text-white hover:bg-white hover:text-black transition-all text-sm tracking-widest uppercase"
          >
            Read More
          </motion.button> */}
        </div>

      </div>
    </section>
  );
};

export default About;