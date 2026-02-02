"use client";

const About = () => {
  return (
    <div className="min-h-screen bg-[#1a1a1a] py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-center">
        {/* คอลัมน์ 1: รูปแนวตั้ง */}
        <div className="h-[500px] bg-gray-300 rounded-lg overflow-hidden">
          <img src="/chef-1.jpg" className="w-full h-full object-cover" alt="Chef" />
        </div>
        
        {/* คอลัมน์ 2: รูปเล็ก 2 รูป */}
        <div className="flex flex-col gap-8">
          <div className="h-[235px] bg-gray-300 rounded-lg overflow-hidden">
             <img src="/bake-1.jpg" className="w-full h-full object-cover" alt="Baking" />
          </div>
          <div className="h-[235px] bg-gray-300 rounded-lg overflow-hidden">
             <img src="/meat-1.jpg" className="w-full h-full object-cover" alt="Ingredients" />
          </div>
        </div>

        {/* คอลัมน์ 3: ข้อความ */}
        <div className="text-left space-y-6">
          <h2 className="text-5xl font-cursive text-white">About Us</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-2 bg-gray-700 w-full rounded" /> // จำลองเส้นบรรทัดใน UI
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;